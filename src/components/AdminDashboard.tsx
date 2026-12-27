"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookPlus,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileUp,
  History,
  IndianRupee,
  Loader2,
  LogIn,
  LogOut,
  Mail,
  Plus,
  Scale,
  Shield,
  Sparkles,
  Trash2,
  Video,
} from "lucide-react";
import type {
  PrepWaveCategory,
  PrepWaveItem,
  UpiOrder,
} from "@/lib/serverDb";
import {
  BRANCHES,
  CATEGORY_META,
  UNIT_OPTIONS,
  type Resource,
  type ResourceCategory,
  type RightsStatus,
  type SubjectItem,
} from "@/data/resources";
import { parseGoogleDriveUrl } from "@/lib/drive";
import {
  addCustomResource,
  addCustomSubject,
  deleteCustomResource,
  deleteCustomSubject,
  refreshStore,
  useResources,
  useSubjects,
} from "@/lib/store";
import { cn } from "@/lib/utils";

type AdminTab =
  | "subjects"
  | "upload"
  | "manage"
  | "inbox"
  | "rights"
  | "audit"
  | "prepwave"
  | "orders";

interface ContactMsg {
  id: string;
  name: string;
  email: string;
  type: string;
  subject: string;
  message: string;
  driveUrl?: string;
  copyrightDeclared?: boolean;
  moderationStatus?: "PENDING_REVIEW" | "APPROVED" | "REJECTED";
  createdAt: string;
}

interface TakedownItem {
  id: string;
  claimantName: string;
  claimantEmail: string;
  organization?: string;
  resourceIdOrTitle: string;
  resourceUrl?: string;
  reason: string;
  evidenceUrl?: string;
  status: "OPEN" | "REMOVED" | "DISMISSED";
  createdAt: string;
}

interface AuditItem {
  id: string;
  actor: string;
  action: string;
  targetId: string;
  details: string;
  timestamp: string;
}

const RIGHTS_STATUS_OPTIONS: RightsStatus[] = [
  "VERIFIED_PERMISSION",
  "OFFICIAL_PUBLIC_SOURCE",
  "OPEN_LICENSE",
  "USER_SUBMITTED_PERMISSION_PENDING",
  "UNKNOWN_RIGHTS",
  "TAKEDOWN_REQUESTED",
  "REMOVED",
];

export function AdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  const subjects = useSubjects();
  const publicResources = useResources();
  const [allAdminResources, setAllAdminResources] = useState<Resource[]>([]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [submittingAuth, setSubmittingAuth] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("subjects");
  const [statusMessage, setStatusMessage] = useState("");

  // Subject form state
  const [subName, setSubName] = useState("");
  const [subCode, setSubCode] = useState("");
  const [subCourse, setSubCourse] = useState("B.Tech");
  const [subBranch, setSubBranch] = useState<SubjectItem["branch"]>("CSE");
  const [subSemester, setSubSemester] = useState<SubjectItem["semester"]>(1);
  const [subYear, setSubYear] = useState(2026);

  // Unit-wise Resource upload form state
  const [selectedSubjectId, setSelectedSubjectId] = useState("");
  const [resTitle, setResTitle] = useState("");
  const [resCategory, setResCategory] = useState<ResourceCategory>("notes");
  const [resSubCategory, setResSubCategory] = useState("");
  const [resUnit, setResUnit] = useState<string>("Unit 1");
  const [resDescription, setResDescription] = useState("");
  const [resFileUrl, setResFileUrl] = useState("");
  const [resVideoUrl, setResVideoUrl] = useState("");
  const [resSolutionVideoUrl, setResSolutionVideoUrl] = useState("");
  const [resFeatured, setResFeatured] = useState(false);
  const [resRightsStatus, setResRightsStatus] = useState<RightsStatus>(
    "USER_SUBMITTED_PERMISSION_PENDING"
  );
  const [resOriginalSource, setResOriginalSource] = useState("");
  const [resCopyrightOwner, setResCopyrightOwner] = useState("");

  const [copied, setCopied] = useState(false);
  const [inboxMessages, setInboxMessages] = useState<ContactMsg[]>([]);
  const [takedowns, setTakedowns] = useState<TakedownItem[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditItem[]>([]);
  const [prepwaveItems, setPrepwaveItems] = useState<PrepWaveItem[]>([]);
  const [upiOrders, setUpiOrders] = useState<UpiOrder[]>([]);
  const [pwTitle, setPwTitle] = useState("");
  const [pwSubject, setPwSubject] = useState("");
  const [pwBoard, setPwBoard] = useState("CBSE Class 10 / AKTU");
  const [pwCategory, setPwCategory] = useState<PrepWaveCategory>("pyq-solution");
  const [pwYoutubeUrl, setPwYoutubeUrl] = useState("");
  const [pwContent, setPwContent] = useState("");
  const [pwPdfUrl, setPwPdfUrl] = useState("");
  const [pwPrice, setPwPrice] = useState("0");
  const [rightsFilter, setRightsFilter] = useState<RightsStatus | "all">(
    "UNKNOWN_RIGHTS"
  );

  const loadAdminData = async () => {
    try {
      const [msgRes, tdRes, resAll, pwRes, ordRes] = await Promise.all([
        fetch("/api/contact", { cache: "no-store" }),
        fetch("/api/takedown", { cache: "no-store" }),
        fetch("/api/resources?includeAll=1", { cache: "no-store" }),
        fetch("/api/prepwave?includeAll=1", { cache: "no-store" }),
        fetch("/api/prepwave/orders", { cache: "no-store" }),
      ]);

      if (msgRes.ok) {
        const m = (await msgRes.json()) as { messages?: ContactMsg[] };
        if (m.messages) setInboxMessages(m.messages);
      }
      if (tdRes.ok) {
        const t = (await tdRes.json()) as { takedowns?: TakedownItem[] };
        if (t.takedowns) setTakedowns(t.takedowns);
      }
      if (resAll.ok) {
        const r = (await resAll.json()) as {
          resources?: Resource[];
          auditLogs?: AuditItem[];
        };
        if (r.resources) setAllAdminResources(r.resources);
        if (r.auditLogs) setAuditLogs(r.auditLogs);
      }
      if (pwRes.ok) {
        const p = (await pwRes.json()) as { items?: PrepWaveItem[] };
        if (p.items) setPrepwaveItems(p.items);
      }
      if (ordRes.ok) {
        const o = (await ordRes.json()) as { orders?: UpiOrder[] };
        if (o.orders) setUpiOrders(o.orders);
      }
    } catch {
      // Ignore transient errors
    }
  };

  const handleAddPrepWaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage("");
    const res = await fetch("/api/prepwave", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: pwTitle,
        subject: pwSubject,
        boardOrCourse: pwBoard,
        category: pwCategory,
        youtubeUrl: pwYoutubeUrl,
        relatedContent: pwContent,
        pdfUrl: pwPdfUrl,
        priceInr: Number(pwPrice) || 0,
      }),
    });
    const data = (await res.json()) as { error?: string; item?: PrepWaveItem };
    if (!res.ok) {
      setStatusMessage(data.error || "Could not add PrepWave item.");
      return;
    }
    setPwTitle("");
    setPwSubject("");
    setPwYoutubeUrl("");
    setPwContent("");
    setPwPdfUrl("");
    setPwPrice("0");
    setStatusMessage(`Added PrepWave Special item: ${data.item?.title ?? ""}`);
    await loadAdminData();
  };

  const handleDeletePrepWaveItem = async (id: string) => {
    const res = await fetch(`/api/prepwave?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setStatusMessage("PrepWave Special item deleted.");
      await loadAdminData();
    }
  };

  const handleOrderDecision = async (
    id: string,
    action: "approve" | "reject"
  ) => {
    const res = await fetch("/api/prepwave/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      accessCode?: string;
      error?: string;
    };
    if (res.ok) {
      setStatusMessage(
        action === "approve"
          ? `Order approved! Access Code: ${data.accessCode ?? ""}`
          : "Order rejected."
      );
      await loadAdminData();
    } else {
      setStatusMessage(data.error || "Order action failed.");
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/session", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { authenticated?: boolean; email?: string | null }) => {
        if (!active) return;
        const authed = Boolean(data.authenticated);
        setIsAuthenticated(authed);
        setAdminEmail(data.email ?? null);
        setAuthChecked(true);
        if (authed) {
          void loadAdminData();
        }
      })
      .catch(() => {
        if (!active) return;
        setIsAuthenticated(false);
        setAuthChecked(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const resources =
    allAdminResources.length > 0 ? allAdminResources : publicResources;

  const filteredRightsResources = useMemo(() => {
    if (rightsFilter === "all") return resources.slice(0, 50);
    return resources
      .filter((r) => (r.rightsStatus || "UNKNOWN_RIGHTS") === rightsFilter)
      .slice(0, 50);
  }, [resources, rightsFilter]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setSubmittingAuth(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = (await res.json()) as {
        authenticated?: boolean;
        email?: string;
        error?: string;
      };

      if (!res.ok || !data.authenticated) {
        setAuthError(
          data.error || "Unauthorized: Only the configured admin can sign in."
        );
        return;
      }

      setIsAuthenticated(true);
      setAdminEmail(data.email ?? email.trim());
      setPassword("");
      void loadAdminData();
    } catch {
      setAuthError("Unable to reach authentication server. Please retry.");
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setIsAuthenticated(false);
    setAdminEmail(null);
  };

  const showNotice = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(""), 4000);
  };

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName.trim() || !subCode.trim()) return;

    const newSubject: SubjectItem = {
      id: `${subCode.trim().toLowerCase()}-${Date.now()}`,
      name: subName.trim(),
      code: subCode.trim().toUpperCase(),
      course: subCourse.trim() || "B.Tech",
      branch: subBranch,
      semester: subSemester,
      year: subYear,
    };

    const ok = await addCustomSubject(newSubject);
    if (!ok) {
      showNotice("Failed to save subject. Please check your admin session.");
      return;
    }

    setSelectedSubjectId(newSubject.id);
    setSubName("");
    setSubCode("");
    showNotice(`Subject "${newSubject.name} (${newSubject.code})" added.`);
    void loadAdminData();
  };

  const handleAddResource = async (e: React.FormEvent) => {
    e.preventDefault();
    const subjectObj =
      subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0];
    if (!subjectObj) {
      showNotice("Please add a subject first before uploading unit content.");
      setActiveTab("subjects");
      return;
    }

    if (!resTitle.trim()) return;

    const newResource: Resource = {
      id: `${subjectObj.code.toLowerCase()}-${resCategory}-${Date.now()}`,
      title: resTitle.trim(),
      subject: subjectObj.name,
      subjectCode: subjectObj.code,
      course: subjectObj.course,
      branch: subjectObj.branch,
      semester: subjectObj.semester,
      year: subjectObj.year,
      category: resCategory,
      subCategory: resSubCategory.trim() || undefined,
      unit: resUnit,
      description:
        resDescription.trim() ||
        `${subjectObj.name} (${subjectObj.code}) — ${resUnit} ${CATEGORY_META[resCategory].shortLabel}.`,
      fileUrl: resFileUrl.trim(),
      videoUrl: resVideoUrl.trim() || undefined,
      solutionVideoUrl: resSolutionVideoUrl.trim() || undefined,
      university: "AKTU",
      fileType: "PDF",
      dateAdded: new Date().toISOString().slice(0, 10),
      featured: resFeatured,
      rightsStatus: resRightsStatus,
      originalSource: resOriginalSource.trim() || "Admin entry",
      copyrightOwner: resCopyrightOwner.trim() || undefined,
      lastReviewedAt: new Date().toISOString().slice(0, 10),
    };

    const ok = await addCustomResource(newResource);
    if (!ok) {
      showNotice("Failed to publish resource. Please check your admin session.");
      return;
    }

    setResTitle("");
    setResDescription("");
    setResFileUrl("");
    setResVideoUrl("");
    setResSolutionVideoUrl("");
    setResSubCategory("");
    setResOriginalSource("");
    setResCopyrightOwner("");
    setResFeatured(false);
    showNotice(
      `Added "${newResource.title}" (${newResource.unit}) with status ${resRightsStatus}.`
    );
    void loadAdminData();
  };

  const handleUpdateRights = async (id: string, rightsStatus: RightsStatus) => {
    const res = await fetch("/api/resources", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, rightsStatus }),
    });
    if (res.ok) {
      showNotice(`Updated resource rights status to ${rightsStatus}.`);
      await Promise.all([loadAdminData(), refreshStore()]);
    }
  };

  const handleModerateSubmission = async (
    id: string,
    moderationStatus: "APPROVED" | "REJECTED"
  ) => {
    const res = await fetch("/api/contact", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, moderationStatus }),
    });
    if (res.ok) {
      showNotice(`Submission marked as ${moderationStatus}.`);
      void loadAdminData();
    }
  };

  const handleReviewTakedown = async (
    id: string,
    status: "REMOVED" | "DISMISSED"
  ) => {
    const res = await fetch("/api/takedown", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      showNotice(`Takedown complaint marked as ${status}.`);
      void loadAdminData();
    }
  };

  const generateTypeScriptExport = () => {
    return `export const SUBJECTS: SubjectItem[] = ${JSON.stringify(
      subjects,
      null,
      2
    )};\n\nexport const RESOURCES: Resource[] = ${JSON.stringify(
      resources,
      null,
      2
    )};`;
  };

  const handleCopyExport = async () => {
    try {
      await navigator.clipboard.writeText(generateTypeScriptExport());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showNotice("Could not copy automatically. Use Download JSON instead.");
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob(
      [JSON.stringify({ subjects, resources }, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "quantiqora-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const driveCheck = parseGoogleDriveUrl(resFileUrl);

  if (!authChecked) {
    return (
      <div className="mx-auto flex max-w-md items-center justify-center rounded-2xl border border-border bg-surface p-10 text-sm text-muted">
        <Loader2 className="mr-2 h-4 w-4 animate-spin text-primary" />
        Verifying admin session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Shield className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-extrabold text-foreground">
              Admin Login
            </h1>
            <p className="text-xs text-muted">Authorized admin access only</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter authorized admin email"
              className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="h-11 w-full rounded-xl border border-border bg-background pl-3.5 pr-10 text-sm text-foreground focus:border-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:bg-secondary hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {authError && (
            <p role="alert" className="text-xs font-medium text-red-600">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={submittingAuth}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60"
          >
            {submittingAuth ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <LogIn className="h-4 w-4" aria-hidden="true" />
            )}
            {submittingAuth ? "Signing in..." : "Login to Admin Panel"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground">
            Quantiqora Admin Panel
          </h1>
          <p className="text-sm text-muted">
            Signed in as{" "}
            <span className="font-semibold text-primary">{adminEmail}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Logout
        </button>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="rounded-xl border border-primary/30 bg-secondary px-4 py-3 text-sm font-medium text-secondary-foreground"
        >
          {statusMessage}
        </div>
      )}

      <div className="flex flex-wrap gap-2 border-b border-border pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("subjects")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
            activeTab === "subjects"
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-surface text-foreground hover:bg-secondary"
          )}
        >
          <BookPlus className="h-4 w-4" aria-hidden="true" />
          1. Subjects ({subjects.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("upload")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
            activeTab === "upload"
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-surface text-foreground hover:bg-secondary"
          )}
        >
          <FileUp className="h-4 w-4" aria-hidden="true" />
          2. Upload PDF &amp; Videos
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("manage")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
            activeTab === "manage"
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-surface text-foreground hover:bg-secondary"
          )}
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          3. Manage &amp; Export ({resources.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("inbox")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
            activeTab === "inbox"
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-surface text-foreground hover:bg-secondary"
          )}
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          4. Inbox ({inboxMessages.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("rights")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
            activeTab === "rights"
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-surface text-foreground hover:bg-secondary"
          )}
        >
          <Scale className="h-4 w-4" aria-hidden="true" />
          5. Rights &amp; Takedowns ({takedowns.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("audit")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
            activeTab === "audit"
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-surface text-foreground hover:bg-secondary"
          )}
        >
          <History className="h-4 w-4" aria-hidden="true" />
          6. Audit Logs ({auditLogs.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("prepwave")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
            activeTab === "prepwave"
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-surface text-foreground hover:bg-secondary"
          )}
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          7. PrepWave Special ({prepwaveItems.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("orders")}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
            activeTab === "orders"
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-surface text-foreground hover:bg-secondary"
          )}
        >
          <IndianRupee className="h-4 w-4" aria-hidden="true" />
          8. UPI Orders ({upiOrders.length})
        </button>
      </div>

      {activeTab === "subjects" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleAddSubject}
            className="space-y-4 rounded-2xl border border-border bg-surface p-6"
          >
            <h2 className="text-lg font-bold text-foreground">
              Add New Subject
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="sub-name"
                  className="mb-1 block text-xs font-semibold uppercase text-muted"
                >
                  Subject Name *
                </label>
                <input
                  id="sub-name"
                  type="text"
                  required
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="e.g. Database Management System"
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="sub-code"
                  className="mb-1 block text-xs font-semibold uppercase text-muted"
                >
                  Subject Code *
                </label>
                <input
                  id="sub-code"
                  type="text"
                  required
                  value={subCode}
                  onChange={(e) => setSubCode(e.target.value)}
                  placeholder="e.g. BCS501"
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="sub-course"
                  className="mb-1 block text-xs font-semibold uppercase text-muted"
                >
                  Course
                </label>
                <input
                  id="sub-course"
                  type="text"
                  value={subCourse}
                  onChange={(e) => setSubCourse(e.target.value)}
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="sub-branch"
                  className="mb-1 block text-xs font-semibold uppercase text-muted"
                >
                  Branch
                </label>
                <select
                  id="sub-branch"
                  value={subBranch}
                  onChange={(e) =>
                    setSubBranch(e.target.value as SubjectItem["branch"])
                  }
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                >
                  {BRANCHES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="sub-sem"
                  className="mb-1 block text-xs font-semibold uppercase text-muted"
                >
                  Semester
                </label>
                <select
                  id="sub-sem"
                  value={subSemester}
                  onChange={(e) =>
                    setSubSemester(
                      Number(e.target.value) as SubjectItem["semester"]
                    )
                  }
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                    <option key={s} value={s}>
                      Semester {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="sub-year"
                  className="mb-1 block text-xs font-semibold uppercase text-muted"
                >
                  Academic Year
                </label>
                <input
                  id="sub-year"
                  type="number"
                  min={2015}
                  max={2035}
                  value={subYear}
                  onChange={(e) => setSubYear(Number(e.target.value))}
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Save Subject
            </button>
          </form>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="mb-4 text-lg font-bold text-foreground">
              Added Subjects ({subjects.length})
            </h2>
            <ul className="max-h-96 space-y-2.5 overflow-y-auto">
              {subjects.slice(0, 40).map((sub) => (
                <li
                  key={sub.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-elevated px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {sub.name}{" "}
                      <span className="font-mono text-xs text-primary">
                        ({sub.code})
                      </span>
                    </p>
                    <p className="text-xs text-muted">
                      {sub.course} &bull; {sub.branch} &bull; Sem {sub.semester}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteCustomSubject(sub.id)}
                    aria-label={`Delete ${sub.name}`}
                    className="rounded-lg p-1.5 text-muted hover:bg-red-500/10 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {activeTab === "upload" && (
        <form
          onSubmit={handleAddResource}
          className="space-y-5 rounded-2xl border border-border bg-surface p-6"
        >
          <h2 className="text-lg font-bold text-foreground">
            Add Unit-wise PDF, Video Links &amp; Rights Metadata
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label
                htmlFor="res-subject"
                className="mb-1 block text-xs font-semibold uppercase text-muted"
              >
                Subject *
              </label>
              <select
                id="res-subject"
                required
                value={selectedSubjectId || subjects[0]?.id || ""}
                onChange={(e) => setSelectedSubjectId(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              >
                {subjects.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.code} — {sub.name} (Sem {sub.semester})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="res-category"
                className="mb-1 block text-xs font-semibold uppercase text-muted"
              >
                Category *
              </label>
              <select
                id="res-category"
                value={resCategory}
                onChange={(e) =>
                  setResCategory(e.target.value as ResourceCategory)
                }
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              >
                {(Object.keys(CATEGORY_META) as ResourceCategory[]).map(
                  (cat) => (
                    <option key={cat} value={cat}>
                      {CATEGORY_META[cat].shortLabel}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="res-unit"
                className="mb-1 block text-xs font-semibold uppercase text-muted"
              >
                Unit *
              </label>
              <select
                id="res-unit"
                value={resUnit}
                onChange={(e) => setResUnit(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              >
                {UNIT_OPTIONS.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="res-title"
                className="mb-1 block text-xs font-semibold uppercase text-muted"
              >
                Resource Title *
              </label>
              <input
                id="res-title"
                type="text"
                required
                value={resTitle}
                onChange={(e) => setResTitle(e.target.value)}
                placeholder="e.g. DBMS Unit 1 Handwritten Notes"
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="res-rights"
                className="mb-1 block text-xs font-semibold uppercase text-muted"
              >
                Rights Status *
              </label>
              <select
                id="res-rights"
                value={resRightsStatus}
                onChange={(e) =>
                  setResRightsStatus(e.target.value as RightsStatus)
                }
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              >
                {RIGHTS_STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="res-source"
                className="mb-1 block text-xs font-semibold uppercase text-muted"
              >
                Original Creator / Source
              </label>
              <input
                id="res-source"
                type="text"
                value={resOriginalSource}
                onChange={(e) => setResOriginalSource(e.target.value)}
                placeholder="e.g. Official AKTU Portal / Author Name"
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="res-owner"
                className="mb-1 block text-xs font-semibold uppercase text-muted"
              >
                Copyright Owner (if known)
              </label>
              <input
                id="res-owner"
                type="text"
                value={resCopyrightOwner}
                onChange={(e) => setResCopyrightOwner(e.target.value)}
                placeholder="e.g. Author / University / Unknown"
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="res-subcat"
                className="mb-1 block text-xs font-semibold uppercase text-muted"
              >
                Type / Tag (Optional)
              </label>
              <input
                id="res-subcat"
                type="text"
                value={resSubCategory}
                onChange={(e) => setResSubCategory(e.target.value)}
                placeholder="Handwritten / Typed"
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label
                htmlFor="res-file-url"
                className="mb-1 block text-xs font-semibold uppercase text-muted"
              >
                Google Drive PDF Link
              </label>
              <input
                id="res-file-url"
                type="url"
                value={resFileUrl}
                onChange={(e) => setResFileUrl(e.target.value)}
                placeholder="https://drive.google.com/file/d/..."
                className="h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
              />
              {resFileUrl.trim() && (
                <p
                  className={cn(
                    "mt-1 text-xs",
                    driveCheck.isValid ? "text-primary" : "text-amber-600"
                  )}
                >
                  {driveCheck.isValid
                    ? `Valid Google Drive ID detected: ${driveCheck.fileId}`
                    : driveCheck.reason}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="res-video-url"
                className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase text-muted"
              >
                <Video className="h-3.5 w-3.5 text-primary" />
                Unit YouTube Video Link
              </label>
              <input
                id="res-video-url"
                type="url"
                value={resVideoUrl}
                onChange={(e) => setResVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="res-sol-video-url"
                className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase text-muted"
              >
                <Video className="h-3.5 w-3.5 text-accent" />
                Solution Video Link (Optional)
              </label>
              <input
                id="res-sol-video-url"
                type="url"
                value={resSolutionVideoUrl}
                onChange={(e) => setResSolutionVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-foreground">
                <input
                  type="checkbox"
                  checked={resFeatured}
                  onChange={(e) => setResFeatured(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                Feature on Homepage
              </label>
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label
                htmlFor="res-desc"
                className="mb-1 block text-xs font-semibold uppercase text-muted"
              >
                Description (Optional)
              </label>
              <textarea
                id="res-desc"
                rows={2}
                value={resDescription}
                onChange={(e) => setResDescription(e.target.value)}
                placeholder="Topics covered..."
                className="w-full rounded-xl border border-border bg-background p-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={subjects.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Save Resource
          </button>
        </form>
      )}

      {activeTab === "manage" && (
        <div className="space-y-5 rounded-2xl border border-border bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-foreground">
              Catalog ({resources.length} total, showing latest 50)
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyExport}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied TS Data" : "Copy TypeScript Data"}
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
              >
                <Download className="h-3.5 w-3.5" />
                Download JSON
              </button>
            </div>
          </div>

          <div className="max-h-96 space-y-2.5 overflow-y-auto">
            {resources.slice(0, 50).map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-elevated px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-foreground">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted">
                    {item.subjectCode} &bull; {item.subject} &bull;{" "}
                    {item.rightsStatus || "UNKNOWN_RIGHTS"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void deleteCustomResource(item.id)}
                  aria-label={`Delete ${item.title}`}
                  className="rounded-lg p-1.5 text-muted hover:bg-red-500/10 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "inbox" && (
        <div className="space-y-4 rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-lg font-bold text-foreground">
            Contact &amp; Contribution Moderation ({inboxMessages.length})
          </h2>
          {inboxMessages.length === 0 ? (
            <p className="text-sm text-muted">No contact messages yet.</p>
          ) : (
            <div className="space-y-3">
              {inboxMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="rounded-xl border border-border bg-surface-elevated p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-foreground">
                      {msg.name}{" "}
                      <span className="font-normal text-muted">
                        ({msg.email})
                      </span>
                    </p>
                    <div className="flex items-center gap-2">
                      {msg.moderationStatus && (
                        <span className="rounded-md bg-accent/20 px-2 py-0.5 text-xs font-semibold">
                          {msg.moderationStatus}
                        </span>
                      )}
                      <span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                        {msg.type}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-primary">
                    {msg.subject}
                  </p>
                  {msg.driveUrl && (
                    <p className="mt-1 font-mono text-xs text-muted">
                      Drive: {msg.driveUrl}
                    </p>
                  )}
                  <p className="mt-2 whitespace-pre-wrap text-sm text-muted">
                    {msg.message}
                  </p>
                  {msg.moderationStatus && (
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          void handleModerateSubmission(msg.id, "APPROVED")
                        }
                        className="rounded-lg bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground"
                      >
                        Approve for Upload
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          void handleModerateSubmission(msg.id, "REJECTED")
                        }
                        className="rounded-lg border border-border px-3 py-1 text-xs font-semibold text-foreground"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "rights" && (
        <div className="space-y-6">
          {/* Open Takedown Complaints */}
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="mb-3 text-lg font-bold text-foreground">
              Copyright Takedown Complaints ({takedowns.length})
            </h2>
            {takedowns.length === 0 ? (
              <p className="text-sm text-muted">
                No copyright takedown complaints submitted.
              </p>
            ) : (
              <div className="space-y-3">
                {takedowns.map((td) => (
                  <div
                    key={td.id}
                    className="rounded-xl border border-border bg-surface-elevated p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-foreground">
                        {td.resourceIdOrTitle}
                      </p>
                      <span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-semibold">
                        {td.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      Claimant: {td.claimantName} ({td.claimantEmail})
                      {td.organization ? ` • ${td.organization}` : ""}
                    </p>
                    <p className="mt-2 text-sm text-muted">{td.reason}</p>
                    {td.status === "OPEN" && (
                      <div className="mt-3 flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            void handleReviewTakedown(td.id, "REMOVED")
                          }
                          className="rounded-lg bg-red-600 px-3 py-1 text-xs font-semibold text-white"
                        >
                          Confirm Removal
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void handleReviewTakedown(td.id, "DISMISSED")
                          }
                          className="rounded-lg border border-border px-3 py-1 text-xs font-semibold text-foreground"
                        >
                          Dismiss
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Resource Rights Review */}
          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-foreground">
                Resource Rights Review
              </h2>
              <select
                aria-label="Filter by rights status"
                value={rightsFilter}
                onChange={(e) =>
                  setRightsFilter(e.target.value as RightsStatus | "all")
                }
                className="h-9 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-foreground"
              >
                <option value="all">All Statuses</option>
                {RIGHTS_STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div className="max-h-96 space-y-2.5 overflow-y-auto">
              {filteredRightsResources.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-elevated px-4 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-foreground">
                      {r.title}
                    </p>
                    <p className="text-xs text-muted">
                      {r.subjectCode} &bull; {r.rightsStatus || "UNKNOWN_RIGHTS"}
                    </p>
                  </div>
                  <select
                    aria-label={`Change rights status for ${r.title}`}
                    value={r.rightsStatus || "UNKNOWN_RIGHTS"}
                    onChange={(e) =>
                      void handleUpdateRights(
                        r.id,
                        e.target.value as RightsStatus
                      )
                    }
                    className="h-8 rounded-lg border border-border bg-background px-2 text-xs text-foreground"
                  >
                    {RIGHTS_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "audit" && (
        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="mb-4 text-lg font-bold text-foreground">
            Admin &amp; Compliance Audit Logs ({auditLogs.length})
          </h2>
          {auditLogs.length === 0 ? (
            <p className="text-sm text-muted">No audit events recorded yet.</p>
          ) : (
            <div className="max-h-96 space-y-2 overflow-y-auto">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-xs"
                >
                  <div className="flex flex-wrap justify-between gap-2 font-semibold text-foreground">
                    <span>
                      {log.action} &bull; {log.actor}
                    </span>
                    <span className="font-mono text-muted">
                      {log.timestamp}
                    </span>
                  </div>
                  <p className="mt-1 text-muted">{log.details}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "prepwave" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleAddPrepWaveItem}
            className="space-y-4 rounded-2xl border border-border bg-surface p-6"
          >
            <h2 className="text-lg font-bold text-foreground">
              Add PrepWave Special (Video + Notes/PYQ PDF)
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={pwTitle}
                onChange={(e) => setPwTitle(e.target.value)}
                placeholder="Title (e.g. Real Numbers One Shot + PYQ PDF)"
                className="sm:col-span-2 h-10 rounded-xl border border-border bg-background px-3 text-sm"
              />
              <input
                type="text"
                required
                value={pwSubject}
                onChange={(e) => setPwSubject(e.target.value)}
                placeholder="Subject (e.g. Class 10 Maths / DBMS)"
                className="h-10 rounded-xl border border-border bg-background px-3 text-sm"
              />
              <input
                type="text"
                value={pwBoard}
                onChange={(e) => setPwBoard(e.target.value)}
                placeholder="Board / Course (e.g. CBSE Class 10)"
                className="h-10 rounded-xl border border-border bg-background px-3 text-sm"
              />
              <select
                value={pwCategory}
                onChange={(e) =>
                  setPwCategory(e.target.value as PrepWaveCategory)
                }
                className="h-10 rounded-xl border border-border bg-background px-3 text-sm"
              >
                <option value="pyq-solution">PYQ Solution</option>
                <option value="notes">Notes</option>
                <option value="important-pdf">Important PDF</option>
                <option value="one-shot">One Shot</option>
              </select>
              <input
                type="number"
                min={0}
                max={9999}
                value={pwPrice}
                onChange={(e) => setPwPrice(e.target.value)}
                placeholder="Price INR (0 = Free)"
                className="h-10 rounded-xl border border-border bg-background px-3 text-sm"
              />
              <input
                type="url"
                value={pwYoutubeUrl}
                onChange={(e) => setPwYoutubeUrl(e.target.value)}
                placeholder="YouTube Video / Live URL"
                className="sm:col-span-2 h-10 rounded-xl border border-border bg-background px-3 text-sm"
              />
              <input
                type="url"
                value={pwPdfUrl}
                onChange={(e) => setPwPdfUrl(e.target.value)}
                placeholder="Google Drive PDF URL (hidden until approved if Price > 0)"
                className="sm:col-span-2 h-10 rounded-xl border border-border bg-background px-3 text-sm"
              />
              <textarea
                required
                rows={4}
                value={pwContent}
                onChange={(e) => setPwContent(e.target.value)}
                placeholder="Related study content / topics / formulas shown right below the YouTube video..."
                className="sm:col-span-2 rounded-xl border border-border bg-background p-3 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:opacity-90"
            >
              <Plus className="h-4 w-4" />
              Publish PrepWave Special Item
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-lg font-bold text-foreground">
              Published PrepWave Special ({prepwaveItems.length})
            </h2>
            {prepwaveItems.length === 0 ? (
              <p className="text-sm text-muted">No items added yet.</p>
            ) : (
              <div className="max-h-[480px] space-y-2.5 overflow-y-auto">
                {prepwaveItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface-elevated p-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-foreground">{item.title}</p>
                      <p className="text-muted">
                        {item.subject} &bull; {item.boardOrCourse} &bull;{" "}
                        {item.priceInr > 0 ? `₹${item.priceInr}` : "FREE"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeletePrepWaveItem(item.id)}
                      className="rounded-lg border border-red-500/30 px-2.5 py-1 text-red-600 hover:bg-red-500/10"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "orders" && (
        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="mb-2 text-lg font-bold text-foreground">
            Direct UPI Orders (`9838704990@axl`) — {upiOrders.length}
          </h2>
          <p className="mb-4 text-xs text-muted">
            Match the 12-digit UTR in your bank/UPI app, then click{" "}
            <strong>Approve</strong> to generate an Access Code for the student.
          </p>
          {upiOrders.length === 0 ? (
            <p className="text-sm text-muted">No UPI orders submitted yet.</p>
          ) : (
            <div className="space-y-3">
              {upiOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface-elevated p-4 text-xs"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-foreground">
                      {ord.itemTitle} — ₹{ord.amountInr}
                    </p>
                    <p className="text-muted">
                      Buyer: <strong>{ord.buyerName}</strong> ({ord.buyerContact}
                      ) &bull; UTR:{" "}
                      <code className="rounded bg-secondary px-1.5 py-0.5 font-bold text-foreground">
                        {ord.utrNumber}
                      </code>
                    </p>
                    <p className="text-muted">
                      Status: <strong>{ord.status}</strong>
                      {ord.accessCode && (
                        <>
                          {" "}
                          &bull; Access Code:{" "}
                          <code className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-bold text-emerald-700 dark:text-emerald-300">
                            {ord.accessCode}
                          </code>
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {ord.status !== "APPROVED" && (
                      <button
                        type="button"
                        onClick={() => void handleOrderDecision(ord.id, "approve")}
                        className="rounded-lg bg-primary px-3 py-1.5 font-bold text-primary-foreground hover:opacity-90"
                      >
                        Approve &amp; Generate Code
                      </button>
                    )}
                    {ord.status !== "REJECTED" && (
                      <button
                        type="button"
                        onClick={() => void handleOrderDecision(ord.id, "reject")}
                        className="rounded-lg border border-red-500/30 px-3 py-1.5 font-semibold text-red-600 hover:bg-red-500/10"
                      >
                        Reject
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
