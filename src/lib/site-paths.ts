const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string;
export function withBasePath(path?: string): string | undefined;
export function withBasePath(path?: string) {
  if (!path || !path.startsWith("/") || path.startsWith(`${basePath}/`)) {
    return path;
  }

  return `${basePath}${path}`;
}
