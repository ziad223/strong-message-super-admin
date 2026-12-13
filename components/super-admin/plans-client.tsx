"use client";

import { useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  Edit3,
  Plus,
  RotateCcw,
  Tag,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import {
  type PlatformPlan,
  resetPlatformConfig,
  usePlatformConfig,
} from "@/lib/platform-config";
import { PrecisionInput, PrecisionTextarea, StatusBadge, ToggleSwitch } from "@/components/ui/custom-fields";

export function PlansClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const isAr = locale === "ar";
  const { plans } = dict.superAdmin;
  const [config, updateConfig] = usePlatformConfig();

  const [editingPlan, setEditingPlan] = useState<PlatformPlan | null>(null);
  const [featuresText, setFeaturesText] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState("20");
  const [savedToast, setSavedToast] = useState(false);

  const unit = isAr ? "ر.س" : "SAR";

  const openEditor = (plan: PlatformPlan) => {
    setEditingPlan({ ...plan });
    setFeaturesText((isAr ? plan.featuresAr : plan.featuresEn).join("\n"));
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlan) return;
    const lines = featuresText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const updatedPlan: PlatformPlan = {
      ...editingPlan,
      ...(isAr ? { featuresAr: lines } : { featuresEn: lines }),
    };

    const nextPlans = config.plans.map((p) => {
      if (p.id === updatedPlan.id) return updatedPlan;
      return updatedPlan.featured ? { ...p, featured: false } : p;
    });

    updateConfig({ ...config, plans: nextPlans });
    setEditingPlan(null);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    updateConfig({
      ...config,
      coupons: [
        {
          id: `cp-${Date.now()}`,
          code: couponCode.trim().toUpperCase(),
          discountPct: Math.min(80, Math.max(5, Number(couponDiscount) || 10)),
          active: true,
          uses: 0,
        },
        ...config.coupons,
      ],
    });
    setCouponCode("");
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2600);
  };

  const toggleCoupon = (id: string) => {
    updateConfig({
      ...config,
      coupons: config.coupons.map((c) =>
        c.id === id ? { ...c, active: !c.active } : c
      ),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-950">{plans.title}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {isAr
              ? "أي تعديل تحفظه هنا ينعكس مباشرة على باقات الموقع العام بالريال السعودي (وجاهز لربط API)."
              : "Any plan changes saved here sync directly to the public website in SAR (API-ready schema)."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            const reset = resetPlatformConfig();
            updateConfig(reset);
            setSavedToast(true);
            setTimeout(() => setSavedToast(false), 2500);
          }}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{isAr ? "استعادة الافتراضي" : "Reset Defaults"}</span>
        </button>
      </div>

      {savedToast && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>
            {isAr
              ? "تم نشر التعديلات وتحديث باقات الموقع بالريال السعودي فوراً"
              : "Published! Website pricing updated in SAR immediately"}
          </span>
        </div>
      )}

      {/* Live Website Plans Grid */}
      <div className="grid gap-5 md:grid-cols-3">
        {config.plans.map((plan) => (
          <div
            key={plan.id}
            className={`flex flex-col justify-between rounded-3xl border bg-white p-6 shadow-xs transition ${
              plan.featured ? "border-emerald-500 ring-2 ring-emerald-500/15" : "border-slate-200/90"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-extrabold text-slate-950">
                  {isAr ? plan.nameAr : plan.nameEn}
                </span>
                <StatusBadge tone={plan.active ? "emerald" : "slate"}>
                  {plan.active ? dict.common.status.active : dict.common.status.draft}
                </StatusBadge>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-mono text-3xl font-extrabold text-emerald-700">
                  {plan.monthlySar.toLocaleString("en-US")} {unit}
                </span>
                <span className="text-xs text-slate-400">
                  / {isAr ? "شهري" : "mo"} ({plan.annualSar.toLocaleString("en-US")} {unit}{" "}
                  {isAr ? "سنوي" : "yr"})
                </span>
              </div>

              <p className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
                {isAr ? plan.quotaAr : plan.quotaEn}
              </p>

              {plan.featured && (
                <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                  <CreditCard className="h-3 w-3" />
                  {isAr ? "الباقة المميزة في الموقع" : "Featured on Website"}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => openEditor(plan)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              <Edit3 className="h-3.5 w-3.5 text-emerald-400" />
              <span>{isAr ? "تعديل السعر والمميزات" : "Edit Price & Features"}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Markup, VAT & Coupons */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-6">
          <h2 className="text-base font-extrabold text-slate-950">
            {isAr ? "سياسات الفوترة والضريبة (SAR)" : "Billing, Markup & VAT Rules (SAR)"}
          </h2>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">{plans.markupLabel}</span>
              <span className="font-mono font-bold text-amber-600">
                +{config.marketingMarkupPct}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={35}
              value={config.marketingMarkupPct}
              onChange={(e) =>
                updateConfig({ ...config, marketingMarkupPct: Number(e.target.value) })
              }
              className="mt-3 h-2 w-full cursor-pointer rounded-lg bg-amber-200 accent-amber-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-[11px] font-semibold text-slate-500">
                {isAr ? "عملة المنصة المعتمدة" : "Settlement Currency"}
              </div>
              <div className="mt-1 font-mono text-base font-extrabold text-emerald-700">
                SAR (ر.س)
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-[11px] font-semibold text-slate-500">
                {isAr ? "ضريبة القيمة المضافة" : "Saudi VAT"}
              </div>
              <div className="mt-1 font-mono text-base font-extrabold text-slate-950">
                {config.vatPct}%
              </div>
            </div>
          </div>
        </div>

        {/* Promo Coupons */}
        <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
            <Tag className="h-4 w-4 text-emerald-600" />
            <span>{isAr ? "أكواد الخصم والعروض" : "Promo Coupons Manager"}</span>
          </h2>

          <form onSubmit={handleAddCoupon} className="grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <PrecisionInput
                mono
                placeholder="RAMADAN25"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
            </div>
            <div className="sm:col-span-3">
              <PrecisionInput
                type="number"
                mono
                placeholder="20"
                value={couponDiscount}
                onChange={(e) => setCouponDiscount(e.target.value)}
                trailingBadge="%"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 rounded-2xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white hover:bg-emerald-700 sm:col-span-3 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{isAr ? "إضافة" : "Add"}</span>
            </button>
          </form>

          <div className="space-y-2">
            {config.coupons.map((cp) => (
              <div
                key={cp.id}
                className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 px-4 py-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <code className="rounded-lg bg-slate-950 px-2.5 py-1 font-mono font-bold text-emerald-400">
                    {cp.code}
                  </code>
                  <span className="font-mono font-bold text-slate-800">
                    -{cp.discountPct}%
                  </span>
                  <span className="text-[11px] text-slate-400">
                    ({cp.uses} {isAr ? "استخدام" : "uses"})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleCoupon(cp.id)}
                  className="cursor-pointer"
                >
                  <StatusBadge tone={cp.active ? "emerald" : "slate"}>
                    {cp.active ? dict.common.status.active : dict.common.status.draft}
                  </StatusBadge>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Plan Modal */}
      {editingPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-[28px] border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-extrabold text-slate-950">
                {isAr ? "تعديل الباقة في الموقع" : "Edit Website Plan"} —{" "}
                <span className="text-emerald-700">
                  {isAr ? editingPlan.nameAr : editingPlan.nameEn}
                </span>
              </h2>
              <button
                type="button"
                onClick={() => setEditingPlan(null)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSavePlan} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <PrecisionInput
                  label={isAr ? "اسم الباقة (عربي)" : "Plan Name (AR)"}
                  value={editingPlan.nameAr}
                  onChange={(e) =>
                    setEditingPlan({ ...editingPlan, nameAr: e.target.value })
                  }
                />
                <PrecisionInput
                  label={isAr ? "اسم الباقة (إنجليزي)" : "Plan Name (EN)"}
                  value={editingPlan.nameEn}
                  onChange={(e) =>
                    setEditingPlan({ ...editingPlan, nameEn: e.target.value })
                  }
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <PrecisionInput
                  type="number"
                  mono
                  label={isAr ? "السعر الشهري (ر.س)" : "Monthly Price (SAR)"}
                  value={editingPlan.monthlySar}
                  onChange={(e) =>
                    setEditingPlan({
                      ...editingPlan,
                      monthlySar: Number(e.target.value) || 0,
                    })
                  }
                  trailingBadge={unit}
                />
                <PrecisionInput
                  type="number"
                  mono
                  label={isAr ? "السعر السنوي (ر.س)" : "Annual Price (SAR)"}
                  value={editingPlan.annualSar}
                  onChange={(e) =>
                    setEditingPlan({
                      ...editingPlan,
                      annualSar: Number(e.target.value) || 0,
                    })
                  }
                  trailingBadge={unit}
                />
              </div>

              <PrecisionInput
                label={isAr ? "وصف الحصة الشهرية" : "Quota Summary"}
                value={isAr ? editingPlan.quotaAr : editingPlan.quotaEn}
                onChange={(e) =>
                  setEditingPlan({
                    ...editingPlan,
                    ...(isAr
                      ? { quotaAr: e.target.value }
                      : { quotaEn: e.target.value }),
                  })
                }
              />

              <PrecisionTextarea
                rows={4}
                label={isAr ? "مميزات الباقة (سطر لكل ميزة)" : "Plan Features (1 per line)"}
                value={featuresText}
                onChange={(e) => setFeaturesText(e.target.value)}
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <ToggleSwitch
                    checked={editingPlan.featured}
                    onChange={(v) => setEditingPlan({ ...editingPlan, featured: v })}
                    label={isAr ? "الأكثر اختياراً" : "Mark Featured"}
                  />
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <ToggleSwitch
                    checked={editingPlan.active}
                    onChange={(v) => setEditingPlan({ ...editingPlan, active: v })}
                    label={isAr ? "ظاهر في الموقع" : "Visible on Site"}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingPlan(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {dict.common.actions.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  {isAr ? "حفظ ونشر للموقع" : "Save & Publish to Website"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
