"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  BellRing,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Database,
  Globe,
  HardDrive,
  KeyRound,
  Laptop,
  LifeBuoy,
  Lock,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  CopyField,
  PhoneCodeInput,
  PrecisionInput,
  PrecisionTextarea,
  StatusBadge,
  ToggleSwitch,
} from "@/components/ui/custom-fields";
import { ImagePickerCard } from "@/components/ui/image-picker";
import { usePlatformConfig } from "@/lib/platform-config";

interface ProfileClientProps {
  locale: Locale;
  mode?: "admin" | "super-admin";
}

export function ProfileClient({ locale, mode = "super-admin" }: ProfileClientProps) {
  const isAr = locale === "ar";
  const isSuper = mode === "super-admin";
  const [config, updateConfig] = usePlatformConfig();
  const avatarUrl = isSuper ? config.superAdminAvatar : config.adminAvatar;

  const [activeTab, setActiveTab] = useState<"account" | "system" | "errors">("account");

  const [fullName, setFullName] = useState(
    isAr ? "طارق المنصور" : "Tariq Al-Mansoor"
  );
  const [jobTitle, setJobTitle] = useState(
    isAr ? "مدير المنصة الأعلى (Root)" : "Chief Platform Operator"
  );
  const [email, setEmail] = useState("root@storemessage.net");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("55 842 9010");
  const [timezone, setTimezone] = useState("Asia/Riyadh");
  const [languagePref, setLanguagePref] = useState<string>(locale);
  const [signature, setSignature] = useState(
    isAr
      ? "مع تحيات فريق تشغيل منصة Store Message"
      : "Best regards, Store Message Operations"
  );

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [soundNotifications, setSoundNotifications] = useState(true);
  const [savedBanner, setSavedBanner] = useState(false);
  const [passwordBanner, setPasswordBanner] = useState(false);
  const [copiedErrorId, setCopiedErrorId] = useState<string | null>(null);

  const errorLogs = [
    {
      id: "ERR-01",
      code: "ERR-WH-502",
      module: "Webhook Engine",
      tenant: "متجر نخبة العود (t-101)",
      message: "Upstream callback timeout (>2000ms) from store webhook endpoint",
      severity: "critical" as const,
      time: "2026-12-13 14:12",
    },
    {
      id: "ERR-02",
      code: "ERR-META-131047",
      module: "Meta Cloud API",
      tenant: "مجمع رعاية الطبي (t-103)",
      message: "24-hour customer service window expired; template message required",
      severity: "warning" as const,
      time: "2026-12-13 12:40",
    },
    {
      id: "ERR-03",
      code: "ERR-DB-POOL",
      module: "PostgreSQL Pool",
      tenant: "Cluster ME-CENTRAL-01",
      message: "Temporary read-replica connection spike resolved via auto-pooler",
      severity: "warning" as const,
      time: "2026-12-12 22:18",
    },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordBanner(true);
    setTimeout(() => setPasswordBanner(false), 3000);
  };

  const copyErrorTrace = async (err: (typeof errorLogs)[number]) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(err, null, 2));
      setCopiedErrorId(err.id);
      setTimeout(() => setCopiedErrorId(null), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900">
            <UserCheck className="h-3.5 w-3.5" />
            <span>{isAr ? "ملف مدير المنصة والنظام" : "Root Operator & System Profile"}</span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-950">
            {isAr ? "الملف الشخصي، حالة النظام، وسجل الأخطاء" : "Profile, System Health & Error Log"}
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs sm:flex sm:flex-wrap">
          {[
            { id: "account" as const, label: isAr ? "الحساب والأمان" : "Account" },
            { id: "system" as const, label: isAr ? "حالة النظام (DB / RAM)" : "System Health" },
            { id: "errors" as const, label: isAr ? "سجل الأخطاء" : "Error Log" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                activeTab === t.id
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "account" && (
        <>
          {(savedBanner || passwordBanner) && (
            <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>
                {passwordBanner
                  ? isAr
                    ? "تم تحديث كلمة المرور وتأمين الجلسات بنجاح"
                    : "Password updated and active sessions secured"
                  : isAr
                    ? "تم حفظ بيانات الملف الشخصي بنجاح"
                    : "Profile changes saved successfully"}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-4 text-center shadow-xs sm:p-6">
                <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-emerald-800 text-2xl font-extrabold text-amber-300 shadow-lg">
                  {avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={avatarUrl} alt={fullName} className="h-full w-full object-cover" />
                  ) : (
                    "ROOT"
                  )}
                </div>
                <h2 className="mt-4 text-lg font-extrabold text-slate-950">{fullName}</h2>
                <p className="mt-0.5 text-xs font-medium text-slate-500">{jobTitle}</p>
                <div className="mt-3 flex justify-center">
                  <StatusBadge tone="emerald" pulse>
                    {isAr ? "متصل الآن • ROOT" : "Active • ROOT"}
                  </StatusBadge>
                </div>

                <div className="mt-5 text-start">
                  <ImagePickerCard
                    label={isAr ? "صورة البروفايل" : "Profile Photo"}
                    value={avatarUrl}
                    onChange={(url) =>
                      updateConfig({ ...config, superAdminAvatar: url })
                    }
                  />
                </div>
              </div>

              <div className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-950">
                  <BellRing className="h-4 w-4 text-emerald-600" />
                  <span>{isAr ? "تفضيلات الجلسة" : "Session Preferences"}</span>
                </h3>
                <ToggleSwitch
                  checked={loginAlerts}
                  onChange={setLoginAlerts}
                  label={isAr ? "تنبيه عند تسجيل الدخول" : "New login security alert"}
                />
                <ToggleSwitch
                  checked={soundNotifications}
                  onChange={setSoundNotifications}
                  label={isAr ? "إشعارات التذاكر والأخطاء" : "Support & error alerts"}
                />
                <ToggleSwitch
                  checked={twoFactorEnabled}
                  onChange={setTwoFactorEnabled}
                  label={isAr ? "المصادقة الثنائية (2FA)" : "Two-Factor Auth (2FA)"}
                />
              </div>
            </div>

            <div className="min-w-0 space-y-6 lg:col-span-8">
              <form
                onSubmit={handleSaveProfile}
                className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <h3 className="text-base font-extrabold text-slate-950">
                    {isAr ? "المعلومات الأساسية" : "Basic Information"}
                  </h3>
                  <span className="font-mono text-xs text-slate-400">ID: USR-SA-001</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <PrecisionInput
                    label={isAr ? "الاسم الكامل" : "Full Name"}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <PrecisionInput
                    label={isAr ? "المسمى الوظيفي" : "Job Title"}
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                  />
                  <PrecisionInput
                    type="email"
                    label={isAr ? "البريد الإلكتروني" : "Email"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <PhoneCodeInput
                    label={isAr ? "رقم الجوال" : "Mobile Phone"}
                    countryCode={countryCode}
                    onCountryCodeChange={setCountryCode}
                    value={phone}
                    onChange={setPhone}
                  />
                  <CustomSelect
                    label={isAr ? "المنطقة الزمنية" : "Timezone"}
                    value={timezone}
                    onChange={setTimezone}
                    leadingIcon={<Globe className="h-4 w-4" />}
                    options={[
                      { value: "Asia/Riyadh", label: "Asia/Riyadh (GMT+3)" },
                      { value: "Asia/Dubai", label: "Asia/Dubai (GMT+4)" },
                    ]}
                  />
                  <CustomSelect
                    label={isAr ? "لغة الواجهة" : "Interface Language"}
                    value={languagePref}
                    onChange={setLanguagePref}
                    options={[
                      { value: "ar", label: "العربية (Arabic)" },
                      { value: "en", label: "English" },
                    ]}
                  />
                </div>

                <PrecisionTextarea
                  rows={2}
                  label={isAr ? "التوقيع الإداري" : "Admin Signature"}
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="w-full rounded-2xl bg-slate-950 px-6 py-3 text-xs font-bold text-white hover:bg-slate-800 sm:w-auto cursor-pointer"
                  >
                    {isAr ? "حفظ تعديلات الحساب" : "Save Profile"}
                  </button>
                </div>
              </form>

              <form
                onSubmit={handlePasswordChange}
                className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
                    <KeyRound className="h-4 w-4 text-emerald-600" />
                    <span>{isAr ? "تحديث كلمة المرور" : "Change Password"}</span>
                  </h3>
                  <StatusBadge tone="emerald">
                    <ShieldCheck className="h-3 w-3" />
                    TLS 1.3
                  </StatusBadge>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <PrecisionInput
                    type="password"
                    label={isAr ? "الحالية" : "Current"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    leadingIcon={<Lock className="h-4 w-4" />}
                  />
                  <PrecisionInput
                    type="password"
                    label={isAr ? "الجديدة" : "New"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    leadingIcon={<Lock className="h-4 w-4" />}
                  />
                  <PrecisionInput
                    type="password"
                    label={isAr ? "التأكيد" : "Confirm"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    leadingIcon={<Lock className="h-4 w-4" />}
                  />
                </div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <CopyField
                      label={isAr ? "معرف الجهاز النشط" : "Active Device Fingerprint"}
                      value="Riyadh • macOS Chrome • 185.24.19.8"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full shrink-0 rounded-2xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white hover:bg-emerald-700 sm:w-auto cursor-pointer"
                  >
                    {isAr ? "تحديث كلمة المرور" : "Update Password"}
                  </button>
                </div>
              </form>

              <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6">
                <h3 className="text-sm font-extrabold text-slate-950">
                  {isAr ? "الجلسات النشطة" : "Active Sessions"}
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs">
                    <Laptop className="h-5 w-5 text-emerald-700" />
                    <div>
                      <div className="font-bold text-slate-950">MacBook Pro • Riyadh</div>
                      <div className="text-[11px] text-slate-500">Current Root Session</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                    <Smartphone className="h-5 w-5 text-slate-600" />
                    <div>
                      <div className="font-bold text-slate-950">iPhone 16 Pro • Safari</div>
                      <div className="text-[11px] text-slate-500">2h ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === "system" && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{isAr ? "قاعدة البيانات (PostgreSQL)" : "PostgreSQL Database"}</span>
                <Database className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-slate-950">11 ms</div>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <StatusBadge tone="emerald" pulse>Healthy</StatusBadge>
                <span className="font-mono text-slate-500">28 / 200 Conns</span>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{isAr ? "استهلاك الرام (RAM)" : "Memory / RAM"}</span>
                <HardDrive className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-slate-950">11.2 / 32 GB</div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[35%] rounded-full bg-emerald-600" />
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{isAr ? "المعالج (CPU Cluster)" : "CPU Utilization"}</span>
                <Cpu className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-slate-950">24%</div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[24%] rounded-full bg-emerald-600" />
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{isAr ? "محرك النظام و Meta API" : "System & Meta API"}</span>
                <Activity className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-emerald-700">99.98%</div>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <StatusBadge tone="emerald">v21.0 Live</StatusBadge>
                <span className="font-mono text-slate-500">Queue: 0ms</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "errors" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs font-semibold text-amber-950">
            <span>
              {isAr
                ? "سجل تشخيص الأخطاء التلقائي: يمكنك نسخ تفاصيل الخطأ أو فتح تذكرة دعم مباشر."
                : "Automatic system error diagnostics: copy JSON trace or escalate straight to Support."}
            </span>
            <Link
              href={`/${locale}/support`}
              className="rounded-xl bg-slate-950 px-3.5 py-2 text-[11px] font-bold text-white"
            >
              {isAr ? "فتح تذاكر الدعم" : "Open Support Desk"}
            </Link>
          </div>

          <div className="space-y-3">
            {errorLogs.map((er) => (
              <div
                key={er.id}
                className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:p-5"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-rose-100 px-2.5 py-0.5 font-mono text-xs font-extrabold text-rose-900">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {er.code}
                    </span>
                    <StatusBadge tone={er.severity === "critical" ? "rose" : "amber"}>
                      {er.module}
                    </StatusBadge>
                    <span className="text-xs font-bold text-slate-700">{er.tenant}</span>
                  </div>
                  <p className="text-xs text-slate-700">{er.message}</p>
                  <div className="font-mono text-[11px] text-slate-400">{er.time}</div>
                </div>

                <div className="flex flex-wrap shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyErrorTrace(er)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {copiedErrorId === er.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{isAr ? "نسخ الخطأ" : "Copy"}</span>
                  </button>
                  <Link
                    href={`/${locale}/support?errorCode=${encodeURIComponent(er.code)}&title=${encodeURIComponent(`${er.code}: ${er.module}`)}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    <LifeBuoy className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{isAr ? "إبلاغ الدعم" : "Report Error"}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
