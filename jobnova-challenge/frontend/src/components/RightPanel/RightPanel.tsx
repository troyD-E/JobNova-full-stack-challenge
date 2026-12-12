export default function RightPanel() {
  // The right rail is used as a supporting detail column. It gives users a quick score
  // summary and a CTA for mock interviews without overpowering the central job list.
  const scoreCards = [
    { label: "Skills", value: "93%" },
    { label: "Work Exp.", value: "90%" },
    { label: "Education", value: "93%" },
    { label: "Level", value: "44%" },
  ]

  return (
    <aside className="hidden w-[300px] border-l border-slate-200 bg-white/60 p-4 xl:block">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-slate-800">Why is this job a good fit for me?</h2>

        <div className="grid grid-cols-2 gap-3">
          {scoreCards.map(item => (
            <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
              <div className="text-xl font-semibold text-slate-800">{item.value}</div>
              <div className="mt-1 text-xs text-slate-500">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-green-200 bg-green-100/80 p-4 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800">AI-Powered Mock Sessions</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          <li>• Job-specific simulations</li>
          <li>• Actionable feedback</li>
          <li>• Boost success rates</li>
        </ul>
        <button className="mt-4 w-full rounded-xl bg-[#1f2937] px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-slate-800">
          Mock Interview
        </button>
      </div>
    </aside>
  )
}
