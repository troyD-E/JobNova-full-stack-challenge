import { chromium, BrowserContext } from "playwright"
import * as fs from "fs"
import * as path from "path"

const DEFAULT_SESSION_NAME = "indeed-user"
const BASE_SESSION_DIR = path.resolve(process.cwd(), "sessions")

export interface SessionMetadata {
  user: string
  createdAt: string
  updatedAt: string
  lastKnownUrl?: string | undefined
}

export function getSessionDir(user = DEFAULT_SESSION_NAME): string {
  return path.join(BASE_SESSION_DIR, user)
}

export function ensureSessionStorage(user = DEFAULT_SESSION_NAME): string {
  const sessionDir = getSessionDir(user)
  fs.mkdirSync(sessionDir, { recursive: true })
  return sessionDir
}

export function saveSessionMetadata(user = DEFAULT_SESSION_NAME, lastKnownUrl?: string): void {
  const sessionDir = ensureSessionStorage(user)
  const metadata: SessionMetadata = {
    user,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    lastKnownUrl,
  }

  fs.writeFileSync(
    path.join(sessionDir, "session-metadata.json"),
    JSON.stringify(metadata, null, 2),
  )
}

export async function createPersistentSession(user = DEFAULT_SESSION_NAME): Promise<BrowserContext> {
  const sessionDir = ensureSessionStorage(user)

  const context = await chromium.launchPersistentContext(sessionDir, {
    headless: false,
    viewport: { width: 1440, height: 1100 },
    ignoreDefaultArgs: ["--enable-automation"],
  })

  saveSessionMetadata(user)
  return context
}

export async function getSession(user = DEFAULT_SESSION_NAME): Promise<BrowserContext> {
  return createPersistentSession(user)
}

export async function closeSession(context: BrowserContext) {
  await context.close()
}
