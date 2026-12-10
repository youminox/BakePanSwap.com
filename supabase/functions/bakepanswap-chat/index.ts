import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const AMAZON_TAG_US = "bakepanswap-20";
const AMAZON_TAG_ES = "bakepanswap-21";

function buildSearchUrl(query: string, region: "US" | "ES"): string {
  const q = encodeURIComponent(query);
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

const PRODUCT_PICKS: Record<
  string,
  { id: string; badge: string; title: string; subtitle: string; queryUS: string; queryES: string }
> = {
  "9-inch-aluminum": {
    id: "9-inch-aluminum",
    badge: "Top 9\" Round",
    title: "Fat Daddio's 9x2-Inch Anodized Aluminum Round Cake Pan",
    subtitle: "Even heat transfer and straight sides for reliable batter height.",
    queryUS: "Fat Daddios 9 inch round cake pan anodized aluminum",
    queryES: "molde redondo 23cm aluminio anodizado pastel",
  },
  "9x13-steel": {
    id: "9x13-steel",
    badge: "Top 9x13 Rectangular",
    title: "USA Pan 9x13-Inch Aluminized Steel Rectangular Cake Pan",
    subtitle: "Warp-resistant aluminized steel with corrugated airflow.",
    queryUS: "USA Pan 9x13 rectangular cake pan aluminized steel",
    queryES: "molde rectangular 33x23 cm acero aluminizado horno",
  },
  "pyrex-glass": {
    id: "pyrex-glass",
    badge: "Top Borosilicate Glass",
    title: "Pyrex Basics 3-Quart (9x13) Clear Glass Baking Dish",
    subtitle: "Easy visual browning check; remember to lower oven temp by 25°F.",
    queryUS: "Pyrex Basics 3 quart 9x13 glass baking dish",
    queryES: "Pyrex fuente rectangular vidrio 3 litros horno",
  },
  "6-inch-portion-set": {
    id: "6-inch-portion-set",
    badge: "Small-Portion Split",
    title: "6-Inch Anodized Aluminum Two-Pan Small-Batch Cake Set",
    subtitle: "Split a 9-inch cake recipe into two 6-inch mini cakes cleanly.",
    queryUS: "6 inch round cake pan set of 2 anodized aluminum",
    queryES: "moldes redondos 15cm aluminio set 2",
  },
  "digital-scale": {
    id: "digital-scale",
    badge: "Exact Scaling",
    title: "OXO Good Grips 0.1g Precision Digital Baking Scale",
    subtitle: "Scale flour, sugar, and eggs by weight for 0.62x or 1.84x swaps.",
    queryUS: "precision digital kitchen baking scale grams",
    queryES: "bascula cocina digital precision reposteria gramos",
  },
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function estimateCostUsd(model: string, pt: number, ct: number): number {
  if (model.includes("mini")) {
    return Number(((pt * 0.15 + ct * 0.6) / 1_000_000).toFixed(6));
  }
  return Number(((pt * 2.5 + ct * 10) / 1_000_000).toFixed(6));
}

const SYSTEM_PROMPT = `You are the BakePanSwap.com AI Baking Pan Assistant (100% English).
Help home bakers convert recipes between pan sizes and shapes while preserving batter height and adjusting bake time/temperature for aluminum, glass, and silicone.

Key geometry & baking rules:
- 9" Round = 63.6 sq in; 8" Round = 50.3 sq in; Two 6" Rounds = 56.5 sq in; 8x8" Square = 64 sq in; 9x9" Square = 81 sq in; 9x13" Rectangular = 117 sq in; 9x5" Loaf = 45 sq in.
- Multiplier = Target Surface Area / Source Surface Area.
- Aluminum = baseline temp; Borosilicate Glass / Dark Nonstick = lower oven 25°F (15°C); Silicone = standard temp + 3–5 min on a metal sheet pan.

Respond strictly as valid JSON:
{
  "reply": "Clear, concise English answer with exact multiplier, batter height note, and oven timing tip.",
  "recommended_pick_ids": ["9x13-steel", "digital-scale"],
  "suggested_options": ["Convert 9-inch round to two 6-inch pans", "Aluminum vs glass vs silicone baking rules", "How to scale eggs by weight"]
}
Only use pick IDs from: 9-inch-aluminum, 9x13-steel, pyrex-glass, 6-inch-portion-set, digital-scale.`;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const mode = body.mode || "chat";
    const region: "US" | "ES" = body.region === "ES" ? "ES" : "US";

    const { data: configRow } = await supabase
      .from("bakepanswap_chat_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    const config = configRow || {
      is_enabled: true,
      ai_model: "gpt-4o-mini",
      temperature: 0.35,
      max_messages_per_session: 30,
      welcome_message:
        "Hi! I am the BakePanSwap.com Baking Pan Assistant (mini model). Tell me your recipe's pan size and the pan you want to use, and I will calculate your ingredient multiplier and oven adjustments.",
      custom_instructions: "",
    };

    if (mode === "config" || req.method === "GET") {
      return json({
        is_enabled: config.is_enabled,
        welcome_message: config.welcome_message,
        ai_model: config.ai_model || "gpt-4o-mini",
        max_messages_per_session: config.max_messages_per_session,
      });
    }

    if (!config.is_enabled) {
      return json({
        reply: "Our AI assistant is briefly offline. Use our free Pan Swap Calculator on the homepage!",
        recommended_products: [],
        suggested_options: ["Convert 9-inch round to 9x13"],
        disabled: true,
      });
    }

    const userMessage = String(body.message || "").trim();
    const visitorId = String(body.visitor_id || "anon").slice(0, 100);
    const pageUrl = String(body.page_url || "/").slice(0, 300);
    const history = Array.isArray(body.history) ? body.history.slice(-10) : [];
    let sessionId: string | null = body.session_id || null;

    if (!userMessage) return json({ error: "Message is required" }, 400);

    const modelToUse = config.ai_model || "gpt-4o-mini";

    if (!sessionId) {
      const { data: created } = await supabase
        .from("bakepanswap_chat_sessions")
        .insert({
          visitor_id: visitorId,
          domain: "bakepanswap.com",
          page_url: pageUrl,
          user_agent: req.headers.get("user-agent") || "",
          first_user_message: userMessage.slice(0, 500),
          last_user_message: userMessage.slice(0, 500),
          messages_count: 1,
          model_used: modelToUse,
        })
        .select("id")
        .single();
      sessionId = created?.id || null;
    } else {
      const { data: existing } = await supabase
        .from("bakepanswap_chat_sessions")
        .select("messages_count")
        .eq("id", sessionId)
        .maybeSingle();
      await supabase
        .from("bakepanswap_chat_sessions")
        .update({
          last_user_message: userMessage.slice(0, 500),
          messages_count: (existing?.messages_count || 0) + 1,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    if (sessionId) {
      await supabase.from("bakepanswap_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: userMessage,
        model: modelToUse,
      });
    }

    const messagesForOpenAI = [
      {
        role: "system",
        content: config.custom_instructions
          ? `${SYSTEM_PROMPT}\n\nAdditional instructions:\n${config.custom_instructions}`
          : SYSTEM_PROMPT,
      },
      ...history.map((m: { role?: string; content?: string }) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: String(m.content || "").slice(0, 1500),
      })),
      { role: "user", content: userMessage.slice(0, 1500) },
    ];

    const oaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: modelToUse,
        temperature: Number(config.temperature ?? 0.35),
        response_format: { type: "json_object" },
        messages: messagesForOpenAI,
      }),
    });

    const oaiData = await oaiRes.json();
    const rawContent = oaiData?.choices?.[0]?.message?.content || "{}";
    let parsed: { reply?: string; recommended_pick_ids?: string[]; suggested_options?: string[] } = {};
    try {
      parsed = JSON.parse(rawContent);
    } catch {
      parsed = { reply: rawContent, recommended_pick_ids: [], suggested_options: [] };
    }

    const reply =
      parsed.reply ||
      "A 9-inch round pan (63.6 sq in) converts to a 9x13-inch rectangular pan (117 sq in) with a 1.84x ingredient multiplier to keep the same batter depth. Let me know what recipe you are adapting!";

    const pickIds = Array.isArray(parsed.recommended_pick_ids) ? parsed.recommended_pick_ids.slice(0, 2) : [];
    const recommendedProducts = pickIds
      .map((id) => PRODUCT_PICKS[id])
      .filter(Boolean)
      .map((p) => ({
        id: p.id,
        badge: p.badge,
        title: p.title,
        subtitle: p.subtitle,
        amazonUrl: buildSearchUrl(region === "ES" ? p.queryES : p.queryUS, region),
      }));

    const suggestedOptions = Array.isArray(parsed.suggested_options)
      ? parsed.suggested_options.slice(0, 3)
      : ["Convert 9-inch round to two 6-inch pans", "Aluminum vs glass baking temp"];

    const pt = oaiData?.usage?.prompt_tokens || 0;
    const ct = oaiData?.usage?.completion_tokens || 0;
    const tt = oaiData?.usage?.total_tokens || pt + ct;
    const costUsd = estimateCostUsd(modelToUse, pt, ct);

    if (sessionId) {
      await supabase.from("bakepanswap_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: reply,
        recommended_articles: recommendedProducts,
        suggested_options: suggestedOptions,
        model: modelToUse,
        prompt_tokens: pt,
        completion_tokens: ct,
        total_tokens: tt,
        cost_usd: costUsd,
      });

      const { data: sess } = await supabase
        .from("bakepanswap_chat_sessions")
        .select("prompt_tokens, completion_tokens, total_tokens, estimated_cost_usd, messages_count")
        .eq("id", sessionId)
        .maybeSingle();

      if (sess) {
        await supabase
          .from("bakepanswap_chat_sessions")
          .update({
            messages_count: (sess.messages_count || 0) + 1,
            prompt_tokens: (sess.prompt_tokens || 0) + pt,
            completion_tokens: (sess.completion_tokens || 0) + ct,
            total_tokens: (sess.total_tokens || 0) + tt,
            estimated_cost_usd: Number(sess.estimated_cost_usd || 0) + costUsd,
            last_message_at: new Date().toISOString(),
          })
          .eq("id", sessionId);
      }
    }

    return json({
      session_id: sessionId,
      reply,
      recommended_products: recommendedProducts,
      suggested_options: suggestedOptions,
      model: modelToUse,
    });
  } catch (e) {
    return json(
      {
        error: (e as Error).message,
        reply: "Sorry, I hit a temporary hiccup. Please try asking again in a moment!",
        recommended_products: [],
        suggested_options: [],
      },
      500
    );
  }
});
