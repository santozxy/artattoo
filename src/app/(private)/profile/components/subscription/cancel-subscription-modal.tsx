import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="rounded-xl shadow-2xl border p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-destructive">
            Cancelar Assinatura
          </DialogTitle>
        </DialogHeader>
        <p className="text-gray-100 text-sm">
          Tem certeza de que deseja cancelar sua assinatura? Você perderá o
          acesso aos benefícios.
        </p>
        <DialogFooter className="flex justify-between mt-4">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Manter Assinatura
          </Button>
          <Form action={cancelSubscription}>
            <input type="hidden" name="subscriptionId" value={subscriptionId} />
            <Button type="submit" variant={"destructive"}>
              Confirmar Cancelamento
            </Button>
          </Form>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
