/** Resolve a /public file against the Vite base (needed for GitHub Pages). */
export const asset = (file: string) =>
  `${import.meta.env.BASE_URL}${file.replace(/^\//, "")}`;
