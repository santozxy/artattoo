import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import Form from "next/form";

interface CancelSubscriptionModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  subscriptionId: string;
  cancelSubscription: (formData: FormData) => void;
}

export function CancelSubscriptionModal({
  open,
  setOpen,
  subscriptionId,
  cancelSubscription,
}: CancelSubscriptionModalProps) {
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent className="rounded-xl shadow-2xl border p-6">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-bold text-destructive">
            Cancelar Assinatura
          </AlertDialogTitle>
        </AlertDialogHeader>
        <p className="text-gray-100 text-sm">
          Tem certeza de que deseja cancelar sua assinatura? Você perderá o
          acesso aos benefícios.
        </p>
        <AlertDialogFooter className="flex justify-between mt-4">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Manter Assinatura
          </Button>
          <Form action={cancelSubscription}>
            <input type="hidden" name="subscriptionId" value={subscriptionId} />
            <Button type="submit" variant={"destructive"}>
              Confirmar Cancelamento
            </Button>
          </Form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
