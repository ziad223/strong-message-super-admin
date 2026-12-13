"use client";

import { useState } from "react";
import { CheckCircle2, Server, Shield } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { CustomSelect } from "@/components/ui/custom-select";
import {
  CopyField,
  PrecisionInput,
  ToggleSwitch,
} from "@/components/ui/custom-fields";
import { ImagePickerCard } from "@/components/ui/image-picker";
import { usePlatformConfig } from "@/lib/platform-config";

export function GatewaysClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const isAr = locale === "ar";
  const { gateways } = dict.superAdmin;
  const [config, updateConfig] = usePlatformConfig();

  const [platformName, setPlatformName] = useState("Store Message");
  const [supportEmail, setSupportEmail] = useState("support@storemessage.net");
  const [metaAppId, setMetaAppId] = useState("104928174920184");
  const [rpsLimit, setRpsLimit] = useState(25000);
  const [retryPolicy, setRetryPolicy] = useState("exponential");
  const [autoFailover, setAutoFailover] = useState(true);
  const [strictHmac, setStrictHmac] = useState(true);
  const [saved, setSaved] = useState(false);

  const retryOptions = [
    {
      value: "exponential",
      label: isAr ? "إعادة محاولة أسّية (5 محاولات)" : "Exponential Backoff (5 retries)",
      badge: "Recommended",
    },
    {
      value: "linear",
      label: isAr ? "إعادة محاولة خطية (كل 30 ثانية)" : "Linear Interval (30s x 3)",
    },
    {
      value: "dlq",
      label: isAr ? "توجيه مباشر لقائمة الانتظار الميتة DLQ" : "Direct Dead-Letter Queue (DLQ)",
    },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="w-full max-w-4xl min-w-0 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-950">{gateways.title}</h1>
        <p className="mt-1 text-sm text-slate-500">{gateways.subtitle}</p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6"
      >
        <h2 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-base font-extrabold text-slate-950">
          <Server className="h-4 w-4 text-emerald-600" />
          <span>
            {isAr
              ? "إعدادات المنصة، الصورة، وبوابة Meta الرئيسية"
              : "Platform Branding, Media & Meta Cloud Gateway"}
          </span>
        </h2>

        <ImagePickerCard
          circular
          label={isAr ? "شعار المنصة / صورة المشغّل" : "Platform Brand Logo / Avatar"}
          value={config.superAdminAvatar}
          defaultValue=""
          uploadLabel={isAr ? "رفع شعار / صورة" : "Upload Logo"}
          resetLabel={isAr ? "افتراضي" : "Reset"}
          onChange={(url) => updateConfig({ ...config, superAdminAvatar: url })}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <PrecisionInput
            label={isAr ? "اسم المنصة الرسمي" : "Platform Display Name"}
            value={platformName}
            onChange={(e) => setPlatformName(e.target.value)}
          />
          <PrecisionInput
            type="email"
            label={isAr ? "بريد الدعم الفني" : "Support Email"}
            value={supportEmail}
            onChange={(e) => setSupportEmail(e.target.value)}
          />
          <PrecisionInput
            mono
            label={gateways.metaAppIdLabel}
            value={metaAppId}
            onChange={(e) => setMetaAppId(e.target.value)}
          />
          <CustomSelect
            label={gateways.retryPolicyLabel}
            value={retryPolicy}
            onChange={setRetryPolicy}
            options={retryOptions}
          />
        </div>

        <CopyField
          secret
          label={gateways.verifyTokenLabel}
          value="sm_meta_verify_9948102a8f7c"
          copyLabel={dict.common.actions.copy}
          copiedLabel={dict.common.actions.copied}
        />

        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-700">{gateways.globalThrottleLabel}</span>
            <span className="font-mono font-bold text-emerald-700">
              {rpsLimit.toLocaleString("en-US")} RPS
            </span>
          </div>
          <input
            type="range"
            min={5000}
            max={60000}
            step={1000}
            value={rpsLimit}
            onChange={(e) => setRpsLimit(Number(e.target.value))}
            className="mt-3 h-2 w-full cursor-pointer rounded-lg bg-emerald-200 accent-emerald-600"
          />
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
          <ToggleSwitch
            checked={autoFailover}
            onChange={setAutoFailover}
            label={
              isAr
                ? "تحويل المسار التلقائي بين العقد الإقليمية عند الضغط"
                : "Automatic multi-region failover on latency spikes"
            }
          />
          <ToggleSwitch
            checked={strictHmac}
            onChange={setStrictHmac}
            label={
              isAr
                ? "فرض التحقق الإلزامي لتوقيع HMAC-SHA256 لجميع المستأجرين"
                : "Enforce strict HMAC-SHA256 signature headers across all tenants"
            }
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              {isAr ? "تم تحديث إعدادات البوابة" : "Gateway configuration updated"}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Shield className="h-3.5 w-3.5 text-emerald-600" />
              TLS 1.3 / mTLS Enforced
            </span>
          )}

          <button
            type="submit"
            className="rounded-2xl bg-slate-950 px-6 py-3 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
          >
            {dict.common.actions.saveChanges}
          </button>
        </div>
      </form>
    </div>
  );
}
