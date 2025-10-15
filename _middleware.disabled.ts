// middleware.ts（テスト用：必ず401）
export function middleware() {
  return new Response("Auth required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Protected"' },
  });
}
export const config = { matcher: ["/(.*)"] };
