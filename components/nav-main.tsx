"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronRightIcon, InboxIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import {
  NAV_OVERVIEW,
  NAV_SECTIONS,
  QUICK_ACTION,
  findNavPage,
  type NavSection,
} from "@/components/dashboard/nav-config"

function useActiveUrl() {
  const pathname = usePathname()
  return findNavPage(pathname)?.page.url
}

function SectionMenu({ section, activeUrl }: { section: NavSection; activeUrl?: string }) {
  const Icon = section.icon
  const containsActive = section.items.some((item) => item.url === activeUrl)

  return (
    <Collapsible.Root defaultOpen={containsActive} render={<SidebarMenuItem />}>
      <Collapsible.Trigger
        render={
          <SidebarMenuButton
            tooltip={section.title}
            className="data-[panel-open]:[&_[data-chevron]]:rotate-90"
          />
        }
      >
        <Icon />
        <span>{section.title}</span>
        <ChevronRightIcon data-chevron className="ml-auto transition-transform duration-200" />
      </Collapsible.Trigger>
      <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-[ending-style]:h-0 data-[starting-style]:h-0">
        <SidebarMenuSub>
          {section.items.map((item) => (
            <SidebarMenuSubItem key={item.url}>
              <SidebarMenuSubButton
                isActive={item.url === activeUrl}
                render={<Link href={item.url} />}
              >
                <span>{item.title}</span>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

export function NavMain() {
  const activeUrl = useActiveUrl()
  const QuickIcon = QUICK_ACTION.icon

  return (
    <>
      <SidebarGroup>
        <SidebarGroupContent className="flex flex-col gap-2">
          <SidebarMenu>
            <SidebarMenuItem className="flex items-center gap-2">
              <SidebarMenuButton
                tooltip={QUICK_ACTION.title}
                render={<Link href={QUICK_ACTION.url} />}
                className="min-w-8 bg-primary text-primary-foreground duration-200 ease-linear hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground"
              >
                <QuickIcon />
                <span>{QUICK_ACTION.title}</span>
              </SidebarMenuButton>
              <Button
                size="icon"
                variant="outline"
                className="size-8 group-data-[collapsible=icon]:opacity-0"
                nativeButton={false}
                render={<Link href="/dashboard/approvals" aria-label="Kotak Persetujuan" />}
              >
                <InboxIcon />
              </Button>
            </SidebarMenuItem>
          </SidebarMenu>

          <SidebarMenu>
            {NAV_OVERVIEW.map((item) => {
              const Icon = item.icon
              return (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    isActive={item.url === activeUrl}
                    render={<Link href={item.url} />}
                  >
                    <Icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup>
        <SidebarGroupLabel>Operasional</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {NAV_SECTIONS.map((section) => (
              <SectionMenu key={section.title} section={section} activeUrl={activeUrl} />
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  )
}
