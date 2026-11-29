"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import BirthDetailsFields, { type BirthDetails } from "@/components/BirthDetailsFields";
import type { ChartData } from "@/types/chart";

// The trip planner's input: the birth details of up to five of her people (a bestie, a partner or the
// whole group chat). Each chart is worked out by the same public /api/calculate the free chart uses and
// is never stored on the server; the details are remembered on this device only, so the planner is
// still filled in next visit. The old single-bestie save (szn_place_bestie) is carried over.

const KEY = "szn_place_crew";
const OLD_KEY = "szn_place_bestie";
const MAX = 5;
type Saved = BirthDetails & { name: string };
export type CrewMember = { chart: ChartData; name: string };

const inputStyle = {
  width: "100%", padding: "12px 14px", border: "2px solid #1a1a1a", borderRadius: 14, fontSize: 16,
  fontWeight: 700, background: "#fff", color: "#1a1a1a", outline: "none",
} as const;
const labelStyle = {
  fontSize: 11, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1a1a1a",
  marginBottom: 8, display: "block",
} as const;
const EMPTY: BirthDetails = { dateOfBirth: "", birthTime: "", birthTimeApproximate: false, location: null };

async function chartOf(n: string, d: BirthDetails): Promise<ChartData> {
  const res = await fetch("/api/calculate", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: n || "bestie", dateOfBirth: d.dateOfBirth, birthTime: d.birthTime || "12:00", birthTimeApproximate: d.birthTimeApproximate || !d.birthTime, location: d.location }),
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "That chart didn't calculate");
  return res.json();
}

export default function BestieForm({ onCrew }: { onCrew: (crew: CrewMember[]) => void }) {
  const [saved, setSaved] = useState<Saved[]>([]);
  const [charts, setCharts] = useState<(ChartData | null)[]>([]);
  const [name, setName] = useState("");
  const [details, setDetails] = useState<BirthDetails>(EMPTY);
  const [adding, setAdding] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const onCrewRef = useRef(onCrew);
  useEffect(() => { onCrewRef.current = onCrew; });

  function publish(s: Saved[], c: (ChartData | null)[]) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
    onCrewRef.current(s.map((p, i) => ({ chart: c[i], name: p.name })).filter((x): x is CrewMember => !!x.chart));
  }

  // Bring back everyone saved on this device (and the old single bestie, if that is all there is).
  useEffect(() => {
    let list: Saved[] = [];
    try {
      list = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (!Array.isArray(list) || !list.length) {
        const one = JSON.parse(localStorage.getItem(OLD_KEY) || "null");
        list = one && one.dateOfBirth && one.location ? [one] : [];
      }
    } catch { list = []; }
    list = list.filter((p) => p && p.dateOfBirth && p.location).slice(0, MAX);
    if (!list.length) return;
    setSaved(list); setAdding(false); setBusy(true);
    Promise.all(list.map((p) => chartOf(p.name, p).catch(() => null))).then((c) => {
      setCharts(c); setBusy(false); publish(list, c);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function add(e: FormEvent) {
    e.preventDefault();
    if (!details.dateOfBirth || !details.location) { setError("Add their birth date and the place they were born."); return; }
    setError(null); setBusy(true);
    try {
      const n = name.trim();
      const chart = await chartOf(n, details);
      const s = [...saved, { ...details, name: n }].slice(0, MAX), c = [...charts, chart].slice(0, MAX);
      setSaved(s); setCharts(c); publish(s, c);
      setName(""); setDetails(EMPTY); setAdding(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "That chart didn't calculate");
    } finally { setBusy(false); }
  }

  function remove(i: number) {
    const s = saved.filter((_, j) => j !== i), c = charts.filter((_, j) => j !== i);
    setSaved(s); setCharts(c); publish(s, c);
    if (!s.length) setAdding(true);
  }

  const people = saved.length ? (
    <div className="bform" style={{ display: "grid", gap: 10, marginBottom: adding ? 12 : 0 }}>
      <b style={{ fontFamily: "var(--poppins)", fontWeight: 800, fontSize: 16 }}>
        {saved.length > 1 ? "your group trip 💞" : `planning with ${saved[0].name || "your bestie"} 💞`}
      </b>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {saved.map((p, i) => (
          <span key={`${p.name}-${i}`} className="region" style={{ display: "inline-flex", alignItems: "center", gap: 8, cursor: "default" }}>
            {p.name || `bestie ${i + 1}`}{charts[i] === null && !busy ? " ⚠️" : ""}
            <button type="button" aria-label={`remove ${p.name || "this person"}`} onClick={() => remove(i)} style={{ border: 0, background: "none", fontWeight: 800, cursor: "pointer", padding: 0, color: "#1a1a1a" }}>×</button>
          </span>
        ))}
      </div>
      {!adding && saved.length < MAX && (
        <button type="button" className="btn" style={{ justifySelf: "start" }} onClick={() => setAdding(true)}>+ add someone else</button>
      )}
      {saved.length >= MAX && <p style={{ margin: 0, fontSize: 13, fontWeight: 700 }}>That&apos;s a full group of five plus you, gorgeous crew.</p>}
    </div>
  ) : null;

  return (
    <>
      {people}
      {adding && (
        <form className="bform" onSubmit={add}>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle} htmlFor="bestie-name">their first name</label>
            <input id="bestie-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="your bestie or your partner" style={inputStyle} autoComplete="off" />
          </div>
          <div style={{ display: "grid", gap: 16 }}>
            <BirthDetailsFields value={details} onChange={(p) => setDetails((d) => ({ ...d, ...p }))} labelStyle={labelStyle} inputStyle={inputStyle} noteColor="#1a1a1a" />
          </div>
          {error && <p className="err">{error}</p>}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
            <button className="btn" type="submit" disabled={busy}>
              {busy ? "finding your places…" : saved.length ? "add them to the trip" : "find our places"}
            </button>
            {saved.length > 0 && <button type="button" className="region" onClick={() => { setAdding(false); setError(null); }}>cancel</button>}
          </div>
        </form>
      )}
    </>
  );
}
