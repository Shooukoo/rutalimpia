export class CreateUserDto {
  firebaseUid: string;
  name: string;
  role: 'admin' | 'driver';
  phone?: string;
}
