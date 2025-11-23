export interface ErrorMeta {
  message: string;
  stack?: string;
}

export function getErrorMeta(error: unknown): ErrorMeta {
  if (error instanceof Error) {
    return { message: error.message, stack: error.stack };
  }

  if (typeof error === 'string') {
    return { message: error };
  }

  try {
    return { message: JSON.stringify(error) };
  } catch {
    return { message: 'Unknown error' };
  }
}
