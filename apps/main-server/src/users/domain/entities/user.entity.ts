import { IUser } from '@app/domain';

export class User implements IUser {
  id: string;
  firebaseUid: string;
  name: string;
  role: 'admin' | 'driver';
  phone?: string;
  createdAt: Date;

  constructor(data: IUser) {
    Object.assign(this, data);
  }
}
