import { jobs } from "../../data/jobs"
import Qualifications from "../../components/JobDetailSections/Qualifications"
import Required from "../../components/JobDetailSections/Required"
import Preferred from "../../components/JobDetailSections/Preferred"
import Responsibilities from "../../components/JobDetailSections/Responsibilities"
import Benefits from "../../components/JobDetailSections/Benefits"
import CompanyInfo from "../../components/JobDetailSections/CompanyInfo"

export default function JobDetail({ jobId, onBack }: { jobId: string; onBack: () => void }) {
  // This detail view renders the selected job so the user can review the job summary,
  // relevant requirements, and company information without losing context from the board.
  const job = jobs.find(j => j.id === jobId)

  if (!job) return <div className="p-6 text-slate-600">Job not found</div>

  return (
    <div className="mx-auto max-w-[1000px] pb-10">
      <div className="mb-5 flex items-center justify-between gap-4">
        <button onClick={onBack} className="text-sm font-medium text-purple-700 hover:text-purple-800">
          ← Back to Jobs
        </button>
        <div className="flex gap-2">
          <button className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 sm:px-4 sm:text-sm">
            Save
          </button>
          <button className="rounded-xl bg-[#b8f1b0] px-3 py-2 text-xs font-semibold text-slate-800 sm:px-4 sm:text-sm">
            Apply Now
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full border border-yellow-200 bg-yellow-50 text-lg font-semibold text-slate-800"
              style={{ background: `conic-gradient(#fbbf24 0 ${job.match}%, #f3f4f6 ${job.match}% 100%)` }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-semibold">
                {job.match}%
              </span>
            </div>

            <div>
              <h1 className="text-3xl font-semibold text-slate-800">{job.title}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                <span className="font-medium text-slate-700">{job.company}</span>
                <span>•</span>
                <span>{job.location}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
              Apply
            </button>
            <button className="rounded-xl bg-[#b8f1b0] px-4 py-2 text-sm font-semibold text-slate-800">
              Mock Interview
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">Full time</span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">{job.level}</span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">{job.salary}</span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-sm text-slate-500">
          <span>{job.posted}</span>
          <span>{job.applicants} applicants</span>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        <Qualifications items={[
          "3+ years of design experience",
          "Proficiency in Figma, Sketch, Adobe XD",
          "Understanding of HTML, CSS, JavaScript",
        ]} />

        <Required items={[
          "3+ years of design experience",
          "Online portfolio",
          "Experience prototyping (HTML, XHTML, JS, CSS, Flash, Axure)",
        ]} />

        <Preferred items={[
          "2+ years mass-market consumer web/mobile experience",
          "Experience collaborating directly with developers",
        ]} />

        <Responsibilities items={[
          "Collaborate with product, engineering, sales, and research teams to deliver solid user experiences.",
          "Set UX guidelines and best practices across the product team.",
          "Work in an iterative environment and communicate design decisions clearly.",
          "Ship polished product experiences with empathy for the end user.",
        ]} />

        <Benefits items={[
          "Flexible remote work and generous wellness benefits.",
          "Competitive compensation and equity options.",
          "Health coverage and professional development support.",
          "Bonus time off and team event perks.",
        ]} />

        <CompanyInfo
          name="Company name"
          founded="Founded in 1979"
          location="California, USA"
          employees="1001–5000 employees"
        />
      </div>
    </div>
  )
}
