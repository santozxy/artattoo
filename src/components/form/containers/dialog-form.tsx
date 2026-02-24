"use client";

import type React from "react";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button, buttonVariants } from "@/components/ui/button";
import { VariantProps } from "class-variance-authority";

interface DialogFormProps {
  title: string;
  description: string;
  buttonText?: string;
  buttonVariant?: VariantProps<typeof buttonVariants>["variant"];
  buttonSize?: VariantProps<typeof buttonVariants>["size"];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  formComponent: React.ComponentType<any>;
  formProps: Record<string, unknown>;
  className?: string;
  onOpenChange?: (open: boolean) => void;
  customButton?: React.ReactNode;
}

export function DialogForm({
  title,
  description,
  buttonText = "Cadastrar",
  buttonVariant = "default",
  buttonSize = "sm",
  formComponent: FormComponent,
  formProps,
  className,
  customButton,
  onOpenChange,
}: DialogFormProps) {
  const [open, setOpen] = useState(false);

  const handleSuccess = () => {
    setOpen(false);
    onOpenChange?.(false);
  };

  const enhancedFormProps = {
    ...formProps,
    onSuccess: handleSuccess,
  };

  const handleOpenChange = (value: boolean) => {
    setOpen(value);
    onOpenChange?.(value);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {customButton || (
          <Button size={buttonSize} variant={buttonVariant}>
            {buttonText}
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className={className || "sm:max-w-lg"}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <FormComponent {...enhancedFormProps} />
      </DialogContent>
    </Dialog>
  );
}
