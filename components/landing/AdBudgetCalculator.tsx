"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Ban, PackageX, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const DAYS_PER_MONTH = 30;
const MIN_STOCK_DAYS = 7;
const MIN_DAILY_BUDGET = 10_000;

type Values = {
  price: number;
  hpp: number;
  targetProfit: number;
  stock: number;
  organicPerDay: number;
  monthlyBudget: number;
};

const DEFAULTS: Values = {
  price: 20_000,
  hpp: 9_200,
  targetProfit: 5_000,
  stock: 120,
  organicPerDay: 6,
  monthlyBudget: 1_500_000,
};

const rupiah = (n: number) => `Rp${Math.round(n).toLocaleString("id-ID")}`;
const number = (n: number) => Math.round(n).toLocaleString("id-ID");

// Same rules the agent applies before it proposes a campaign.
function calculate(v: Values) {
  const margin = v.price - v.hpp;
  const maxCpa = margin - v.targetProfit;
  const stockDays = v.organicPerDay > 0 ? v.stock / v.organicPerDay : Infinity;

  if (maxCpa <= 0) {
    return { status: "blocked" as const, margin, maxCpa, stockDays };
  }

  const capPerDay = v.monthlyBudget / DAYS_PER_MONTH;
  const adSalesStockAllows = Math.max(0, v.stock / MIN_STOCK_DAYS - v.organicPerDay);
  const budgetStockAllows = adSalesStockAllows * maxCpa;
  const dailyBudget =
    Math.floor(Math.min(capPerDay, budgetStockAllows) / 1000) * 1000;

  if (dailyBudget < MIN_DAILY_BUDGET) {
    return { status: "restock" as const, margin, maxCpa, stockDays };
  }

  const adSalesPerDay = dailyBudget / maxCpa;
  return {
    status: "ok" as const,
    margin,
    maxCpa,
    stockDays: v.stock / (v.organicPerDay + adSalesPerDay),
    dailyBudget,
    adSalesPerDay,
    profitPerDay: adSalesPerDay * v.targetProfit,
  };
}

function MoneyField({
  label,
  hint,
  value,
  onChange,
  prefix,
  suffix,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
}) {
  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} className="font-semibold">
        {label}
      </Label>
      <div className="flex items-center rounded-[4px] border border-input bg-white focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30">
        {prefix && (
          <span className="pl-4 text-base text-muted-foreground">{prefix}</span>
        )}
        <Input
          id={id}
          inputMode="numeric"
          value={value ? number(value) : ""}
          onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, "")) || 0)}
          className="border-0 bg-transparent focus-visible:ring-0"
        />
        {suffix && (
          <span className="pr-4 text-sm text-muted-foreground">{suffix}</span>
        )}
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function ResultRow({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{value}</p>
      {note && <p className="mt-1 text-xs italic text-muted-foreground">{note}</p>}
    </div>
  );
}

export default function AdBudgetCalculator() {
  const [values, setValues] = useState<Values>(DEFAULTS);
  const set = (key: keyof Values) => (value: number) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const result = calculate(values);

  return (
    <section id="kalkulator" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="rounded-md bg-[#F6EBCE]/50 px-5 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="max-w-3xl">
          <p data-aos="fade-up" className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Sebelum Beriklan
          </p>
          <h2 data-aos="fade-up" data-aos-delay="100" className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Berapa budget iklan yang aman untuk produk Anda?
          </h2>
          <p data-aos="fade-up" data-aos-delay="200" className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
            Isi angka produk Anda di bawah.{" "}
            <span className="font-semibold text-foreground">
              Hitungan ini yang dipakai agen Marketify sebelum mengusulkan iklan
            </span>
            , dan iklan tetap baru tayang setelah Anda setujui.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-aos="fade-up" data-aos-delay="100" className="grid content-start gap-5 sm:grid-cols-2">
            <MoneyField label="Harga jual per produk" prefix="Rp" value={values.price} onChange={set("price")} />
            <MoneyField
              label="HPP per produk"
              prefix="Rp"
              value={values.hpp}
              onChange={set("hpp")}
              hint="Di aplikasi, dihitung otomatis dari resep."
            />
            <MoneyField
              label="Target laba bersih per produk"
              prefix="Rp"
              value={values.targetProfit}
              onChange={set("targetProfit")}
            />
            <MoneyField
              label="Budget iklan maksimal per bulan"
              prefix="Rp"
              value={values.monthlyBudget}
              onChange={set("monthlyBudget")}
            />
            <MoneyField label="Stok tersedia" suffix="unit" value={values.stock} onChange={set("stock")} />
            <MoneyField
              label="Penjualan rata-rata tanpa iklan"
              suffix="unit/hari"
              value={values.organicPerDay}
              onChange={set("organicPerDay")}
            />
          </div>

          <div data-aos="fade-up" data-aos-delay="250" className="flex flex-col gap-6">
            <h3 className="text-xl font-semibold">Hasil hitungan</h3>

            <div className="grid gap-6 sm:grid-cols-2">
              <ResultRow label="Margin per produk" value={rupiah(result.margin)} />
              <ResultRow
                label="Batas biaya iklan per penjualan"
                value={result.maxCpa > 0 ? rupiah(result.maxCpa) : "Rp0"}
                note="Margin dikurangi target laba."
              />
              {result.status === "ok" && (
                <>
                  <ResultRow
                    label="Tambahan penjualan dari iklan"
                    value={`±${number(result.adSalesPerDay)}/hari`}
                    note="Skenario terburuk: biaya per penjualan = batasnya."
                  />
                  <ResultRow
                    label="Stok cukup untuk"
                    value={`${number(result.stockDays)} hari`}
                    note={`Minimal ${MIN_STOCK_DAYS} hari sebelum agen mau beriklan.`}
                  />
                </>
              )}
            </div>

            <div className="border-t border-primary/15 pt-6">
              {result.status === "ok" && (
                <>
                  <p className="text-lg font-semibold text-emerald-700">
                    Budget iklan aman per hari
                  </p>
                  <p className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">
                    {rupiah(result.dailyBudget)}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Laba tambahan minimal {rupiah(result.profitPerDay)}/hari ·
                    total {rupiah(result.dailyBudget * DAYS_PER_MONTH)}/bulan
                  </p>
                </>
              )}
              {result.status === "blocked" && (
                <>
                  <p className="text-lg font-semibold text-red-700">Jangan diiklankan dulu</p>
                  <p className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">Rp0</p>
                </>
              )}
              {result.status === "restock" && (
                <>
                  <p className="text-lg font-semibold text-amber-700">Restock dulu</p>
                  <p className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">Rp0</p>
                </>
              )}
            </div>

            <div
              className={cn(
                "flex items-start gap-3 rounded-md border p-4 text-sm leading-6",
                result.status === "ok" && "border-emerald-200 bg-emerald-50 text-emerald-900",
                result.status === "blocked" && "border-red-200 bg-red-50 text-red-900",
                result.status === "restock" && "border-amber-200 bg-amber-50 text-amber-900",
              )}
            >
              {result.status === "ok" && (
                <>
                  <ShieldCheck className="mt-0.5 size-5 shrink-0" />
                  <p>
                    Agen akan mengusulkan kampanye{" "}
                    <span className="font-semibold">{rupiah(result.dailyBudget)}/hari</span>{" "}
                    ke Kotak Persetujuan. Tidak ada uang keluar sebelum Anda menekan
                    &ldquo;Setujui&rdquo;.
                  </p>
                </>
              )}
              {result.status === "blocked" && (
                <>
                  <Ban className="mt-0.5 size-5 shrink-0" />
                  <p>
                    Setiap penjualan dari iklan akan mengurangi target laba Anda. Agen{" "}
                    <span className="font-semibold">tidak akan mengusulkan iklan</span>{" "}
                    untuk produk ini sampai harga jual atau HPP diperbaiki.
                  </p>
                </>
              )}
              {result.status === "restock" && (
                <>
                  <PackageX className="mt-0.5 size-5 shrink-0" />
                  <p>
                    Stok {number(values.stock)} unit tidak cukup untuk tambahan
                    penjualan dari iklan selama {MIN_STOCK_DAYS} hari. Agen akan
                    mengusulkan <span className="font-semibold">pembelian bahan baku</span>{" "}
                    dulu, karena iklan untuk barang yang habis hanya membuang uang.
                  </p>
                </>
              )}
            </div>

            <Button
              size="lg"
              className="self-start"
              nativeButton={false}
              render={<Link href="/signup" />}
            >
              Hitung untuk semua produk saya
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
