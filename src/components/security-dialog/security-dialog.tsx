"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ControlledInput } from "../form/controllers/controlled-input";

interface SecurityDialogProps {
  password: string;
  action: () => Promise<void>;
  messageAlert?: string;
  trigger: React.ReactNode;
  description?: string;
  title?: string;
  loadingTitle: string;
  actionVariant: "destructive" | "secondary" | "success" | "warning";
  actionTitle: string;
}

const formSchema = z
  .object({
    reference: z.string(),
    password: z.string().min(1, "Senha é obrigatória"),
  })
  .refine((data) => data.reference === data.password, {
    message: "As senhas não coincidem",
    path: ["password"],
  });

type FormValues = z.infer<typeof formSchema>;

export function SecurityDialog({
  password,
  action,
  trigger,
  messageAlert,
  description,
  title,
  actionTitle,
  actionVariant,
  loadingTitle,
}: SecurityDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { control, reset, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reference: password,
      password: "",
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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {messageAlert && (
          <DialogDescription className="text-destructive text-base border border-destructive p-4 rounded-lg">
            {messageAlert}
          </DialogDescription>
        )}
        <ControlledInput
          control={control}
          name="password"
          label="Confirme sua senha"
          placeholder="Digite sua senha."
          type="password"
          maxLength={20}
        />
        <DialogFooter className="">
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
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
