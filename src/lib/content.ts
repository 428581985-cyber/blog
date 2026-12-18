import { getCollection, getEntry } from 'astro:content';
import aiStewardTree from '../../content/diagrams/ai-steward-tree.json';
import profileData from '../../content/profile.json';
import type {
  ArchTreeData,
  HomePageData,
  LiveTelemetry,
  NoteItem,
  Profile,
  ProjectItem,
} from './types';

const ARCH_TREE_REGISTRY: Record<string, ArchTreeData> = {
  'ai-steward': aiStewardTree as ArchTreeData,
};

export function getArchTree(id?: string): ArchTreeData | null {
  if (!id) return null;
  return ARCH_TREE_REGISTRY[id] ?? null;
}

export function getProfile(): Profile {
  return profileData as Profile;
}

export async function getProjects(): Promise<ProjectItem[]> {
  const entries = await getCollection('projects');
  return entries
    .map((entry) => ({
      id: entry.id,
      title: entry.data.title,
      subtitle: entry.data.subtitle,
      status: entry.data.status,
      featured: entry.data.featured,
      order: entry.data.order,
      summary: entry.data.summary || undefined,
      tags: entry.data.tags,
      architecture: entry.data.architecture || undefined,
      repoUrl: entry.data.repoUrl || undefined,
      demoUrl: entry.data.demoUrl || undefined,
      cover: entry.data.cover || undefined,
      icon: entry.data.icon || undefined,
      diagramGroup: entry.data.diagramGroup || undefined,
      why: entry.data.why.length > 0 ? entry.data.why : undefined,
      updatedAt: entry.data.updatedAt,
    }))
    .sort((a, b) => a.order - b.order);
}

export async function getFeaturedProjects(): Promise<ProjectItem[]> {
  const all = await getProjects();
  return all.filter((item) => item.featured && item.status !== 'planning');
}

export async function getLabProjects(): Promise<ProjectItem[]> {
  const all = await getProjects();
  return all.filter((item) => !item.featured || item.status === 'planning');
}

export async function getNotes(): Promise<NoteItem[]> {
  const entries = await getCollection('notes');
  return entries
    .map((entry) => ({
      id: entry.id,
      title: entry.data.title,
      date: entry.data.date,
      updatedAt: entry.data.updatedAt || undefined,
      summary: entry.data.summary || undefined,
      topic: entry.data.topic || undefined,
      tags: entry.data.tags,
      cover: entry.data.cover || undefined,
      draft: entry.data.draft,
    }))
    .filter((item) => import.meta.env.DEV || !item.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}

export async function getHomePage() {
  const entry = await getEntry('pages', 'home');
  if (!entry) {
    throw new Error('Missing content/pages/home.md');
  }
  const data: HomePageData = {
    name: entry.data.name,
    englishName: entry.data.englishName || undefined,
    tagline: entry.data.tagline || undefined,
    showNow: entry.data.showNow,
    nowLabel: entry.data.nowLabel || '近况',
    nowText: entry.data.nowText || undefined,
    showToolkit: entry.data.showToolkit,
    toolkitTitle: entry.data.toolkitTitle || '常用工具与方向',
    toolkit: entry.data.toolkit ?? [],
    showLinks: entry.data.showLinks,
    linksTitle: entry.data.linksTitle || 'Find me at',
    links: entry.data.links ?? [],
  };
  return { entry, data };
}

export async function getLiveTelemetry(): Promise<LiveTelemetry | null> {
  return null;
}
