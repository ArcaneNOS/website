function isSafeNextPath(nextPath: string | null | undefined): nextPath is string {
  return typeof nextPath === "string" && nextPath.startsWith("/") && !nextPath.startsWith("//");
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

export function resolvePostLoginPath(nextPath: string | null | undefined, fallback = "/dashboard") {
  return isSafeNextPath(nextPath) ? nextPath : fallback;
}
