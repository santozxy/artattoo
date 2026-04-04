"use client";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ControlledInput } from "../form/controllers/controlled-input";

interface SecurityDialogProps {
  action: () => Promise<void>;
  messageAlert?: string;
  trigger: React.ReactNode;
  description?: string;
  title?: string;
  loadingTitle: string;
  actionVariant: "destructive" | "secondary" | "success" | "warning";
  actionTitle: string;
  confirmationText?: string;
}

const formSchema = z
  .object({
    reference: z.string(),
    confirmation: z.string().min(1, "Confirmação é obrigatória"),
  })
  .refine((data) => data.reference === data.confirmation, {
    message: "A confirmação não corresponde",
    path: ["confirmation"],
  });

type FormValues = z.infer<typeof formSchema>;

export function SecurityDialog({
  action,
  trigger,
  messageAlert,
  description,
  title,
  actionTitle,
  actionVariant,
  loadingTitle,
  confirmationText = "CONFIRMAR",
}: SecurityDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { control, reset, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reference: confirmationText,
      confirmation: "",
    },
  });

  const handleDelete = async () => {
    setLoading(true);
    try {
      await action();
      setOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      reset();
      setLoading(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        {messageAlert && (
          <AlertDialogDescription className="text-destructive text-base border border-destructive p-4 rounded-lg">
            {messageAlert}
          </AlertDialogDescription>
        )}
        <ControlledInput
          control={control}
          name="confirmation"
          label={`Digite "${confirmationText}" para confirmar`}
          placeholder={confirmationText}
          type="text"
          maxLength={20}
        />
        <AlertDialogFooter className="">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={loading}
          >
            Cancelar
          </Button>
          <Button
            type="button"
            variant={actionVariant}
            onClick={handleSubmit(handleDelete)}
            disabled={loading}
            loading={loading}
            loadingTitle={loadingTitle}
          >
            {actionTitle}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
