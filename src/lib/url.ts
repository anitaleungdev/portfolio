// Builds links that keep working if the site is hosted under a sub-path
// (for example https://anitaleungdev.github.io/portfolio/).
export const url = (path: string) =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + (path.startsWith('/') ? path : `/${path}`);
