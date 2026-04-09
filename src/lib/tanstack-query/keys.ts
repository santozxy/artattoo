interface Params {
  [key: string]: unknown;
}

const appointmentsKeys = {
  all: ["appointments"] as const, // Chave principal para tudo relacionado a appointments
  lists: () => [...appointmentsKeys.all, "list"] as const, // Todas as listas de appointments (com ou sem filtros)
  list: (params?: Params) =>
    [...appointmentsKeys.lists(), params ?? {}] as const, // Lista de appointments com filtros específicos (ex: search, date)
  details: () => [...appointmentsKeys.all, "detail"] as const, // Todas as details de appointments
  detail: (id: string) => [...appointmentsKeys.details(), id] as const,
};

const budgetsKeys = {
  all: ["budgets"] as const,
  lists: () => [...budgetsKeys.all, "list"] as const,
  list: (params?: Params) => [...budgetsKeys.lists(), params ?? {}] as const,
  paginatedLists: () => [...budgetsKeys.all, "paginated-list"] as const,
  paginatedList: (params?: Params) =>
    [...budgetsKeys.paginatedLists(), params ?? {}] as const,
  details: () => [...budgetsKeys.all, "detail"] as const,
  detail: (id: string) => [...budgetsKeys.details(), id] as const,
};

const clientsKeys = {
  all: ["clients"] as const,
  lists: () => [...clientsKeys.all, "list"] as const,
  list: (params?: Params) => [...clientsKeys.lists(), params ?? {}] as const,
  paginatedLists: () => [...clientsKeys.all, "paginated-list"] as const,
  paginatedList: (params?: Params) =>
    [...clientsKeys.paginatedLists(), params ?? {}] as const,
  details: () => [...clientsKeys.all, "detail"] as const,
  detail: (id: string) => [...clientsKeys.details(), id] as const,
};

const expensesKeys = {
  all: ["expenses"] as const,
  lists: () => [...expensesKeys.all, "list"] as const,
  list: (params?: Params) => [...expensesKeys.lists(), params ?? {}] as const,
  details: () => [...expensesKeys.all, "detail"] as const,
  detail: (id: string) => [...expensesKeys.details(), id] as const,
};

const promotionsKeys = {
  all: ["promotions"] as const,
  lists: () => [...promotionsKeys.all, "list"] as const,
  list: (params?: Params) => [...promotionsKeys.lists(), params ?? {}] as const,
  details: () => [...promotionsKeys.all, "detail"] as const,
  detail: (id: string) => [...promotionsKeys.details(), id] as const,
};

const reviewsKeys = {
  all: ["reviews"] as const,
  lists: () => [...reviewsKeys.all, "list"] as const,
  list: (params?: Params) => [...reviewsKeys.lists(), params ?? {}] as const,
  details: () => [...reviewsKeys.all, "detail"] as const,
  detail: (id: string) => [...reviewsKeys.details(), id] as const,
};

const dashboardKeys = {
  all: ["dashboard"] as const,
  overview: (params?: Params) =>
    [...dashboardKeys.all, "overview", params ?? {}] as const,
  recentAppointments: (params?: Params) =>
    [...dashboardKeys.all, "recent-appointments", params ?? {}] as const,
  mensalDistribution: (params?: Params) =>
    [...dashboardKeys.all, "mensal-distribution", params ?? {}] as const,
  annualGains: (params?: Params) =>
    [...dashboardKeys.all, "annual-gains", params ?? {}] as const,
};

const whatsappKeys = {
  all: ["whatsapp"] as const,
  status: (params?: Params) => [...whatsappKeys.all, "status", params ?? {}] as const,
  chats: (params?: Params) => [...whatsappKeys.all, "chats", params ?? {}] as const,
  messages: (params?: Params) => [...whatsappKeys.all, "messages", params ?? {}] as const,
};

export const queryKeys = {
  appointments: appointmentsKeys,
  budgets: budgetsKeys,
  clients: clientsKeys,
  expenses: expensesKeys,
  promotions: promotionsKeys,
  reviews: reviewsKeys,
  dashboard: dashboardKeys,
  whatsapp: whatsappKeys,
};
