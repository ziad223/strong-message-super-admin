"use client";

import { useState } from "react";
import { getWebsiteUrl } from "@/lib/app-urls";
import {
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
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
import { ImagePickerCard } from "@/components/ui/image-picker";

export function WebsiteControlClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [config, updateConfig] = usePlatformConfig();
  const [site, setSite] = useState(config.website);
  const [activeTab, setActiveTab] = useState<
    "hero" | "capabilities" | "examples" | "integrations" | "footer"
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
    { id: "hero" as const, label: isAr ? "الهيرو والإعلان" : "Hero & Top Bar", icon: Sparkles },
    { id: "capabilities" as const, label: isAr ? "قدرات المنصة" : "Capabilities", icon: LayoutGrid },
    { id: "examples" as const, label: isAr ? "الأمثلة والخطوات" : "Examples & Steps", icon: ImageIcon },
    { id: "integrations" as const, label: isAr ? "التكاملات والمقارنة" : "Integrations", icon: Layers },
    { id: "footer" as const, label: isAr ? "الظهور والتذييل" : "Visibility & Footer", icon: SlidersHorizontal },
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
    <div className="mx-auto w-full max-w-5xl min-w-0 space-y-6">
      {/* Header */}
      <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-start">
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold text-slate-950 sm:text-2xl">
            {isAr ? "إدارة أقسام وصور الموقع العام" : "Website Sections & Media Manager"}
          </h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            {isAr
              ? "عدّل نصوص وصور كل سكشن في الموقع العام أو تحكم بظهوره بضغطة زر."
              : "Customize every section heading, copy, image, and visibility toggle on the public site."}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <a
            href={getWebsiteUrl(locale)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{isAr ? "معاينة الموقع" : "Preview Site"}</span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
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
              ? "تم حفظ ونشر التعديلات والصور إلى الموقع العام بنجاح"
              : "All section updates and images published to the public website!"}
          </span>
        </div>
      )}

      {/* Section Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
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

      {/* Main Editor Form */}
      <form
        onSubmit={handleSave}
        className="min-w-0 space-y-5 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-7"
      >
        {activeTab === "hero" && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <ToggleSwitch
                checked={site.announcementEnabled}
                onChange={(v) => setSite({ ...site, announcementEnabled: v })}
                label={isAr ? "تفعيل الشريط الإعلاني أعلى الموقع" : "Enable Top Announcement Bar"}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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

        {activeTab === "capabilities" && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <ToggleSwitch
                checked={site.showCapabilitiesSection}
                onChange={(v) => setSite({ ...site, showCapabilitiesSection: v })}
                label={isAr ? "إظهار سكشن قدرات المنصة في الموقع" : "Show Capabilities Section"}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <PrecisionInput
                label={isAr ? "عنوان السكشن (عربي)" : "Section Title (AR)"}
                value={site.capabilitiesTitleAr}
                onChange={(e) => setSite({ ...site, capabilitiesTitleAr: e.target.value })}
              />
              <PrecisionInput
                label={isAr ? "عنوان السكشن (إنجليزي)" : "Section Title (EN)"}
                value={site.capabilitiesTitleEn}
                onChange={(e) => setSite({ ...site, capabilitiesTitleEn: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "الوصف الفرعي (عربي)" : "Subtitle (AR)"}
                value={site.capabilitiesSubtitleAr}
                onChange={(e) => setSite({ ...site, capabilitiesSubtitleAr: e.target.value })}
              />
              <PrecisionTextarea
                rows={2}
                label={isAr ? "الوصف الفرعي (إنجليزي)" : "Subtitle (EN)"}
                value={site.capabilitiesSubtitleEn}
                onChange={(e) => setSite({ ...site, capabilitiesSubtitleEn: e.target.value })}
              />
            </div>

            <div className="space-y-4">
              <ImagePickerCard
                label={isAr ? "صورة تبويب صندوق الفريق الموحد" : "Shared Inbox Tab Image"}
                value={site.inboxImage}
                defaultValue={DEFAULT_PLATFORM_CONFIG.website.inboxImage}
                uploadLabel={isAr ? "تغيير الصورة" : "Upload"}
                resetLabel={isAr ? "افتراضي" : "Reset"}
                presets={imagePresets}
                onChange={(url) => setSite({ ...site, inboxImage: url })}
              />
              <ImagePickerCard
                label={isAr ? "صورة تبويب الحملات والقوالب" : "Campaigns & Templates Tab Image"}
                value={site.campaignsImage}
                defaultValue={DEFAULT_PLATFORM_CONFIG.website.campaignsImage}
                uploadLabel={isAr ? "تغيير الصورة" : "Upload"}
                resetLabel={isAr ? "افتراضي" : "Reset"}
                presets={imagePresets}
                onChange={(url) => setSite({ ...site, campaignsImage: url })}
              />
              <ImagePickerCard
                label={isAr ? "صورة تبويب الأتمتة و API" : "Automation & API Tab Image"}
                value={site.automationImage}
                defaultValue={DEFAULT_PLATFORM_CONFIG.website.automationImage}
                uploadLabel={isAr ? "تغيير الصورة" : "Upload"}
                resetLabel={isAr ? "افتراضي" : "Reset"}
                presets={imagePresets}
                onChange={(url) => setSite({ ...site, automationImage: url })}
              />
            </div>
          </div>
        )}

        {activeTab === "examples" && (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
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

            <div className="grid gap-4 sm:grid-cols-2">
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
            </div>

            <ImagePickerCard
              label={isAr ? "صورة قسم الأمثلة (التجارة الإلكترونية)" : "Live Examples Visual"}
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
        )}

        {activeTab === "integrations" && (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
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

            <div className="grid gap-4 sm:grid-cols-2">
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

        {activeTab === "footer" && (
          <div className="space-y-5">
            <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <ToggleSwitch
                checked={site.showPricingSection}
                onChange={(v) => setSite({ ...site, showPricingSection: v })}
                label={isAr ? "إظهار قسم الباقات والأسعار في الموقع" : "Show Pricing Section"}
              />
              <ToggleSwitch
                checked={site.showFloatingAssistant}
                onChange={(v) => setSite({ ...site, showFloatingAssistant: v })}
                label={isAr ? "إظهار زر المساعد العائم (واتساب)" : "Show Floating WhatsApp Concierge"}
              />
              <ToggleSwitch
                checked={site.allowRegistrations}
                onChange={(v) => setSite({ ...site, allowRegistrations: v })}
                label={isAr ? "فتح استقبال طلبات التجربة الجديدة" : "Allow New Sandbox Signups"}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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
            <span>{isAr ? "حفظ ونشر التعديلات إلى الموقع" : "Save & Publish to Website"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
