import { useState } from "react";
import { faNum } from "@/lib/format";

type Props = {
  min: number;
  max: number;
  ceiling: number;
  onMinChange: (value: number) => void;
  onMaxChange: (value: number) => void;
};

/** Shared dual-thumb price control for catalog and curated product pages. */
export function PriceRangeFilter({ min, max, ceiling, onMinChange, onMaxChange }: Props) {
  const [activeThumb, setActiveThumb] = useState<"min" | "max">("max");
  const safeCeiling = Math.max(1, ceiling);
  const low = Math.max(0, Math.min(min, max));
  const high = Math.max(low, Math.min(max, safeCeiling));
  const step = Math.max(1, Math.round(safeCeiling / 500));
  return <div className="space-y-3">
    <div className="grid grid-cols-2 gap-2">
      <label className="block text-[11px] text-[#777]">از <span className="mt-1 flex items-center gap-1 rounded-lg border border-[#e4e4e8] bg-white px-2">
        <input aria-label="حداقل قیمت" type="number" min="0" max={high} value={low || ""} onChange={e => onMinChange(Math.max(0, Math.min(Number(e.target.value) || 0, high)))} className="h-9 w-full min-w-0 border-0 bg-transparent p-0 text-left text-xs font-bold text-black outline-none" placeholder="۰"/><small>تومان</small>
      </span></label>
      <label className="block text-[11px] text-[#777]">تا <span className="mt-1 flex items-center gap-1 rounded-lg border border-[#e4e4e8] bg-white px-2">
        <input aria-label="حداکثر قیمت" type="number" min={low} max={safeCeiling} value={high} onChange={e => onMaxChange(Math.max(low, Math.min(Number(e.target.value) || 0, safeCeiling)))} className="h-9 w-full min-w-0 border-0 bg-transparent p-0 text-left text-xs font-extrabold text-black outline-none"/><small>تومان</small>
      </span></label>
    </div>
    <div className="price-range-wrap" dir="rtl">
      <div className="price-range-track"/>
      <div className="price-range-fill" style={{ right: `${low / safeCeiling * 100}%`, left: `${100 - high / safeCeiling * 100}%` }}/>
      <input aria-label="حداقل قیمت" type="range" min="0" max={safeCeiling} step={step} value={low} onPointerDown={() => setActiveThumb("min")} onFocus={() => setActiveThumb("min")} style={{ zIndex: activeThumb === "min" ? 3 : 2 }} onChange={e => onMinChange(Math.min(Number(e.target.value), high))}/>
      <input aria-label="حداکثر قیمت" type="range" min="0" max={safeCeiling} step={step} value={high} onPointerDown={() => setActiveThumb("max")} onFocus={() => setActiveThumb("max")} style={{ zIndex: activeThumb === "max" ? 3 : 2 }} onChange={e => onMaxChange(Math.max(Number(e.target.value), low))}/>
    </div>
    <div className="flex justify-between text-[10px] text-[#777]"><span>ارزان‌ترین</span><span>{faNum(safeCeiling)} تومان · گران‌ترین</span></div>
  </div>;
}
