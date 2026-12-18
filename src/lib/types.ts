export type ProjectStatus = 'stable' | 'active' | 'planning';
export type ProjectIcon = '' | 'dashboard' | 'keyboard' | 'ledger' | 'vocab' | 'terminal' | 'cube';
export type ThemeName = 'antfu';
export type ColorScheme = 'dark' | 'light';

export interface HomeToolkitGroup {
  group: string;
  items: string[];
}

export interface HomePageData {
  name: string;
  englishName?: string;
  tagline?: string;
  showNow: boolean;
  nowLabel: string;
  nowText?: string;
  showToolkit: boolean;
  toolkitTitle: string;
  toolkit: HomeToolkitGroup[];
  showLinks: boolean;
  linksTitle: string;
  links: ProfileLink[];
}

export interface ProfileLink {
  label: string;
  url: string;
  note?: string;
}

export interface Profile {
  name: string;
  englishName?: string;
  handle: string;
  tagline: string;
  bio: string;
  status: {
    label: string;
    active: boolean;
  };
  theme: ThemeName;
  defaultColorScheme: ColorScheme;
  links: ProfileLink[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  featured: boolean;
  order: number;
  summary?: string;
  tags: string[];
  architecture?: string;
  repoUrl?: string;
  demoUrl?: string;
  cover?: string;
  icon?: ProjectIcon;
  diagramGroup?: string;
  why?: string[];
  updatedAt: string;
}

export interface NoteItem {
  id: string;
  title: string;
  date: string;
  updatedAt?: string;
  summary?: string;
  topic?: string;
  tags: string[];
  cover?: string;
  draft: boolean;
}

export interface LiveTelemetry {
  label: string;
  metrics: Array<{
    name: string;
    value: string;
  }>;
  updatedAt: string;
}

export interface ArchTreeFileItem {
  path: string;
  role: string;
  highlight: string;
}

export interface ArchTreeDiagramView {
  id: string;
  kind: 'diagram';
  level: 'L1' | 'L2';
  label: string;
  title: string;
  parentId: string | null;
  svgPath: string;
  caption: string;
  drillMap: Record<string, string>;
}

export interface ArchTreeFilesView {
  id: string;
  kind: 'files';
  level: 'L3';
  label: string;
  title: string;
  parentId: string | null;
  summary: string;
  files: ArchTreeFileItem[];
}

export type ArchTreeView = ArchTreeDiagramView | ArchTreeFilesView;

export interface ArchTreeData {
  id: string;
  rootViewId: string;
  repoBaseUrl?: string;
  views: Record<string, ArchTreeView>;
}
