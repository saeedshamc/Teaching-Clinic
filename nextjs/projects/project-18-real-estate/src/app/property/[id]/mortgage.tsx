"use client";

import { useState } from "react";

export function MortgageCalc({ price }: { price: number }) {
  const [down, setDown] = useState(20);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(20); // درصد سالانه

  const principal = price * (1 - down / 100);
  const r = rate / 100 / 12;
  const n = years * 12;
  const monthly = r > 0 ? (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : principal / n;
  const total = monthly * n;

  return (
    <div className="calc-card">
      <h3>ماشین‌حساب وام</h3>
      <label>پیش‌پرداخت: {down}٪</label>
      <input type="range" min="0" max="70" value={down} onChange={(e) => setDown(Number(e.target.value))} />
      <label>مدت: {years} سال</label>
      <input type="range" min="1" max="30" value={years} onChange={(e) => setYears(Number(e.target.value))} />
      <label>نرخ سود: {rate}٪</label>
      <input type="range" min="5" max="40" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
      <div className="calc-result">
        <div><span>قسط ماهانه</span><strong>{Math.round(monthly).toLocaleString()} تومان</strong></div>
        <div><span>مجموع بازپرداخت</span><strong>{Math.round(total).toLocaleString()} تومان</strong></div>
      </div>
    </div>
  );
}
