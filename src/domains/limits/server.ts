import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { differenceInDays, startOfMonth, endOfMonth } from "date-fns";
import { PLAN_LIMITS, UsageStatus, type LimitValidation } from "./types";

export async function getMonthlyBudgetsCount(studioId: string) {
  try {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const budgetsRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.budgets)
      .where("createdAt", ">=", monthStart)
      .where("createdAt", "<=", monthEnd)
      .count()
      .get();

    return budgetsRef.data().count;
  } catch (error) {
    console.error("Error getting monthly budgets count:", error);
    return 0;
  }
}

export async function getMonthlyAppointmentsCount(studioId: string) {
  try {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const appointmentsRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.appointments)
      .where("createdAt", ">=", monthStart)
      .where("createdAt", "<=", monthEnd)
      .count()
      .get();

    return appointmentsRef.data().count;
  } catch (error) {
    console.error("Error getting monthly appointments count:", error);
    return 0;
  }
}

export async function getMonthlyClientsCount(studioId: string) {
  try {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const clientsRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.clients)
      .where("createdAt", ">=", monthStart)
      .where("createdAt", "<=", monthEnd)
      .count()
      .get();

    return clientsRef.data().count;
  } catch (error) {
    console.error("Error getting monthly clients count:", error);
    return 0;
  }
}

export async function getTotalClientsCount(studioId: string) {
  try {
    const clientsRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.clients)
      .count()
      .get();

    return clientsRef.data().count;
  } catch (error) {
    console.error("Error getting clients count:", error);
    return 0;
  }
}

function getUsageValidation(
  used: number,
  limit: number,
  resourceLabel: string,
): LimitValidation {
  if (limit < 0) {
    return {
      allowed: true,
      remaining: Infinity,
    };
  }

  const remaining = Math.max(limit - used, 0);
  const allowed = used < limit;

  if (allowed) {
    return {
      allowed: true,
      remaining,
    };
  }

  return {
    allowed: false,
    remaining: 0,
    message: `Limite mensal de ${resourceLabel} atingido. Faça upgrade para continuar.`,
  };
}

export function getCurrentPlanLimits(plan?: string) {
  const normalizedPlan = plan?.toLowerCase() || "";

  if (normalizedPlan.includes("pro")) {
    return PLAN_LIMITS.pro;
  }

  if (normalizedPlan.includes("basic") || normalizedPlan.includes("básico")) {
    return PLAN_LIMITS.basic;
  }

  return PLAN_LIMITS.trial;
}

export async function getStudioUsageStatus(
  studioId: string,
): Promise<UsageStatus | null> {
  try {
    const userDoc = await db.collection(Collections.users).doc(studioId).get();

    if (!userDoc.exists) {
      return null;
    }

    const userData = userDoc.data();
    const fallbackLimits = getCurrentPlanLimits(userData?.subscription?.plan);
    const limits = {
      ...fallbackLimits,
      ...userData?.subscription?.limits,
    };

    const [budgetsCount, appointmentsCount, clientsCount] = await Promise.all([
      getMonthlyBudgetsCount(studioId),
      getMonthlyAppointmentsCount(studioId),
      getMonthlyClientsCount(studioId),
    ]);

    return {
      budgets: {
        used: budgetsCount,
        limit: limits.budgets,
        isUnlimited: limits.budgets < 0,
      },
      appointments: {
        used: appointmentsCount,
        limit: limits.appointments,
        isUnlimited: limits.appointments < 0,
      },
      clients: {
        used: clientsCount,
        limit: limits.clients,
        isUnlimited: limits.clients < 0,
      },
      ai: Boolean(limits.ai),
      whatsapp: Boolean(limits.whatsapp),
      expenses: Boolean(limits.expenses),
    };
  } catch (error) {
    console.error("Error getting studio usage status:", error);
    return null;
  }
}

export async function validateMonthlyLimit(
  studioId: string,
  resource: "budgets" | "appointments" | "clients",
): Promise<void> {
  const userDoc = await db.collection(Collections.users).doc(studioId).get();

  if (!userDoc.exists) {
    throw new Error("Usuário não encontrado para validação de limite.");
  }

  const userData = userDoc.data();
  if (!userData) {
    throw new Error("Dados do usuário inválidos para validação de limite.");
  }

  if (userData.subscription?.isTrial) {
    const createdAtValue = userData.createdAt;
    const createdAtDate =
      createdAtValue instanceof Date
        ? createdAtValue
        : createdAtValue?.toDate?.() ?? null;

    if (!createdAtDate) {
      throw new Error("Não foi possível validar a data do período de teste.");
    }

    const trialDays = differenceInDays(new Date(), createdAtDate);
    if (trialDays > 15) {
      throw new Error(
        "Seu período de teste expirou. Faça upgrade para continuar.",
      );
    }
  }

  const usage = await getStudioUsageStatus(studioId);

  if (!usage) {
    throw new Error("Limite não pôde ser validado. Tente novamente.");
  }

  const labels = {
    budgets: "orçamentos",
    appointments: "agendamentos",
    clients: "clientes",
  } as const;

  const validation = getUsageValidation(
    usage[resource].used,
    usage[resource].limit,
    labels[resource],
  );

  if (!validation.allowed) {
    throw new Error(
      validation.message ||
        "Limite mensal atingido. Faça upgrade para continuar.",
    );
  }
}
