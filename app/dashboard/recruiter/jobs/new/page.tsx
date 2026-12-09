"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import Link from "next/link"
import { toast } from "react-hot-toast"
import { Building2, ChevronRight, MapPin, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import CreateJobs from "@/lib/actions/jobs"
import type { JobFormEntries } from "@/lib/actions/jobs"
import { useRouter } from "next/navigation"

const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"]

const JOB_CATEGORIES = [
  "Engineering & Tech",
  "Design",
  "Product",
  "Marketing",
  "Sales",
  "Customer Support",
  "Finance",
  "Operations",
]

const SALARY_FREQUENCIES = ["per hour", "per month", "per year"]

const inputStyles =
  "h-11 w-full rounded-xl border-0 bg-[#1e1e21] px-4 text-sm text-white placeholder:text-[#5a5a60] focus-visible:ring-2 focus-visible:ring-[#5c53fe]/60 dark:bg-[#1e1e21]"

const selectStyles =
  "h-11 w-full rounded-xl border-0 bg-[#1e1e21] px-4 text-sm text-white data-placeholder:text-[#5a5a60] focus-visible:ring-2 focus-visible:ring-[#5c53fe]/60 dark:bg-[#1e1e21]"

const textareaStyles =
  "min-h-[98px] rounded-xl border-0 bg-[#1e1e21] px-4 py-3 text-sm text-white placeholder:text-[#5a5a60] focus-visible:ring-2 focus-visible:ring-[#5c53fe]/60 dark:bg-[#1e1e21]"

function SectionHeading({ step, title }: { step: number; title: string }) {
  return (
    <div className="mb-5 flex items-center gap-2">
      <span className="size-2 shrink-0 rounded-full bg-[#5c53fe]" />
      <h2 className="text-base font-medium text-white">
        {step}. {title}
      </h2>
    </div>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor?: string
  children: ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor} className="text-sm font-medium text-[#f4f4f5]">
        {label}
      </Label>
      {children}
    </div>
  )
}

export default function AddNewJobPage() {
  const [jobType, setJobType] = useState(JOB_TYPES[0])
  const [isRemote, setIsRemote] = useState(false)
  const router = useRouter()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget);

    const formEntries: JobFormEntries = {
      title: String(formData.get("title") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
      category: String(formData.get("category") ?? ""),
      jobType: String(formData.get("jobType") ?? ""),
      isRemote: formData.get("isRemote") === "on",
      location: String(formData.get("location") ?? "").trim(),
      deadline: String(formData.get("deadline") ?? ""),
      minSalary: String(formData.get("minSalary") ?? ""),
      maxSalary: String(formData.get("maxSalary") ?? ""),
      frequency: String(formData.get("frequency") ?? ""),
      responsibilities: String(formData.get("responsibilities") ?? "").trim(),
      requirements: String(formData.get("requirements") ?? "").trim(),
    };

    if (!formEntries.category) {
      toast.error("Please choose a job category.")
      return
    }

    const result = await CreateJobs(formEntries)
    console.log("created jobs", result)
    if (!result.success) {
      toast.error(result.error)
      return
    }
    router.push("/dashboard/recruiter/jobs")
    toast.success(`"${formEntries.title}" was posted successfully.`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="min-h-svh bg-[#131314] px-4 py-6 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-258">
        {/* Page header */}
        <div className="flex flex-col gap-4 border-b border-[#2a2a2b]/40 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs">
              <Link
                href="/dashboard/recruiter/jobs"
                className="text-[#a0a0ab] transition-colors hover:text-white"
              >
                Manage Jobs
              </Link>
              <ChevronRight className="size-3 text-[#5a5a60]" />
              <span className="text-[#c3c0ff]">Create New Listing</span>
            </div>
            <h1 className="mt-2 text-[28px] leading-tight font-medium sm:text-[32px]">
              Post a New Job
            </h1>
            <p className="mt-1 text-[13px] text-[#a0a0ab]">
              Fill in the position specifications to attract qualified talent
              across our network.
            </p>
          </div>

          <Button
            type="submit"
            className="h-11 shrink-0 rounded-xl bg-[#5c53fe] px-5 text-sm font-medium text-white hover:bg-[#5c53fe]/90"
          >
            Publish Job
            <Send className="size-4" />
          </Button>
        </div>

        <div className="mt-8 space-y-6 pb-10">
          {/* 1. Basic information */}
          <section className="rounded-2xl bg-[#151516] p-5 sm:p-6">
            <SectionHeading step={1} title="Basic Information" />

            <div className="space-y-4">
              <Field label="Job Title *" htmlFor="title">
                <Input
                  id="title"
                  name="title"
                  required
                  placeholder="Frontend Developer"
                  className={inputStyles}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Company Name *" htmlFor="company">
                  <div className="relative">
                    <Input
                      id="company"
                      name="company"
                      required
                      placeholder="HirePulse Network"
                      className={`${inputStyles} pr-10`}
                    />
                    <Building2 className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#a0a0ab]" />
                  </div>
                </Field>

                <Field label="Job Category *" htmlFor="category">
                  <Select name="category">
                    <SelectTrigger id="category" className={selectStyles}>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent
                      alignItemWithTrigger={false}
                      className="border border-[#2a2a2b] bg-[#1e1e21] text-white"
                    >
                      {JOB_CATEGORIES.map((category) => (
                        <SelectItem
                          key={category}
                          value={category}
                          className="focus:bg-[#2a2a2b] focus:text-white"
                        >
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-[#f4f4f5]">Job Type *</p>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {JOB_TYPES.map((type) => (
                    <Button
                      key={type}
                      type="button"
                      variant="ghost"
                      aria-pressed={jobType === type}
                      onClick={() => setJobType(type)}
                      className={`h-11 rounded-xl border text-sm font-medium ${jobType === type
                        ? "border-[#5c53fe]/50 bg-[#232327] text-white hover:bg-[#232327] hover:text-white dark:hover:bg-[#232327]"
                        : "border-transparent bg-[#1e1e21] text-[#a0a0ab] hover:bg-[#232327] hover:text-white dark:hover:bg-[#232327]"
                        }`}
                    >
                      {type}
                    </Button>
                  ))}
                </div>
                <input type="hidden" name="jobType" value={jobType} />
              </div>
            </div>
          </section>

          {/* 2. Location, compensation & timeline */}
          <section className="rounded-2xl bg-[#151516] p-5 sm:p-6">
            <SectionHeading
              step={2}
              title="Location, Compensation & Timeline"
            />

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#232327] bg-[#1e1e21] p-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#232327] text-[#c3c0ff]">
                    <MapPin className="size-4" />
                  </span>
                  <div>
                    <Label
                      htmlFor="isRemote"
                      className="text-sm font-medium text-white"
                    >
                      Remote Work Allowed
                    </Label>
                    <p className="text-[13px] text-[#a0a0ab]">
                      Enable worldwide or distributed candidate applications
                    </p>
                  </div>
                </div>
                <Switch
                  id="isRemote"
                  name="isRemote"
                  checked={isRemote}
                  onCheckedChange={setIsRemote}
                  className="data-checked:bg-[#5c53fe] data-unchecked:bg-[#1f1f1f] dark:data-checked:bg-[#5c53fe] dark:data-unchecked:bg-[#1f1f1f]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Job Location *" htmlFor="location">
                  <div className="relative">
                    <Input
                      id="location"
                      name="location"
                      required
                      placeholder="New York, USA"
                      className={`${inputStyles} pr-10`}
                    />
                    <MapPin className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#a0a0ab]" />
                  </div>
                </Field>

                <Field label="Application Deadline" htmlFor="deadline">
                  <Input
                    id="deadline"
                    name="deadline"
                    type="date"
                    className={`${inputStyles} scheme-dark`}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Min Salary / Rate" htmlFor="minSalary">
                  <Input
                    id="minSalary"
                    name="minSalary"
                    type="number"
                    min={0}
                    placeholder="25"
                    className={inputStyles}
                  />
                </Field>

                <Field label="Max Salary / Rate" htmlFor="maxSalary">
                  <Input
                    id="maxSalary"
                    name="maxSalary"
                    type="number"
                    min={0}
                    placeholder="40"
                    className={inputStyles}
                  />
                </Field>

                <Field label="Frequency" htmlFor="frequency">
                  <Select name="frequency" defaultValue={SALARY_FREQUENCIES[0]}>
                    <SelectTrigger id="frequency" className={selectStyles}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent
                      alignItemWithTrigger={false}
                      className="border border-[#2a2a2b] bg-[#1e1e21] text-white"
                    >
                      {SALARY_FREQUENCIES.map((frequency) => (
                        <SelectItem
                          key={frequency}
                          value={frequency}
                          className="focus:bg-[#2a2a2b] focus:text-white"
                        >
                          {frequency}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
            </div>
          </section>

          {/* 3. Responsibilities & requirements */}
          <section className="rounded-2xl bg-[#151516] p-5 sm:p-6">
            <SectionHeading step={3} title="Responsibilities & Requirements" />

            <div className="space-y-4">
              <Field label="Key Responsibilities *" htmlFor="responsibilities">
                <Textarea
                  id="responsibilities"
                  name="responsibilities"
                  required
                  placeholder="Describe what this person will do day to day..."
                  className={textareaStyles}
                />
              </Field>

              <Field
                label="Qualifications & Requirements *"
                htmlFor="requirements"
              >
                <Textarea
                  id="requirements"
                  name="requirements"
                  required
                  placeholder="List the skills and experience you are looking for..."
                  className={textareaStyles}
                />
              </Field>
            </div>
          </section>
        </div>
      </div>
    </form>
  )
}
