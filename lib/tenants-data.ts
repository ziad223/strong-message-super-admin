"use client";

import { useEffect, useState } from "react";

export interface TenantCompanyUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "Owner" | "Supervisor" | "Agent" | "Billing";
  status: "active" | "suspended";
  lastActive: string;
}

export interface TenantRechargeLog {
  id: string;
  amountSar: number;
  method: string;
  rechargedBy: string;
  rechargedByUserId: string;
  time: string;
}

export interface TenantPlanRequest {
  id: string;
  requestType: "renew" | "upgrade";
  targetPlan: "starter" | "growth" | "enterprise";
  billingCycle: "monthly" | "annual";
  requestedBy: string;
  requestedByUserId: string;
  notes: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export interface TenantErrorRecord {
  id: string;
  code: string;
  module: string;
  message: string;
  severity: "warning" | "critical";
  time: string;
}

export interface TenantRecord {
  id: string;
  name: string;
  nameEn: string;
  email: string;
  wabaId: string;
  phone: string;
  plan: "starter" | "growth" | "enterprise";
  used: number;
  quota: number;
  quality: "GREEN" | "YELLOW";
  status: "active" | "suspended";
  ownerName: string;
  ownerUserId: string;
  crNumber: string;
  taxNumber: string;
  storePlatform: string;
  city: string;
  walletSar: number;
  seatsUsed: number;
  seatsLimit: number;
  wabaNumbers: number;
  wabaLimit: number;
  joinedAt: string;
  renewalDate: string;
  users: TenantCompanyUser[];
  rechargeLogs: TenantRechargeLog[];
  planRequests: TenantPlanRequest[];
  errorLogs: TenantErrorRecord[];
}

export const INITIAL_TENANTS: TenantRecord[] = [
  {
    id: "t-101",
    name: "متجر نخبة العود",
    nameEn: "Nukhba Oud Store",
    email: "ops@nukhba.sa",
    wabaId: "WABA-492019",
    phone: "+966 55 842 9010",
    plan: "growth",
    used: 28400,
    quota: 35000,
    quality: "GREEN",
    status: "active",
    ownerName: "سارة المنصور",
    ownerUserId: "USR-ADM-101",
    crNumber: "1010648920",
    taxNumber: "310492817400003",
    storePlatform: "Salla Plus",
    city: "الرياض • السعودية",
    walletSar: 3975,
    seatsUsed: 9,
    seatsLimit: 15,
    wabaNumbers: 1,
    wabaLimit: 2,
    joinedAt: "2026-03-14",
    renewalDate: "2027-01-01",
    users: [
      {
        id: "USR-ADM-101",
        name: "سارة المنصور",
        email: "sarah@nukhba.sa",
        phone: "+966 55 842 9010",
        role: "Owner",
        status: "active",
        lastActive: "2m ago",
      },
      {
        id: "USR-ADM-102",
        name: "عمر الحربي",
        email: "omar@nukhba.sa",
        phone: "+966 50 441 8821",
        role: "Supervisor",
        status: "active",
        lastActive: "18m ago",
      },
      {
        id: "USR-ADM-103",
        name: "لمى الزهراني",
        email: "lama@nukhba.sa",
        phone: "+966 54 320 1190",
        role: "Agent",
        status: "active",
        lastActive: "1h ago",
      },
    ],
    rechargeLogs: [
      {
        id: "AUD-RCG-901",
        amountSar: 400,
        method: "Mada •••• 4421",
        rechargedBy: "سارة المنصور",
        rechargedByUserId: "USR-ADM-101",
        time: "2026-12-13 11:20",
      },
      {
        id: "AUD-RCG-884",
        amountSar: 1500,
        method: "Apple Pay",
        rechargedBy: "عمر الحربي",
        rechargedByUserId: "USR-ADM-102",
        time: "2026-11-28 16:05",
      },
    ],
    planRequests: [
      {
        id: "REQ-2026-14",
        requestType: "upgrade",
        targetPlan: "enterprise",
        billingCycle: "annual",
        requestedBy: "سارة المنصور",
        requestedByUserId: "USR-ADM-101",
        notes: "نحتاج زيادة السعة قبل موسم رمضان إلى 250,000 محادثة.",
        status: "pending",
        createdAt: "2026-12-13 10:15",
      },
    ],
    errorLogs: [
      {
        id: "ERR-1",
        code: "ERR-WH-502",
        module: "Webhook Dispatch",
        message: "Callback https://api.nukhba-oud.sa timed out after 2000ms",
        severity: "critical",
        time: "2026-12-12 18:38",
      },
    ],
  },
  {
    id: "t-102",
    name: "مجموعة أطياف للأزياء",
    nameEn: "Atyaf Fashion Group",
    email: "tech@atyaf.ae",
    wabaId: "WABA-881204",
    phone: "+971 50 912 4400",
    plan: "enterprise",
    used: 142000,
    quota: 250000,
    quality: "GREEN",
    status: "active",
    ownerName: "نورة القاسمي",
    ownerUserId: "USR-ADM-201",
    crNumber: "CN-4029181",
    taxNumber: "100492817200003",
    storePlatform: "Shopify Plus",
    city: "دبي • الإمارات",
    walletSar: 14200,
    seatsUsed: 28,
    seatsLimit: 50,
    wabaNumbers: 4,
    wabaLimit: 10,
    joinedAt: "2026-01-22",
    renewalDate: "2027-01-22",
    users: [
      {
        id: "USR-ADM-201",
        name: "نورة القاسمي",
        email: "noura@atyaf.ae",
        phone: "+971 50 912 4400",
        role: "Owner",
        status: "active",
        lastActive: "10m ago",
      },
      {
        id: "USR-ADM-204",
        name: "عمر الحربي",
        email: "finance@atyaf.ae",
        phone: "+971 50 882 3100",
        role: "Billing",
        status: "active",
        lastActive: "45m ago",
      },
    ],
    rechargeLogs: [
      {
        id: "AUD-RCG-870",
        amountSar: 5000,
        method: "Bank Wire",
        rechargedBy: "عمر الحربي",
        rechargedByUserId: "USR-ADM-204",
        time: "2026-12-09 13:10",
      },
    ],
    planRequests: [],
    errorLogs: [],
  },
  {
    id: "t-103",
    name: "مجمع رعاية الطبي",
    nameEn: "Riaya Medical Center",
    email: "it@riaya.med.sa",
    wabaId: "WABA-330912",
    phone: "+966 50 119 3022",
    plan: "growth",
    used: 19200,
    quota: 35000,
    quality: "YELLOW",
    status: "active",
    ownerName: "د. فهد الدوسري",
    ownerUserId: "USR-ADM-309",
    crNumber: "1010928371",
    taxNumber: "300918273600003",
    storePlatform: "Custom HIS Webhook",
    city: "جدة • السعودية",
    walletSar: 1250,
    seatsUsed: 11,
    seatsLimit: 15,
    wabaNumbers: 1,
    wabaLimit: 2,
    joinedAt: "2026-05-03",
    renewalDate: "2027-02-01",
    users: [
      {
        id: "USR-ADM-309",
        name: "د. فهد الدوسري",
        email: "it@riaya.med.sa",
        phone: "+966 50 119 3022",
        role: "Owner",
        status: "active",
        lastActive: "12m ago",
      },
    ],
    rechargeLogs: [
      {
        id: "AUD-RCG-851",
        amountSar: 750,
        method: "Mada •••• 1902",
        rechargedBy: "د. فهد الدوسري",
        rechargedByUserId: "USR-ADM-309",
        time: "2026-12-05 09:45",
      },
    ],
    planRequests: [],
    errorLogs: [
      {
        id: "ERR-2",
        code: "ERR-META-131047",
        module: "Templates",
        message: "Quality rating dropped to YELLOW on campaign #CMP-41",
        severity: "warning",
        time: "2026-12-13 08:50",
      },
    ],
  },
  {
    id: "t-104",
    name: "متجر وميض للالكترونيات",
    nameEn: "Wameed Electronics",
    email: "admin@wameed.eg",
    wabaId: "WABA-109482",
    phone: "+20 10 2231 8900",
    plan: "starter",
    used: 4950,
    quota: 5000,
    quality: "GREEN",
    status: "suspended",
    ownerName: "أحمد السعيد",
    ownerUserId: "USR-ADM-405",
    crNumber: "EG-882910",
    taxNumber: "209-182-774",
    storePlatform: "Zid",
    city: "القاهرة • مصر",
    walletSar: 120,
    seatsUsed: 3,
    seatsLimit: 3,
    wabaNumbers: 1,
    wabaLimit: 1,
    joinedAt: "2026-08-19",
    renewalDate: "2026-12-19",
    users: [
      {
        id: "USR-ADM-405",
        name: "أحمد السعيد",
        email: "admin@wameed.eg",
        phone: "+20 10 2231 8900",
        role: "Owner",
        status: "suspended",
        lastActive: "3d ago",
      },
    ],
    rechargeLogs: [],
    planRequests: [
      {
        id: "REQ-2026-12",
        requestType: "renew",
        targetPlan: "growth",
        billingCycle: "monthly",
        requestedBy: "أحمد السعيد",
        requestedByUserId: "USR-ADM-405",
        notes: "ترقية إلى باقة نمو الأعمال لفتح الحصة وتفعيل الحساب.",
        status: "pending",
        createdAt: "2026-12-12 20:10",
      },
    ],
    errorLogs: [
      {
        id: "ERR-3",
        code: "ERR-QUOTA-429",
        module: "Gateway Quota",
        message: "Monthly limit 5,000 reached (99% utilized)",
        severity: "critical",
        time: "2026-12-12 20:05",
      },
    ],
  },
];

const TENANTS_KEY = "store_message_tenants_v1";

export function useTenantsStore() {
  const [tenants, setTenants] = useState<TenantRecord[]>(INITIAL_TENANTS);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(TENANTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as TenantRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setTenants(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const updateTenants = (
    next: TenantRecord[] | ((prev: TenantRecord[]) => TenantRecord[])
  ) => {
    setTenants((prev) => {
      const resolved = typeof next === "function" ? next(prev) : next;
      try {
        window.localStorage.setItem(TENANTS_KEY, JSON.stringify(resolved));
      } catch {
        // ignore
      }
      return resolved;
    });
  };

  return [tenants, updateTenants] as const;
}
