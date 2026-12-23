import { cacheLife } from "next/cache";

const API_BASE = `${(
  process.env.BACKEND_URL ?? "http://localhost:8080"
).replace(/\/+$/, "")}/api/v1/public`;

// Presigned R2 URLs expire after 15 minutes — keep the whole cache well
// under that so stale responses never outlive the URLs they contain.
// `stale` must stay >= 300s (Next's MIN_SHELL_STALE): anything lower is
// excluded from the App Shell and resolved in the prefetch stage, which
// instant navigation treats like URL data accessed outside <Suspense>.
const CMS_CACHE_LIFE = { stale: 300, revalidate: 300, expire: 600 };

export interface CmsHome {
  headline: string;
  headlineAccent: string | null;
  subheadline: string | null;
  desktopImageUrl: string | null;
  mobileImageUrl: string | null;
}

export interface CmsFeatureItem {
  id: string;
  title: string;
  description: string | null;
  sortOrder: number;
}

export interface CmsStepItem {
  id: string;
  title: string;
  description: string | null;
  sortOrder: number;
}

export interface CmsFaqItem {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
}

export interface CmsPlan {
  slug: string;
  name: string;
  description: string | null;
  isRecommended: boolean;
  features: string[];
}

async function fetchCms<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE}${path}`);
    if (!res.ok) return null;
    const body = await res.json();
    return (body.data ?? null) as T | null;
  } catch {
    return null;
  }
}

export async function getCmsHome(): Promise<CmsHome | null> {
  "use cache";
  cacheLife(CMS_CACHE_LIFE);
  return fetchCms<CmsHome>("/home");
}

export async function getCmsFeatures(): Promise<CmsFeatureItem[] | null> {
  "use cache";
  cacheLife(CMS_CACHE_LIFE);
  return fetchCms<CmsFeatureItem[]>("/features");
}

export async function getCmsSteps(): Promise<CmsStepItem[] | null> {
  "use cache";
  cacheLife(CMS_CACHE_LIFE);
  return fetchCms<CmsStepItem[]>("/how-it-works");
}

export async function getCmsPlans(): Promise<CmsPlan[] | null> {
  "use cache";
  cacheLife(CMS_CACHE_LIFE);
  return fetchCms<CmsPlan[]>("/plans");
}

export async function getCmsFaqs(): Promise<CmsFaqItem[] | null> {
  "use cache";
  cacheLife(CMS_CACHE_LIFE);
  return fetchCms<CmsFaqItem[]>("/faqs");
}
