"use client";

import { SheetForm } from "@/components/form/containers/sheet-form";
import { Client } from "@/domains/clients/types";
import { DeleteClient } from "../form/delete";
import { ClientUpdate } from "../form/update";
import { ClientViewDialog } from "../view";

interface ClientActionsProps {
  client: Client;
  studioId: string;
}

export function ClientActions({ client, studioId }: ClientActionsProps) {
  return (
    <>
      <ClientViewDialog client={client} />
      <SheetForm
        title="Editar cliente"
        description="Atualize as informações do cliente."
        formComponent={ClientUpdate}
        formProps={{ studioId, onSuccess: () => {}, client }}
        isEdit
      />
      <DeleteClient studioId={studioId} client={client} />
    </>
  );
}
