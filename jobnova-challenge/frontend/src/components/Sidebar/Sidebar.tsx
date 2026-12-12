import { useState } from "react"

export default function Sidebar() {
  const [open, setOpen] = useState(false)

  const navItems = [
    "Jobs",
    "AI Mock Interview",
    "Resume",
    "Profile",
    "Setting",
    "Subscription",
    "Extra Credits",
  ]

  return (
    <>
      {/* The desktop sidebar is a fixed navigation rail, similar to the provided mockup.
          It keeps the main content area free while giving users a vertical app menu. */}
      <aside className="hidden w-[260px] border-r border-slate-200 bg-white/70 p-5 lg:block">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 text-lg font-semibold text-slate-800">
            JN
          </div>
          <div>
            <div className="text-xl font-semibold text-slate-800">JobNova</div>
          </div>
        </div>

        <nav className="space-y-2">
          {navItems.map((item, index) => (
            <button
              key={item}
              className={[
                "flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm font-medium transition",
                index === 0
                  ? "bg-purple-100 text-purple-700 shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-800",
              ].join(" ")}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="mt-8 rounded-2xl bg-gradient-to-br from-purple-200 via-purple-100 to-violet-100 p-4 shadow-sm">
          <div className="text-lg font-semibold text-slate-800">Upgrade Your Plan</div>
          <p className="mt-2 text-sm text-slate-600">Boost your success rate now.</p>
          <button className="mt-4 w-full rounded-xl bg-white px-3 py-2 text-sm font-semibold text-purple-700 shadow-sm">
            Subscription
          </button>
        </div>
      </aside>

      {/* Mobile navigation keeps the same menu but collapses into a simple control bar. */}
      <div className="flex w-full items-center justify-between border-b border-slate-200 bg-white/80 p-4 lg:hidden">
        <h1 className="text-xl font-semibold text-slate-800">JobNova</h1>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl bg-purple-600 px-3 py-2 text-sm font-medium text-white shadow-sm"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="border-b border-slate-200 bg-white p-4 lg:hidden">
          <nav className="space-y-2">
            {navItems.map((item, index) => (
              <button
                key={item}
                className={[
                  "flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm font-medium transition",
                  index === 0
                    ? "bg-purple-100 text-purple-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-800",
                ].join(" ")}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
