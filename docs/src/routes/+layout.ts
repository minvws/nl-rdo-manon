import type { LayoutLoad } from "./$types";
import { redirect } from "@sveltejs/kit";
import { resolve } from "$app/paths";
import { redirects } from "../redirects.js";

export const prerender = true;

export const load: LayoutLoad = ({ url }) => {
  // resolve() may return a relative path, so make it absolute to get the base path
  const base = new URL(resolve("/"), url).pathname.replace(/\/$/, "");
  let { pathname } = url;
  if (base && pathname.startsWith(base)) {
    pathname = pathname.slice(base.length);
  }
  if (pathname in redirects) {
    return redirect(301, base + redirects[pathname]);
  }
};
