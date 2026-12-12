import { useState } from "react"
import Sidebar from "./components/Sidebar/Sidebar"
import Home from "./pages/Home/Home"
import JobDetail from "./pages/Job/JobDetail"
import RightPanel from "./components/RightPanel/RightPanel"

function App() {
  // Keep track of which job the user selected so the board can swap between the
  // overview list and the detailed job description without forcing a page route.
  const [selectedJob, setSelectedJob] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-[#eceae8] text-slate-800">
      <div className="mx-auto flex max-w-[1500px] flex-col lg:flex-row">
        <Sidebar />

        <main className="flex-1 px-3 py-4 sm:px-5 md:px-6 xl:px-8">
          {!selectedJob && <Home onSelectJob={setSelectedJob} />}
          {selectedJob && <JobDetail jobId={selectedJob} onBack={() => setSelectedJob(null)} />}
        </main>

        <RightPanel />
      </div>
    </div>
  )
}

export default App
