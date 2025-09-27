import { HttpStatus } from "@nestjs/common";

export interface IHttpException {
  status: HttpStatus;
  error: string;
  message?: string;
}
