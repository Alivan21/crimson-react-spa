export type TSuccessResponse<T> = {
  data: T;
};

export type TErrorResponse = {
  error: {
    code: string;
    message: string;
    details: Array<string>;
  };
};
