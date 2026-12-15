"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type LinkedPartnerRole = "Womb Watcher" | "Spouse" | "Well Wisher";

export const LINKED_PARTNER_ROLES: LinkedPartnerRole[] = [
  "Womb Watcher",
  "Spouse",
  "Well Wisher",
];

export interface LinkedPartnerPermissions {
  careJourney: boolean;
  clinicVisits: boolean;
  financingOverview: boolean;
  repaymentStatus: boolean;
}

export interface LinkedPartner {
  id: string;
  fullName: string;
  phone: string;
  role: LinkedPartnerRole;
  accessMode: "view_only";
  status: "active" | "paused";
  permissions: LinkedPartnerPermissions;
  addedAt: string;
}

export type ViewerSession =
  | { type: "principal" }
  | {
      type: "linked_partner";
      partnerId: string;
      fullName: string;
      phone: string;
      role: LinkedPartnerRole;
    };

const STORAGE_KEY_PARTNERS = "projecthope_linked_partners_v1";
const STORAGE_KEY_VIEWER = "projecthope_viewer_session_v1";

export function defaultPermissionsForRole(
  role: LinkedPartnerRole
): LinkedPartnerPermissions {
  if (role === "Spouse") {
    return {
      careJourney: true,
      clinicVisits: true,
      financingOverview: true,
      repaymentStatus: true,
    };
  }
  if (role === "Womb Watcher") {
    return {
      careJourney: true,
      clinicVisits: true,
      financingOverview: false,
      repaymentStatus: false,
    };
  }
  return {
    careJourney: true,
    clinicVisits: false,
    financingOverview: false,
    repaymentStatus: false,
  };
}

const DEFAULT_PARTNERS: LinkedPartner[] = [
  {
    id: "lp-1",
    fullName: "Tunde Okafor",
    phone: "+234 809 311 4402",
    role: "Spouse",
    accessMode: "view_only",
    status: "active",
    permissions: defaultPermissionsForRole("Spouse"),
    addedAt: "Linked at enrolment",
  },
  {
    id: "lp-2",
    fullName: "Folake Adeyemi",
    phone: "+234 802 554 1198",
    role: "Womb Watcher",
    accessMode: "view_only",
    status: "active",
    permissions: defaultPermissionsForRole("Womb Watcher"),
    addedAt: "Linked 2 days ago",
  },
  {
    id: "lp-3",
    fullName: "Chidinma Nwosu",
    phone: "+234 814 778 2034",
    role: "Well Wisher",
    accessMode: "view_only",
    status: "active",
    permissions: defaultPermissionsForRole("Well Wisher"),
    addedAt: "Linked 5 days ago",
  },
];

interface LinkedPartnersContextValue {
  partners: LinkedPartner[];
  viewer: ViewerSession;
  isViewOnly: boolean;
  addPartner: (input: {
    fullName: string;
    phone: string;
    role: LinkedPartnerRole;
  }) => LinkedPartner;
  updatePartnerRole: (id: string, role: LinkedPartnerRole) => void;
  togglePartnerPermission: (
    id: string,
    key: keyof LinkedPartnerPermissions
  ) => void;
  togglePartnerStatus: (id: string) => void;
  removePartner: (id: string) => void;
  loginAsPartner: (partner: Pick<LinkedPartner, "id" | "fullName" | "phone" | "role">) => void;
  loginAsPrincipal: () => void;
}

const LinkedPartnersContext = createContext<LinkedPartnersContextValue | null>(
  null
);

export function LinkedPartnersProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [partners, setPartners] = useState<LinkedPartner[]>(DEFAULT_PARTNERS);
  const [viewer, setViewer] = useState<ViewerSession>({ type: "principal" });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedPartners = window.localStorage.getItem(STORAGE_KEY_PARTNERS);
      if (savedPartners) {
        const parsed = JSON.parse(savedPartners) as LinkedPartner[];
        if (Array.isArray(parsed)) {
          setPartners(parsed);
        }
      }
      const savedViewer = window.localStorage.getItem(STORAGE_KEY_VIEWER);
      if (savedViewer) {
        const parsedViewer = JSON.parse(savedViewer) as ViewerSession;
        if (parsedViewer && parsedViewer.type) {
          setViewer(parsedViewer);
        }
      }
    } catch {
      // Ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY_PARTNERS,
        JSON.stringify(partners)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [partners, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY_VIEWER, JSON.stringify(viewer));
    } catch {
      // Ignore storage quota errors
    }
  }, [viewer, hydrated]);

  const addPartner: LinkedPartnersContextValue["addPartner"] = ({
    fullName,
    phone,
    role,
  }) => {
    const newPartner: LinkedPartner = {
      id: `lp-${Date.now()}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      role,
      accessMode: "view_only",
      status: "active",
      permissions: defaultPermissionsForRole(role),
      addedAt: "Just linked",
    };
    setPartners((prev) => [newPartner, ...prev]);
    return newPartner;
  };

  const updatePartnerRole = (id: string, role: LinkedPartnerRole) => {
    setPartners((prev) =>
      prev.map((p) => (p.id === id ? { ...p, role } : p))
    );
    setViewer((prev) =>
      prev.type === "linked_partner" && prev.partnerId === id
        ? { ...prev, role }
        : prev
    );
  };

  const togglePartnerPermission = (
    id: string,
    key: keyof LinkedPartnerPermissions
  ) => {
    setPartners((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              permissions: {
                ...p.permissions,
                [key]: !p.permissions[key],
              },
            }
          : p
      )
    );
  };

  const togglePartnerStatus = (id: string) => {
    setPartners((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "active" ? "paused" : "active" }
          : p
      )
    );
  };

  const removePartner = (id: string) => {
    setPartners((prev) => prev.filter((p) => p.id !== id));
    setViewer((prev) =>
      prev.type === "linked_partner" && prev.partnerId === id
        ? { type: "principal" }
        : prev
    );
  };

  const loginAsPartner: LinkedPartnersContextValue["loginAsPartner"] = (
    partner
  ) => {
    setViewer({
      type: "linked_partner",
      partnerId: partner.id,
      fullName: partner.fullName,
      phone: partner.phone,
      role: partner.role,
    });
  };

  const loginAsPrincipal = () => {
    setViewer({ type: "principal" });
  };

  return (
    <LinkedPartnersContext.Provider
      value={{
        partners,
        viewer,
        isViewOnly: viewer.type === "linked_partner",
        addPartner,
        updatePartnerRole,
        togglePartnerPermission,
        togglePartnerStatus,
        removePartner,
        loginAsPartner,
        loginAsPrincipal,
      }}
    >
      {children}
    </LinkedPartnersContext.Provider>
  );
}

export function useLinkedPartners() {
  const ctx = useContext(LinkedPartnersContext);
  if (!ctx) {
    throw new Error(
      "useLinkedPartners must be used within a LinkedPartnersProvider"
    );
  }
  return ctx;
}
