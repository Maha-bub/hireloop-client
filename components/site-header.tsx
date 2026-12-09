"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LogOut, Menu, X } from "lucide-react"
import * as React from "react"

import logo from "@/app/images/logo.png"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { authClient, useSession } from "@/lib/auth-client"




function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}


export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)
  const sessionUser = useSession()
  const router = useRouter()
  // console.log(sessionUser)


  const navItems = [
    { href: "/browse-jobs", label: "Browse Jobs" },
    { href: "/companies", label: "Company" },
    { href: "/pricing", label: "Pricing" },
    { href: `/dashboard/${sessionUser?.data?.user.role || 'seeker'}`, label: "Dashboard" },
  ]

  const handleSignOut = async () => {

    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.refresh()
          router.push("/sign-in"); // redirect to login page
        },
      },
    });
  }



  return (
    <header className="sticky top-0 z-50 w-full bg-[#010103]/85 px-4 py-3 backdrop-blur-md sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1800px]">
        <div className="flex h-14 items-center justify-between gap-4 rounded-[14px] border border-white/[0.07] bg-[#1a1a1f] px-4 shadow-[0_1px_2px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] sm:h-[74px] sm:px-6">
          {/* Logo */}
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

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-4 py-2 text-sm transition-colors",
                    active
                      ? "bg-white/10 font-medium text-white"
                      : "text-[#ededef] hover:bg-white/5 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Auth Section */}
          <div className="hidden items-center gap-3 lg:flex">
            {sessionUser?.data ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[#5c53fe] text-sm font-bold text-white">
                    {sessionUser.data.user.image ? (
                      <Image
                        src={sessionUser.data.user.image}
                        alt={sessionUser.data.user.name}
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      sessionUser.data.user.name?.charAt(0).toUpperCase()
                    )}
                  </div>

                  <div className="max-w-[140px]">
                    <p className="text-xs text-white/50">Welcome back,</p>
                    <p className="truncate text-sm font-semibold text-white">
                      {sessionUser.data.user.name}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex h-10 items-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 px-4 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
                >
                  <LogOut className="size-4"
                    onClick={handleSignOut} />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-[#5c53fe] transition hover:bg-[#ece9ff]"
                >
                  Sign In
                </Link>

                <Link
                  href="/sign-up"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-10 rounded-xl border-0 bg-[#5c53fe] text-sm font-medium text-white hover:bg-[#4b42f0]"
                  )}
                >
                 Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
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

        {/* Mobile Dropdown */}
        {open && (
          <div
            id="mobile-nav"
            className="mt-2 rounded-[14px] border border-white/[0.07] bg-[#1a1a1f] p-3 shadow-lg lg:hidden"
          >
            {/* Mobile Navigation */}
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
                      "rounded-lg px-3 py-2.5 text-base transition-colors",
                      active
                        ? "bg-white/10 font-medium text-white"
                        : "text-[#ededef] hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>

            {/* Mobile Auth Section */}
            {sessionUser?.data ? (
              <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-3">
                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                  <div className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-[#5c53fe] text-sm font-bold text-white">
                    {sessionUser.data.user.image ? (
                      <Image
                        src={sessionUser.data.user.image}
                        alt={sessionUser.data.user.name}
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      sessionUser.data.user.name?.charAt(0).toUpperCase()
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-white/50">Welcome back,</p>
                    <p className="truncate text-sm font-semibold text-white">
                      {sessionUser.data.user.name}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={async () => {
                    const { error } = await authClient.signOut()
                    if (!error) {
                      setOpen(false)
                    }
                  }}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
                >
                  <LogOut className="size-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-3">
                <Link
                  href="/sign-in"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-white px-5 text-base font-semibold text-[#5c53fe] transition hover:bg-[#ece9ff]"
                >
                  Sign In
                </Link>

                <Link
                  href="/sign-up"
                  onClick={() => setOpen(false)}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-11 w-full rounded-xl border-0 bg-[#5c53fe] text-base font-medium text-white hover:bg-[#4b42f0]"
                  )}
                >
                 Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
