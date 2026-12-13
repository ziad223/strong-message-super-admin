"use client";

import { useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Megaphone,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import {
  DEFAULT_PLATFORM_CONFIG,
  resetPlatformConfig,
  usePlatformConfig,
} from "@/lib/platform-config";
import {
  PrecisionInput,
  PrecisionTextarea,
  ToggleSwitch,
} from "@/components/ui/custom-fields";
import { CustomSelect } from "@/components/ui/custom-select";
import { ImagePickerCard } from "@/components/ui/image-picker";
import { getWebsiteUrl } from "@/lib/app-urls";

export function WebsiteControlClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [config, updateConfig] = usePlatformConfig();
  const [site, setSite] = useState(config.website);
  const [activeTab, setActiveTab] = useState<
    | "hero"
    | "promo"
    | "capabilities"
    | "examples"
    | "integrations"
    | "pricing"
    | "footer"
  >("hero");
  const [savedToast, setSavedToast] = useState(false);

  const imagePresets = [
    { label: isAr ? "منصة ثلاثية الأبعاد" : "Hero 3D", url: "/images/hero-platform.jpg" },
    { label: isAr ? "صندوق الفريق" : "Inbox 3D", url: "/images/feature-inbox.jpg" },
    { label: isAr ? "الحملات" : "Campaigns 3D", url: "/images/feature-campaigns.jpg" },
    { label: isAr ? "الأتمتة" : "Automation 3D", url: "/images/feature-automation.jpg" },
    { label: isAr ? "التجارة الإلكترونية" : "E-Commerce", url: "/images/usecase-ecommerce.jpg" },
    { label: isAr ? "التكاملات" : "Integrations", url: "/images/integrations-hub.jpg" },
    { label: isAr ? "التفعيل" : "Onboarding", url: "/images/onboarding-steps.jpg" },
  ];

  const tabs = [
    { id: "hero" as const, label: isAr ? "الهيرو والإعلان العلوي" : "Hero & Top Bar", icon: Sparkles },
    { id: "promo" as const, label: isAr ? "البانر الإعلاني والمناسبات" : "Promo & Event Banner", icon: Megaphone },
    { id: "capabilities" as const, label: isAr ? "القدرات ومعاينة المنصة" : "Capabilities & Workspace", icon: LayoutGrid },
    { id: "examples" as const, label: isAr ? "الأمثلة وخطوات التشغيل" : "Examples & Steps", icon: ImageIcon },
    { id: "integrations" as const, label: isAr ? "التكاملات والمقارنة" : "Integrations & Compare", icon: Layers },
    { id: "pricing" as const, label: isAr ? "الحاسبة والأسعار والـ CTA" : "Sandbox, Pricing & CTA", icon: CreditCard },
    { id: "footer" as const, label: isAr ? "الآراء والأسئلة والفوتر" : "Reviews, FAQ & Footer", icon: SlidersHorizontal },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateConfig({ ...config, website: site });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2800);
  };

  const handleReset = () => {
    const reset = resetPlatformConfig();
    updateConfig(reset);
    setSite(reset.website);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="w-full min-w-0 overflow-x-hidden space-y-5">
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h1 className="text-lg font-extrabold text-slate-950 sm:text-2xl">
            {isAr ? "التحكم الكامل في محتوى وأقسام الموقع التسويقي (CMS)" : "Full Marketing Website CMS"}
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
            {isAr
              ? "تحكم في كل نص وصورة وزر وظهور أي سكشن بالإضافة إلى البانر الإعلاني للمناسبات والعروض (جاهز لربط API)."
              : "Control every heading, description, button, image, visibility toggle, and event promo banner."}
          </p>
        </div>

        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
          <a
            href={getWebsiteUrl(locale)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{isAr ? "معاينة الموقع" : "Preview Site"}</span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{isAr ? "استعادة الافتراضي" : "Reset"}</span>
          </button>
        </div>
      </div>

      {savedToast && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>
            {isAr
              ? "تم حفظ ونشر جميع التعديلات والإعلانات إلى الموقع التسويقي بنجاح"
              : "All CMS edits and promotional banners published to the website!"}
          </span>
        </div>
      )}

      {/* Section Tabs (Horizontal scroll strip on mobile, wrap on desktop) */}
      <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl px-3.5 py-2.5 text-xs font-bold transition cursor-pointer ${
                active
                  ? "bg-slate-950 text-white shadow-md"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/60"
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${active ? "text-emerald-400" : "text-emerald-600"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Full-Width Editor Form */}
      <form
        onSubmit={handleSave}
        className="w-full min-w-0 space-y-5 rounded-3xl border border-slate-200/90 bg-white p-3.5 shadow-xs sm:p-7"
      >
        {/* 1. HERO & TOP BAR */}
        {activeTab === "hero" && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <ToggleSwitch
                checked={site.announcementEnabled}
                onChange={(v) => setSite({ ...site, announcementEnabled: v })}
                label={isAr ? "تفعيل الشريط الإعلاني أعلى الموقع" : "Enable Top Announcement Bar"}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <PrecisionInput
                label={isAr ? "نص الشريط الإعلاني (عربي)" : "Announcement Text (AR)"}
                value={site.announcementAr}
                onChange={(e) => setSite({ ...site, announcementAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "نص الشريط الإعلاني (إنجليزي)" : "Announcement Text (EN)"}
                value={site.announcementEn}
                onChange={(e) => setSite({ ...site, announcementEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "شارة الهيرو العلوية (عربي)" : "Hero Top Badge (AR)"}
                value={site.heroBadgeAr}
                onChange={(e) => setSite({ ...site, heroBadgeAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "شارة الهيرو العلوية (إنجليزي)" : "Hero Top Badge (EN)"}
                value={site.heroBadgeEn}
                onChange={(e) => setSite({ ...site, heroBadgeEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "بداية عنوان الهيرو (عربي)" : "Hero Title Line 1 (AR)"}
                value={site.heroTitleAr}
                onChange={(e) => setSite({ ...site, heroTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "بداية عنوان الهيرو (إنجليزي)" : "Hero Title Line 1 (EN)"}
                value={site.heroTitleEn}
                onChange={(e) => setSite({ ...site, heroTitleEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "النص المميز في الهيرو (عربي)" : "Hero Highlight (AR)"}
                value={site.heroHighlightAr}
                onChange={(e) => setSite({ ...site, heroHighlightAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "النص المميز في الهيرو (إنجليزي)" : "Hero Highlight (EN)"}
                value={site.heroHighlightEn}
                onChange={(e) => setSite({ ...site, heroHighlightEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "زر الهيرو الرئيسي (عربي)" : "Primary CTA Button (AR)"}
                value={site.heroPrimaryCtaAr}
                onChange={(e) => setSite({ ...site, heroPrimaryCtaAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "زر الهيرو الرئيسي (إنجليزي)" : "Primary CTA Button (EN)"}
                value={site.heroPrimaryCtaEn}
                onChange={(e) => setSite({ ...site, heroPrimaryCtaEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "زر الهيرو الثانوي (عربي)" : "Secondary CTA Button (AR)"}
                value={site.heroSecondaryCtaAr}
                onChange={(e) => setSite({ ...site, heroSecondaryCtaAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "زر الهيرو الثانوي (إنجليزي)" : "Secondary CTA Button (EN)"}
                value={site.heroSecondaryCtaEn}
                onChange={(e) => setSite({ ...site, heroSecondaryCtaEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "نص شريط الشركاء أسفل الهيرو (عربي)" : "Trust Strip Label (AR)"}
                value={site.trustLabelAr}
                onChange={(e) => setSite({ ...site, trustLabelAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "نص شريط الشركاء أسفل الهيرو (إنجليزي)" : "Trust Strip Label (EN)"}
                value={site.trustLabelEn}
                onChange={(e) => setSite({ ...site, trustLabelEn: e.target.value })}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <PrecisionTextarea
                rows={3}
                label={isAr ? "الوصف أسفل العنوان (عربي)" : "Hero Subtitle (AR)"}
                value={site.heroSubtitleAr}
                onChange={(e) => setSite({ ...site, heroSubtitleAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={3}
                label={isAr ? "الوصف أسفل العنوان (إنجليزي)" : "Hero Subtitle (EN)"}
                value={site.heroSubtitleEn}
                onChange={(e) => setSite({ ...site, heroSubtitleEn: e.target.value })}
              />
            </div>

            <ImagePickerCard
              label={isAr ? "صورة الهيرو الرئيسية" : "Main Hero Artwork"}
              value={site.heroImage}
              defaultValue={DEFAULT_PLATFORM_CONFIG.website.heroImage}
              uploadLabel={isAr ? "رفع صورة جديدة" : "Upload Image"}
              resetLabel={isAr ? "افتراضي" : "Reset"}
              presets={imagePresets}
              onChange={(url) => setSite({ ...site, heroImage: url })}
            />
          </div>
        )}

        {/* 2. PROMO / EVENT BANNER (Dismissible with X) */}
        {activeTab === "promo" && (
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                <ToggleSwitch
                  checked={site.promoBannerEnabled}
                  onChange={(v) => setSite({ ...site, promoBannerEnabled: v })}
                  label={
                    isAr
                      ? "إظهار البانر الإعلاني للمناسبة / العرض في الموقع"
                      : "Show Seasonal / Promotional Banner on Website"
                  }
                />
              </div>

              <CustomSelect
                label={isAr ? "نمط عرض البانر الإعلاني" : "Banner Display Style"}
                value={site.promoBannerMode}
                onChange={(v) =>
                  setSite({ ...site, promoBannerMode: v as "modal" | "banner" })
                }
                options={[
                  {
                    value: "banner",
                    label: isAr ? "بانر إعلاني بارز مع زر إغلاق (X)" : "Hero Top Event Banner (with X)",
                  },
                  {
                    value: "modal",
                    label: isAr ? "نافذة منبثقة احترافية عند الدخول (مع X)" : "Popup Event Modal (with X)",
                  },
                ]}
              />
            </div>

            {/* Live Preview Strip */}
            <div className="rounded-2xl border border-slate-200 bg-[#071713] p-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-block rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                    {isAr ? site.promoBannerTagAr : site.promoBannerTagEn}
                  </span>
                  <div className="text-base font-extrabold">
                    {isAr ? site.promoBannerTitleAr : site.promoBannerTitleEn}
                  </div>
                  <p className="text-xs text-slate-300">
                    {isAr ? site.promoBannerBodyAr : site.promoBannerBodyEn}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-slate-300">
                  <X className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-3 text-[11px] text-emerald-300">
                {isAr
                  ? "معاينة حية: يظهر هذا الإعلان للزوار مع علامة (X) لإغلاقه في أي وقت."
                  : "Live preview: visitors see this offer and can dismiss it via (X)."}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <PrecisionInput
                label={isAr ? "شارة المناسبة / العرض (عربي)" : "Event Badge (AR)"}
                value={site.promoBannerTagAr}
                onChange={(e) => setSite({ ...site, promoBannerTagAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "شارة المناسبة / العرض (إنجليزي)" : "Event Badge (EN)"}
                value={site.promoBannerTagEn}
                onChange={(e) => setSite({ ...site, promoBannerTagEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان الإعلان (عربي)" : "Promo Title (AR)"}
                value={site.promoBannerTitleAr}
                onChange={(e) => setSite({ ...site, promoBannerTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان الإعلان (إنجليزي)" : "Promo Title (EN)"}
                value={site.promoBannerTitleEn}
                onChange={(e) => setSite({ ...site, promoBannerTitleEn: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "تفاصيل الإعلان / المناسبة (عربي)" : "Promo Details (AR)"}
                value={site.promoBannerBodyAr}
                onChange={(e) => setSite({ ...site, promoBannerBodyAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "تفاصيل الإعلان / المناسبة (إنجليزي)" : "Promo Details (EN)"}
                value={site.promoBannerBodyEn}
                onChange={(e) => setSite({ ...site, promoBannerBodyEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "نص زر الإعلان (عربي)" : "CTA Label (AR)"}
                value={site.promoBannerCtaAr}
                onChange={(e) => setSite({ ...site, promoBannerCtaAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "نص زر الإعلان (إنجليزي)" : "CTA Label (EN)"}
                value={site.promoBannerCtaEn}
                onChange={(e) => setSite({ ...site, promoBannerCtaEn: e.target.value })}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <PrecisionInput
                mono
                label={isAr ? "رابط توجيه الزر" : "CTA Target Link"}
                value={site.promoBannerCtaHref}
                onChange={(e) => setSite({ ...site, promoBannerCtaHref: e.target.value })}
              />
            </div>

            <ImagePickerCard
              label={isAr ? "صورة البانر الإعلاني (اختياري)" : "Promo Banner Image"}
              value={site.promoBannerImage}
              defaultValue={DEFAULT_PLATFORM_CONFIG.website.promoBannerImage}
              uploadLabel={isAr ? "رفع صورة الإعلان" : "Upload Image"}
              resetLabel={isAr ? "افتراضي" : "Reset"}
              presets={imagePresets}
              onChange={(url) => setSite({ ...site, promoBannerImage: url })}
            />
          </div>
        )}

        {/* 3. CAPABILITIES & WORKSPACE SHOWCASE */}
        {activeTab === "capabilities" && (
          <div className="space-y-5">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showCapabilitiesSection}
                  onChange={(v) => setSite({ ...site, showCapabilitiesSection: v })}
                  label={isAr ? "إظهار سكشن قدرات المنصة" : "Show Capabilities Section"}
                />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showWorkspaceSection}
                  onChange={(v) => setSite({ ...site, showWorkspaceSection: v })}
                  label={isAr ? "إظهار سكشن معاينة مساحة العمل" : "Show Workspace Showcase"}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <PrecisionInput
                label={isAr ? "عنوان قدرات المنصة (عربي)" : "Capabilities Title (AR)"}
                value={site.capabilitiesTitleAr}
                onChange={(e) => setSite({ ...site, capabilitiesTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان قدرات المنصة (إنجليزي)" : "Capabilities Title (EN)"}
                value={site.capabilitiesTitleEn}
                onChange={(e) => setSite({ ...site, capabilitiesTitleEn: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف قدرات المنصة (عربي)" : "Capabilities Subtitle (AR)"}
                value={site.capabilitiesSubtitleAr}
                onChange={(e) => setSite({ ...site, capabilitiesSubtitleAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف قدرات المنصة (إنجليزي)" : "Capabilities Subtitle (EN)"}
                value={site.capabilitiesSubtitleEn}
                onChange={(e) => setSite({ ...site, capabilitiesSubtitleEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان معاينة مساحة العمل (عربي)" : "Workspace Title (AR)"}
                value={site.workspaceTitleAr}
                onChange={(e) => setSite({ ...site, workspaceTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان معاينة مساحة العمل (إنجليزي)" : "Workspace Title (EN)"}
                value={site.workspaceTitleEn}
                onChange={(e) => setSite({ ...site, workspaceTitleEn: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف معاينة مساحة العمل (عربي)" : "Workspace Subtitle (AR)"}
                value={site.workspaceSubtitleAr}
                onChange={(e) => setSite({ ...site, workspaceSubtitleAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف معاينة مساحة العمل (إنجليزي)" : "Workspace Subtitle (EN)"}
                value={site.workspaceSubtitleEn}
                onChange={(e) => setSite({ ...site, workspaceSubtitleEn: e.target.value })}
              />
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <ImagePickerCard
                label={isAr ? "صورة صندوق الفريق" : "Shared Inbox Image"}
                value={site.inboxImage}
                defaultValue={DEFAULT_PLATFORM_CONFIG.website.inboxImage}
                uploadLabel={isAr ? "رفع" : "Upload"}
                resetLabel={isAr ? "افتراضي" : "Reset"}
                presets={imagePresets}
                onChange={(url) => setSite({ ...site, inboxImage: url })}
              />
              <ImagePickerCard
                label={isAr ? "صورة الحملات والقوالب" : "Campaigns Image"}
                value={site.campaignsImage}
                defaultValue={DEFAULT_PLATFORM_CONFIG.website.campaignsImage}
                uploadLabel={isAr ? "رفع" : "Upload"}
                resetLabel={isAr ? "افتراضي" : "Reset"}
                presets={imagePresets}
                onChange={(url) => setSite({ ...site, campaignsImage: url })}
              />
              <ImagePickerCard
                label={isAr ? "صورة الأتمتة و API" : "Automation Image"}
                value={site.automationImage}
                defaultValue={DEFAULT_PLATFORM_CONFIG.website.automationImage}
                uploadLabel={isAr ? "رفع" : "Upload"}
                resetLabel={isAr ? "افتراضي" : "Reset"}
                presets={imagePresets}
                onChange={(url) => setSite({ ...site, automationImage: url })}
              />
            </div>
          </div>
        )}

        {/* 4. EXAMPLES & HOW IT WORKS */}
        {activeTab === "examples" && (
          <div className="space-y-5">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showExamplesSection}
                  onChange={(v) => setSite({ ...site, showExamplesSection: v })}
                  label={isAr ? "إظهار سكشن الأمثلة التفاعلية" : "Show Live Examples Section"}
                />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showHowItWorksSection}
                  onChange={(v) => setSite({ ...site, showHowItWorksSection: v })}
                  label={isAr ? "إظهار سكشن خطوات التشغيل" : "Show How It Works Section"}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <PrecisionInput
                label={isAr ? "عنوان سكشن الأمثلة (عربي)" : "Examples Title (AR)"}
                value={site.examplesTitleAr}
                onChange={(e) => setSite({ ...site, examplesTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان سكشن الأمثلة (إنجليزي)" : "Examples Title (EN)"}
                value={site.examplesTitleEn}
                onChange={(e) => setSite({ ...site, examplesTitleEn: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف سكشن الأمثلة (عربي)" : "Examples Subtitle (AR)"}
                value={site.examplesSubtitleAr}
                onChange={(e) => setSite({ ...site, examplesSubtitleAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف سكشن الأمثلة (إنجليزي)" : "Examples Subtitle (EN)"}
                value={site.examplesSubtitleEn}
                onChange={(e) => setSite({ ...site, examplesSubtitleEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان خطوات التفعيل (عربي)" : "How It Works Title (AR)"}
                value={site.howItWorksTitleAr}
                onChange={(e) => setSite({ ...site, howItWorksTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان خطوات التفعيل (إنجليزي)" : "How It Works Title (EN)"}
                value={site.howItWorksTitleEn}
                onChange={(e) => setSite({ ...site, howItWorksTitleEn: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف خطوات التفعيل (عربي)" : "How It Works Subtitle (AR)"}
                value={site.howItWorksSubtitleAr}
                onChange={(e) => setSite({ ...site, howItWorksSubtitleAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف خطوات التفعيل (إنجليزي)" : "How It Works Subtitle (EN)"}
                value={site.howItWorksSubtitleEn}
                onChange={(e) => setSite({ ...site, howItWorksSubtitleEn: e.target.value })}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <ImagePickerCard
                label={isAr ? "صورة قسم الأمثلة" : "Live Examples Visual"}
                value={site.examplesImage}
                defaultValue={DEFAULT_PLATFORM_CONFIG.website.examplesImage}
                uploadLabel={isAr ? "تغيير الصورة" : "Upload"}
                resetLabel={isAr ? "افتراضي" : "Reset"}
                presets={imagePresets}
                onChange={(url) => setSite({ ...site, examplesImage: url })}
              />
              <ImagePickerCard
                label={isAr ? "صورة قسم خطوات التشغيل" : "How It Works Visual"}
                value={site.howItWorksImage}
                defaultValue={DEFAULT_PLATFORM_CONFIG.website.howItWorksImage}
                uploadLabel={isAr ? "تغيير الصورة" : "Upload"}
                resetLabel={isAr ? "افتراضي" : "Reset"}
                presets={imagePresets}
                onChange={(url) => setSite({ ...site, howItWorksImage: url })}
              />
            </div>
          </div>
        )}

        {/* 5. INTEGRATIONS & COMPARISON */}
        {activeTab === "integrations" && (
          <div className="space-y-5">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showIntegrationsSection}
                  onChange={(v) => setSite({ ...site, showIntegrationsSection: v })}
                  label={isAr ? "إظهار سكشن التكاملات" : "Show Integrations Section"}
                />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showComparisonSection}
                  onChange={(v) => setSite({ ...site, showComparisonSection: v })}
                  label={isAr ? "إظهار سكشن المقارنة" : "Show Comparison Section"}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <PrecisionInput
                label={isAr ? "عنوان سكشن التكاملات (عربي)" : "Integrations Title (AR)"}
                value={site.integrationsTitleAr}
                onChange={(e) => setSite({ ...site, integrationsTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان سكشن التكاملات (إنجليزي)" : "Integrations Title (EN)"}
                value={site.integrationsTitleEn}
                onChange={(e) => setSite({ ...site, integrationsTitleEn: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف التكاملات (عربي)" : "Integrations Subtitle (AR)"}
                value={site.integrationsSubtitleAr}
                onChange={(e) => setSite({ ...site, integrationsSubtitleAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف التكاملات (إنجليزي)" : "Integrations Subtitle (EN)"}
                value={site.integrationsSubtitleEn}
                onChange={(e) => setSite({ ...site, integrationsSubtitleEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان سكشن المقارنة (عربي)" : "Comparison Title (AR)"}
                value={site.comparisonTitleAr}
                onChange={(e) => setSite({ ...site, comparisonTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان سكشن المقارنة (إنجليزي)" : "Comparison Title (EN)"}
                value={site.comparisonTitleEn}
                onChange={(e) => setSite({ ...site, comparisonTitleEn: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف المقارنة (عربي)" : "Comparison Subtitle (AR)"}
                value={site.comparisonSubtitleAr}
                onChange={(e) => setSite({ ...site, comparisonSubtitleAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف المقارنة (إنجليزي)" : "Comparison Subtitle (EN)"}
                value={site.comparisonSubtitleEn}
                onChange={(e) => setSite({ ...site, comparisonSubtitleEn: e.target.value })}
              />
            </div>

            <ImagePickerCard
              label={isAr ? "صورة منظومة التكاملات" : "Integrations Hub Visual"}
              value={site.integrationsImage}
              defaultValue={DEFAULT_PLATFORM_CONFIG.website.integrationsImage}
              uploadLabel={isAr ? "تغيير الصورة" : "Upload"}
              resetLabel={isAr ? "افتراضي" : "Reset"}
              presets={imagePresets}
              onChange={(url) => setSite({ ...site, integrationsImage: url })}
            />
          </div>
        )}

        {/* 6. SANDBOX, PRICING & FINAL CTA */}
        {activeTab === "pricing" && (
          <div className="space-y-5">
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showSandboxSection}
                  onChange={(v) => setSite({ ...site, showSandboxSection: v })}
                  label={isAr ? "إظهار نموذج وحاسبة التجربة" : "Show Sandbox Form"}
                />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showPricingSection}
                  onChange={(v) => setSite({ ...site, showPricingSection: v })}
                  label={isAr ? "إظهار قسم الباقات والأسعار" : "Show Pricing Section"}
                />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showFinalCtaSection}
                  onChange={(v) => setSite({ ...site, showFinalCtaSection: v })}
                  label={isAr ? "إظهار بانر الأمان والدعوة النهائية" : "Show Final CTA Banner"}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <PrecisionInput
                label={isAr ? "عنوان حاسبة التجربة (عربي)" : "Sandbox Title (AR)"}
                value={site.sandboxTitleAr}
                onChange={(e) => setSite({ ...site, sandboxTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان حاسبة التجربة (إنجليزي)" : "Sandbox Title (EN)"}
                value={site.sandboxTitleEn}
                onChange={(e) => setSite({ ...site, sandboxTitleEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان الباقات والأسعار (عربي)" : "Pricing Title (AR)"}
                value={site.pricingTitleAr}
                onChange={(e) => setSite({ ...site, pricingTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان الباقات والأسعار (إنجليزي)" : "Pricing Title (EN)"}
                value={site.pricingTitleEn}
                onChange={(e) => setSite({ ...site, pricingTitleEn: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف الباقات والأسعار (عربي)" : "Pricing Subtitle (AR)"}
                value={site.pricingSubtitleAr}
                onChange={(e) => setSite({ ...site, pricingSubtitleAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "وصف الباقات والأسعار (إنجليزي)" : "Pricing Subtitle (EN)"}
                value={site.pricingSubtitleEn}
                onChange={(e) => setSite({ ...site, pricingSubtitleEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان البانر الختامي (عربي)" : "Final CTA Title (AR)"}
                value={site.finalCtaTitleAr}
                onChange={(e) => setSite({ ...site, finalCtaTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان البانر الختامي (إنجليزي)" : "Final CTA Title (EN)"}
                value={site.finalCtaTitleEn}
                onChange={(e) => setSite({ ...site, finalCtaTitleEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "زر البانر الختامي (عربي)" : "Final CTA Button (AR)"}
                value={site.finalCtaBtnAr}
                onChange={(e) => setSite({ ...site, finalCtaBtnAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "زر البانر الختامي (إنجليزي)" : "Final CTA Button (EN)"}
                value={site.finalCtaBtnEn}
                onChange={(e) => setSite({ ...site, finalCtaBtnEn: e.target.value })}
              />
            </div>
          </div>
        )}

        {/* 7. REVIEWS, FAQ & FOOTER */}
        {activeTab === "footer" && (
          <div className="space-y-5">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showTestimonialsSection}
                  onChange={(v) => setSite({ ...site, showTestimonialsSection: v })}
                  label={isAr ? "إظهار آراء العملاء" : "Show Testimonials"}
                />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showFaqSection}
                  onChange={(v) => setSite({ ...site, showFaqSection: v })}
                  label={isAr ? "إظهار الأسئلة الشائعة" : "Show FAQ Section"}
                />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showMobileAppsSection}
                  onChange={(v) => setSite({ ...site, showMobileAppsSection: v })}
                  label={isAr ? "إظهار شريط تطبيق الجوال قريباً" : "Show Mobile Apps Strip"}
                />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.showFloatingAssistant}
                  onChange={(v) => setSite({ ...site, showFloatingAssistant: v })}
                  label={isAr ? "إظهار بوت المساعدة العائم" : "Show Floating Assistant"}
                />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <ToggleSwitch
                  checked={site.allowRegistrations}
                  onChange={(v) => setSite({ ...site, allowRegistrations: v })}
                  label={isAr ? "فتح التسجيل وتجربة الحسابات" : "Allow New Signups"}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <PrecisionInput
                label={isAr ? "عنوان آراء العملاء (عربي)" : "Testimonials Title (AR)"}
                value={site.testimonialsTitleAr}
                onChange={(e) => setSite({ ...site, testimonialsTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان آراء العملاء (إنجليزي)" : "Testimonials Title (EN)"}
                value={site.testimonialsTitleEn}
                onChange={(e) => setSite({ ...site, testimonialsTitleEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان الأسئلة الشائعة (عربي)" : "FAQ Title (AR)"}
                value={site.faqTitleAr}
                onChange={(e) => setSite({ ...site, faqTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان الأسئلة الشائعة (إنجليزي)" : "FAQ Title (EN)"}
                value={site.faqTitleEn}
                onChange={(e) => setSite({ ...site, faqTitleEn: e.target.value })}
              />
              <PrecisionInput
                mono
                label={isAr ? "بريد الدعم الرسمي في التذييل" : "Official Support Email"}
                value={site.supportEmail}
                onChange={(e) => setSite({ ...site, supportEmail: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "المقر (عربي)" : "Location (AR)"}
                value={site.footerLocationAr}
                onChange={(e) => setSite({ ...site, footerLocationAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={3}
                label={isAr ? "وصف التذييل (عربي)" : "Footer Description (AR)"}
                value={site.footerDescriptionAr}
                onChange={(e) => setSite({ ...site, footerDescriptionAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={3}
                label={isAr ? "وصف التذييل (إنجليزي)" : "Footer Description (EN)"}
                value={site.footerDescriptionEn}
                onChange={(e) => setSite({ ...site, footerDescriptionEn: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "حقوق النشر (عربي)" : "Copyright (AR)"}
                value={site.footerCopyrightAr}
                onChange={(e) => setSite({ ...site, footerCopyrightAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "حقوق النشر (إنجليزي)" : "Copyright (EN)"}
                value={site.footerCopyrightEn}
                onChange={(e) => setSite({ ...site, footerCopyrightEn: e.target.value })}
              />
            </div>
          </div>
        )}

        <div className="border-t border-slate-100 pt-4">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:brightness-110 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>{isAr ? "حفظ ونشر جميع التعديلات إلى الموقع" : "Save & Publish All Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
