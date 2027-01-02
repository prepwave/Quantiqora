export type ResourceCategory =
  | "question-paper"
  | "notes"
  | "quantum"
  | "important-questions"
  | "assignments"
  | "syllabus";

export type UnitOption =
  | "Unit 1"
  | "Unit 2"
  | "Unit 3"
  | "Unit 4"
  | "Unit 5"
  | "All Units";

export type RightsStatus =
  | "VERIFIED_PERMISSION"
  | "OFFICIAL_PUBLIC_SOURCE"
  | "OPEN_LICENSE"
  | "USER_SUBMITTED_PERMISSION_PENDING"
  | "UNKNOWN_RIGHTS"
  | "TAKEDOWN_REQUESTED"
  | "REMOVED";

export const PUBLIC_RIGHTS_STATUSES = new Set<RightsStatus>([
  "VERIFIED_PERMISSION",
  "OFFICIAL_PUBLIC_SOURCE",
  "OPEN_LICENSE",
]);

export function isPubliclyVisibleResource(
  resource: Pick<Resource, "rightsStatus">
): boolean {
  return Boolean(
    resource.rightsStatus && PUBLIC_RIGHTS_STATUSES.has(resource.rightsStatus)
  );
}

export interface SubjectItem {
  id: string;
  name: string;
  code: string;
  course: string;
  branch: "All Branches" | "CSE" | "CSE (AI & ML)" | "IT" | "ECE" | "ME" | "CE";
  semester: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  year: number;
}

export interface Resource {
  id: string;
  title: string;
  subject: string;
  subjectCode: string;
  course: string;
  branch: "All Branches" | "CSE" | "CSE (AI & ML)" | "IT" | "ECE" | "ME" | "CE";
  semester: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  year: number;
  category: ResourceCategory;
  subCategory?: string;
  unit?: string;
  description: string;
  /**
   * Google Drive sharing URL, e.g.
   * "https://drive.google.com/file/d/YOUR_ACTUAL_FILE_ID/view"
   */
  fileUrl: string;
  /** Optional related YouTube lecture / playlist URL */
  videoUrl?: string;
  /** Optional YouTube solution walkthrough URL (for PYQs / Assignments) */
  solutionVideoUrl?: string;
  university: "AKTU";
  fileType: "PDF";
  dateAdded: string;
  featured: boolean;
  /** Copyright & Rights Management metadata */
  rightsStatus?: RightsStatus;
  originalSource?: string;
  copyrightOwner?: string;
  licenseType?: string;
  lastReviewedAt?: string;
  takedownReason?: string;
}

export const CATEGORY_META: Record<
  ResourceCategory,
  {
    label: string;
    shortLabel: string;
    href: string;
    description: string;
  }
> = {
  "question-paper": {
    label: "Question Papers (PYQs)",
    shortLabel: "Question Papers",
    href: "/question-papers",
    description:
      "AKTU previous year & solved semester exam papers with video solutions.",
  },
  notes: {
    label: "Lecture Notes",
    shortLabel: "Notes",
    href: "/notes",
    description:
      "Unit-wise handwritten and typed notes curated for fast revision.",
  },
  quantum: {
    label: "Quantum Solutions",
    shortLabel: "Quantum",
    href: "/quantum",
    description:
      "Unit-wise Quantum series PDFs, solved answers, and concept breakdowns.",
  },
  "important-questions": {
    label: "Important Questions",
    shortLabel: "Important Questions",
    href: "/important-questions",
    description:
      "High-weightage short & long-answer questions for semester exams.",
  },
  assignments: {
    label: "Assignments",
    shortLabel: "Assignments",
    href: "/assignments",
    description:
      "Subject-wise college assignments with step-by-step PDF solutions.",
  },
  syllabus: {
    label: "University Syllabus",
    shortLabel: "Syllabus",
    href: "/notes?category=syllabus",
    description:
      "Latest AKTU B.Tech semester & branch-wise official syllabus PDFs.",
  },
};

export const UNIT_OPTIONS: UnitOption[] = [
  "Unit 1",
  "Unit 2",
  "Unit 3",
  "Unit 4",
  "Unit 5",
  "All Units",
];

export const BRANCHES: Resource["branch"][] = [
  "All Branches",
  "CSE",
  "CSE (AI & ML)",
  "IT",
  "ECE",
  "ME",
  "CE",
];

export const BRANCH_LABELS: Record<Resource["branch"], string> = {
  "All Branches": "All Branches",
  CSE: "CSE",
  "CSE (AI & ML)": "CSE (AI & ML)",
  IT: "IT",
  ECE: "ECE (Electronics)",
  ME: "ME (Mechanical)",
  CE: "CE (Civil)",
};

/**
 * Add your published subjects here (or add them via the /admin panel and export).
 */
export const SUBJECTS: SubjectItem[] = [];

/**
 * Add your published resources here (or add them via the /admin panel and export).
 */
export const RESOURCES: Resource[] = [];
