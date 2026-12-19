export function GET(request: Request) {
  const { search } = new URL(request.url);
  return new Response(null, {
    status: 301,
    headers: { Location: `/resources${search}` },
  });
}
