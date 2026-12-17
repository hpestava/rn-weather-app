// Fake fetch for API tests: the tests never go to the real network.
// Kept outside __tests__/, because Jest runs every file there as a test file.

export const fetchMock = jest.fn();

// Call once at the top of a test file.
export function setUpFakeFetch(): void {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    fetchMock.mockReset();
    globalThis.fetch = fetchMock;
  });

  afterAll(() => {
    globalThis.fetch = originalFetch;
  });
}

// Only the parts of a fetch Response that our code reads.
export function fakeResponse(status: number, readBody: () => Promise<unknown>): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: readBody,
  } as Response;
}
