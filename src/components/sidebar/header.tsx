import { User } from "@/domains/user/types";
import { getUserInitials } from "@/utils/text";
import Link from "next/link";
import type React from "react";
import { ToggleTheme } from "../toggle-theme/toggle-theme";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { SidebarTrigger } from "../ui/sidebar";
import { ButtonLogout } from "./button-logout";
import { Pathname } from "./pathname";

interface HeaderProps {
  children?: React.ReactNode;
  user: User;
}

export function Header({ children, user }: HeaderProps) {
  return (
    <header className="flex h-16 justify-between items-center px-6 print:hidden z-10 sticky top-0 w-full backdrop-blur-xl">
      <div className="flex flex-row items-center gap-6 ">
        <SidebarTrigger className="h-7 w-7 text-primary" />
        <h1 className="text-xl font-semibold">{<Pathname />}</h1>
      </div>
      <div className="flex items-center justify-end gap-4">
        {children}
        {user.subscription.isTrial && (
          <Link href={"/upgrade"}>
            <Button variant="outline" size="sm" className="w-full">
              Faça upgrade!
            </Button>
          </Link>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full text-primary"
            >
              <Avatar>
                <AvatarImage
                  className="object-cover"
                  src={user.imageUrl || ""}
                  alt=""
                />
                <AvatarFallback className="text-primary">
                  {getUserInitials(user.name)}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              Olá {user.name.split(" ")[0]} 👋
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/profile" prefetch className="w-full">
                Perfil
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs text-muted-foreground">
              Tema
            </DropdownMenuLabel>
            <div className="px-2 py-1">
              <ToggleTheme />
            </div>
            <DropdownMenuSeparator />
            <div className="px-1 pb-1">
              <ButtonLogout />
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
