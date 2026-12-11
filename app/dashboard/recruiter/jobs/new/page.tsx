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
const JOB_STATUSES = ["Active", "Closed"] as const

const controlStyles =
  "h-11 w-full rounded-xl border-0 bg-[#1e1e21] px-4 text-sm text-white placeholder:text-[#5a5a60] focus-visible:ring-2 focus-visible:ring-[#5c53fe]/60 dark:bg-[#1e1e21]"

const textareaStyles =
  "min-h-[98px] w-full rounded-xl border-0 bg-[#1e1e21] px-4 py-3 text-sm text-white placeholder:text-[#5a5a60] focus-visible:ring-2 focus-visible:ring-[#5c53fe]/60 dark:bg-[#1e1e21]"
const selectContentStyles = "border border-[#2a2a2b] bg-[#1e1e21] text-white"
const selectItemStyles = "focus:bg-[#2a2a2b] focus:text-white"

type FormFieldProps = {
  id: string
  name: string
  label: string
  required?: boolean
} & (
  | {
      kind: "input"
      inputType?: "text" | "number" | "date"
      placeholder?: string
      min?: number
      icon?: ReactNode
    }
  | {
      kind: "select"
      options: readonly string[]
      placeholder?: string
      defaultValue?: string
    }
  | { kind: "textarea"; placeholder?: string }
)

function FormField(props: FormFieldProps) {
  const { id, name, label, required } = props

  return (
    <Field label={label} htmlFor={id}>
      {props.kind === "input" && (
        <div className={props.icon ? "relative" : undefined}>
          <Input
            id={id}
            name={name}
            type={props.inputType ?? "text"}
            required={required}
            min={props.min}
            placeholder={props.placeholder}
            className={`${controlStyles}${props.icon ? " pr-10" : ""}${props.inputType === "date" ? " scheme-dark" : ""}`}
          />
          {props.icon && (
            <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[#a0a0ab]">
              {props.icon}
            </span>
          )}
        </div>
      )}

      {props.kind === "select" && (
        <Select name={name} defaultValue={props.defaultValue}>
          <SelectTrigger id={id} className={`${controlStyles} data-placeholder:text-[#5a5a60]`}>
            <SelectValue placeholder={props.placeholder} />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false} className={selectContentStyles}>
            {props.options.map((option) => (
              <SelectItem key={option} value={option} className={selectItemStyles}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {props.kind === "textarea" && (
        <Textarea
          id={id}
          name={name}
          required={required}
          placeholder={props.placeholder}
          className={textareaStyles}
        />
      )}
    </Field>
  )
}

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
      status: String(formData.get("status") ?? "") as JobFormEntries["status"],
    };

    if (!formEntries.category) {
      toast.error("Please choose a job category.")
      return
    }

    if (!JOB_STATUSES.includes(formEntries.status)) {
      toast.error("Please choose a valid listing status.")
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
      className="min-h-[calc(100svh-128px)] bg-[#131314] px-4 py-6 text-white sm:min-h-[calc(100svh-146px)] sm:px-6 lg:px-8"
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
              <FormField
                kind="input"
                id="title"
                name="title"
                label="Job Title *"
                required
                placeholder="Frontend Developer"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  kind="input"
                  id="company"
                  name="company"
                  label="Company Name *"
                  required
                  placeholder="HirePulse Network"
                  icon={<Building2 className="size-4" />}
                />

                <FormField
                  kind="select"
                  id="category"
                  name="category"
                  label="Job Category *"
                  required
                  options={JOB_CATEGORIES}
                  placeholder="Select a category"
                />
              </div>

              <FormField
                kind="select"
                id="status"
                name="status"
                label="Listing Status *"
                required
                options={JOB_STATUSES}
                defaultValue="Active"
              />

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
                <FormField
                  kind="input"
                  id="location"
                  name="location"
                  label="Job Location *"
                  required
                  placeholder="New York, USA"
                  icon={<MapPin className="size-4" />}
                />

                <FormField
                  kind="input"
                  id="deadline"
                  name="deadline"
                  label="Application Deadline"
                  inputType="date"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <FormField
                  kind="input"
                  id="minSalary"
                  name="minSalary"
                  label="Min Salary / Rate"
                  inputType="number"
                  min={0}
                  placeholder="25"
                />

                <FormField
                  kind="input"
                  id="maxSalary"
                  name="maxSalary"
                  label="Max Salary / Rate"
                  inputType="number"
                  min={0}
                  placeholder="40"
                />

                <FormField
                  kind="select"
                  id="frequency"
                  name="frequency"
                  label="Frequency"
                  options={SALARY_FREQUENCIES}
                  defaultValue={SALARY_FREQUENCIES[0]}
                />
              </div>
            </div>
          </section>

          {/* 3. Responsibilities & requirements */}
          <section className="rounded-2xl bg-[#151516] p-5 sm:p-6">
            <SectionHeading step={3} title="Responsibilities & Requirements" />

            <div className="space-y-4">
              <FormField
                kind="textarea"
                id="responsibilities"
                name="responsibilities"
                label="Key Responsibilities *"
                required
                placeholder="Describe what this person will do day to day..."
              />

              <FormField
                kind="textarea"
                id="requirements"
                name="requirements"
                label="Qualifications & Requirements *"
                required
                placeholder="List the skills and experience you are looking for..."
              />
            </div>
          </section>
        </div>
      </div>
    </form>
  )
}
