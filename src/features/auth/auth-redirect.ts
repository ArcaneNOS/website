function isSafeNextPath(nextPath: string | null | undefined): nextPath is string {
  if (!nextPath?.startsWith("/") || nextPath.startsWith("//") || nextPath.includes("\\")) return false;
  return nextPath === nextPath.trim() && !/[\r\n\t]/.test(nextPath);
}

function withNextParam(basePath: string, nextPath: string | null | undefined) {
  if (!isSafeNextPath(nextPath)) {
    return basePath;
  }

  return `${basePath}?next=${encodeURIComponent(nextPath)}`;
}

export function buildLoginHref(nextPath?: string | null) {
  return withNextParam("/login", nextPath);
}

export function buildRegisterHref(nextPath?: string | null) {
  return withNextParam("/register", nextPath);
}

export function resolvePostLoginPath(nextPath: string | null | undefined, fallback = "/") {
  return isSafeNextPath(nextPath) ? nextPath : fallback;
}
