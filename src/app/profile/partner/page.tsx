"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import {
  LINKED_PARTNER_ROLES,
  LinkedPartnerPermissions,
  LinkedPartnerRole,
  useLinkedPartners,
} from "../../../context/LinkedPartnersContext";
import {
  ChevronDown,
  Eye,
  Lock,
  PauseCircle,
  PlayCircle,
  Plus,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";

const PERMISSION_LABELS: {
  key: keyof LinkedPartnerPermissions;
  label: string;
}[] = [
  { key: "careJourney", label: "Care & Milestones" },
  { key: "clinicVisits", label: "Clinic Visits" },
  { key: "financingOverview", label: "Financing Summary" },
  { key: "repaymentStatus", label: "Repayment Status" },
];

export default function LinkedPartnersAccessPage() {
  const screen = getScreenByRoute("/profile/partner/");
  const router = useRouter();
  const {
    partners,
    isViewOnly,
    updatePartnerRole,
    togglePartnerPermission,
    togglePartnerStatus,
    removePartner,
    loginAsPartner,
    loginAsPrincipal,
  } = useLinkedPartners();

  const [expandedId, setExpandedId] = useState<string | null>(
    partners[0]?.id ?? null
  );

  return (
    <MobileFrameShell
      screen={screen}
      customTitle="Linked Partners & Access"
      stickyFooter={
        !isViewOnly ? (
          <Button
            variant="primary"
            size="md"
            fullWidth
            href="/signup/link-partners/"
            leadingIcon={<UserPlus className="w-4 h-4" />}
          >
            Add Womb Watcher / Partner
          </Button>
        ) : undefined
      }
    >
      <div className="space-y-3.5 pb-2">
        {/* Principal Governance Header Card */}
        <div className="rounded-2xl bg-[image:var(--gradient-hope)] text-neutral-0 p-4 shadow-md space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-teal-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Principal Access Control</span>
            </span>
            <Badge tone="hope" size="sm">
              {partners.length} Linked
            </Badge>
          </div>
          <p className="text-sm font-bold leading-snug">
            Manage Womb Watchers, Spouses &amp; Well Wishers
          </p>
          <p className="text-[11px] text-navy-100 leading-relaxed">
            All linked individuals have <strong>view-only</strong> access. Only
            the principal account can edit what each person sees, change their
            role, or remove them.
          </p>
        </div>

        {/* Locked Notice when Viewed by a Linked Partner */}
        {isViewOnly && (
          <div className="rounded-2xl bg-warning-50 border border-warning-200 p-3.5 flex items-start justify-between gap-3">
            <div className="flex items-start gap-2 text-xs text-warning-700">
              <Lock className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Principal-Only Controls</p>
                <p className="text-[11px] leading-snug mt-0.5">
                  You are signed in with view-only access and cannot edit
                  permissions or remove linked partners.
                </p>
              </div>
            </div>
            <button
              type="button"
              data-view-only-allow="true"
              onClick={loginAsPrincipal}
              className="px-2.5 py-1.5 rounded-full bg-navy-900 text-neutral-0 text-[10px] font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Switch to Principal
            </button>
          </div>
        )}

        {/* Linked Partners List */}
        {partners.length === 0 ? (
          <div className="rounded-2xl bg-neutral-0 border border-neutral-200/80 p-6 text-center space-y-2.5">
            <div className="w-11 h-11 rounded-2xl bg-navy-50 text-navy-800 flex items-center justify-center mx-auto">
              <Users className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold text-navy-900">
              No linked partners yet
            </p>
            <p className="text-xs text-neutral-600">
              Add a Womb Watcher, Spouse, or Well Wisher to share view-only
              updates.
            </p>
            {!isViewOnly && (
              <div className="pt-1">
                <Link
                  href="/signup/link-partners/"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-navy-900 text-neutral-0 text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Link Partner</span>
                </Link>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {partners.map((partner) => {
              const isExpanded = expandedId === partner.id;
              const enabledCount = Object.values(partner.permissions).filter(
                Boolean
              ).length;

              return (
                <div
                  key={partner.id}
                  className="rounded-2xl bg-neutral-0 border border-neutral-200/80 shadow-xs overflow-hidden"
                >
                  {/* Top Summary Row */}
                  <div className="p-3.5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-[13.5px] font-bold text-navy-900 truncate">
                            {partner.fullName}
                          </p>
                          <span
                            className={[
                              "px-2 py-0.5 rounded-full text-[9.5px] font-bold whitespace-nowrap",
                              partner.status === "active"
                                ? "bg-success-50 text-success-700 border border-success-200"
                                : "bg-neutral-100 text-neutral-600 border border-neutral-200",
                            ].join(" ")}
                          >
                            {partner.status === "active"
                              ? "View-Only"
                              : "Paused"}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-600 tabular-nums mt-0.5">
                          {partner.phone} · {partner.addedAt}
                        </p>
                      </div>

                      {/* Remove Partner Button (Principal Only) */}
                      <button
                        type="button"
                        disabled={isViewOnly}
                        onClick={() => removePartner(partner.id)}
                        aria-label={`Remove ${partner.fullName}`}
                        className="w-8 h-8 rounded-xl bg-danger-50 text-danger-700 hover:bg-danger-100 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                        title="Remove individual"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Inline Role Dropdown (Womb Watcher, Spouse, Well Wisher) */}
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <label className="relative flex-1">
                        <span className="sr-only">
                          Role for {partner.fullName}
                        </span>
                        <select
                          value={partner.role}
                          disabled={isViewOnly}
                          onChange={(e) =>
                            updatePartnerRole(
                              partner.id,
                              e.target.value as LinkedPartnerRole
                            )
                          }
                          className="w-full appearance-none rounded-xl bg-navy-50/80 border border-navy-200/70 px-3 py-1.5 pr-7 text-[11.5px] font-semibold text-navy-900 focus:outline-none focus:border-teal-600 cursor-pointer"
                        >
                          {LINKED_PARTNER_ROLES.map((r) => (
                            <option key={r} value={r}>
                              Role: {r}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-navy-700 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
                      </label>

                      <button
                        type="button"
                        data-view-only-allow="true"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : partner.id)
                        }
                        className="px-2.5 py-1.5 rounded-xl bg-neutral-50 border border-neutral-200 text-[11px] font-semibold text-navy-900 hover:bg-neutral-100 whitespace-nowrap cursor-pointer"
                      >
                        Access ({enabledCount}/4)
                      </button>
                    </div>
                  </div>

                  {/* Expandable Granular Access Controls */}
                  {isExpanded && (
                    <div className="px-3.5 pb-3.5 pt-2.5 border-t border-neutral-100 bg-neutral-50/60 space-y-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                        View-Only Visibility Permissions
                      </p>

                      <div className="grid grid-cols-2 gap-1.5">
                        {PERMISSION_LABELS.map(({ key, label }) => {
                          const enabled = partner.permissions[key];
                          return (
                            <button
                              key={key}
                              type="button"
                              disabled={isViewOnly}
                              onClick={() =>
                                togglePartnerPermission(partner.id, key)
                              }
                              className={[
                                "px-2.5 py-2 rounded-xl border text-left text-[11px] font-semibold flex items-center justify-between gap-1.5 transition-all cursor-pointer",
                                enabled
                                  ? "bg-teal-50 border-teal-300 text-navy-900"
                                  : "bg-neutral-0 border-neutral-200 text-neutral-500",
                              ].join(" ")}
                            >
                              <span className="truncate">{label}</span>
                              <span
                                className={[
                                  "w-2 h-2 rounded-full shrink-0",
                                  enabled ? "bg-teal-500" : "bg-neutral-300",
                                ].join(" ")}
                              />
                            </button>
                          );
                        })}
                      </div>

                      {/* Quick Actions: Pause Access & Preview View-Only Login */}
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          disabled={isViewOnly}
                          onClick={() => togglePartnerStatus(partner.id)}
                          className="flex-1 py-1.5 px-2.5 rounded-xl bg-neutral-0 border border-neutral-200 hover:border-navy-300 text-[11px] font-semibold text-navy-900 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {partner.status === "active" ? (
                            <>
                              <PauseCircle className="w-3.5 h-3.5 text-warning-600" />
                              <span>Pause Access</span>
                            </>
                          ) : (
                            <>
                              <PlayCircle className="w-3.5 h-3.5 text-success-600" />
                              <span>Resume Access</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          data-view-only-allow="true"
                          onClick={() => {
                            loginAsPartner(partner);
                            router.push("/home/");
                          }}
                          className="flex-1 py-1.5 px-2.5 rounded-xl bg-navy-900 text-neutral-0 hover:bg-navy-800 text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-teal-300" />
                          <span>Preview View-Only</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </MobileFrameShell>
  );
}
