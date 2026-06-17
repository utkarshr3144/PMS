declare namespace Express {
  interface Request {
    user?: {
      userId: string;
      role: string;
      storeId: string;
    };
  }
}