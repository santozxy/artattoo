"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RefreshCcw, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";

interface Challenge {
  first: number;
  operator: "+" | "-";
  second: number;
  result: number;
}

interface GlobalRecapchaProps {
  active: boolean;
  verified: boolean;
  onVerifiedChange: (verified: boolean) => void;
}

function createChallenge(): Challenge {
  const first = Math.floor(Math.random() * 10) + 1;
  const second = Math.floor(Math.random() * 10) + 1;
  const operator = Math.random() > 0.5 ? "+" : "-";

  if (operator === "+") {
    return {
      first,
      operator,
      second,
      result: first + second,
    };
  }

  const biggest = Math.max(first, second);
  const smallest = Math.min(first, second);

  return {
    first: biggest,
    operator,
    second: smallest,
    result: biggest - smallest,
  };
}

export function GlobalRecapcha({
  active,
  verified,
  onVerifiedChange,
}: GlobalRecapchaProps) {
  const [challenge, setChallenge] = useState<Challenge>(() =>
    createChallenge(),
  );
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");

  const challengeText = useMemo(
    () => `${challenge.first} ${challenge.operator} ${challenge.second}`,
    [challenge],
  );

  const renewChallengeWithMessage = (message = "") => {
    setChallenge(createChallenge());
    setAnswer("");
    setError(message);
    onVerifiedChange(false);
  };

  const regenerate = () => {
    renewChallengeWithMessage("");
  };

  const validate = () => {
    const numericAnswer = Number(answer);
    if (!Number.isFinite(numericAnswer)) {
      renewChallengeWithMessage(
        "Resposta inválida. Nova conta gerada, tente novamente.",
      );
      return;
    }

    if (numericAnswer !== challenge.result) {
      renewChallengeWithMessage(
        "Resposta incorreta. Nova conta gerada, tente novamente.",
      );
      return;
    }

    setError("");
    onVerifiedChange(true);
  };

  if (!active) return null;

  return (
    <div className="rounded-xl border border-border/60 bg-muted/30 p-3">
      <div className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
        <ShieldCheck className="h-4 w-4 text-primary" />
        Verificação de segurança
      </div>

      {verified ? (
        <p className="text-sm text-primary">
          Verificação concluída com sucesso.
        </p>
      ) : (
        <div className="space-y-3">
          <Label className="text-xs text-muted-foreground">
            Resolva a conta para continuar: <span className="font-bold text-primary">{challengeText}</span>  
          </Label>

          <div className="flex gap-2">
            <Input
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              placeholder="Sua resposta"
              inputMode="numeric"
            />
            <Button type="button" variant="outline" onClick={regenerate}>
              <RefreshCcw className="h-4 w-4" />
            </Button>
            <Button type="button" onClick={validate}>
              Verificar
            </Button>
          </div>

          {error && <p className="text-xs text-destructive">{error}</p>}
        </div>
      )}
    </div>
  );
}
