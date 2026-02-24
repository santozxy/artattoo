"use client";

import React from "react";
import { SidebarMenuItem, SidebarMenuButton, SidebarMenu } from "../ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "./helpers";

export function Nav() {
  const pathname = usePathname();
  return (
    <SidebarMenu className="flex flex-col gap-2 p-3">
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href} className="flex items-center ">
          <SidebarMenuButton asChild className="">
            <Link
              prefetch={true}
              href={item.href}
              className={`flex items-center gap-3 flex-row rounded-lg py-2 text-muted-foreground hover:bg-secondary/50 
                      ${
                        pathname.startsWith(item.href)
                          ? "bg-secondary/50 text-primary font-medium"
                          : ""
                      }`}
            >
              {item.icon}
              <span>{item.title}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
