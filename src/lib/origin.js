export const adminOrigin = import.meta.env.VITE_ADMIN_API_URL?.trim().replace(/\/+$/, "") || window.location.origin;
export const siteUrl = import.meta.env.VITE_PUBLIC_SITE_URL?.trim() || (import.meta.env.DEV ? "http://localhost:3000" : "");
