import type { MetadataRoute } from "next";
import { siteMetadata } from "@/lib/metadata";
import { getAgentRouteParams, getDepartmentRouteParams } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/app",
    "/about",
    "/privacy",
    ...getDepartmentRouteParams().map(({ slug }) => `/departments/${slug}`),
    ...getAgentRouteParams().map(({ id }) => `/agents/${id}`),
  ];

  return paths.map((path) => ({ url: new URL(path, siteMetadata.siteUrl).href }));
}
