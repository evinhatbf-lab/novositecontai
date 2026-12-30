import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const allowedOrigins = new Set([
  "https://evinhatbf-lab.github.io",
  "https://agenciacontai.site",
  "https://www.agenciacontai.site",
  "http://localhost:5173",
]);

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  const corsOrigin = allowedOrigins.has(origin) ? origin : "https://evinhatbf-lab.github.io";
  const headers = {
    "Access-Control-Allow-Origin": corsOrigin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers });
  try {
    const raw = await req.text();
    if (raw.length > 20000) return Response.json({ error: "Payload too large" }, { status: 413, headers });
    const data = JSON.parse(raw);
    if (typeof data.website === "string" && data.website.trim()) return Response.json({ ok: true }, { headers });
    const nome = String(data.nome ?? "").trim().slice(0, 120);
    const empresa = String(data.empresa ?? "").trim().slice(0, 160);
    const whatsapp = String(data.whatsapp ?? "").trim().slice(0, 30);
    const area = String(data.area ?? "").trim().slice(0, 120);
    const desafio = String(data.desafio ?? "").trim().slice(0, 300);
    const recomendacao = String(data.recomendacao ?? "").trim().slice(0, 160);
    const recomendacao_slug = String(data.recomendacao_slug ?? "").trim().slice(0, 100);
    const complementares = Array.isArray(data.complementares) ? data.complementares.slice(0, 2).map((v: unknown) => String(v).slice(0, 160)) : [];
    if (!nome || !empresa || !whatsapp || !area || !desafio || !recomendacao || !recomendacao_slug || data.aceite !== true) {
      return Response.json({ error: "Preencha os campos obrigatórios e autorize o contato." }, { status: 400, headers });
    }
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceKey) return Response.json({ error: "Serviço temporariamente indisponível." }, { status: 500, headers });
    const saved = await fetch(supabaseUrl + "/rest/v1/diagnostic_submissions", {
      method: "POST",
      headers: { apikey: serviceKey, Authorization: "Bearer " + serviceKey, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ nome, empresa, whatsapp, email: null, respostas: { area, desafio, recomendacao, recomendacao_slug, complementares, origem: "Diagnóstico guiado do site Contaí" } }),
    });
    if (!saved.ok) {
      const detail = await saved.text();
      console.error("Database insert failed", saved.status, detail.slice(0, 300));
      return Response.json({ error: "Não foi possível registrar o diagnóstico." }, { status: 500, headers });
    }
    return Response.json({ ok: true }, { headers });
  } catch (_error) {
    return Response.json({ error: "Requisição inválida." }, { status: 400, headers });
  }
});
