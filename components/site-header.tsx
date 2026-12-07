"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import * as React from "react"

import logo from "@/app/images/logo.png"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/jobs", label: "Browse Jobs" },
  { href: "/companies", label: "Company" },
  { href: "/pricing", label: "Pricing" },
]

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-[#010103]/85 px-4 py-3 backdrop-blur-md sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1800px]">
        <div className="flex h-14 items-center justify-between gap-4 rounded-[14px] border border-white/[0.07] bg-[#1a1a1f] px-4 shadow-[0_1px_2px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] sm:h-[74px] sm:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label="HireLoop home"
            onClick={() => setOpen(false)}
          >
            <Image
              src={logo}
              alt="HireLoop"
              width={154}
              height={44}
              priority
              className="h-8 w-auto"
            />
          </Link>

          <div className="ml-auto hidden shrink-0 items-center gap-5 lg:flex lg:gap-6">
            <nav
              aria-label="Primary"
              className="flex items-center gap-5 whitespace-nowrap lg:gap-6 xl:gap-10"
            >
              {navItems.map((item) => {
                const active = isActivePath(pathname, item.href)

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "text-[16px] leading-[1.8] transition-colors",
                      active
                        ? "font-medium text-white"
                        : "font-normal text-[#ededef] hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>

            <span className="h-6 w-px bg-[#a8a8a8]/40" aria-hidden="true" />

            <Link
              href="/sign-in"
              className="inline-flex h-10 shrink-0 items-center rounded-xl bg-white px-5 text-[16px] font-semibold whitespace-nowrap text-[#5c53fe] transition-colors hover:bg-[#ece9ff]"
            >
              Sign In
            </Link>

            <Link
              href="/sign-up"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 rounded-xl border-0 bg-[#5c53fe] px-6 text-[16px] font-medium text-[#ededef] hover:bg-[#4b42f0] active:translate-y-0"
              )}
            >
              Get Started
            </Link>
          </div>

          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-xl text-[#ededef] transition-colors hover:bg-white/10 hover:text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {open ? (
          <div
            id="mobile-nav"
            className="mt-2 rounded-[14px] border border-white/[0.07] bg-[#1a1a1f] p-3 shadow-[0_1px_2px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] lg:hidden"
          >
            <nav aria-label="Mobile primary" className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isActivePath(pathname, item.href)

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-[16px] transition-colors",
                      active
                        ? "bg-white/10 font-medium text-white"
                        : "font-normal text-[#ededef] hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>

            <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-3">
              <Link
                href="/sign-in"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-white px-5 text-[16px] font-semibold text-[#5c53fe] transition-colors hover:bg-[#ece9ff]"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 w-full rounded-xl border-0 bg-[#5c53fe] text-[16px] font-medium text-[#ededef] hover:bg-[#4b42f0]"
                )}
              >
                Get Started
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  )
}
