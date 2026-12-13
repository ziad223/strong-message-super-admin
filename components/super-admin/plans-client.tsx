"use client";

import { useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  Edit3,
  Layers,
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
import {
  PrecisionInput,
  StatusBadge,
  ToggleSwitch,
} from "@/components/ui/custom-fields";
import {
  type SelectOption,
  SmartRelationalSelect,
} from "@/components/ui/custom-select";

export function PlansClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const isAr = locale === "ar";
  const { plans } = dict.superAdmin;
  const [config, updateConfig] = usePlatformConfig();

  const [editingPlan, setEditingPlan] = useState<PlatformPlan | null>(null);
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([]);
  const [linkedCouponByPlan, setLinkedCouponByPlan] = useState<Record<string, string>>({
    starter: "cp-1",
    growth: "cp-1",
    enterprise: "cp-2",
  });
  const [linkedConnectorsByPlan, setLinkedConnectorsByPlan] = useState<Record<string, string[]>>({
    starter: ["salla", "zid"],
    growth: ["salla", "zid", "shopify", "aramex"],
    enterprise: ["salla", "zid", "shopify", "aramex", "moyasar"],
  });

  // Searchable relational catalogs
  const [featureCatalog, setFeatureCatalog] = useState<SelectOption[]>([
    {
      value: isAr ? "صندوق وارد مشترك لـ 3 موظفين" : "Shared team inbox for 3 agents",
      label: isAr ? "صندوق وارد مشترك لـ 3 موظفين" : "Shared team inbox for 3 agents",
      badge: "Inbox",
    },
    {
      value: isAr ? "ربط رقم واتساب واحد رسمي" : "1 Official Meta-connected WhatsApp number",
      label: isAr ? "ربط رقم واتساب واحد رسمي" : "1 Official Meta-connected WhatsApp number",
      badge: "WABA",
    },
    {
      value: isAr ? "15 قالب رسالة معتمد من ميتا" : "15 Meta-approved message templates",
      label: isAr ? "15 قالب رسالة معتمد من ميتا" : "15 Meta-approved message templates",
      badge: "Templates",
    },
    {
      value: isAr ? "ربط مباشر مع سلة وزد وشوبيفاي" : "Native Salla, Zid & Shopify sync",
      label: isAr ? "ربط مباشر مع سلة وزد وشوبيفاي" : "Native Salla, Zid & Shopify sync",
      badge: "Commerce",
    },
    {
      value: isAr ? "موظفون حتى 15 عضواً مع توزيع ذكي" : "Up to 15 agents with smart routing",
      label: isAr ? "موظفون حتى 15 عضواً مع توزيع ذكي" : "Up to 15 agents with smart routing",
      badge: "Routing",
    },
    {
      value: isAr ? "منشئ الشات بوت المرئي بدون برمجة" : "No-code visual chatbot flow builder",
      label: isAr ? "منشئ الشات بوت المرئي بدون برمجة" : "No-code visual chatbot flow builder",
      badge: "Flows",
    },
    {
      value: isAr ? "حملات بث غير محدودة وتحليلات قراءة" : "Unlimited broadcast campaigns & read analytics",
      label: isAr ? "حملات بث غير محدودة وتحليلات قراءة" : "Unlimited broadcast campaigns & read analytics",
      badge: "Broadcast",
    },
    {
      value: isAr ? "بوابة REST API و Webhooks بتشفير HMAC" : "REST API gateway & HMAC signed webhooks",
      label: isAr ? "بوابة REST API و Webhooks بتشفير HMAC" : "REST API gateway & HMAC signed webhooks",
      badge: "API",
    },
  ]);

  const [connectorCatalog, setConnectorCatalog] = useState<SelectOption[]>([
    { value: "salla", label: isAr ? "سلة (Salla)" : "Salla", badge: "KSA" },
    { value: "zid", label: isAr ? "زد (Zid)" : "Zid", badge: "KSA" },
    { value: "shopify", label: "Shopify Plus", badge: "Global" },
    { value: "aramex", label: "Aramex Shipping", badge: "Logistics" },
    { value: "moyasar", label: "Moyasar Pay", badge: "SAR" },
  ]);

  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState("20");
  const [savedToast, setSavedToast] = useState(false);

  const unit = isAr ? "ر.س" : "SAR";

  const couponOptions: SelectOption[] = config.coupons.map((cp) => ({
    value: cp.id,
    label: cp.code,
    badge: `-${cp.discountPct}%`,
    description: `${cp.uses} ${isAr ? "استخدام" : "uses"} • ${cp.active ? (isAr ? "نشط" : "Active") : (isAr ? "مسودة" : "Draft")}`,
  }));

  const openEditor = (plan: PlatformPlan) => {
    setEditingPlan({ ...plan });
    const existingFeatures = isAr ? plan.featuresAr : plan.featuresEn;
    // Ensure all existing plan features exist in the catalog so they appear cleanly selected
    setFeatureCatalog((prev) => {
      const next = [...prev];
      for (const f of existingFeatures) {
        if (!next.some((o) => o.value === f)) {
          next.push({ value: f, label: f, badge: "Feature" });
        }
      }
      return next;
    });
    setSelectedFeatureIds(existingFeatures);
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlan) return;

    const updatedPlan: PlatformPlan = {
      ...editingPlan,
      ...(isAr ? { featuresAr: selectedFeatureIds } : { featuresEn: selectedFeatureIds }),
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
              ? "أي تعديل تحفظه هنا ينعكس مباشرة على باقات الموقع العام بالريال السعودي مع ربط السجلات."
              : "Any plan changes saved here sync directly to the public website in SAR with relational linking."}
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
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {config.plans.map((plan) => {
          const linkedCoupon = config.coupons.find(
            (c) => c.id === linkedCouponByPlan[plan.id]
          );
          const linkedConnectors = linkedConnectorsByPlan[plan.id] ?? [];

          return (
            <div
              key={plan.id}
              className={`flex min-w-0 flex-col justify-between rounded-3xl border bg-white p-4 shadow-xs transition sm:p-6 ${
                plan.featured
                  ? "border-emerald-500 ring-2 ring-emerald-500/15"
                  : "border-slate-200/90"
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

                <div className="mt-4 flex flex-wrap items-baseline gap-2">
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

                {/* Relational Records Linked Summary */}
                <div className="mt-3 space-y-1.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-[11px]">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">
                      {isAr ? "الكوبون المرتبط:" : "Linked Coupon:"}
                    </span>
                    <span className="font-mono font-bold text-emerald-700">
                      {linkedCoupon ? `${linkedCoupon.code} (-${linkedCoupon.discountPct}%)` : "—"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">
                      {isAr ? "بوابات الربط:" : "Connectors:"}
                    </span>
                    <span className="truncate font-mono font-bold text-slate-800">
                      {linkedConnectors.length} ({linkedConnectors.slice(0, 3).join(", ")})
                    </span>
                  </div>
                </div>

                {plan.featured && (
                  <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900">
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
                <span>{isAr ? "تعديل السعر والسجلات المرتبطة" : "Edit Plan & Linked Records"}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Markup, VAT & Coupons */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-5 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-6">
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
        <div className="min-w-0 space-y-4 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
            <Tag className="h-4 w-4 text-emerald-600" />
            <span>{isAr ? "أكواد الخصم والعروض" : "Promo Coupons Manager"}</span>
          </h2>

          <form onSubmit={handleAddCoupon} className="grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="min-w-0 sm:col-span-6">
              <PrecisionInput
                mono
                placeholder="RAMADAN25"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
            </div>
            <div className="min-w-0 sm:col-span-3">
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
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/60 px-4 py-3 text-xs"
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

      {/* Edit Plan Modal with Smart Searchable Relational Fields & Quick-Add */}
      {editingPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-950">
                  {isAr ? "تعديل الباقة في الموقع" : "Edit Website Plan"} —{" "}
                  <span className="text-emerald-700">
                    {isAr ? editingPlan.nameAr : editingPlan.nameEn}
                  </span>
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {isAr
                    ? "ابحث واختر من السجلات المرتبطة أو أضف سجلاً جديداً فوراً بدون مغادرة النافذة."
                    : "Search and link related records or quick-add new ones inline without leaving."}
                </p>
              </div>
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

              {/* Smart Relational Field 1: Linked Feature Records */}
              <SmartRelationalSelect
                multiple
                label={
                  isAr
                    ? "سجل مميزات الباقة المرتبطة (بحث + إضافة سريعة)"
                    : "Linked Plan Features (Search + Quick Add)"
                }
                values={selectedFeatureIds}
                onChangeMulti={setSelectedFeatureIds}
                options={featureCatalog}
                placeholder={isAr ? "ابحث واختر المميزات..." : "Search and select features..."}
                searchPlaceholder={isAr ? "ابحث في سجل المميزات..." : "Search features..."}
                quickAddTitle={isAr ? "إضافة ميزة سريعة" : "Quick Add Feature"}
                quickAddLabelPlaceholder={isAr ? "اسم الميزة الجديدة..." : "New feature title..."}
                quickAddMetaPlaceholder={isAr ? "التصنيف (API / Bot)" : "Tag (API / Bot)"}
                quickAddButtonLabel={isAr ? "إضافة واختيار" : "Add & Select"}
                onQuickAdd={({ label: l, meta }) => {
                  const opt: SelectOption = {
                    value: l,
                    label: l,
                    badge: meta || "Custom",
                  };
                  setFeatureCatalog((prev) => [opt, ...prev]);
                  return opt;
                }}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Smart Relational Field 2: Linked Promo Coupon */}
                <SmartRelationalSelect
                  label={
                    isAr
                      ? "كوبون الخصم المرتبط (بحث + إضافة سريعة)"
                      : "Linked Promo Coupon (Search + Quick Add)"
                  }
                  value={linkedCouponByPlan[editingPlan.id] ?? ""}
                  onChange={(val) =>
                    setLinkedCouponByPlan((prev) => ({
                      ...prev,
                      [editingPlan.id]: val,
                    }))
                  }
                  options={couponOptions}
                  placeholder={isAr ? "اختر كوبون خصم..." : "Select promo coupon..."}
                  searchPlaceholder={isAr ? "ابحث بكود الكوبون..." : "Search coupon..."}
                  quickAddTitle={isAr ? "إضافة كوبون سريع" : "Quick Add Coupon"}
                  quickAddLabelPlaceholder={isAr ? "الكود مثال: VIP25" : "Code e.g. VIP25"}
                  quickAddMetaPlaceholder={isAr ? "نسبة الخصم % (مثال 25)" : "Discount %"}
                  quickAddButtonLabel={isAr ? "حفظ وربط" : "Save & Link"}
                  onQuickAdd={({ label: l, meta }) => {
                    const id = `cp-${Date.now()}`;
                    const pct = Math.min(80, Math.max(5, Number(meta) || 15));
                    const cleanCode = l.toUpperCase();
                    updateConfig({
                      ...config,
                      coupons: [
                        { id, code: cleanCode, discountPct: pct, active: true, uses: 0 },
                        ...config.coupons,
                      ],
                    });
                    return {
                      value: id,
                      label: cleanCode,
                      badge: `-${pct}%`,
                      icon: <Layers className="h-3.5 w-3.5" />,
                    };
                  }}
                />

                {/* Smart Relational Field 3: Linked Connectors */}
                <SmartRelationalSelect
                  multiple
                  label={
                    isAr
                      ? "بوابات الربط والمتاجر المرتبطة"
                      : "Linked Store Connectors"
                  }
                  values={linkedConnectorsByPlan[editingPlan.id] ?? []}
                  onChangeMulti={(vals) =>
                    setLinkedConnectorsByPlan((prev) => ({
                      ...prev,
                      [editingPlan.id]: vals,
                    }))
                  }
                  options={connectorCatalog}
                  placeholder={isAr ? "اختر المتاجر والبوابات..." : "Select connectors..."}
                  searchPlaceholder={isAr ? "ابحث في البوابات..." : "Search connectors..."}
                  quickAddTitle={isAr ? "إضافة بوابة سريعة" : "Quick Add Connector"}
                  quickAddLabelPlaceholder={isAr ? "اسم البوابة (مثال: Magento)" : "Connector name..."}
                  quickAddMetaPlaceholder={isAr ? "النوع (Store / ERP)" : "Category"}
                  quickAddButtonLabel={isAr ? "إضافة واختيار" : "Add & Select"}
                  onQuickAdd={({ label: l, meta }) => {
                    const val = l.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                    const opt: SelectOption = {
                      value: val || `conn-${Date.now()}`,
                      label: l,
                      badge: meta || "API",
                    };
                    setConnectorCatalog((prev) => [opt, ...prev]);
                    return opt;
                  }}
                />
              </div>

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
