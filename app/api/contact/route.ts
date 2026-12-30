import { schema } from "../../schema";
import { live } from "../../data";
const rates = new Map<string, number>();
let until = 0;
export async function POST(req: Request) {
  const headers = req.headers;
  if (
    !headers.get("content-type")?.startsWith("application/json") ||
    headers.get("sec-fetch-site") === "cross-site"
  )
    return new Response(null, { status: 403 });
  if (Number(headers.get("content-length") || Infinity) > 20000)
    return new Response(null, { status: 413 });
  if (Date.now() > until) {
    rates.clear();
    until = Date.now() + 600000;
  }
  const key =
    (process.env.IP_HEADER && headers.get(process.env.IP_HEADER)) || "shared";
  const count = rates.get(key) || 0;
  if (count >= 5 || rates.size > 20000)
    return new Response(null, { status: 429 });
  rates.set(key, count + 1);
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new Response(null, { status: 400 });
  const url = process.env.CRM_URL;
  if (!live || !url) return Response.json({ demo: true });
  try {
    if (!url.startsWith("https://")) throw Error();
    const result = await fetch(url, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CRM_TOKEN
          ? { Authorization: "Bearer " + process.env.CRM_TOKEN }
          : {}),
      },
      body: JSON.stringify(parsed.data),
    });
    if (!result.ok) throw Error();
    return Response.json({ demo: false });
  } catch {
    return new Response(null, { status: 502 });
  }
}
