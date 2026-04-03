"use client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/firebase/firebase";
import { signOut as signOutFirebase } from "firebase/auth";
import { signOut } from "next-auth/react";

interface ButtonLogoutProps {
  showDialog?: boolean;
}

export function ButtonLogout({ showDialog = true }: ButtonLogoutProps) {
  const logout = async () => {
    await signOutFirebase(auth);
    signOut({ callbackUrl: "/login" });
  };

  if (!showDialog) {
    return (
      <Button variant="secondary" className="w-full h-8" onClick={logout}>
        Sair
      </Button>
    );
  }



  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          className="w-full justify-start"
        >
          Sair
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogDescription>Confirmação</AlertDialogDescription>
        <AlertDialogHeader>
          <AlertDialogTitle>Você tem certeza que deseja sair?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction onClick={logout}>Continuar</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
