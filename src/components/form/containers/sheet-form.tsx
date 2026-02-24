"use client";

import type React from "react";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button, buttonVariants } from "@/components/ui/button";
import { VariantProps } from "class-variance-authority";

interface SheetFormProps {
  title: string;
  buttonText?: string;
  buttonVariant?: VariantProps<typeof buttonVariants>["variant"];
  buttonSize?: VariantProps<typeof buttonVariants>["size"];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  formComponent: React.ComponentType<any>;
  formProps: Record<string, unknown>;
  className?: string;
  description: string;
  side?: "top" | "right" | "bottom" | "left";
  onOpenChange?: (open: boolean) => void;
  customButton?: React.ReactNode;
}

export function SheetForm({
  title,
  buttonText = "Cadastrar",
  buttonVariant = "default",
  buttonSize = "sm",
  formComponent: FormComponent,
  formProps,
  className,
  description,
  side = "right",
  customButton,
  onOpenChange,
}: SheetFormProps) {
  const [open, setOpen] = useState(false);

  const handleSuccess = () => {
    setOpen(false);
  };
  const enhancedFormProps = {
    ...formProps,
    onSuccess: handleSuccess,
  };

  const toggleSheet = () => {
    setOpen(!open);
    if (onOpenChange) {
      onOpenChange(!open);
    }
  };

  return (
    <Sheet open={open} onOpenChange={toggleSheet}>
      <SheetTrigger asChild>
        {customButton || (
          <Button size={buttonSize} variant={buttonVariant}>
            {buttonText}
          </Button>
        )}
      </SheetTrigger>
      <SheetContent  side={side} className={className || "w-full overflow-x-scroll sm:max-w-lg px-4"}>
        <SheetHeader className="pb-4">
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <FormComponent {...enhancedFormProps} />
      </SheetContent>
    </Sheet>
  );
}
