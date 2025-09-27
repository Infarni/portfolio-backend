export interface IUser {
  id: number;
  email: string;
  name: string;
  passwordHash: string;
  updatedAt: Date;
  createdAt: Date;
}
