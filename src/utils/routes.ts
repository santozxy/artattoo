export type RouteConfig = {
  path: `/${string}`;
  isPublic: boolean;
  whenAuthed: "redirect" | "not-redirect";
};

export const routes: RouteConfig[] = [
  {
    path: "/",
    isPublic: true,
    whenAuthed: "not-redirect",
  },
  {
    path: "/login",
    isPublic: true,
    whenAuthed: "redirect",
  },
  {
    path: "/register",
    isPublic: true,
    whenAuthed: "not-redirect",
  },
  {
    path: "/dashboard",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/appointments",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/budgets",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/clients",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/expenses",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/catalog",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/reviews",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/whatsapp",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/reports",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/profile",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/upgrade",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/cancel",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/success",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/unauthorized",
    isPublic: false,
    whenAuthed: "not-redirect",
  },
  {
    path: "/terms",
    isPublic: true,
    whenAuthed: "not-redirect",
  },
  {
    path: "/policy-and-privacy",
    isPublic: true,
    whenAuthed: "not-redirect",
  },
] as const;
