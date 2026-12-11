import { LayoutDashboard } from "lucide-react"

export default function AdminDashboardPage() {
  return (
    <main className="grid min-h-[calc(100svh-128px)] place-items-center bg-[#131314] px-4 py-8 text-white sm:min-h-[calc(100svh-146px)] sm:px-6">
      <section className="w-full max-w-lg rounded-2xl border border-white/[0.08] bg-[#171719] p-6 text-center sm:p-8">
        <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#5c53fe]/15 text-[#aaa5ff]">
          <LayoutDashboard className="size-6" />
        </span>
        <p className="mt-5 text-xs font-medium tracking-[0.16em] text-[#9b94ff] uppercase">
          Admin workspace
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">
          Admin overview
        </h1>
        <p className="mt-2 text-sm leading-6 text-white/50">
          The admin dashboard is ready for management tools.
        </p>
      </section>
    </main>
  )
}
