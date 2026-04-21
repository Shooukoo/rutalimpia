export interface IUser {
  id: string;
  firebaseUid: string;
  name: string;
  role: 'admin' | 'driver';
  phone?: string;
  createdAt: Date;
}
