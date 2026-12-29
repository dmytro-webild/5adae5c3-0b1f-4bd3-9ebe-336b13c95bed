export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/codespace', label: 'CodeSpace', pageFile: 'CodeSpacePage' },
  { path: '/resume-builder', label: 'Resume Builder', pageFile: 'ResumeBuilderPage' },
];
