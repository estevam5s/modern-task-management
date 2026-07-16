import { redirect } from "next/navigation";
import { createClient, createAdminClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/tfa";
export const metadata = { title: "Feedbacks — Admin" };
export const dynamic = "force-dynamic";
type F = { id:number; name:string|null; email:string|null; type:string; message:string; page:string|null; created_at:string };
const TL:Record<string,string>={sugestao:"Sugestão",elogio:"Elogio",critica:"Crítica",bug:"Problema",outro:"Outro"};
const TS:Record<string,string>={sugestao:"bg-blue-500/15 text-blue-500",elogio:"bg-emerald-500/15 text-emerald-500",critica:"bg-amber-500/15 text-amber-500",bug:"bg-red-500/15 text-red-500",outro:"bg-gray-500/15 text-gray-500"};
export default async function AdminFeedbackPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !isAdminEmail(user.email)) redirect("/");
  const { data } = await createAdminClient().from("feedback").select("*").order("created_at",{ascending:false}).limit(300);
  const items = (data ?? []) as F[];
  const counts = items.reduce<Record<string,number>>((a,f)=>{a[f.type]=(a[f.type]??0)+1;return a;},{});
  return (<div className="mx-auto max-w-5xl px-4 py-8"><h1 className="text-2xl font-bold">Feedbacks dos usuários</h1><p className="mt-1 text-sm text-muted-foreground">{items.length} mensagem(ns).</p><div className="my-6 flex flex-wrap gap-2">{(["sugestao","elogio","critica","bug"] as const).map(t=>(<span key={t} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${TS[t]}`}>{TL[t]} · {counts[t]??0}</span>))}</div>{items.length===0?(<div className="rounded-2xl border border-dashed py-16 text-center text-muted-foreground">Nenhum feedback ainda.</div>):(<div className="space-y-3">{items.map(f=>(<div key={f.id} className="rounded-xl border bg-card p-4"><div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${TS[f.type]??TS.outro}`}>{TL[f.type]??f.type}</span><span className="text-sm font-medium">{f.name||"Anônimo"}</span>{f.email&&<span className="text-xs text-muted-foreground">· {f.email}</span>}<span className="ml-auto text-xs text-muted-foreground">{new Date(f.created_at).toLocaleString("pt-BR")}</span></div><p className="mt-2 whitespace-pre-wrap text-sm">{f.message}</p></div>))}</div>)}</div>);
}
