// Funzione Supabase «push»: invia le notifiche. Incollala in Edge Functions > Deploy a new function > nome: push (Verify JWT: DISATTIVATO).
// Segreti da impostare (Edge Functions > Secrets): VAPID_PUBLIC, VAPID_PRIVATE, VAPID_SUBJECT (mailto:tua@email), PUSH_SECRET.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
webpush.setVapidDetails(Deno.env.get("VAPID_SUBJECT")!, Deno.env.get("VAPID_PUBLIC")!, Deno.env.get("VAPID_PRIVATE")!);

async function send(users: string[] | null, p: { title: string; body: string; tag?: string; go?: string }) {
  let q = sb.from("push_subs").select("endpoint,p256dh,auth,user_id");
  if (users) { if (!users.length) return 0; q = q.in("user_id", users); }
  const { data } = await q;
  let n = 0;
  await Promise.all((data || []).map(async (s) => {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(p), { TTL: 86400 });
      n++;
    } catch (e) {
      const c = (e as { statusCode?: number }).statusCode;
      if (c === 404 || c === 410) await sb.from("push_subs").delete().eq("endpoint", s.endpoint);
    }
  }));
  return n;
}
const members = async (not?: string) => {
  const { data } = await sb.from("profiles").select("user_id").eq("status", "approved");
  return (data || []).map((x) => x.user_id as string).filter((u) => u !== not);
};
const name = async (u: string) => {
  const { data } = await sb.from("profiles").select("name").eq("user_id", u).maybeSingle();
  return (data && data.name) || "Un amico";
};

Deno.serve(async (req) => {
  if (req.headers.get("x-push-secret") !== Deno.env.get("PUSH_SECRET")) return new Response("no", { status: 401 });
  const b = await req.json().catch(() => ({}));
  let n = 0;
  try {
    if (b.type === "trade_new" || b.type === "trade_upd") {
      const { data: t } = await sb.from("trades").select("from_user,to_user,status").eq("id", b.id).maybeSingle();
      if (t) {
        if (b.type === "trade_new" && t.status === "pending") n = await send([t.to_user], { title: "Proposta di scambio", body: (await name(t.from_user)) + " ti ha proposto uno scambio", tag: "tr" + b.id, go: "tr" });
        else if (t.status === "accepted") n = await send([t.from_user], { title: "Scambio accettato!", body: (await name(t.to_user)) + " ha accettato il tuo scambio: apri l'app e premi Concludi", tag: "tr" + b.id, go: "tr" });
        else if (t.status === "declined") n = await send([t.from_user], { title: "Scambio rifiutato", body: (await name(t.to_user)) + " ha rifiutato la tua proposta", tag: "tr" + b.id, go: "tr" });
      }
    } else if (b.type === "join_req") {
      const { data: a } = await sb.from("profiles").select("user_id").eq("is_admin", true).eq("status", "approved");
      n = await send((a || []).map((x) => x.user_id), { title: "Nuova richiesta", body: (await name(b.user)) + " vuole entrare nella community", tag: "jr" + b.user, go: "tr" });
    } else if (b.type === "approved") {
      n = await send([b.user], { title: "Richiesta accettata", body: "Benvenuto!", tag: "ap" + b.user });
    } else if (b.type === "spin_new") {
      n = await send(await members(b.user), { title: "Spin Roller!", body: (await name(b.user)) + " ha avviato una partita: entra subito!", tag: "sp" + b.id, go: "sp:" + b.id });
    } else if (b.type === "spin_end") {
      const { data: en } = await sb.from("spin_entries").select("user_id").eq("game_id", b.id);
      const ids = Array.from(new Set((en || []).map((x) => x.user_id as string)));
      n = await send(ids, b.status === "void"
        ? { title: "Spin Roller!", body: "Partita annullata: servivano almeno 3 giocatori", tag: "se" + b.id, go: "sp:" + b.id }
        : { title: "Spin Roller! concluso", body: "La ruota ha deciso: apri l'app per scoprire chi ha vinto", tag: "se" + b.id, go: "sp:" + b.id });
    } else if (b.type === "tc_new") {
      /* Sfida a squadre lanciata: avvisa l'amico sfidato (sfida mirata) oppure tutta la community (sfida aperta) */
      const { data: c } = await sb.from("team_challenges").select("a_uid,mode,to_uid").eq("id", b.id).maybeSingle();
      if (c) {
        const nm = await name(c.a_uid);
        n = c.mode === "dm" && c.to_uid
          ? await send([c.to_uid], { title: "Sfida a squadre", body: nm + " ti ha sfidato: hai 24 ore per rispondere", tag: "tc" + b.id, go: "tc:" + b.id })
          : await send(await members(c.a_uid), { title: "Sfida a squadre", body: nm + " cerca uno sfidante: accetta la sfida!", tag: "tc" + b.id, go: "tc:" + b.id });
      }
    } else if (b.type === "tc_vote") {
      /* Sfida accettata: avvisa chi l'ha lanciata e apre la votazione alla community */
      const { data: c } = await sb.from("team_challenges").select("a_uid,b_uid").eq("id", b.id).maybeSingle();
      if (c && c.b_uid) {
        const na = await name(c.a_uid), nb = await name(c.b_uid);
        n = await send([c.a_uid], { title: "Sfida accettata!", body: nb + " ha accettato la tua sfida: la votazione è aperta", tag: "tc" + b.id, go: "tc:" + b.id });
        n += await send((await members()).filter((u) => u !== c.a_uid && u !== c.b_uid), { title: "Votazione aperta", body: na + " vs " + nb + ": vota entro 10 ore", tag: "tv" + b.id, go: "tc:" + b.id });
      }
    } else if (b.type === "tc_end") {
      /* Sfida conclusa o annullata: avvisa chi partecipava e chi ha votato */
      const { data: c } = await sb.from("team_challenges").select("a_uid,b_uid,to_uid,st,why").eq("id", b.id).maybeSingle();
      if (c && c.st === b.status) {
        const { data: vt } = await sb.from("team_votes").select("voter").eq("cid", b.id);
        const voters = (vt || []).map((x) => x.voter as string);
        const par = [c.a_uid, c.b_uid].filter(Boolean) as string[];
        const go = "tc:" + b.id, tag = "te" + b.id;
        if (c.st === "done") n = await send([...new Set([...par, ...voters])], { title: "Sfida a squadre conclusa", body: "Apri l'app per vedere chi ha vinto", tag, go });
        else if (c.why === "novote") n = await send(par, { title: "Sfida annullata", body: "Nessuno ha votato: la sfida è stata annullata", tag, go });
        else if (c.why === "exp") n = await send([c.a_uid], { title: "Sfida annullata", body: "Nessuno ha accettato in tempo", tag, go });
        else if (c.why === "dec") n = await send([c.a_uid], { title: "Sfida rifiutata", body: (c.to_uid ? await name(c.to_uid) : "L'amico") + " ha rifiutato la tua sfida", tag, go });
      }
    } else if (b.type === "mention") {
      /* @Nome in chat: avvisa chi è taggato (come WhatsApp: arriva sempre). Il nome più lungo vince, niente doppioni, mai l'autore. */
      const { data: m } = await sb.from("chat_msgs").select("user_id,name,body").eq("id", b.id).maybeSingle();
      if (m && m.body && m.body.includes("@")) {
        const { data: ps } = await sb.from("profiles").select("user_id,name").eq("status", "approved");
        const low = m.body.toLowerCase();
        const hit = new Set<string>();
        for (const p of (ps || []).sort((x, y) => (y.name || "").length - (x.name || "").length)) {
          if (!p.name || p.user_id === m.user_id) continue;
          const tag = "@" + p.name.toLowerCase();
          let i = low.indexOf(tag);
          while (i >= 0) {
            const before = i === 0 ? " " : low[i - 1], after = low[i + tag.length] || " ";
            if (!/\w/.test(before) && !/\w/.test(after)) { hit.add(p.user_id); break; }
            i = low.indexOf(tag, i + 1);
          }
        }
        if (hit.size) n = await send([...hit], { title: (m.name || "Un amico") + " ti ha taggato", body: m.body.trim().slice(0, 120), tag: "mn" + b.id, go: "ch" });
      }
    } else if (b.type === "market") {
      /* NON ancora attivo: da pubblicare insieme al lancio del mercatino (cron: ogni ora; invia solo sabato alle 9 ora italiana) */
      const w = new Date().toLocaleString("en-GB", { timeZone: "Europe/Rome", weekday: "short", hour: "2-digit", hour12: false });
      if (w.startsWith("Sat") && w.endsWith("09")) n = await send(await members(), { title: "Mercatino aperto!", body: "Oggi è sabato: passa al mercatino per le carte della settimana", tag: "mkt", go: "mk" });
    } else if (b.type === "midnight") {
      const h = new Date().toLocaleString("en-GB", { timeZone: "Europe/Rome", hour: "2-digit", hour12: false });
      if (h === "12") n = await send(await members(), { title: "Nuove bustine!", body: "Hai nuove bustine da aprire", tag: "noon" });
    }
  } catch (e) { return new Response(String(e), { status: 500 }); }
  return new Response(JSON.stringify({ sent: n }), { headers: { "Content-Type": "application/json" } });
});
