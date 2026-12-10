"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

export interface PanPreset {
  id: string;
  label: string;
  shape: "round" | "rect" | "bundt" | "muffin";
  areaSqIn: number;
  depthIn: number;
  volumeCups: number;
}

export const PAN_PRESETS: PanPreset[] = [
  { id: "6-round", label: '6" Round (2" deep)', shape: "round", areaSqIn: 28.27, depthIn: 2, volumeCups: 4 },
  { id: "7-round", label: '7" Round (2" deep)', shape: "round", areaSqIn: 38.48, depthIn: 2, volumeCups: 5.5 },
  { id: "8-round", label: '8" Round (2" deep)', shape: "round", areaSqIn: 50.27, depthIn: 2, volumeCups: 6.5 },
  { id: "9-round", label: '9" Round (2" deep)', shape: "round", areaSqIn: 63.62, depthIn: 2, volumeCups: 8.5 },
  { id: "10-round", label: '10" Round (2" deep)', shape: "round", areaSqIn: 78.54, depthIn: 2, volumeCups: 11 },
  { id: "8x8-square", label: '8x8" Square (2" deep)', shape: "rect", areaSqIn: 64, depthIn: 2, volumeCups: 8 },
  { id: "9x9-square", label: '9x9" Square (2" deep)', shape: "rect", areaSqIn: 81, depthIn: 2, volumeCups: 10 },
  { id: "9x13-rect", label: '9x13" Rectangular (2" deep)', shape: "rect", areaSqIn: 117, depthIn: 2, volumeCups: 15 },
  { id: "11x7-rect", label: '11x7" Rectangular (2" deep)', shape: "rect", areaSqIn: 77, depthIn: 2, volumeCups: 10 },
  { id: "85x45-loaf", label: '8.5x4.5" Loaf (2.5" deep)', shape: "rect", areaSqIn: 38.25, depthIn: 2.5, volumeCups: 6 },
  { id: "9x5-loaf", label: '9x5" Loaf (3" deep)', shape: "rect", areaSqIn: 45, depthIn: 3, volumeCups: 8 },
  { id: "9-springform", label: '9" Springform (2.75" deep)', shape: "round", areaSqIn: 63.62, depthIn: 2.75, volumeCups: 11 },
  { id: "10-bundt", label: '10" Bundt (10–12 cup)', shape: "bundt", areaSqIn: 66, depthIn: 3.5, volumeCups: 11 },
  { id: "12-muffin", label: "12-Cup Standard Muffin Tin", shape: "muffin", areaSqIn: 48, depthIn: 1.5, volumeCups: 5.5 },
  { id: "9-pie", label: '9" Standard Pie Plate (1.25" deep)', shape: "round", areaSqIn: 56, depthIn: 1.25, volumeCups: 4.5 },
];

type MaterialType = "aluminum" | "glass" | "silicone" | "dark-nonstick" | "aluminized-steel";

const MATERIAL_INFO: Record<
  MaterialType,
  { label: string; tempDelta: string; timeNote: string; badge: string }
> = {
  aluminum: {
    label: "Light Anodized Aluminum",
    tempDelta: "Standard recipe temp (0°F)",
    timeNote: "Fast, even heat transfer with crisp edges and minimal over-browning.",
    badge: "Baseline",
  },
  "aluminized-steel": {
    label: "Aluminized Steel",
    tempDelta: "Standard recipe temp (0°F)",
    timeNote: "Sturdy heat retention; check 2–3 minutes early for thin batters.",
    badge: "Durable",
  },
  glass: {
    label: "Borosilicate Glass",
    tempDelta: "Lower oven by 25°F (15°C)",
    timeNote: "Glass holds radiant heat longer; reduce temp to avoid dark edges.",
    badge: "-25°F",
  },
  "dark-nonstick": {
    label: "Dark Coated Nonstick",
    tempDelta: "Lower oven by 25°F (15°C)",
    timeNote: "Dark surfaces absorb radiant heat faster; pull 3–5 minutes early.",
    badge: "-25°F",
  },
  silicone: {
    label: "Food-Grade Silicone",
    tempDelta: "Standard temp, +3 to +5 min",
    timeNote: "Insulates edges; place on a metal baking sheet for support & browning.",
    badge: "Insulating",
  },
};

export default function PanSwapCalculator({ compact = false }: { compact?: boolean }) {
  const [sourceId, setSourceId] = useState("9-round");
  const [sourceQty, setSourceQty] = useState(1);
  const [targetId, setTargetId] = useState("9x13-rect");
  const [targetQty, setTargetQty] = useState(1);
  const [material, setMaterial] = useState<MaterialType>("aluminum");
  const [mode, setMode] = useState<"same-height" | "keep-batter">("same-height");

  const result = useMemo(() => {
    const src = PAN_PRESETS.find((p) => p.id === sourceId) || PAN_PRESETS[3];
    const tgt = PAN_PRESETS.find((p) => p.id === targetId) || PAN_PRESETS[7];

    const srcTotalArea = src.areaSqIn * sourceQty;
    const tgtTotalArea = tgt.areaSqIn * targetQty;
    const areaRatio = tgtTotalArea / srcTotalArea;

    const srcTotalVol = src.volumeCups * sourceQty;
    const tgtTotalVol = tgt.volumeCups * targetQty;
    const volRatio = tgtTotalVol / srcTotalVol;

    const scaleFactor = mode === "same-height" ? areaRatio : 1;
    const relativeBatterHeight = mode === "same-height" ? 100 : (srcTotalArea / tgtTotalArea) * 100;

    let bakeTimeAdvice = "Bake time should stay within ±2 minutes of your original recipe.";
    if (relativeBatterHeight < 78) {
      bakeTimeAdvice = "Batter will be thinner (~25%+ shallower). Start checking 8–12 minutes early.";
    } else if (relativeBatterHeight < 92) {
      bakeTimeAdvice = "Batter will be slightly shallower. Check 4–7 minutes earlier than listed.";
    } else if (relativeBatterHeight > 120) {
      bakeTimeAdvice = "Batter will be noticeably deeper. Add 8–15 minutes and tent with foil if tops brown.";
    } else if (relativeBatterHeight > 108) {
      bakeTimeAdvice = "Batter will be slightly deeper. Plan for 3–6 extra minutes in the oven.";
    }

    const overflowRisk =
      mode === "keep-batter" && srcTotalVol > tgtTotalVol * 1.05
        ? "High overflow risk: target pan volume is smaller than your original batter."
        : mode === "same-height" && tgt.depthIn < src.depthIn * 0.75
        ? "Shallow pan alert: fill no more than 2/3 full to avoid spillover."
        : null;

    return {
      src,
      tgt,
      srcTotalArea: srcTotalArea.toFixed(1),
      tgtTotalArea: tgtTotalArea.toFixed(1),
      srcTotalVol: srcTotalVol.toFixed(1),
      tgtTotalVol: tgtTotalVol.toFixed(1),
      scaleFactor: scaleFactor.toFixed(2),
      scalePercent: Math.round(scaleFactor * 100),
      relativeBatterHeight: Math.round(relativeBatterHeight),
      bakeTimeAdvice,
      overflowRisk,
      matInfo: MATERIAL_INFO[material],
    };
  }, [sourceId, sourceQty, targetId, targetQty, material, mode]);

  const applyQuickPreset = (src: string, sq: number, tgt: string, tq: number) => {
    setSourceId(src);
    setSourceQty(sq);
    setTargetId(tgt);
    setTargetQty(tq);
  };

  return (
    <div className="rounded-3xl border border-white/15 bg-[#fffdfb] p-5 text-[#1e1612] shadow-2xl sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5d8ca] pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9e3f1d]">
            Instant Pan Geometry &amp; Depth Engine
          </span>
          <h2 className="font-display text-xl font-extrabold sm:text-2xl">
            BakePanSwap Converter
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => applyQuickPreset("9-round", 1, "9x13-rect", 1)}
            className="rounded-full border border-[#e5d8ca] bg-[#fcf8f3] px-3 py-1 text-xs font-semibold text-[#1e1612] hover:border-[#c85a32] hover:text-[#9e3f1d]"
          >
            9&quot; Round → 9x13&quot;
          </button>
          <button
            type="button"
            onClick={() => applyQuickPreset("9-round", 1, "6-round", 2)}
            className="rounded-full border border-[#e5d8ca] bg-[#fcf8f3] px-3 py-1 text-xs font-semibold text-[#1e1612] hover:border-[#c85a32] hover:text-[#9e3f1d]"
          >
            9&quot; Round → Two 6&quot;
          </button>
          <button
            type="button"
            onClick={() => applyQuickPreset("8x8-square", 1, "9-round", 1)}
            className="rounded-full border border-[#e5d8ca] bg-[#fcf8f3] px-3 py-1 text-xs font-semibold text-[#1e1612] hover:border-[#c85a32] hover:text-[#9e3f1d]"
          >
            8x8&quot; → 9&quot; Round
          </button>
        </div>
      </div>

      <div className={`mt-5 grid gap-4 ${compact ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>
        <div className="rounded-2xl border border-[#e5d8ca] bg-[#fcf8f3] p-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#66584f]">
            1. Recipe&apos;s Original Pan
          </label>
          <select
            value={sourceId}
            onChange={(e) => setSourceId(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#d6c3b0] bg-white px-3 py-2.5 text-sm font-semibold text-[#1e1612]"
          >
            {PAN_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <div className="mt-3 flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#66584f]">Quantity:</span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setSourceQty(q)}
                  className={`h-7 w-8 rounded-lg text-xs font-bold transition ${
                    sourceQty === q
                      ? "bg-[#c85a32] text-white"
                      : "border border-[#d6c3b0] bg-white text-[#1e1612]"
                  }`}
                >
                  {q}x
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#e5d8ca] bg-[#fcf8f3] p-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#66584f]">
            2. Pan You Want to Use
          </label>
          <select
            value={targetId}
            onChange={(e) => setTargetId(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#d6c3b0] bg-white px-3 py-2.5 text-sm font-semibold text-[#1e1612]"
          >
            {PAN_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <div className="mt-3 flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#66584f]">Quantity:</span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setTargetQty(q)}
                  className={`h-7 w-8 rounded-lg text-xs font-bold transition ${
                    targetQty === q
                      ? "bg-[#c85a32] text-white"
                      : "border border-[#d6c3b0] bg-white text-[#1e1612]"
                  }`}
                >
                  {q}x
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={`rounded-2xl border border-[#e5d8ca] bg-[#fcf8f3] p-4 ${compact ? "md:col-span-2" : ""}`}>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#66584f]">
            3. Target Pan Material &amp; Goal
          </label>
          <select
            value={material}
            onChange={(e) => setMaterial(e.target.value as MaterialType)}
            className="mt-2 w-full rounded-xl border border-[#d6c3b0] bg-white px-3 py-2.5 text-sm font-semibold text-[#1e1612]"
          >
            {Object.entries(MATERIAL_INFO).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label} ({v.badge})
              </option>
            ))}
          </select>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setMode("same-height")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                mode === "same-height"
                  ? "bg-[#1e1612] text-white"
                  : "border border-[#d6c3b0] bg-white text-[#66584f]"
              }`}
            >
              Match Batter Height
            </button>
            <button
              type="button"
              onClick={() => setMode("keep-batter")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                mode === "keep-batter"
                  ? "bg-[#1e1612] text-white"
                  : "border border-[#d6c3b0] bg-white text-[#66584f]"
              }`}
            >
              Keep 1x Recipe
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 rounded-2xl bg-[#1e1612] p-4 text-white sm:grid-cols-4 sm:p-5">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-white/60">Ingredient Multiplier</p>
          <p className="font-display text-2xl font-extrabold text-[#f3be6d]">
            {result.scaleFactor}x{" "}
            <span className="text-sm font-semibold text-white/80">({result.scalePercent}%)</span>
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-white/60">Surface Area</p>
          <p className="font-display text-lg font-bold">
            {result.srcTotalArea} → {result.tgtTotalArea} sq in
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-white/60">Est. Batter Height</p>
          <p className="font-display text-lg font-bold">
            {result.relativeBatterHeight}% of original
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-white/60">Oven Temp Rule</p>
          <p className="font-display text-sm font-bold text-[#9de0b8]">
            {result.matInfo.tempDelta}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 text-xs text-[#66584f] sm:flex-row sm:items-center sm:justify-between">
        <p>
          <strong className="text-[#1e1612]">Bake timing:</strong> {result.bakeTimeAdvice}{" "}
          {result.matInfo.timeNote}
        </p>
        <Link
          href="/material-comparisons/"
          className="shrink-0 font-bold text-[#9e3f1d] underline decoration-[#c85a32]/40 underline-offset-4 hover:text-[#c85a32]"
        >
          Compare Pan Materials →
        </Link>
      </div>

      {result.overflowRisk && (
        <p className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900">
          Warning: {result.overflowRisk}
        </p>
      )}
    </div>
  );
}
