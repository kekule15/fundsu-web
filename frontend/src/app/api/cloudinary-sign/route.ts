import { createHash } from "crypto";
import { NextResponse } from "next/server";

const ALLOWED_FOLDERS = new Set(["fundsu/profiles", "fundsu/campaigns"]);

// Signs a Cloudinary upload server-side so the API secret never reaches
// the browser. Client uploads the file directly to Cloudinary.
export async function POST(req: Request) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json({ error: "Cloudinary is not configured on the server." }, { status: 500 });
  }
  const body = await req.json().catch(() => ({}));
  const folder = typeof body?.folder === "string" ? body.folder : "";
  if (!ALLOWED_FOLDERS.has(folder)) {
    return NextResponse.json({ error: "Invalid upload folder." }, { status: 400 });
  }
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = createHash("sha1")
    .update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`)
    .digest("hex");
  return NextResponse.json({ cloudName, apiKey, timestamp, folder, signature });
}
