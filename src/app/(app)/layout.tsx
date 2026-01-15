
"use client"

import {
  Bot,
  ClipboardCheck,
  FileText,
  Landmark,
  LayoutDashboard,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/recommendations", icon: Bot, label: "Recommendations" },
  { href: "/benefit-eligibility", icon: ClipboardCheck, label: "Eligibility Check" },
  { href: "/policy-summarizer", icon: FileText, label: "Policy Summarizer" },
  { href: "/unclaimed-funds", icon: Landmark, label: "Unclaimed Funds" },
]

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b">
          <div className="flex items-center gap-3">
             <Logo />
            <span className={cn(
                "text-xl font-semibold text-foreground",
                "group-data-[collapsible=icon]:hidden"
              )}>PolicyPilot</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                    className="justify-start"
                    asChild
                  >
                    <div>
                      <item.icon className="size-5" />
                      <span>{item.label}</span>
                    </div>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  )
}
