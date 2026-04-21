import { Logger } from '@nestjs/common';
import { RedisGpsRepository } from './redis-gps.repository';

const mockRedis = {
  set: jest.fn(),
  lpush: jest.fn(),
  expire: jest.fn(),
  mget: jest.fn(),
  keys: jest.fn(),
  llen: jest.fn(),
  lrange: jest.fn(),
  ltrim: jest.fn(),
};

describe('RedisGpsRepository', () => {
  let repo: RedisGpsRepository;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(Logger.prototype, 'warn').mockImplementation(() => {});
    repo = new RedisGpsRepository(mockRedis as any);
  });

  describe('getBufferedVehicleIds', () => {
    it('returns empty array when no buffer keys exist', async () => {
      mockRedis.keys.mockResolvedValue([]);
      expect(await repo.getBufferedVehicleIds()).toEqual([]);
    });

    it('extracts vehicleId from buffer key names', async () => {
      mockRedis.keys.mockResolvedValue(['vehicle:abc:buffer', 'vehicle:xyz:buffer']);
      expect(await repo.getBufferedVehicleIds()).toEqual(['abc', 'xyz']);
    });
  });

  describe('snapshotBuffer', () => {
    it('returns count 0 and empty pings when buffer is empty', async () => {
      mockRedis.llen.mockResolvedValue(0);
      const result = await repo.snapshotBuffer('v1');
      expect(result).toEqual({ count: 0, pings: [] });
      expect(mockRedis.lrange).not.toHaveBeenCalled();
    });

    it('skips malformed JSON entries and returns valid ones', async () => {
      const ping = { lat: 10, lng: 20, timestamp: '2026-04-21T10:00:00.000Z' };
      mockRedis.llen.mockResolvedValue(2);
      mockRedis.lrange.mockResolvedValue(['INVALID_JSON', JSON.stringify(ping)]);
      const result = await repo.snapshotBuffer('v1');
      expect(result.count).toBe(2);
      expect(result.pings).toEqual([ping]);
    });

    it('returns parsed pings and calls LRANGE with correct bounds', async () => {
      const ping = {
        lat: 10, lng: 20, accuracy: 5,
        timestamp: '2026-04-21T10:00:00.000Z',
        collectionId: 'c1',
      };
      mockRedis.llen.mockResolvedValue(1);
      mockRedis.lrange.mockResolvedValue([JSON.stringify(ping)]);

      const result = await repo.snapshotBuffer('v1');

      expect(result.count).toBe(1);
      expect(result.pings).toEqual([ping]);
      expect(mockRedis.lrange).toHaveBeenCalledWith('vehicle:v1:buffer', 0, 0);
    });
  });

  describe('trimBuffer', () => {
    it('calls LTRIM with count as the start index to preserve newer pings', async () => {
      await repo.trimBuffer('v1', 3);
      expect(mockRedis.ltrim).toHaveBeenCalledWith('vehicle:v1:buffer', 3, -1);
    });
  });
});
