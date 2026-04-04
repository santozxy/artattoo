"use client";

import type React from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { VariantProps } from "class-variance-authority";
import { Pencil, Plus } from "lucide-react";
import { useState } from "react";

interface SheetFormProps {
  title: string;
  buttonText?: string;
  buttonVariant?: VariantProps<typeof buttonVariants>["variant"];
  buttonSize?: VariantProps<typeof buttonVariants>["size"];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  formComponent: React.ComponentType<any>;
  formProps: Record<string, unknown>;
  isEdit?: boolean;
  isFloatingButton?: boolean;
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
  isEdit = false,
  isFloatingButton = false,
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
        {isEdit ? (
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 hover:bg-info/10 hover:text-info"
            title="Editar"
          >
            <Pencil className="h-4 w-4 text-info" />
          </Button>
        ) : isFloatingButton ? (
          customButton || (
            <Button
              size="icon"
              className="fixed right-10 bottom-10 z-50 h-14 w-14 rounded-full bg-primary p-3 text-white shadow-lg hover:bg-primary/90"
              title={buttonText}
            >
              <Plus size={20} />
            </Button>
          )
        ) : (
          customButton || (
            <Button size={buttonSize} variant={buttonVariant}>
              {buttonText}
            </Button>
          )
        )}
      </SheetTrigger>
      <SheetContent
        side={side}
        className={
          className || "w-full overflow-x-scroll sm:max-w-lg px-4 pb-2 gap-6"
        }
      >
        <SheetHeader className="px-0 pb-0">
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <FormComponent {...enhancedFormProps} />
      </SheetContent>
    </Sheet>
  );
}
