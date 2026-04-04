"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createPublicReview } from "@/domains/reviews/actions";
import { CreatePublicReview } from "@/domains/reviews/types";
import { useServerAction } from "@/hooks/use-server-action";
import { toast } from "@/lib/toast";
import { CheckCircle2Icon, StarIcon } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

interface PublicReviewFormProps {
  slug: string;
  appointmentId: string;
  alreadyReviewed: boolean;
}

interface ReviewFormValues {
  comment: string;
}

const RATING_OPTIONS = [1, 2, 3, 4, 5] as const;

export function PublicReviewForm({
  slug,
  appointmentId,
  alreadyReviewed,
}: PublicReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [sent, setSent] = useState(alreadyReviewed);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<ReviewFormValues>({
    defaultValues: {
      comment: "",
    },
  });

  const { mutateAsync, isPending } = useServerAction<
    CreatePublicReview,
    { id: string }
  >({
    mutationFn: (data) => createPublicReview(slug, data),
    onSuccess: () => {
      setSent(true);
      reset();
    },
  });

  const previewRating = useMemo(
    () => (hoverRating > 0 ? hoverRating : rating),
    [hoverRating, rating],
  );

  const onSubmit = async (data: ReviewFormValues) => {
    if (!appointmentId) {
      toast.error("Link de avaliação inválido");
      return;
    }

    if (!rating) {
      toast.error("Selecione uma nota de 1 a 5 estrelas");
      return;
    }

    await mutateAsync({
      appointmentId,
      rating,
      comment: data.comment?.trim() || null,
    });
  };

  if (!appointmentId) {
    return (
      <section className="mx-auto w-full max-w-3xl space-y-4 px-5 py-8 sm:px-8">
        <h2 className="text-2xl font-bold text-foreground">Link inválido</h2>
        <p className="text-sm text-muted-foreground">
          Este link de avaliação está incompleto. Solicite um novo link ao
          estúdio.
        </p>
        <Button asChild variant="outline">
          <Link href={`/${slug}`}>Voltar ao catálogo</Link>
        </Button>
      </section>
    );
  }

  if (sent) {
    return (
      <section className="mx-auto w-full max-w-3xl space-y-5 px-5 py-8 sm:px-8">
        <div className="rounded-2xl border border-success/30 bg-success/10 p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2Icon className="mt-0.5 size-5 text-success" />
            <div className="space-y-1">
              <h2 className="text-xl font-semibold text-foreground">
                Avaliação registrada
              </h2>
              <p className="text-sm text-muted-foreground">
                Obrigado pelo seu feedback. Ele ajuda o estúdio a melhorar cada
                vez mais.
              </p>
            </div>
          </div>
        </div>

        <Button asChild variant="outline">
          <Link href={`/${slug}`}>Voltar ao catálogo</Link>
        </Button>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-3xl space-y-6 px-5 py-8 sm:px-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Avaliação de atendimento
        </p>
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
          Como foi sua experiência?
        </h2>
        <p className="text-sm text-muted-foreground">
          Sua opinião é muito importante para o estúdio e ajuda outros clientes.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2 rounded-xl border border-border/70 bg-muted/20 p-4">
          <p className="text-sm font-medium text-foreground">Sua nota</p>
          <div className="flex flex-wrap items-center gap-2">
            {RATING_OPTIONS.map((option) => {
              const active = option <= previewRating;
              return (
                <button
                  key={option}
                  type="button"
                  className="rounded-md p-1 transition-transform hover:scale-110"
                  onClick={() => setRating(option)}
                  onMouseEnter={() => setHoverRating(option)}
                  onMouseLeave={() => setHoverRating(0)}
                  aria-label={`${option} estrela${option > 1 ? "s" : ""}`}
                >
                  <StarIcon
                    className={`size-7 ${
                      active
                        ? "fill-primary text-primary"
                        : "text-muted-foreground/40"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="review-comment"
            className="text-sm font-medium text-foreground"
          >
            Comentário (opcional)
          </label>
          <Textarea
            id="review-comment"
            placeholder="Conte um pouco sobre seu atendimento, resultado, ambiente ou qualquer detalhe que queira compartilhar."
            className="min-h-28"
            maxLength={400}
            {...register("comment")}
          />
        </div>

        <div className="flex items-center justify-between gap-3 max-sm:flex-col max-sm:items-stretch">
          <Button asChild variant="outline" type="button">
            <Link href={`/${slug}`}>Voltar ao catálogo</Link>
          </Button>

          <Button
            type="submit"
            loading={isPending || isSubmitting}
            loadingTitle="Enviando avaliação..."
            disabled={isPending || isSubmitting}
          >
            Enviar avaliação
          </Button>
        </div>
      </form>
    </section>
  );
}
