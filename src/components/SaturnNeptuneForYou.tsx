"use client";

// "What it means for you": the house Saturn and Neptune are turning direct in, for her chart.
// With a saved chart it uses her real house cusps; without one she taps her rising sign and gets
// the whole-sign answer, with a nudge to the free chart for the exact one.

import { useState } from "react";
import Link from "next/link";
import { useChart } from "@/lib/use-chart";
import { houseForLongitude } from "@/lib/interpretations";
import { SN_HOUSES, RISING_SIGNS, ariesHouseFromRising, SATURN_DIRECT_LON, NEPTUNE_DIRECT_LON } from "@/lib/saturn-neptune-aries";

const pp = "var(--font-poppins), Poppins, sans-serif";
const ORD = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"];

function HouseCard({ house, planets }: { house: number; planets: string }) {
  const h = SN_HOUSES[house];
  return (
    <div style={{ background: "#fff", color: "var(--dark)", border: "var(--border)", borderRadius: 18, padding: "22px 22px 20px", boxShadow: "6px 6px 0 var(--dark)" }}>
      <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase" }}>✨ {planets} · your {ORD[house]} house</div>
      <div style={{ fontFamily: pp, fontWeight: 800, fontSize: "clamp(22px, 4vw, 30px)", lineHeight: 1.1, margin: "10px 0 10px" }}>{h.area}.</div>
      <p style={{ fontSize: 16, lineHeight: 1.6, margin: 0 }}>{h.body}</p>
      <p style={{ fontSize: 16, lineHeight: 1.6, margin: "12px 0 0", fontWeight: 700 }}>🧱 your move: {h.move}</p>
    </div>
  );
}

export default function SaturnNeptuneForYou() {
  const { chart, loading } = useChart();
  const [rising, setRising] = useState<number | null>(null);

  const cusps = chart?.houses?.length === 12 ? chart.houses.map((h) => h.longitude) : null;
  const satHouse = cusps ? houseForLongitude(SATURN_DIRECT_LON, cusps) : null;
  const nepHouse = cusps ? houseForLongitude(NEPTUNE_DIRECT_LON, cusps) : null;

  if (cusps && satHouse && nepHouse) {
    return (
      <div className="grid gap-4">
        <p style={{ fontSize: 16, lineHeight: 1.6, fontWeight: 600, margin: 0, color: "var(--dark)" }}>Read from your own birth chart.</p>
        {satHouse === nepHouse ? (
          <HouseCard house={satHouse} planets="saturn + neptune" />
        ) : (
          <>
            <HouseCard house={nepHouse} planets="neptune at 1°37' aries" />
            <HouseCard house={satHouse} planets="saturn at 7°55' aries" />
          </>
        )}
      </div>
    );
  }

  return (
    <div>
      <p style={{ fontSize: 16, lineHeight: 1.6, fontWeight: 700, margin: "0 0 14px", color: "var(--dark)" }}>
        {loading ? "Checking for your chart…" : "Tap your rising sign to see where this lands for you."}
      </p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Pick your rising sign">
        {RISING_SIGNS.map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => setRising(i)}
            aria-pressed={rising === i}
            style={{ fontFamily: pp, fontWeight: 800, fontSize: 14, padding: "9px 14px", borderRadius: 999, border: "var(--border)", cursor: "pointer", background: rising === i ? "var(--dark)" : "#fff", color: rising === i ? "#fff" : "var(--dark)" }}
          >
            {s.toLowerCase()}
          </button>
        ))}
      </div>
      {rising !== null && (
        <div style={{ marginTop: 18 }}>
          <HouseCard house={ariesHouseFromRising(rising)} planets="saturn + neptune" />
          <p style={{ fontSize: 15, lineHeight: 1.6, fontWeight: 600, margin: "16px 0 0", color: "var(--dark)" }}>
            Don&apos;t know your rising sign, or want the exact house for your birth time?{" "}
            <Link href="/chart" style={{ color: "var(--dark)", textDecoration: "underline", fontWeight: 800 }}>Get your free birth chart</Link> and this page reads it for you.
          </p>
        </div>
      )}
    </div>
  );
}
