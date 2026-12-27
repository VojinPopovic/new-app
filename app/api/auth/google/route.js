import { redirect } from "next/navigation";

export async function GET() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const nextAuthUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  const redirectUri = `${nextAuthUrl}/api/auth/google/callback`;

  if (!clientId) {
    return new Response(
      JSON.stringify({ error: "GOOGLE_CLIENT_ID is not configured" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${encodeURIComponent(clientId)}` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    `&response_type=code` +
    `&scope=openid%20email%20profile` +
    `&access_type=offline` +
    `&prompt=consent`;

  redirect(authUrl);
}
