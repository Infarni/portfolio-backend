export interface ISession {
  id: number;
  userId: number;
  ip?: string;

  updatedAt: Date;
  createdAt: Date;
}
