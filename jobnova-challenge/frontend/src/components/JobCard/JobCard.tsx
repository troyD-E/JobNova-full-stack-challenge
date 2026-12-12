import { useState } from "react"
import { jobs as jobData } from "../../data/jobs"

type Job = (typeof jobData)[number]

function MatchRing({ percent }: { percent: number }) {
  // The circular match indicator is a lightweight visual summary. It gives the card
  // a more polished job-board look while keeping the data readable and compact.
  const ringStyle = {
    background: `conic-gradient(#fbbf24 0 ${percent}%, #e5e7eb ${percent}% 100%)`,
  }

  return (
    <div className="relative h-16 w-16 shrink-0 rounded-full p-1.5 shadow-inner" style={ringStyle}>
      <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-sm font-semibold text-slate-700">
        {percent}%
      </div>
    </div>
  )
}

export default function JobCard({ jobs }: { jobs: Job }) {
  const [liked, setLiked] = useState(false)
  const [applied, setApplied] = useState(false)

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-white/80 px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
          <span>Active</span>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-full border border-purple-200 bg-purple-50 px-2.5 py-1 text-purple-700">
            {jobs.match}% match
          </span>
          <button
            type="button"
            onClick={event => {
              event.stopPropagation()
              setLiked(value => !value)
            }}
            className={[
              "rounded-full border px-2 py-1 text-[11px] font-medium transition",
              liked
                ? "border-pink-200 bg-pink-50 text-pink-600"
                : "border-slate-200 bg-white text-slate-600",
            ].join(" ")}
          >
            {liked ? "Liked" : "Like"}
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 p-4 md:flex-row md:items-center">
        <div className="flex items-start gap-4">
          <MatchRing percent={jobs.match} />

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold text-slate-800 sm:text-2xl">{jobs.title}</h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span className="font-medium text-slate-700">{jobs.company}</span>
              <span>•</span>
              <span>{jobs.location}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span>{jobs.type}</span>
              <span>{jobs.level}</span>
              <span>{jobs.salary}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span>{jobs.posted}</span>
              <span>{jobs.applicants} applicants</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row md:flex-col xl:flex-row">
          <button
            type="button"
            onClick={event => {
              event.stopPropagation()
              setApplied(value => !value)
            }}
            className={[
              "rounded-xl border px-4 py-2.5 text-sm font-medium transition",
              applied
                ? "border-green-200 bg-green-100 text-green-700"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300",
            ].join(" ")}
          >
            {applied ? "Applied" : "Apply"}
          </button>
          <button
            type="button"
            onClick={event => event.stopPropagation()}
            className="rounded-xl bg-[#b8f1b0] px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:brightness-95"
          >
            Mock Interview
          </button>
        </div>
      </div>
    </article>
  )
}
