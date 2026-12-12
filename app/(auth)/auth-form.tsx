"use client"

import Link from "next/link"
import { useState, type FormEvent } from "react"
import { ArrowRight, Check, Eye, EyeOff, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import logo from "@/app/images/logo.png"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type AuthMode = "sign-in" | "sign-up"
type FormEntries = Record<string, FormDataEntryValue>
type RequestedRole = "seeker" | "recruiter" | "admin"

type AuthFormProps = {
  mode: AuthMode
}

const inputClassName =
  "h-12 w-full rounded-xl border border-white/10 bg-[#101014] px-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#766dff] focus:ring-2 focus:ring-[#5c53fe]/20"

export function AuthForm({ mode }: AuthFormProps) {
  const isSignUp = mode === "sign-up"
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState("")

  async function handleSignIn(formEntries: FormEntries) {
    const { email, password } = formEntries
    const searchParams = new URLSearchParams(window.location.search)
    const requestedRedirect = searchParams.get("redirectTo")
    const redirectTo =
      requestedRedirect?.startsWith("/") &&
      !requestedRedirect.startsWith("//")
        ? requestedRedirect
        : "/"

    setStatus("Signing in...")

    try {
      const { error } = await authClient.signIn.email({
        email: String(email),
        password: String(password),
        rememberMe: true,
        callbackURL: redirectTo,
      })

      if (error) {
        toast.error(error.message || "SignIn failed!");
        setStatus("");
        return;
      }

      toast.success("Account Logged In Successfully!");

      setStatus("");

      router.replace(redirectTo)
      router.refresh()
    } catch (error) {
      console.error("SignIn error:", error);

      toast.error("Something went wrong. Please try again.");
      setStatus("");
    }
  }

  async function handleSignUp(formEntries: FormEntries) {
    const { name, email, password, requestedRole } = formEntries;

    if (
      requestedRole !== "seeker" &&
      requestedRole !== "recruiter" &&
      requestedRole !== "admin"
    ) {
      toast.error("Please choose a valid account type.");
      return;
    }

    const role = requestedRole as RequestedRole

    setStatus("Creating your account...");

    try {
      const { error } = await authClient.signUp.email({
        name: String(name),
        email: String(email),
        password: String(password),
        requestedRole: role,
      });

      if (error) {
        toast.error(error.message || "Sign up failed!");
        setStatus("");
        return;
      }

      toast.success("Account created successfully! Please sign in.");

      setStatus("");

      router.push("/sign-in");
    } catch (error) {
      console.error("Signup error:", error);

      toast.error("Something went wrong. Please try again.");
      setStatus("");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formEntries = Object.fromEntries(
      new FormData(event.currentTarget).entries()
    ) as FormEntries

    if (isSignUp) {
      handleSignUp(formEntries)
      return
    }

    handleSignIn(formEntries)
  }

  return (
    <div className="relative isolate flex min-h-[calc(100svh-98px)] items-center overflow-hidden px-4 py-12 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-56 left-1/2 size-136 -translate-x-1/2 rounded-full bg-[#5c53fe]/15 blur-[120px]" />
        <div className="absolute -right-64 -bottom-80 size-152 rounded-full bg-[#8d49ff]/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-size-[72px_72px]" />
      </div>

      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/9 bg-[#111115]/90 shadow-[0_32px_120px_rgba(0,0,0,0.5)] lg:grid-cols-[0.92fr_1.08fr]">
        <aside className="relative hidden min-h-162.5 flex-col justify-between overflow-hidden border-r border-white/8 bg-[radial-gradient(ellipse_at_10%_0%,rgba(92,83,254,0.27),transparent_55%),linear-gradient(145deg,#191821,#101014_70%)] p-10 lg:flex xl:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-24 -bottom-32 size-96 rounded-full border border-white/6"
          >
            <div className="absolute inset-8 rounded-full border border-white/6" />
            <div className="absolute inset-16 rounded-full border border-white/6" />
            <div className="absolute inset-24 rounded-full border border-white/6" />
          </div>

          <div className="relative max-w-sm">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8b83ff]/20 bg-[#5c53fe]/10 px-3 py-1.5 text-xs font-medium text-[#c7c3ff]">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Your next chapter starts here
            </div>

            <Link
              href="/"
              className="my-5 flex h-11 w-38.5 shrink-0 items-center"
              aria-label="HireLoop home"
            >
              <Image
                src={logo}
                alt="HireLoop"
                width={154}
                height={44}
                priority
                className="h-full w-full object-contain"
              />
            </Link>

            <h1 className="text-4xl leading-[1.12] font-semibold tracking-[-0.04em] text-white xl:text-[44px]">
              {isSignUp
                ? "Find the work that moves you forward."
                : "Good to have you back."}
            </h1>
            <p className="mt-5 text-base leading-7 text-white/55">
              {isSignUp
                ? "Create your account and make room for your next great opportunity."
                : "Pick up where you left off and keep moving toward your next opportunity."}
            </p>

            <div className="mt-10 flex items-center gap-3 text-sm text-white/70">
              <span className="grid size-7 place-items-center rounded-full bg-[#5c53fe]/20 text-[#b8b2ff]">
                <Check className="size-4" aria-hidden="true" />
              </span>
              A simpler way to find your next role
            </div>
          </div>

          <p className="relative text-xs text-white/35">
            Connecting people with work worth doing.
          </p>
        </aside>

        <section className="flex items-center justify-center p-6 sm:p-10 lg:px-12 xl:px-16">
          <div className="w-full max-w-[410px]">
            <Link
              href="/"
              className="mb-9 inline-flex items-center gap-2 lg:hidden"
            >
              <Image
                src={logo}
                alt="HireLoop Logo"
                width={32}
                height={32}
                className="size-8 rounded-lg object-contain"
                priority
              />
              <span className="text-sm font-semibold text-white">HireLoop</span>
            </Link>

            <div className="mb-8">
              <p className="mb-3 text-sm font-medium text-[#a7a1ff]">
                {isSignUp ? "Get started for free" : "Welcome back"}
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.035em] text-white">
                {isSignUp ? "Create your account" : "Sign in to HireLoop"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/50">
                {isSignUp
                  ? "A few details and you’ll be ready to go."
                  : "Enter your details to access your account."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              {isSignUp && (
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-sm font-medium text-white/80"
                  >
                    Full name
                  </Label>

                  <Input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className={inputClassName}
                    required
                  />
                </div>
              )}

              {isSignUp && (
                <div className="space-y-2">
                  <Label
                    htmlFor="requestedRole"
                    className="text-sm font-medium text-white/80"
                  >
                    I want to join as
                  </Label>
                  <select
                    id="requestedRole"
                    name="requestedRole"
                    defaultValue=""
                    className={`${inputClassName} appearance-none`}
                    required
                  >
                    <option value="" disabled>
                      Select an account type
                    </option>
                    <option value="seeker" className="bg-[#101014]">
                      Job seeker
                    </option>
                    <option value="recruiter" className="bg-[#101014]">
                      Recruiter
                    </option>
                    <option value="admin" className="bg-[#101014]">
                      Admin (request access)
                    </option>
                  </select>
                  <p className="text-xs leading-5 text-white/40">
                    Admin access must be granted by an administrator after
                    signup.
                  </p>
                </div>
              )}

              {/* Email */}
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-sm font-medium text-white/80"
                >
                  Email address
                </Label>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={inputClassName}
                  required
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <Label
                    htmlFor="password"
                    className="text-sm font-medium text-white/80"
                  >
                    Password
                  </Label>

                  {!isSignUp && (
                    <button
                      type="button"
                      className="text-xs font-medium text-[#a7a1ff] transition hover:text-white"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>

                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={
                      isSignUp ? "new-password" : "current-password"
                    }
                    placeholder="Enter your password"
                    minLength={8}
                    className={`${inputClassName} pr-12`}
                    required
                  />

                  <button
                    type="button"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute top-1/2 right-3 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-white/45 transition hover:bg-white/5 hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Terms & Conditions */}
              {isSignUp && (
                <div className="flex items-start gap-2.5">
                  <Checkbox
                    id="termsAccepted"
                    name="termsAccepted"
                    required
                    className="mt-1 border-white/30 data-[state=checked]:border-[#5c53fe] data-[state=checked]:bg-[#5c53fe]"
                  />

                  <Label
                    htmlFor="termsAccepted"
                    className="cursor-pointer text-xs leading-5 text-white/50"
                  >
                    I agree to the{" "}
                    <a
                      href="#terms"
                      className="text-[#b8b2ff] hover:text-white"
                    >
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a
                      href="#privacy"
                      className="text-[#b8b2ff] hover:text-white"
                    >
                      Privacy Policy
                    </a>
                    .
                  </Label>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="group h-12 w-full gap-2 rounded-xl bg-[#5c53fe] text-sm font-semibold text-white shadow-lg shadow-[#5c53fe]/20 transition hover:bg-[#7068ff]"
              >
                {isSignUp ? "Create account" : "Sign in"}

                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Button>

              {/* Status */}
              <p
                role="status"
                aria-live="polite"
                className="min-h-5 text-center text-xs text-[#b8b2ff]"
              >
                {status}
              </p>
            </form>

            <p className="mt-3 text-center text-sm text-white/50">
              {isSignUp ? "Already have an account?" : "New to HireLoop?"}{" "}
              <Link
                href={isSignUp ? "/sign-in" : "/sign-up"}
                className="font-semibold text-white transition hover:text-[#b8b2ff]"
              >
                {isSignUp ? "Sign in" : "Create an account"}
              </Link>
            </p>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-white/30">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Your information stays private and secure
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
