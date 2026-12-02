function serializeError(error: unknown): { message: string; name?: string; stack?: string } {
  if (error instanceof Error) {
    return { name: error.name, message: error.message, stack: error.stack };
  }
  return { message: String(error) };
}

export function logInfo(message: string, data?: object): void {
  console.log(
    JSON.stringify({
      level: "info",
      time: new Date().toISOString(),
      message,
      ...data,
    }),
  );
}

export function logError(requestId: string, error: unknown): void {
  console.log(
    JSON.stringify({
      level: "error",
      time: new Date().toISOString(),
      requestId,
      error: serializeError(error),
    }),
  );
}
