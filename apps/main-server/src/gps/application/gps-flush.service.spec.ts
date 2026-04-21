import { Logger } from '@nestjs/common';
import { GpsFlushService } from './gps-flush.service';

const mockRealtimeRepo = {
  getBufferedVehicleIds: jest.fn(),
  snapshotBuffer: jest.fn(),
  trimBuffer: jest.fn(),
};

const mockLogRepo = {
  flush: jest.fn(),
};

describe('GpsFlushService', () => {
  let service: GpsFlushService;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(Logger.prototype, 'log').mockImplementation(() => {});
    jest.spyOn(Logger.prototype, 'error').mockImplementation(() => {});
    jest.spyOn(Logger.prototype, 'warn').mockImplementation(() => {});
    service = new GpsFlushService(mockRealtimeRepo as any, mockLogRepo as any);
  });

  it('does nothing when no vehicles have buffered pings', async () => {
    mockRealtimeRepo.getBufferedVehicleIds.mockResolvedValue([]);
    await service.flushGpsBuffer();
    expect(mockLogRepo.flush).not.toHaveBeenCalled();
  });

  it('skips vehicle whose buffer snapshot has count 0', async () => {
    mockRealtimeRepo.getBufferedVehicleIds.mockResolvedValue(['v1']);
    mockRealtimeRepo.snapshotBuffer.mockResolvedValue({ count: 0, pings: [] });
    await service.flushGpsBuffer();
    expect(mockLogRepo.flush).not.toHaveBeenCalled();
    expect(mockRealtimeRepo.trimBuffer).not.toHaveBeenCalled();
  });

  it('flushes logs to PostGIS and trims Redis buffer on success', async () => {
    const ping = {
      lat: 10, lng: 20, accuracy: 5,
      timestamp: '2026-04-21T10:00:00.000Z',
      collectionId: 'c1',
    };
    mockRealtimeRepo.getBufferedVehicleIds.mockResolvedValue(['v1']);
    mockRealtimeRepo.snapshotBuffer.mockResolvedValue({ count: 1, pings: [ping] });
    mockLogRepo.flush.mockResolvedValue(undefined);

    await service.flushGpsBuffer();

    expect(mockLogRepo.flush).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({
          vehicleId: 'v1',
          collectionId: 'c1',
          location: { type: 'Point', coordinates: [20, 10] },
          accuracy: 5,
        }),
      ]),
    );
    expect(mockRealtimeRepo.trimBuffer).toHaveBeenCalledWith('v1', 1);
  });

  it('does NOT trim Redis buffer when Supabase flush fails (conservative)', async () => {
    const ping = { lat: 10, lng: 20, timestamp: '2026-04-21T10:00:00.000Z' };
    mockRealtimeRepo.getBufferedVehicleIds.mockResolvedValue(['v1']);
    mockRealtimeRepo.snapshotBuffer.mockResolvedValue({ count: 1, pings: [ping] });
    mockLogRepo.flush.mockRejectedValue(new Error('Supabase down'));

    await service.flushGpsBuffer();

    expect(mockRealtimeRepo.trimBuffer).not.toHaveBeenCalled();
  });

  it('trims buffer even when trimBuffer fails after successful flush', async () => {
    const ping = { lat: 10, lng: 20, timestamp: '2026-04-21T10:00:00.000Z' };
    mockRealtimeRepo.getBufferedVehicleIds.mockResolvedValue(['v1']);
    mockRealtimeRepo.snapshotBuffer.mockResolvedValue({ count: 1, pings: [ping] });
    mockLogRepo.flush.mockResolvedValue(undefined);
    mockRealtimeRepo.trimBuffer.mockRejectedValue(new Error('Redis timeout'));

    // should not throw — trim failure is swallowed
    await expect(service.flushGpsBuffer()).resolves.not.toThrow();
    expect(mockLogRepo.flush).toHaveBeenCalledTimes(1);
  });

  it('continues processing remaining vehicles when one fails (Promise.allSettled)', async () => {
    const ping = { lat: 10, lng: 20, timestamp: '2026-04-21T10:00:00.000Z' };
    mockRealtimeRepo.getBufferedVehicleIds.mockResolvedValue(['v1', 'v2']);
    mockRealtimeRepo.snapshotBuffer
      .mockResolvedValueOnce({ count: 1, pings: [ping] })
      .mockResolvedValueOnce({ count: 1, pings: [ping] });
    mockLogRepo.flush
      .mockRejectedValueOnce(new Error('Supabase down'))
      .mockResolvedValueOnce(undefined);

    await service.flushGpsBuffer();

    expect(mockRealtimeRepo.trimBuffer).toHaveBeenCalledTimes(1);
    expect(mockRealtimeRepo.trimBuffer).toHaveBeenCalledWith('v2', 1);
  });
});
