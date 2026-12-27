import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import clientPromise, { getUsersCollection } from "@/lib/mongodb";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  if (error) {
    return new Response(
      JSON.stringify({ error: `Google OAuth error: ${error}` }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!code) {
    return new Response(
      JSON.stringify({ error: "No authorization code provided" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const nextAuthUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  const redirectUri = `${nextAuthUrl}/api/auth/google/callback`;

  if (!clientId || !clientSecret) {
    return new Response(
      JSON.stringify({ error: "Google OAuth is not fully configured" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    });

    const tokens = await tokenResponse.json();

    if (!tokens.access_token) {
      console.error("Token exchange failed:", tokens);
      return new Response(
        JSON.stringify({ error: "Failed to exchange code for tokens", details: tokens }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const userResponse = await fetch(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      }
    );
    const user = await userResponse.json();

    const cookieStore = await cookies();
    cookieStore.set("masinacnet_session", JSON.stringify({
      id: user.id,
      email: user.email,
      name: user.name,
      picture: user.picture,
      accessToken: tokens.access_token,
    }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    try {
      const users = await getUsersCollection();
      await users.updateOne(
        { googleId: user.id },
        {
          $setOnInsert: {
            googleId: user.id,
            email: user.email,
            name: user.name,
            picture: user.picture,
            createdAt: new Date(),
          },
          $set: {
            lastLogin: new Date(),
            email: user.email,
            name: user.name,
            picture: user.picture,
          },
        },
        { upsert: true }
      );
    } catch (dbErr) {
      console.error("Failed to save user to MongoDB:", dbErr);
    }
  } catch (err) {
    console.error("OAuth callback error:", err);
    return new Response(
      JSON.stringify({ error: "Authentication failed", details: err?.message ?? String(err) }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  redirect("/dashboard");
}
