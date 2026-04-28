export function ok<T>(data: T, message?: string) {
  return { success: true, message: message ?? 'OK', data };
}

export function fail(message: string, errors?: unknown) {
  return { success: false, message, errors: errors ?? null };
}
