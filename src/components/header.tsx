"use client"

import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { UserNav } from "@/components/user-nav"
import { cn } from "@/lib/utils"

type HeaderProps = {
  title: string
}

export function Header({ title }: HeaderProps) {
  const { isMobile } = useSidebar()

  return (
    <header className={cn(
        "sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6"
      )}>
      {isMobile && <SidebarTrigger />}
      <h1 className="text-lg font-semibold md:text-xl">{title}</h1>
      <div className="ml-auto flex items-center gap-4">
        <UserNav />
      </div>
    </header>
  )
}
