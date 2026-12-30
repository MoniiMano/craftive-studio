export interface ContactApiSuccessResponse {
  ok: true;
  referenceId: string;
  deliveryMode: "email" | "demo_log";
  message: string;
}

export interface ContactApiErrorResponse {
  ok: false;
  message: string;
  fieldErrors?: Record<string, string[] | undefined>;
}

export type ContactApiResponse =
  | ContactApiSuccessResponse
  | ContactApiErrorResponse;
