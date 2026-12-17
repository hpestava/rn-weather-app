// Shared by the Open-Meteo APIs (forecast and geocoding): both send errors the same way.

type ErrorResponse = {
  error: true;
  reason: string;
};

// Loads JSON from Open-Meteo. On an error throws "<what> failed: <reason>".
export async function fetchOpenMeteo<T>(url: string, what: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    const reason = await readErrorReason(response);
    throw new Error(`${what} failed: ${reason}`);
  }
  return (await response.json()) as T;
}

// Open-Meteo sends errors as { "error": true, "reason": "..." }.
async function readErrorReason(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as ErrorResponse;
    return body.reason;
  } catch {
    return `HTTP ${response.status}`;
  }
}
