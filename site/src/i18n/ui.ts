// Every string the site writes itself, one object per language. Each is a
// label: none says what IADD is or does, counts anything in the
// specification, or names a version. What the page says about IADD is
// rendered from `spec/`.
import type { Lang } from '../lib/spec';

export interface Strings {
  languageName: string;
  skipToContent: string;
  primaryNav: string;
  switchLanguage: string;
  readSection: string;
  readHeading: string;
  readLanguage: string;
  readFile: string;
  chainPause: string;
  chainResume: string;
  specificationVersion: string;
  footerSource: string;
  notFoundTitle: string;
  notFoundHome: string;
}

export const ui: Record<Lang, Strings> = {
  en: {
    languageName: 'English',
    skipToContent: 'Skip to content',
    primaryNav: 'Site',
    switchLanguage: 'Language',
    readSection: 'Read this section in the specification',
    readHeading: 'Read the specification',
    readLanguage: 'Language',
    readFile: 'File',
    chainPause: 'Pause',
    chainResume: 'Resume',
    specificationVersion: 'Specification',
    footerSource: 'Source',
    notFoundTitle: 'Page not found',
    notFoundHome: 'Go to the home page',
  },
  ko: {
    languageName: '한국어',
    skipToContent: '본문으로 건너뛰기',
    primaryNav: '사이트',
    switchLanguage: '언어',
    readSection: '명세에서 이 절 읽기',
    readHeading: '명세 읽기',
    readLanguage: '언어',
    readFile: '파일',
    chainPause: '일시 정지',
    chainResume: '다시 재생',
    specificationVersion: '명세',
    footerSource: '소스',
    notFoundTitle: '페이지를 찾을 수 없습니다',
    notFoundHome: '첫 페이지로 가기',
  },
};

// Where each language's home page is served.
export const homePath: Record<Lang, string> = { en: '/', ko: '/ko/' };
