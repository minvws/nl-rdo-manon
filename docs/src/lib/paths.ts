import { resolve } from "$app/paths";

/**
 * Prefix a root-relative path (e.g. "/library/components/button") with the
 * base path. Use this for paths only known at runtime, such as links in
 * markdown; for literal paths use `resolve` from `$app/paths` directly so
 * they are type-checked against the routes.
 */
export function resolvePath(path: string): string {
  return (resolve as (pathname: string) => string)(path.replace(/^\//, ""));
}
