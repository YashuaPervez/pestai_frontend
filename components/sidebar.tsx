"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Settings, Phone, Cog, Home, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 border-r bg-background flex flex-col h-screen sticky top-0">
      <div className="p-4 border-b">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium">John Doe</span>
            <span className="text-xs text-muted-foreground">Admin</span>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4 flex-1">
        <div className="space-y-1">
          <Link href="/">
            <Button
              variant={pathname === "/" ? "secondary" : "ghost"}
              className="w-full justify-start gap-2 cursor-pointer"
            >
              <BarChart3 className="h-4 w-4" />
              Analytics Dashboard
            </Button>
          </Link>
          <Link href="/assistant-settings">
            <Button
              variant={
                pathname === "/assistant-settings" ? "secondary" : "ghost"
              }
              className="w-full justify-start gap-2 cursor-pointer"
            >
              <Cog className="h-4 w-4" />
              Assistant Settings
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
