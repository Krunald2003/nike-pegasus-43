"use client";
import { useState } from "react";
import stock from "../Pegasus Size and Stock Snapshot, 8 December 2026.json";

const sizes = [...stock].sort((a, b) => a.display_order - b.display_order);
const { product_name, colorway, price } = sizes[0];

// Placeholder drawings; swap for real photos (e.g. next/image with fill) inside the same fixed box.
const slides = ["#f5f5f5", "#ececec", "#e9f7c2"];

function Shoe() {
  return (
    <svg viewBox="0 0 200 100" className="w-4/5" role="img" aria-label={`${product_name} photo`}>
      <path d="M10 70 Q20 40 60 42 L95 30 Q120 25 135 45 Q170 50 190 65 L190 78 L10 80 Z" fill="#111" />
      <path d="M10 78 L190 76 L188 86 L14 88 Z" fill="#fff" stroke="#111" />
      <path d="M70 60 Q110 40 160 58" stroke="#d7ff3a" strokeWidth="5" fill="none" />
    </svg>
  );
}

export default function Page() {
  const [picked, setPicked] = useState(null);
  const [slide, setSlide] = useState(0);
  const [saved, setSaved] = useState(false);
  const [msg, setMsg] = useState("");

  const addToCart = () => setMsg(picked ? `Added size ${picked} to cart ✓` : "Please select a size first.");

  return (
    <main className="mx-auto w-full max-w-[375px] pb-28">
      {/* 1. Photo: fixed 300x300 box, so nothing below moves while it loads */}
      <div
        data-testid="main-photo"
        className="mx-auto mt-4 flex h-[300px] w-[300px] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
        onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / 300))}
      >
        {slides.map((bg) => (
          <div key={bg} className="grid h-[300px] w-[300px] shrink-0 snap-center place-items-center" style={{ background: bg }}>
            <Shoe />
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-1.5 py-2.5" aria-hidden>
        {slides.map((bg, i) => (
          <span key={bg} className={`h-1.5 rounded-full ${i === slide ? "w-4 bg-neutral-900" : "w-1.5 bg-neutral-300"}`} />
        ))}
      </div>

      {/* 2. Name + price + colorway (shown once, above sizes) */}
      <section className="border-b border-neutral-200 px-4 py-5">
        <p className="text-xs font-semibold text-orange-700">Launches 10 Dec 2026</p>
        <h1 className="text-2xl font-semibold">{product_name}</h1>
        <p className="mt-1 text-neutral-500">Men&apos;s Road Running Shoes · {colorway}</p>
        <p data-testid="price" className="mt-2 h-7 text-xl leading-7 font-semibold">${price}</p>
      </section>

      {/* 3. Sizes */}
      <section className="border-b border-neutral-200 px-4 py-5">
        <h2 className="mb-4 text-lg font-semibold">
          Select Size <span className="text-sm font-normal text-neutral-500">(US M / W)</span>
        </h2>
        <div data-testid="size-grid" className="grid grid-cols-3 gap-x-2 gap-y-4">
          {sizes.map((s) => {
            const soldOut = s.stock_status === "sold_out";
            const on = picked === s.size_label;
            return (
              <button
                key={s.sku}
                data-testid={soldOut ? "size-button-sold-out" : "size-button"}
                disabled={soldOut}
                aria-pressed={on}
                aria-label={soldOut ? `${s.size_label}, sold out, restock in 5 days` : s.size_label}
                onClick={() => { setPicked(s.size_label); setMsg(""); }}
                className={`relative min-h-12 rounded-full border px-1 text-sm ${
                  soldOut
                    ? "cursor-not-allowed border-neutral-200 bg-neutral-100 text-neutral-400 line-through"
                    : on ? "border-2 border-neutral-900" : "border-neutral-200 bg-white"
                }`}
              >
                {s.size_label}
                {s.stock_status === "low_stock" && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-orange-50 px-1.5 py-0.5 text-[10px] font-semibold text-orange-700 no-underline">
                    Only a few left
                  </span>
                )}
                {soldOut && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#d7ff3a] px-1.5 py-0.5 text-[10px] font-semibold text-neutral-900 no-underline">
                    Restock in 5 days
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-3 min-h-5 text-sm text-neutral-500" aria-live="polite">{msg || (picked && `Size ${picked} selected`)}</p>
      </section>

      {/* 4. Tech copy */}
      <section className="border-b border-neutral-200 px-4 py-5">
        <h2 className="mb-3 text-lg font-semibold">Description</h2>
        <p className="leading-relaxed text-neutral-700">
          Your everyday workhorse, now lighter. A responsive foam midsole and a breathable engineered mesh upper keep every mile feeling smooth.
        </p>
        <ul className="mt-2 list-disc pl-5 leading-loose">
          <li>Responsive foam cushioning</li>
          <li>Engineered mesh upper</li>
          <li>Waffle-inspired rubber outsole</li>
          <li>Style: {sizes[0].style_code}</li>
        </ul>
      </section>

      {/* 5. Reviews (placeholder content) */}
      <section className="border-b border-neutral-200 px-4 py-5">
        <h2 className="mb-1 text-lg font-semibold">Reviews (128) ★★★★★ 4.7</h2>
        {[
          ["★★★★★", "Best daily trainer I've owned", "Comfortable out of the box, no hot spots on a 20k.", "Runner_Ana · Nov 2026"],
          ["★★★★☆", "Fits true to size", "Bouncier than the last version. Slightly narrow toe box.", "MileHigh · Nov 2026"],
        ].map(([stars, title, body, who]) => (
          <div key={title} className="border-t border-neutral-200 py-3.5">
            <p>{stars}</p>
            <p className="my-1 font-semibold">{title}</p>
            <p>{body}</p>
            <p className="text-sm text-neutral-500">{who}</p>
          </div>
        ))}
      </section>

      {/* 6. Related products */}
      <section className="px-4 py-5">
        <h2 className="mb-3 text-lg font-semibold">Complete Your Run</h2>
        <div className="flex snap-x gap-3 overflow-x-auto">
          {[["🧴", "Running Water Bottle", 25], ["🧢", "Running Cap", 30], ["🎽", "Head Sweatband", 12], ["🧦", "Running Socks", 18]].map(([icon, name, p]) => (
            <div key={name} className="w-[60%] shrink-0 snap-start">
              <div className="grid aspect-square place-items-center rounded bg-neutral-100 text-5xl">{icon}</div>
              <p className="mt-2 text-sm">{name}</p>
              <p className="text-sm text-neutral-500">${p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Sticky CTA */}
      <div className="fixed bottom-0 left-1/2 flex w-full max-w-[375px] -translate-x-1/2 gap-2 border-t border-neutral-200 bg-white px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))]">
        <button onClick={addToCart} className="min-h-14 flex-1 rounded-full bg-neutral-900 font-semibold text-white active:bg-neutral-700">
          Add to Cart
        </button>
        <button
          onClick={() => setSaved(!saved)}
          aria-pressed={saved}
          aria-label="Save to favourites"
          className={`min-h-14 w-14 rounded-full border border-neutral-300 text-2xl ${saved ? "text-red-600" : ""}`}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>
    </main>
  );
}
