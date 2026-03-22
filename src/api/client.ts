import { HandleError } from "./error";
import { ResponseServerAction } from "./types";

export async function handleServerActionError<T>(
  response: ResponseServerAction<T>,
) {
  if (response.status === "error") {
    throw new HandleError(response);
  }
  return;
}
