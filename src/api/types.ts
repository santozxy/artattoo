import { DocumentSnapshot } from "firebase/firestore";

export interface ResponseServerAction<T = undefined> {
  status: StatusServer;
  message: string;
  data?: T;
}

export enum StatusServer {
  success = "success",
  error = "error",
  empty = "empty",
}

export interface PaginatedParams {
  companyId: string;
  limitPerPage: number;
  lastDoc?: DocumentSnapshot | null;
}