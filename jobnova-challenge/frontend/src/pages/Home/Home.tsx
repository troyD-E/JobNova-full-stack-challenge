import { jobs } from "../../data/jobs"
import JobCard from "../../components/JobCard/JobCard"

export default function Home({ onSelectJob }: { onSelectJob: (id: string) => void }) {
  return (
    <div className="mx-auto max-w-[1100px]">
      {/* The home view acts like the main job board canvas. It shows the board title,
          top-of-page controls, and the list of job cards users can click into. */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-slate-500 sm:text-sm">Home page / Jobs 30</p>
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-[10px] font-semibold text-slate-700 shadow-sm sm:h-9 sm:w-9">
          AI
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2 sm:gap-3">
        <span className="rounded-full border border-purple-200 bg-white px-3 py-1.5 text-[11px] font-medium text-purple-700 sm:text-xs">
          Matched
        </span>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-600 sm:text-xs">
          Liked
        </span>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-600 sm:text-xs">
          Applied
        </span>
      </div>

      <div className="space-y-4">
        {jobs.map(job => (
          <div key={job.id} onClick={() => onSelectJob(job.id)} className="cursor-pointer">
            <JobCard jobs={job} />
          </div>
        ))}
      </div>
    </div>
  )
}
