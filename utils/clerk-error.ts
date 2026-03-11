interface ClerkError {
  errors?: Array<{
    message?: string;
    longMessage?: string;
  }>;
}

export function getClerkErrorMessage(
  err: unknown,
  fallback: string = "Something went wrong"
): string {
  const clerkErr = err as ClerkError;
  const firstError = clerkErr?.errors?.[0];
  return firstError?.longMessage || firstError?.message || fallback;
}
