"use client";

import { useEffect, useState } from "react";

export type SuperAdminRole =
  | "Root Operator"
  | "Platform Ops"
  | "Support Agent"
  | "Security & Audit";

export interface SuperAdminUserRow {
  id: string;
  name: string;
  nameEn: string;
  email: string;
  phone: string;
  role: SuperAdminRole;
  department: string;
  twoFactorEnabled: boolean;
  status: "active" | "suspended";
  lastActive: string;
  createdAt: string;
}

export const INITIAL_SUPER_USERS: SuperAdminUserRow[] = [
  {
    id: "USR-SA-001",
    name: "طارق المنصور",
    nameEn: "Tariq Al-Mansoor",
    email: "root@storemessage.net",
    phone: "+966 55 842 9010",
    role: "Root Operator",
    department: "Executive Control",
    twoFactorEnabled: true,
    status: "active",
    lastActive: "Online",
    createdAt: "2026-01-10",
  },
  {
    id: "USR-SA-002",
    name: "خالد السبيعي",
    nameEn: "Khaled Al-Subaie",
    email: "sec-ops@storemessage.net",
    phone: "+966 50 998 1122",
    role: "Security & Audit",
    department: "Security & Compliance",
    twoFactorEnabled: true,
    status: "active",
    lastActive: "14m ago",
    createdAt: "2026-03-04",
  },
  {
    id: "USR-SA-003",
    name: "نواف الشهري",
    nameEn: "Nawaf Al-Shehri",
    email: "ops@storemessage.net",
    phone: "+966 54 310 7788",
    role: "Platform Ops",
    department: "Meta Gateways & Infrastructure",
    twoFactorEnabled: true,
    status: "active",
    lastActive: "38m ago",
    createdAt: "2026-05-19",
  },
  {
    id: "USR-SA-004",
    name: "ريم المطيري",
    nameEn: "Reem Al-Mutairi",
    email: "support-lead@storemessage.net",
    phone: "+966 56 720 3314",
    role: "Support Agent",
    department: "Merchant Support Desk",
    twoFactorEnabled: true,
    status: "active",
    lastActive: "1h ago",
    createdAt: "2026-08-12",
  },
];

const STORAGE_KEY = "store_message_super_users_v1";
const EVENT_NAME = "store-message-super-users-updated";

export function useSuperUsersStore(): [
  SuperAdminUserRow[],
  (next: SuperAdminUserRow[]) => void,
] {
  const [users, setUsers] = useState<SuperAdminUserRow[]>(INITIAL_SUPER_USERS);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SuperAdminUserRow[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setUsers(parsed);
        }
      }
    } catch {
      // ignore
    }

    const onSync = () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          setUsers(JSON.parse(raw) as SuperAdminUserRow[]);
        }
      } catch {
        // ignore
      }
    };

    window.addEventListener(EVENT_NAME, onSync);
    window.addEventListener("storage", onSync);
    return () => {
      window.removeEventListener(EVENT_NAME, onSync);
      window.removeEventListener("storage", onSync);
    };
  }, []);

  const updateUsers = (next: SuperAdminUserRow[]) => {
    setUsers(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // ignore
    }
  };

  return [users, updateUsers];
}
