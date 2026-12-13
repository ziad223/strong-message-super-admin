"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  CreditCard,
  Edit3,
  LifeBuoy,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CustomSelect } from "@/components/ui/custom-select";
import { PrecisionInput, StatusBadge } from "@/components/ui/custom-fields";
import { type TenantRecord, useTenantsStore } from "@/lib/tenants-data";
import { useSupportTickets } from "@/lib/support-store";

export function TenantProfileClient({
  locale,
  tenantId,
}: {
  locale: Locale;
  tenantId: string;
}) {
  const isAr = locale === "ar";
  const [tenants, setTenants] = useTenantsStore();
  const [tickets] = useSupportTickets();
  const [tab, setTab] = useState<
    "overview" | "users" | "wallet" | "requests" | "errors"
  >("overview");
  const [editOpen, setEditOpen] = useState(false);
  const [toast, setToast] = useState("");

  const tenant = tenants.find((t) => t.id === tenantId) ?? tenants[0];
  const [draftPlan, setDraftPlan] = useState<TenantRecord["plan"]>(tenant.plan);
  const [draftQuota, setDraftQuota] = useState<number>(tenant.quota);

  const companyTickets = tickets.filter((t) => t.tenantId === tenant.id);
  const usagePct = Math.min(100, Math.round((tenant.used / Math.max(1, tenant.quota)) * 100));

  const toggleCompanyStatus = () => {
    setTenants(
      tenants.map((t) =>
        t.id === tenant.id
          ? { ...t, status: t.status === "active" ? "suspended" : "active" }
          : t
      )
    );
    setToast(
      isAr ? "تم تحديث حالة تفعيل الشركة بنجاح" : "Company activation status updated"
    );
    setTimeout(() => setToast(""), 2500);
  };

  const handleSaveQuota = (e: React.FormEvent) => {
    e.preventDefault();
    setTenants(
      tenants.map((t) =>
        t.id === tenant.id ? { ...t, plan: draftPlan, quota: draftQuota } : t
      )
    );
    setEditOpen(false);
    setToast(isAr ? "تم حفظ تحديث الباقة والحصة الشهرية" : "Plan & monthly quota saved");
    setTimeout(() => setToast(""), 2500);
  };

  const handlePlanRequestAction = (reqId: string, action: "approved" | "rejected") => {
    setTenants(
      tenants.map((t) => {
        if (t.id !== tenant.id) return t;
        const req = t.planRequests.find((r) => r.id === reqId);
        const nextPlan =
          action === "approved" && req ? req.targetPlan : t.plan;
        const nextQuota =
          action === "approved" && req
            ? req.targetPlan === "enterprise"
              ? 250000
              : req.targetPlan === "growth"
                ? 35000
                : 5000
            : t.quota;
        return {
          ...t,
          plan: nextPlan,
          quota: nextQuota,
          status: action === "approved" ? "active" : t.status,
          planRequests: t.planRequests.map((r) =>
            r.id === reqId ? { ...r, status: action } : r
          ),
        };
      })
    );
    setToast(
      action === "approved"
        ? isAr
          ? "تم اعتماد طلب التجديد/الترقية وتحديث باقة الشركة"
          : "Plan request approved and company quota updated"
        : isAr
          ? "تم رفض الطلب وتسجيل القرار"
          : "Plan request declined"
    );
    setTimeout(() => setToast(""), 3000);
  };

  const tabs = [
    { id: "overview" as const, label: isAr ? "البيانات والاستهلاك" : "Overview & Usage" },
    { id: "users" as const, label: isAr ? `المستخدمون (${tenant.users.length})` : `Users (${tenant.users.length})` },
    { id: "wallet" as const, label: isAr ? "سجل الشحن والتدقيق" : "Wallet & Recharge Audit" },
    { id: "requests" as const, label: isAr ? `طلبات الباقة (${tenant.planRequests.length})` : `Plan Requests (${tenant.planRequests.length})` },
    { id: "errors" as const, label: isAr ? `الأخطاء والتذاكر (${tenant.errorLogs.length + companyTickets.length})` : `Errors & Tickets` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/${locale}/tenants`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          <span>{isAr ? "العودة لقائمة الشركات" : "Back to Tenants"}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setDraftPlan(tenant.plan);
              setDraftQuota(tenant.quota);
              setEditOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5 text-emerald-600" />
            <span>{isAr ? "تعديل الباقة والحصة" : "Edit Quota & Plan"}</span>
          </button>
          <button
            type="button"
            onClick={toggleCompanyStatus}
            className={`rounded-xl px-4 py-2 text-xs font-bold text-white cursor-pointer ${
              tenant.status === "active"
                ? "bg-rose-600 hover:bg-rose-700"
                : "bg-emerald-600 hover:bg-emerald-700"
            }`}
          >
            {tenant.status === "active"
              ? isAr
                ? "إيقاف مؤقت للشركة"
                : "Suspend Company"
              : isAr
                ? "تفعيل الشركة"
                : "Activate Company"}
          </button>
        </div>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-950">
          <CheckCircle2 className="h-4 w-4 text-emerald-700" />
          <span>{toast}</span>
        </div>
      )}

      {/* Company Executive Header */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-emerald-400 shadow-md sm:h-14 sm:w-14">
              <Building2 className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-extrabold text-slate-950 sm:text-2xl">
                  {isAr ? tenant.name : tenant.nameEn}
                </h1>
                <StatusBadge
                  tone={tenant.status === "active" ? "emerald" : "rose"}
                  pulse={tenant.status === "active"}
                >
                  {tenant.status === "active"
                    ? isAr
                      ? "نشط"
                      : "Active"
                    : isAr
                      ? "موقوف"
                      : "Suspended"}
                </StatusBadge>
                <StatusBadge tone={tenant.quality === "GREEN" ? "emerald" : "amber"}>
                  Meta: {tenant.quality}
                </StatusBadge>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="font-mono font-bold text-emerald-700">{tenant.wabaId}</span>
                <span>•</span>
                <span dir="ltr" className="font-mono">{tenant.phone}</span>
                <span>•</span>
                <span>{tenant.storePlatform}</span>
                <span>•</span>
                <span>{tenant.city}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs">
            <div className="font-bold text-emerald-900">
              {isAr ? "عزل أمني كامل" : "Strict Security Isolation"}
            </div>
            <div className="mt-0.5 text-[11px] text-emerald-800">
              {isAr
                ? "معاينة السوبر أدمن لا تكشف كلمات المرور ولا تسمح بالدخول المباشر للوحة التاجر."
                : "Passwords and direct tenant workspace access remain strictly masked."}
            </div>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="text-[11px] font-semibold text-slate-500">
              {isAr ? "الاستهلاك الشهري" : "Monthly Usage"}
            </div>
            <div className="mt-1 font-mono text-xl font-extrabold text-slate-950">
              {tenant.used.toLocaleString("en-US")} / {tenant.quota.toLocaleString("en-US")}
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-emerald-600" style={{ width: `${usagePct}%` }} />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="text-[11px] font-semibold text-slate-500">
              {isAr ? "رصيد محفظة Meta" : "Meta Wallet Balance"}
            </div>
            <div className="mt-1 font-mono text-xl font-extrabold text-emerald-700">
              {tenant.walletSar.toLocaleString("en-US")} {isAr ? "ر.س" : "SAR"}
            </div>
            <div className="mt-1 text-[11px] text-slate-500">
              {isAr ? "الباقة:" : "Plan:"} <span className="font-mono uppercase font-bold">{tenant.plan}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="text-[11px] font-semibold text-slate-500">
              {isAr ? "الموظفون وأرقام WABA" : "Seats & WABA Numbers"}
            </div>
            <div className="mt-1 font-mono text-xl font-extrabold text-slate-950">
              {tenant.seatsUsed}/{tenant.seatsLimit} • {tenant.wabaNumbers}/{tenant.wabaLimit}
            </div>
            <div className="mt-1 text-[11px] text-slate-500">
              {isAr ? "تاريخ التجديد:" : "Renewal:"} <span className="font-mono">{tenant.renewalDate}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="text-[11px] font-semibold text-slate-500">
              {isAr ? "مالك الحساب" : "Account Owner"}
            </div>
            <div className="mt-1 text-sm font-extrabold text-slate-950">
              {tenant.ownerName}
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-slate-500">
              {tenant.ownerUserId} • {tenant.email}
            </div>
          </div>
        </div>

        {/* Profile Sub-Tabs */}
        <div className="mt-6 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                tab === t.id
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-900"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {tab === "overview" && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-3">
            <h2 className="text-base font-extrabold text-slate-950">
              {isAr ? "البيانات القانونية والتجارية للشركة" : "Legal & Commercial Registration"}
            </h2>
            <div className="divide-y divide-slate-100 text-xs">
              <div className="flex flex-wrap justify-between gap-2 py-2.5">
                <span className="text-slate-500">{isAr ? "السجل التجاري (CR)" : "CR Number"}</span>
                <span className="font-mono font-bold text-slate-900">{tenant.crNumber}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-2.5">
                <span className="text-slate-500">{isAr ? "الرقم الضريبي (VAT)" : "VAT Tax ID"}</span>
                <span className="font-mono font-bold text-slate-900">{tenant.taxNumber}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-2.5">
                <span className="text-slate-500">{isAr ? "منصة المتجر المرتبطة" : "Storefront Stack"}</span>
                <span className="font-bold text-emerald-700">{tenant.storePlatform}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-2.5">
                <span className="text-slate-500">{isAr ? "تاريخ الانضمام" : "Joined Date"}</span>
                <span className="font-mono text-slate-900">{tenant.joinedAt}</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-3">
            <h2 className="text-base font-extrabold text-slate-950">
              {isAr ? "ملخص الصلاحيات والعزل الأمني" : "Security & Compliance Summary"}
            </h2>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 space-y-2">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>{isAr ? "حماية بيانات تسجيل الدخول" : "Credential Isolation Active"}</span>
              </div>
              <p>
                {isAr
                  ? "كلمات المرور مشفرة بـ Argon2id ولا يمكن استعراضها من السوبر أدمن، كما تم تعطيل الدخول المباشر للوحة التاجر لحماية خصوصية المحادثات."
                  : "Merchant passwords are hashed and never visible to Super Admin; direct tenant workspace impersonation is disabled."}
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === "users" && (
        <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
              <Users className="h-4 w-4 text-emerald-600" />
              <span>{isAr ? "مستخدمو الشركة (بدون كلمات مرور)" : "Company Team Members"}</span>
            </h2>
            <Link
              href={`/${locale}/users`}
              className="rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              {isAr ? "+ إضافة مستخدم للشركة" : "+ Add Company User"}
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="border-b border-slate-100 bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3.5 text-start font-bold">ID</th>
                  <th className="px-5 py-3.5 text-start font-bold">{isAr ? "الاسم" : "Name"}</th>
                  <th className="px-5 py-3.5 text-start font-bold">{isAr ? "البريد والهاتف" : "Contact"}</th>
                  <th className="px-5 py-3.5 text-start font-bold">{isAr ? "الصلاحية" : "Role"}</th>
                  <th className="px-5 py-3.5 text-start font-bold">{isAr ? "الحالة" : "Status"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tenant.users.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-6 text-center text-slate-400">
                      {isAr ? "لا يوجد مستخدمون مسجلون بعد." : "No users recorded yet."}
                    </td>
                  </tr>
                ) : (
                  tenant.users.map((u) => (
                    <tr key={u.id}>
                      <td className="px-5 py-4 font-mono font-bold text-emerald-700">{u.id}</td>
                      <td className="px-5 py-4 font-bold text-slate-950">{u.name}</td>
                      <td className="px-5 py-4 text-slate-600">
                        <div>{u.email}</div>
                        <div dir="ltr" className="font-mono text-[11px] text-slate-400">{u.phone}</div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold">
                          {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge tone={u.status === "active" ? "emerald" : "rose"}>
                          {u.status === "active" ? (isAr ? "نشط" : "Active") : (isAr ? "موقوف" : "Suspended")}
                        </StatusBadge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "wallet" && (
        <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs">
          <div className="border-b border-slate-100 px-4 py-4 sm:px-6">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
              <Wallet className="h-4 w-4 text-emerald-600" />
              <span>{isAr ? "سجل عمليات شحن المحفظة وتدقيق الأمان" : "Wallet Recharge & Security Audit Log"}</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="border-b border-slate-100 bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3.5 text-start font-bold">Ref ID</th>
                  <th className="px-5 py-3.5 text-start font-bold">{isAr ? "المبلغ" : "Amount"}</th>
                  <th className="px-5 py-3.5 text-start font-bold">{isAr ? "قام بالشحن (المستخدم)" : "Recharged By"}</th>
                  <th className="px-5 py-3.5 text-start font-bold">{isAr ? "الوسيلة" : "Method"}</th>
                  <th className="px-5 py-3.5 text-start font-bold">{isAr ? "التوقيت" : "Timestamp"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tenant.rechargeLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-6 text-center text-slate-400">
                      {isAr ? "لا توجد عمليات شحن مسجلة." : "No recharge transactions yet."}
                    </td>
                  </tr>
                ) : (
                  tenant.rechargeLogs.map((r) => (
                    <tr key={r.id}>
                      <td className="px-5 py-4 font-mono font-bold text-slate-900">{r.id}</td>
                      <td className="px-5 py-4 font-mono font-extrabold text-emerald-700">
                        +{r.amountSar.toLocaleString("en-US")} {isAr ? "ر.س" : "SAR"}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-slate-900">{r.rechargedBy}</div>
                        <div className="font-mono text-[11px] text-slate-500">{r.rechargedByUserId}</div>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{r.method}</td>
                      <td className="px-5 py-4 font-mono text-slate-500">{r.time}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "requests" && (
        <div className="space-y-3">
          {tenant.planRequests.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
              {isAr ? "لا توجد طلبات تجديد أو تغيير باقة معلقة لهذه الشركة." : "No plan renewal or change requests."}
            </div>
          ) : (
            tenant.planRequests.map((req) => (
              <div
                key={req.id}
                className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-extrabold text-slate-950">{req.id}</span>
                    <StatusBadge tone={req.status === "approved" ? "emerald" : req.status === "rejected" ? "rose" : "amber"}>
                      {req.status === "approved"
                        ? isAr ? "معتمد" : "Approved"
                        : req.status === "rejected"
                          ? isAr ? "مرفوض" : "Rejected"
                          : isAr ? "بانتظار المراجعة" : "Pending Review"}
                    </StatusBadge>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold">
                      <CreditCard className="h-3 w-3 text-emerald-600" />
                      {req.requestType.toUpperCase()} → {req.targetPlan.toUpperCase()} ({req.billingCycle})
                    </span>
                  </div>
                  <p className="text-xs text-slate-700">{req.notes}</p>
                  <div className="text-[11px] text-slate-500">
                    {isAr ? "مقدم الطلب:" : "Requested by:"} {req.requestedBy} ({req.requestedByUserId}) • {req.createdAt}
                  </div>
                </div>

                {req.status === "pending" && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handlePlanRequestAction(req.id, "approved")}
                      className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                    >
                      {isAr ? "اعتماد وتطبيق الباقة" : "Approve & Apply"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePlanRequestAction(req.id, "rejected")}
                      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                    >
                      {isAr ? "رفض" : "Decline"}
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {tab === "errors" && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-3">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              <span>{isAr ? "سجل أخطاء الشركة" : "Company Error Log"}</span>
            </h2>
            {tenant.errorLogs.length === 0 ? (
              <p className="text-xs text-slate-500">{isAr ? "لا توجد أخطاء مسجلة." : "No errors recorded."}</p>
            ) : (
              tenant.errorLogs.map((er) => (
                <div key={er.id} className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-extrabold text-rose-900">{er.code}</span>
                    <StatusBadge tone={er.severity === "critical" ? "rose" : "amber"}>{er.module}</StatusBadge>
                  </div>
                  <p className="mt-1.5 text-slate-700">{er.message}</p>
                  <div className="mt-1 font-mono text-[10px] text-slate-400">{er.time}</div>
                </div>
              ))
            )}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
                <LifeBuoy className="h-4 w-4 text-emerald-600" />
                <span>{isAr ? "تذاكر الدعم المرتبطة" : "Linked Support Tickets"}</span>
              </h2>
              <Link
                href={`/${locale}/support`}
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                {isAr ? "فتح مركز الدعم" : "Open Support"}
              </Link>
            </div>
            {companyTickets.length === 0 ? (
              <p className="text-xs text-slate-500">{isAr ? "لا توجد تذاكر دعم مفتوحة." : "No tickets for this tenant."}</p>
            ) : (
              companyTickets.map((t) => (
                <div key={t.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-extrabold text-slate-950">#{t.id}</span>
                    <StatusBadge tone={t.status === "resolved" ? "emerald" : "amber"}>{t.status}</StatusBadge>
                  </div>
                  <div className="mt-1.5 font-bold text-slate-900">{t.title}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Edit Quota Modal */}
      {editOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-base font-extrabold text-slate-950">
                {isAr ? "تعديل باقة وحصة الشركة" : "Edit Company Plan & Quota"}
              </h2>
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveQuota} className="mt-4 space-y-4">
              <CustomSelect
                label={isAr ? "الباقة" : "Plan"}
                value={draftPlan}
                onChange={(v) => setDraftPlan(v as TenantRecord["plan"])}
                options={[
                  { value: "starter", label: "Starter" },
                  { value: "growth", label: "Growth" },
                  { value: "enterprise", label: "Enterprise" },
                ]}
              />
              <PrecisionInput
                type="number"
                mono
                label={isAr ? "حد المحادثات الشهري" : "Monthly Quota"}
                value={draftQuota}
                onChange={(e) => setDraftQuota(Number(e.target.value) || 1000)}
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  {isAr ? "حفظ" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
