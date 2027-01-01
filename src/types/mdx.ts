import type { CodeLanguage } from 'astro'

export interface CollapsiblePartialProps {
  partial: string;
  title: string;
}

export interface CodeSnippetProps {
  /** Path relative to `src/data/scripts/` */
  file: string;
  /** Optional JSON body path relative to `src/data/scripts/` */
  body?: string;
  /** Optional response path relative to `src/data/scripts/`, shown in a collapsible */
  response?: string;
  /** Override language inferred from the file extension */
  lang?: CodeLanguage;
  /** Set to true to suppress the curl - Raw HTTP toggle even for bash scripts */
  noRawHttp?: boolean;
  /** Lab-specific overlays: exact token text -> glossary id */
  tips?: Record<string, string>;
}

export interface RequestDiffProps {
  /** Path relative to `src/data/scripts/` */
  left: string;
  /** Path relative to `src/data/scripts/` */
  right: string;
  leftLabel?: string;
  rightLabel?: string;
}

export interface TermProps {
  id: string;
  /** Optional custom visible text; default localized term */
}

export interface CompactCollapsibleCodeProps {
  /** Path relative to `src/data/scripts/` */
  file: string;
  title: string;
  codeLang?: CodeLanguage;
}

export interface CompactCollapsiblePartialProps {
  partial: string;
  title: string;
  collection?: 'partials' | 'lab-notes';
}

export interface PartialRendererProps {
  partial: string;
}

export interface YouTubeEmbedProps {
  /** Watch, share, embed, or shorts URL for the video */
  url: string;
  /** Accessible title for the video and iframe */
  title?: string;
  /** Optional caption shown below the player */
  caption?: string;
}

export interface ExternalLinkProps {
  text: string;
  url: string;
  class?: string;
}
