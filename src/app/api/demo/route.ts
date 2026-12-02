/**
 * Demo requests.
 *
 * Requests go to Formspree: set FORMSPREE_FORM_ID (the part after /f/ in the
 * form's endpoint, e.g. "xyzabcd"). Any other JSON endpoint can be used instead
 * with DEMO_WEBHOOK_URL. Until one is set, requests are refused with a clear
 * message, never a false "sent".
 */

function endpoint() {
  const id = process.env.FORMSPREE_FORM_ID?.trim();
  if (id && /^[A-Za-z0-9]+$/.test(id)) return `https://formspree.io/f/${id}`;
  return process.env.DEMO_WEBHOOK_URL?.trim() || "";
}

type DemoRequest = {
  name: string; phone: string; email?: string; organisation?: string;
  siteType?: string; cameras?: string; interests: string[]; message?: string;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

async function read(req: Request): Promise<Record<string, unknown>> {
  const type = req.headers.get("content-type") ?? "";
  if (type.includes("application/json")) return (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const fd = await req.formData();
  const o: Record<string, unknown> = {};
  for (const [k, v] of fd.entries()) {
    if (k === "interests") o.interests = [...((o.interests as string[]) ?? []), String(v)];
    else o[k] = String(v);
  }
  return o;
}

function reply(req: Request, status: number, message: string) {
  const isForm = !(req.headers.get("content-type") ?? "").includes("application/json");
  if (!isForm) return Response.json({ ok: status < 300, message }, { status });
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Drishti 1.0 · Demo request</title><body style="font-family:system-ui;background:#070C13;color:#E9F1F5;display:grid;place-items:center;min-height:100vh;margin:0"><main style="max-width:32rem;padding:2rem"><h1>${status < 300 ? "Request received" : "Request not sent"}</h1><p>${message}</p><p><a style="color:#20C8E4" href="/#demo">Back to Drishti</a></p></main></body>`;
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8" } });
}

export async function POST(req: Request) {
  const raw = await read(req);

  // honeypot: bots fill every field
  if (str(raw.website, 200)) return reply(req, 200, "Thank you.");

  const data: DemoRequest = {
    name: str(raw.name, 120),
    phone: str(raw.phone, 30),
    email: str(raw.email, 160),
    organisation: str(raw.organisation, 160),
    siteType: str(raw.siteType, 40),
    cameras: str(raw.cameras, 6),
    interests: Array.isArray(raw.interests) ? raw.interests.map((i) => str(i, 60)).filter(Boolean).slice(0, 8) : [],
    message: str(raw.message, 2000),
  };

  if (!data.name || !data.phone) return reply(req, 400, "Please add your name and phone number.");
  if (!/^[+\d][\d\s-]{6,}$/.test(data.phone)) return reply(req, 400, "Please check the phone number.");
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return reply(req, 400, "Please check the email address.");

  const hook = endpoint();
  if (!hook) {
    return reply(req, 503, "Online demo requests aren't connected yet. Please contact Roboway Technologies directly.");
  }

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        // Formspree uses _subject for the email subject and `email` as the reply-to address
        _subject: `Drishti 1.0 demo request: ${data.name}${data.organisation ? ` (${data.organisation})` : ""}`,
        ...data,
        interests: data.interests.join(", ") || "Not specified",
        source: "drishti-website",
        receivedAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return reply(req, 502, "We couldn't send your request just now. Please try again shortly.");
  }
  return reply(req, 200, "Thank you. We'll contact you to arrange your live demo.");
}
