import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { type ScreenId } from "./wireframe-data";
import PatchWireframeMockup from "./wireframe-view";

type ScreenRoutePath = "/" | "dashboard" | "repo" | "task" | "run" | "diff" | "pr";

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const makeScreenRoute = <TPath extends ScreenRoutePath>(path: TPath, initialScreen: ScreenId) =>
  createRoute({
    getParentRoute: () => rootRoute,
    path,
    component: () => <PatchWireframeMockup initialScreen={initialScreen} />,
  });

const indexRoute = makeScreenRoute("/", "home");
const dashboardRoute = makeScreenRoute("dashboard", "dashboard");
const repoRoute = makeScreenRoute("repo", "repo");
const taskRoute = makeScreenRoute("task", "task");
const runRoute = makeScreenRoute("run", "run");
const diffRoute = makeScreenRoute("diff", "diff");
const prRoute = makeScreenRoute("pr", "pr");

const routeTree = rootRoute.addChildren([
  indexRoute,
  dashboardRoute,
  repoRoute,
  taskRoute,
  runRoute,
  diffRoute,
  prRoute,
]);

export const router = createRouter({
  routeTree,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export function AppRouter() {
  return <RouterProvider router={router} />;
}
