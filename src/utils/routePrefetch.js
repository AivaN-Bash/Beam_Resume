const routeLoaders = {
  "/": () => import("../pages/Home"),
  "/about": () => import("../pages/About"),
  "/experience": () => import("../pages/Experience"),
  "/projects": () => import("../pages/Projects"),
  "/skills": () => import("../pages/Skills"),
  "/contact": () => import("../pages/Contact"),
};

const prefetched = new Set();

export function prefetchRoute(path) {
  const loader = routeLoaders[path];
  if (!loader || prefetched.has(path)) return;
  prefetched.add(path);
  loader().catch(() => prefetched.delete(path));
}

export { routeLoaders };
