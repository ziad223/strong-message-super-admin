"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  ShieldAlert,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import {
  CopyField,
  PhoneCodeInput,
  PrecisionInput,
  StatusBadge,
} from "@/components/ui/custom-fields";

const FIRST_SUPER_KEY = "store_message_first_super_created_v1";

export function SuperLoginClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const router = useRouter();
  const [email, setEmail] = useState("root@storemessage.net");
  const [password, setPassword] = useState("••••••••••••");
  const [totp, setTotp] = useState("492810");
  const [firstCreated, setFirstCreated] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFirstCreated(window.localStorage.getItem(FIRST_SUPER_KEY) === "true");
    } catch {
      // ignore
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/${locale}`);
  };

  return (
    <div className="min-h-screen bg-[#f4f7f5] bg-grid-emerald flex flex-col justify-between p-4 sm:p-6">
      <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 py-2">
        <BrandLogo
          locale={locale}
          subtitle={isAr ? "بوابة الإدارة العليا المخفية" : "Hidden Root Control"}
          href={`/${locale}/login`}
        />
        <LanguageSwitcher locale={locale} label={isAr ? "English" : "العربية"} />
      </header>

      <main className="mx-auto my-4 w-full max-w-md rounded-[28px] border border-amber-200/80 bg-white/95 p-4 shadow-2xl shadow-emerald-950/10 backdrop-blur-xl sm:my-8 sm:rounded-[32px] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-extrabold text-amber-900">
            <ShieldCheck className="h-3.5 w-3.5" />
            {isAr ? "دخول السوبر أدمن فقط • معزول" : "Root Operator Only • Hidden"}
          </span>
          <StatusBadge tone="emerald">TLS 1.3</StatusBadge>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold text-slate-950">
          {isAr ? "تسجيل دخول السوبر أدمن" : "Super Admin Sign In"}
        </h1>
        <p className="mt-1.5 text-xs text-slate-500">
          {isAr
            ? "بوابة خاصة وفريدة لإدارة المنصة بالكامل — غير ظاهرة في الموقع التسويقي."
            : "Private root operator gateway — never exposed on the public marketing site."}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <PrecisionInput
            required
            type="email"
            label={isAr ? "البريد الإداري الأعلى" : "Root Email"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leadingIcon={<Mail className="h-4 w-4" />}
          />
          <PrecisionInput
            required
            type="password"
            label={isAr ? "كلمة المرور" : "Password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            leadingIcon={<Lock className="h-4 w-4" />}
          />
          <PrecisionInput
            required
            mono
            label={isAr ? "رمز التحقق الثنائي (2FA Authenticator)" : "2FA Authenticator Code"}
            value={totp}
            onChange={(e) => setTotp(e.target.value)}
            leadingIcon={<KeyRound className="h-4 w-4" />}
          />

          <div className="flex items-center justify-between text-xs">
            <Link
              href={`/${locale}/forgot-password`}
              className="font-bold text-emerald-700 hover:underline"
            >
              {isAr ? "هل نسيت كلمة المرور؟" : "Forgot password?"}
            </Link>
            {!firstCreated && (
              <Link
                href={`/${locale}/setup`}
                className="font-bold text-amber-700 hover:underline"
              >
                {isAr ? "إنشاء أول سوبر أدمن" : "First Root Setup"}
              </Link>
            )}
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-bold text-white shadow-xl hover:bg-slate-800 cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>{isAr ? "دخول إلى مركز القيادة" : "Enter Control Plane"}</span>
          </button>
        </form>
      </main>

      <footer className="text-center font-mono text-[11px] text-slate-400">
        Store Message Root Security Gate • ME-CENTRAL-01
      </footer>
    </div>
  );
}

export function SuperSetupClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [alreadyCreated, setAlreadyCreated] = useState(false);
  const [justCreated, setJustCreated] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+966");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAlreadyCreated(window.localStorage.getItem(FIRST_SUPER_KEY) === "true");
    } catch {
      // ignore
    }
  }, []);

  const handleCreateFirstRoot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password) return;
    try {
      window.localStorage.setItem(FIRST_SUPER_KEY, "true");
    } catch {
      // ignore
    }
    setJustCreated(true);
    setAlreadyCreated(true);
  };

  return (
    <div className="min-h-screen bg-[#f4f7f5] bg-grid-emerald flex flex-col justify-between p-4 sm:p-6">
      <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 py-2">
        <BrandLogo
          locale={locale}
          subtitle={isAr ? "التهيئة الأولية للسوبر أدمن" : "First Root Provisioning"}
          href={`/${locale}/login`}
        />
        <LanguageSwitcher locale={locale} label={isAr ? "English" : "العربية"} />
      </header>

      <main className="mx-auto my-4 w-full max-w-lg rounded-[28px] border border-slate-200 bg-white/95 p-4 shadow-2xl sm:my-8 sm:rounded-[32px] sm:p-8">
        {justCreated ? (
          <div className="space-y-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h1 className="text-xl font-extrabold text-slate-950">
              {isAr
                ? "تم إنشاء حساب السوبر أدمن الأول بنجاح!"
                : "First Root Super Admin Created!"}
            </h1>
            <p className="text-xs leading-relaxed text-slate-600">
              {isAr
                ? "تم إغلاق صفحة الإنشاء الأولية تلقائياً لحماية النظام. احفظ مفتاح الاسترداد التالي ثم سجّل الدخول:"
                : "Public Root setup is now permanently locked. Save your recovery key and sign in:"}
            </p>
            <CopyField
              label={isAr ? "مفتاح الاسترداد الأعلى (Recovery Key)" : "Root Recovery Key"}
              value="SM-ROOT-2026-99A4-F81C"
            />
            <Link
              href={`/${locale}/login`}
              className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-5 py-3.5 text-xs font-bold text-white hover:bg-slate-800"
            >
              {isAr ? "الدخول بحساب السوبر أدمن" : "Proceed to Root Sign In"}
            </Link>
          </div>
        ) : alreadyCreated ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
              <ShieldAlert className="h-7 w-7" />
            </div>
            <h1 className="text-xl font-extrabold text-slate-950">
              {isAr
                ? "تم تأسيس أول سوبر أدمن مسبقاً — الصفحة مقفلة"
                : "Initial Setup Locked — First Root Already Exists"}
            </h1>
            <p className="text-xs leading-relaxed text-slate-600">
              {isAr
                ? "يُسمح بإنشاء أول حساب سوبر أدمن فقط من هذه الصفحة. لإضافة مشرفين جدد، يرجى تسجيل الدخول ثم إضافتهم من صفحة «المستخدمون والصلاحيات»."
                : "Only the very first Root Super Admin may be created here. Sign in to add more operators via Users & Roles."}
            </p>
            <Link
              href={`/${locale}/login`}
              className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-5 py-3.5 text-xs font-bold text-white hover:bg-slate-800"
            >
              {isAr ? "الانتقال لتسجيل دخول السوبر أدمن" : "Go to Root Sign In"}
            </Link>
          </div>
        ) : (
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-extrabold text-amber-900">
              <UserPlus className="h-3.5 w-3.5" />
              {isAr ? "تأسيس أول سوبر أدمن فقط" : "Create First Root Super Admin Only"}
            </span>
            <h1 className="mt-4 text-2xl font-extrabold text-slate-950">
              {isAr ? "إنشاء حساب السوبر أدمن الأول" : "Initialize Root Super Admin"}
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              {isAr
                ? "هذه الصفحة تعمل لمرة واحدة فقط لتأسيس المالك الأعلى للمنصة وتُغلق تلقائياً بعد الإنشاء."
                : "One-time setup for the primary platform operator; locks permanently after creation."}
            </p>

            <form onSubmit={handleCreateFirstRoot} className="mt-6 space-y-4">
              <PrecisionInput
                required
                label={isAr ? "الاسم الكامل" : "Full Name"}
                placeholder={isAr ? "مثال: طارق المنصور" : "Tariq Al-Mansoor"}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <PrecisionInput
                required
                type="email"
                label={isAr ? "البريد الإداري (Root Email)" : "Root Email"}
                placeholder="root@storemessage.net"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leadingIcon={<Mail className="h-4 w-4" />}
              />
              <PhoneCodeInput
                label={isAr ? "رقم الجوال للطوارئ" : "Emergency Mobile"}
                countryCode={countryCode}
                onCountryCodeChange={setCountryCode}
                value={phone}
                onChange={setPhone}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <PrecisionInput
                  required
                  type="password"
                  label={isAr ? "كلمة المرور القوية" : "Strong Password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  leadingIcon={<Lock className="h-4 w-4" />}
                />
                <PrecisionInput
                  required
                  type="password"
                  label={isAr ? "تأكيد كلمة المرور" : "Confirm Password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  leadingIcon={<Lock className="h-4 w-4" />}
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-bold text-white hover:bg-slate-800 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>{isAr ? "تأسيس أول سوبر أدمن وإغلاق التسجيل" : "Create First Root & Lock Setup"}</span>
              </button>
            </form>
          </div>
        )}
      </main>

      <footer className="text-center font-mono text-[11px] text-slate-400">
        Store Message • One-Time Root Setup
      </footer>
    </div>
  );
}

export function SuperForgotPasswordClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [step, setStep] = useState<"request" | "verify" | "done">("request");
  const [email, setEmail] = useState("root@storemessage.net");
  const [recoveryCode, setRecoveryCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <div className="min-h-screen bg-[#f4f7f5] bg-grid-emerald flex flex-col justify-between p-4 sm:p-6">
      <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 py-2">
        <BrandLogo
          locale={locale}
          subtitle={isAr ? "استعادة السوبر أدمن" : "Root Recovery"}
          href={`/${locale}/login`}
        />
        <LanguageSwitcher locale={locale} label={isAr ? "English" : "العربية"} />
      </header>

      <main className="mx-auto my-4 w-full max-w-md rounded-[28px] border border-amber-200/80 bg-white/95 p-4 shadow-2xl sm:my-8 sm:rounded-[32px] sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-extrabold text-amber-900">
          <ShieldCheck className="h-3.5 w-3.5" />
          {isAr ? "استعادة حساب السوبر أدمن" : "Root Account Recovery"}
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-950">
          {isAr ? "هل نسيت كلمة المرور؟" : "Forgot Root Password?"}
        </h1>
        <p className="mt-1.5 text-xs text-slate-500">
          {isAr
            ? "تحقق عبر البريد الأعلى ومفتاح الاسترداد أو رمز 2FA لتعيين كلمة مرور جديدة."
            : "Verify your Root email and recovery/2FA code to reset password."}
        </p>

        {step === "request" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("verify");
            }}
            className="mt-6 space-y-4"
          >
            <PrecisionInput
              required
              type="email"
              label={isAr ? "البريد الإداري الأعلى" : "Root Email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leadingIcon={<Mail className="h-4 w-4" />}
            />
            <button
              type="submit"
              className="w-full rounded-2xl bg-slate-950 py-3.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              {isAr ? "إرسال رمز التحقق الآمن" : "Send Security Verification"}
            </button>
          </form>
        )}

        {step === "verify" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("done");
            }}
            className="mt-6 space-y-4"
          >
            <PrecisionInput
              required
              mono
              label={isAr ? "رمز 2FA أو مفتاح الاسترداد" : "2FA / Recovery Code"}
              placeholder="SM-ROOT-2026..."
              value={recoveryCode}
              onChange={(e) => setRecoveryCode(e.target.value)}
            />
            <PrecisionInput
              required
              type="password"
              label={isAr ? "كلمة المرور الجديدة" : "New Password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              leadingIcon={<Lock className="h-4 w-4" />}
            />
            <PrecisionInput
              required
              type="password"
              label={isAr ? "تأكيد كلمة المرور" : "Confirm Password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              leadingIcon={<Lock className="h-4 w-4" />}
            />
            <button
              type="submit"
              className="w-full rounded-2xl bg-emerald-600 py-3.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              {isAr ? "تحديث كلمة المرور" : "Reset Root Password"}
            </button>
          </form>
        )}

        {step === "done" && (
          <div className="mt-6 space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <div className="text-sm font-extrabold text-emerald-950">
              {isAr ? "تم تحديث كلمة مرور السوبر أدمن" : "Root Password Updated"}
            </div>
            <Link
              href={`/${locale}/login`}
              className="inline-flex w-full items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-xs font-bold text-white"
            >
              {isAr ? "تسجيل الدخول" : "Sign In"}
            </Link>
          </div>
        )}

        <div className="mt-5 text-center">
          <Link
            href={`/${locale}/login`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-700"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{isAr ? "العودة لتسجيل الدخول" : "Back to Sign In"}</span>
          </Link>
        </div>
      </main>

      <footer className="text-center font-mono text-[11px] text-slate-400">
        Store Message Root Security Gate
      </footer>
    </div>
  );
}
