"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import React, { useEffect, useState } from "react";
import { type DefaultValues, FormProvider, useForm } from "react-hook-form";
import { toast } from "@/lib/toast";
import { GlobalRecapcha } from "./global-recapcha";
import { Step, StepProgressBar } from "./step-progress-bar";

interface FormProps<T, R> {
  children: React.ReactNode;
  steps?: Step[];
  onSubmit: (data: T) => Promise<R>;
  initialData?: Partial<T>;
  buttonTitle?: string;
  reset?: boolean;
  recapcha?: boolean;
  recaptcha?: boolean;
}

export function GlobalForm<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  T extends Record<string, any>,
  R extends { status: string; message: string },
>({
  children,
  steps = [],
  onSubmit,
  initialData,
  buttonTitle = "Finalizar",
  reset = true,
  recapcha = false,
  recaptcha = false,
}: FormProps<T, R>) {
  const [loading, setLoading] = useState(false);
  const [showRecapcha, setShowRecapcha] = useState(false);
  const [isRecapchaVerified, setIsRecapchaVerified] = useState(false);
  const [submitWaitingRecapcha, setSubmitWaitingRecapcha] = useState(false);

  const shouldUseRecapcha = recapcha || recaptcha;
  const methods = useForm<T>({
    defaultValues: initialData as DefaultValues<T>,
    mode: "onChange",
  });

  useEffect(() => {
    if (initialData) {
      methods.reset(initialData as DefaultValues<T>);
    }
  }, [initialData, methods]);

  const [currentStep, setCurrentStep] = useState(0);

  const isFinalStep = steps.length === 0 || currentStep === steps.length - 1;

  const goToPreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setShowRecapcha(false);
      setIsRecapchaVerified(false);
      setSubmitWaitingRecapcha(false);
    }
  };

  const isStepValid = async () => {
    return await methods.trigger();
  };

  const handleNextStep = async () => {
    const isValid = await isStepValid();
    if (isValid) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        await handleSubmitForm();
      }
    }
  };

  const handleSubmitForm = methods.handleSubmit(async (data) => {
    setLoading(true);
    try {
      const response = await onSubmit(data);
      if (response.status === "success") {
        if (reset) methods.reset();
        if (steps.length > 0) {
          setCurrentStep(0);
        }
        setShowRecapcha(false);
        setIsRecapchaVerified(false);
        setSubmitWaitingRecapcha(false);
      }
    } catch (error) {
      console.error(error);
      toast.error("Erro ao finalizar");
    } finally {
      setLoading(false);
    }
  });

  const handleFinalSubmit = async () => {
    if (!shouldUseRecapcha) {
      await handleSubmitForm();
      return;
    }

    if (!isRecapchaVerified) {
      setShowRecapcha(true);
      setSubmitWaitingRecapcha(true);
      toast.info("Confirme o captcha para concluir.");
      return;
    }

    await handleSubmitForm();
  };

  const handleRecapchaChange = async (verified: boolean) => {
    setIsRecapchaVerified(verified);
    if (verified && submitWaitingRecapcha) {
      setSubmitWaitingRecapcha(false);
      await handleSubmitForm();
    }
  };

  const recapchaSection = shouldUseRecapcha && isFinalStep && (
    <GlobalRecapcha
      active={showRecapcha}
      verified={isRecapchaVerified}
      onVerifiedChange={handleRecapchaChange}
    />
  );

  const navigationButtons = (
    <div className="flex justify-between gap-4 flex-row">
      {steps.length > 0 && currentStep > 0 && (
        <Button
          onClick={goToPreviousStep}
          variant="outline"
          className="w-full"
          disabled={methods.formState.isSubmitting || loading}
        >
          Voltar
        </Button>
      )}
      {steps.length > 0 && currentStep < steps.length - 1 && (
        <Button
          onClick={handleNextStep}
          className="w-full"
          disabled={methods.formState.isSubmitting || loading}
          loading={loading}
        >
          Próximo
        </Button>
      )}
      {(steps.length === 0 || currentStep === steps.length - 1) && (
        <Button
          onClick={handleFinalSubmit}
          className="w-full"
          disabled={methods.formState.isSubmitting || loading}
          loading={loading}
        >
          {buttonTitle}
        </Button>
      )}
    </div>
  );

  // 17em = altura do header + footer no layout mobile, garantindo que o conteúdo fique visível sem ser cortado em pixels equivalentes (16em * 16px = 256px)

  return (
    <>
      {/* Mobile Layout - App-like experience dentro do container */}
      <div className="flex flex-col  max-sm:h-[calc(100dvh-15em)]  md:hidden">
        {/* Header fixo com steps */}
        {steps.length > 0 && (
          <header className="flex-none sticky top-0 z-10 border-b bg-card px-4 py-3">
            <StepProgressBar currentStep={currentStep + 1} steps={steps} />
          </header>
        )}

        {/* Conteúdo scrollável */}
        <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
          <FormProvider {...methods}>
            <div className="px-4 py-4">
              {React.Children.toArray(children)[currentStep]}
            </div>
          </FormProvider>
        </main>

        {/* Footer fixo com botões */}
        <footer className="flex-none sticky bottom-0 z-10 border-t bg-card px-4 py-3">
          <div className="flex flex-col gap-3">
            {recapchaSection}
            {navigationButtons}
          </div>
        </footer>
      </div>

      {/* Desktop Layout - Original design */}
      <div className="hidden md:flex w-full flex-col gap-6 p-6">
        {steps.length > 0 && (
          <StepProgressBar currentStep={currentStep + 1} steps={steps} />
        )}
        <Card>
          <CardContent>
            <FormProvider {...methods}>
              <div className="flex flex-col gap-6">
                <div className="gap-6 flex flex-col">
                  {React.Children.toArray(children)[currentStep]}
                </div>
                {recapchaSection}
                {navigationButtons}
              </div>
            </FormProvider>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
