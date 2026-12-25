import type { CodeLanguage } from 'astro'
import type curlplain from '../themes/curlplain.tmLanguage.json'

export interface CodeSnippetLoadInput {
  file: string;
  body?: string;
  response?: string;
  lang?: CodeLanguage;
  noRawHttp?: boolean;
}

export interface ResolvedCodeSnippetInput {
  file: string;
  body?: string;
  response?: string;
  lang?: CodeLanguage;
  noRawHttp: boolean;
}

export interface CodeSnippetView {
  code: string;
  lang: CodeLanguage | typeof curlplain;
  matchLang: string;
  bodyCode: string;
  hasBody: boolean;
  responseCode: string;
  responseLang: CodeLanguage;
  hasResponse: boolean;
  httpRaw: string;
  hasHttp: boolean;
  id: string;
}

export interface LoadedSnippet {
  code: string;
  bodyCode: string | undefined;
  responseCode: string | undefined;
  responseLang: CodeLanguage;
  shellEnv: Record<string, string>;
}
