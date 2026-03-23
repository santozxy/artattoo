const appointmentsKeys = {
  all: ["appointments"] as const, // Chave principal para tudo relacionado a appointments
  lists: () => [...appointmentsKeys.all, "list"] as const, // Todas as listas de appointments (com ou sem filtros)
  list: (params?: Record<string, unknown>) =>
    [...appointmentsKeys.lists(), params ?? {}] as const, // Lista de appointments com filtros específicos (ex: search, date)
  details: () => [...appointmentsKeys.all, "detail"] as const, // Todas as details de appointments
  detail: (id: string) => [...appointmentsKeys.details(), id] as const, // Detail de um appointment específico
};

const budgetsKeys = {
  all: ["budgets"] as const, // Chave principal para tudo relacionado a budgets
  lists: () => [...budgetsKeys.all, "list"] as const, // Todas as listas de budgets (com ou sem filtros)
  list: (params?: Record<string, unknown>) =>
    [...budgetsKeys.lists(), params ?? {}] as const, // Lista de budgets com filtros específicos (ex: search, date)
  details: () => [...budgetsKeys.all, "detail"] as const, // Todas as details de budgets
  detail: (id: string) => [...budgetsKeys.details(), id] as const, // Detail de um budget específico
};

const clientsKeys = {
  all: ["clients"] as const, // Chave principal para tudo relacionado a clientes
  lists: () => [...clientsKeys.all, "list"] as const, // Todas as listas de clientes (com ou sem filtros)
  list: (params?: Record<string, unknown>) =>
    [...clientsKeys.lists(), params ?? {}] as const, // Lista de clientes com filtros específicos (ex: search, municipalityId)
  details: () => [...clientsKeys.all, "detail"] as const, // Todas as details de clientes
  detail: (id: string) => [...clientsKeys.details(), id] as const, // Detail de um cliente específico
};

const expensesKeys = {
  all: ["expenses"] as const,
  lists: () => [...expensesKeys.all, "list"] as const,
  list: (params?: Record<string, unknown>) =>
    [...expensesKeys.lists(), params ?? {}] as const,
  details: () => [...expensesKeys.all, "detail"] as const,
  detail: (id: string) => [...expensesKeys.details(), id] as const,
};

const professionalsKeys = {
  all: ["professionals"] as const,
  lists: () => [...professionalsKeys.all, "list"] as const,
  list: (params?: Record<string, unknown>) =>
    [...professionalsKeys.lists(), params ?? {}] as const,
  select: (companyId: string) =>
    [...professionalsKeys.all, "select", { companyId }] as const,
  details: () => [...professionalsKeys.all, "detail"] as const,
  detail: (id: string) => [...professionalsKeys.details(), id] as const,
};

export const queryKeys = {
  appointments: appointmentsKeys,
  budgets: budgetsKeys,
  clients: clientsKeys,
  expenses: expensesKeys,
  professionals: professionalsKeys,
};
