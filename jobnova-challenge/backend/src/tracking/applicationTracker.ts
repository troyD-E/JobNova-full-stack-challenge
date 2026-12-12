import * as fs from "fs"
import * as path from "path"

export type ApplicationStatus =
  | "pending"
  | "in_progress"
  | "submitted"
  | "failed"
  | "manual_action_required"
  | "skipped"

export interface ApplicationRecord {
  jobId: string
  status: ApplicationStatus
  notes: string
  timestamp: string
}

const FILE = path.resolve(process.cwd(), "applications.json")

function readRecords(): ApplicationRecord[] {
  if (!fs.existsSync(FILE)) {
    return []
  }

  try {
    return JSON.parse(fs.readFileSync(FILE, "utf-8")) as ApplicationRecord[]
  } catch {
    return []
  }
}

export function logStatus(jobId: string, status: ApplicationStatus, notes = "") {
  const data = readRecords()

  data.push({
    jobId,
    status,
    notes,
    timestamp: new Date().toISOString(),
  })

  fs.writeFileSync(FILE, JSON.stringify(data, null, 2))
  return data[data.length - 1]
}
