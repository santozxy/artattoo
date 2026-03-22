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

export async function Header({ children, user }: HeaderProps) {
  return (
    <header className="flex pt-3 pb-3 justify-between items-center px-6 print:hidden z-10 sticky top-0 w-full shadow-sm backdrop-blur-xl">
      <div className="flex flex-row items-center gap-6 ">
        <SidebarTrigger className="h-7 w-7 text-primary" />
        <h1 className="text-xl font-semibold">{<Pathname />}</h1>
      </div>
      <div className="flex items-center justify-end gap-4">
        {children}
        {user.subscription.isTrial && (
          <Link href={"/upgrade"}>
            <Button variant="outline" size="sm" className="w-full">
              Faça upgrade agora!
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
            <DropdownMenuItem>
              <Link href="/profile" prefetch className="w-full">
                Perfil
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <ToggleTheme />
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <ButtonLogout />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
