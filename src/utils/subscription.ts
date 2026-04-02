

export function isPro(plan: string) {
  const normalizedPlan = plan.toLowerCase();
  return normalizedPlan.includes("pro");
}