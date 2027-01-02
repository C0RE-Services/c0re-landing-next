// Keep the invite code's exact case and leave social tracking parameters behind.
export function GET() {
  return new Response(null, {
    status: 307,
    headers: {
      Location: "https://testflight.apple.com/join/yqrGFXaV",
      "Cache-Control": "no-store",
    },
  });
}
