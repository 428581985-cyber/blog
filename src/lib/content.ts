import { getCollection } from 'astro:content';
import aiStewardTree from '../../content/diagrams/ai-steward-tree.json';
import profileData from '../../content/profile.json';
import type { ArchTreeData, LiveTelemetry, NoteItem, Profile, ProjectItem } from './types';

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
      summary: entry.data.summary,
      tags: entry.data.tags,
      architecture: entry.data.architecture,
      repoUrl: entry.data.repoUrl || undefined,
      demoUrl: entry.data.demoUrl || undefined,
      cover: entry.data.cover || undefined,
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
      draft: entry.data.draft,
    }))
    .filter((item) => import.meta.env.DEV || !item.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}

export async function getLiveTelemetry(): Promise<LiveTelemetry | null> {
  return null;
}
