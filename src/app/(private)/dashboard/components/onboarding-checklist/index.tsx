import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getOnboardingStatus } from "@/domains/dashboard/server";
import { User } from "@/domains/user/types";
import { CheckCircle2, ChevronRight, Circle, Sparkles } from "lucide-react";
import Link from "next/link";
import { getOnboardingSteps } from "./helpers";

interface OnboardingChecklistProps {
  user: User;
}

export async function OnboardingChecklist({ user }: OnboardingChecklistProps) {
  const onboardingStatus = await getOnboardingStatus(user);
  const onboardingSteps = getOnboardingSteps(onboardingStatus);
  const completedCount = onboardingSteps.filter(
    (step) => step.completed,
  ).length;
  const totalSteps = onboardingSteps.length;
  const progress = (completedCount / totalSteps) * 100;
  const isComplete = completedCount === totalSteps;

  if (isComplete) {
    return null;
  }

  return (
    <Card className="border-primary/20 bg-linear-to-br from-primary/5 via-background to-background">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <CardTitle>Bem-vindo ao Artattoo!</CardTitle>
            </div>
            <CardDescription>
              Complete estas etapas para configurar seu estúdio e começar a
              gerenciar seus agendamentos
            </CardDescription>
          </div>
          <Badge
            variant={completedCount > 0 ? "default" : "secondary"}
            className="text-sm"
          >
            {completedCount}/{totalSteps} concluídas
          </Badge>
        </div>

        <div className="space-y-2 pt-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Progresso</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {onboardingSteps.map((step, index) => (
          <div
            key={step.id}
            className={`
              flex items-center gap-4 p-4 rounded-lg border transition-all
              ${
                step.completed
                  ? "bg-muted/30 border-muted"
                  : "bg-card border-border hover:border-primary/40 hover:shadow-sm"
              }
            `}
          >
            <div className="shrink-0">
              {step.completed ? (
                <CheckCircle2 className="h-6 w-6 text-primary" />
              ) : (
                <Circle className="h-6 w-6 text-muted-foreground" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Etapa {index + 1}
                </span>
              </div>
              <h4
                className={`font-semibold ${step.completed ? "text-muted-foreground line-through" : ""}`}
              >
                {step.title}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">
                {step.description}
              </p>
            </div>

            {!step.completed && (
              <Button asChild size="sm" className="shrink-0">
                <Link href={step.href}>
                  {step.ctaText}
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            )}
          </div>
        ))}

        {completedCount > 0 && completedCount < totalSteps && (
          <div className="pt-4 text-center">
            <p className="text-sm text-muted-foreground">
              🎉 Ótimo trabalho! Continue para desbloquear todo o potencial da
              plataforma.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
