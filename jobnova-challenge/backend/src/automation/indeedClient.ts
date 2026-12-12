import { Page } from "playwright"
import { getSession } from "../session/sessionManager"
import profile from "../config/profile.json"
import { logStatus } from "../tracking/applicationTracker"

function buildSearchUrl() {
  // Use the candidate profile's preferred keywords and location to build a narrow
  // search query for Indeed. This keeps the workflow focused on roles that match
  // the user's experience instead of submitting broad mass-application traffic.
  const keywords = profile.preferences.keywords.join(" ")
  const encodedKeywords = encodeURIComponent(keywords)
  const encodedLocation = encodeURIComponent(profile.preferences.location)

  return `https://www.indeed.com/jobs?q=${encodedKeywords}&l=${encodedLocation}`
}

async function detectVerification(page: Page): Promise<boolean> {
  // Security checks such as Cloudflare and CAPTCHA can appear at any point in the flow.
  // The workflow intentionally stops when these checks appear so it does not attempt to
  // bypass or evade site protections.
  const selectors = [
    "text=Verify you are human",
    "text=Just a moment",
    "text=Checking your browser before accessing",
    "iframe[title*='challenge']",
    "iframe[title*='captcha']",
    "[data-testid='cf-turnstile']",
    "input[name='cf-turnstile-response']",
    "body:has-text('Cloudflare')",
    "text=verification",
  ]

  for (const selector of selectors) {
    if (await page.locator(selector).count()) {
      return true
    }
  }

  const currentUrl = page.url()
  return /cloudflare|challenge|captcha|verify/i.test(currentUrl)
}

async function ensureLogin(page: Page): Promise<boolean> {
  // The workflow opens Indeed in the saved persistent session and waits for the user to
  // complete any required sign-in or manual verification before continuing. It does not
  // try to automate login bypasses or verification solvers.
  await page.goto("https://www.indeed.com")
  console.log("Loaded Indeed homepage.")

  if (await detectVerification(page)) {
    console.log("Indeed is asking for manual security verification. Please complete it in the browser, then rerun the workflow.")
    return false
  }

  const loggedIn = await page.locator('[data-gnav-element-name="Profile"]').count()

  if (!loggedIn) {
    console.log("You are not logged in. Please log in manually.")
    console.log("Waiting until profile icon appears...")
    await page.waitForSelector('[data-gnav-element-name="Profile"]', { timeout: 300000 })
    console.log("Login detected.")
  }

  return true
}

async function fillBasicInfo(page: Page) {
  const [firstName = "", lastName = ""] = profile.name.split(" ")
  const safeFirstName = firstName || ""
  const safeLastName = lastName || ""

  if (await page.locator('input[name="firstname"]').count()) {
    await page.fill('input[name="firstname"]', safeFirstName)
  }

  if (await page.locator('input[name="lastname"]').count()) {
    await page.fill('input[name="lastname"]', safeLastName)
  }

  if (await page.locator('input[type="email"]').count()) {
    await page.fill('input[type="email"]', profile.email)
  }

  if (await page.locator('input[type="tel"]').count()) {
    await page.fill('input[type="tel"]', profile.phone)
  }
}

async function uploadResume(page: Page) {
  const fileInput = page.locator('input[type="file"]')

  if (await fileInput.count()) {
    console.log("Uploading resume...")
    await fileInput.setInputFiles(profile.resume)
  }
}

async function clickNext(page: Page) {
  const nextButton = page.locator('button:has-text("Continue"), button:has-text("Next")')

  if (await nextButton.count()) {
    await nextButton.click()
    await page.waitForTimeout(1500)
    return true
  }

  return false
}

async function checkVerification(page: Page): Promise<boolean> {
  if (await detectVerification(page)) {
    console.log("Manual verification required. Please complete the check in the browser, then rerun the workflow.")
    return true
  }

  return false
}

async function submitApplication(page: Page) {
  const submitButton = page.locator('button:has-text("Submit"), button:has-text("Apply")')

  if (await submitButton.count()) {
    await submitButton.click()
    await page.waitForTimeout(2000)
    return true
  }

  return false
}

async function isExternalApply(page: Page) {
  const externalButton = page.locator('text=Apply on company site')

  return (await externalButton.count()) > 0
}

export async function runAutomation() {
  // Main orchestration flow:
  // 1. restore a persisted browser session
  // 2. open Indeed and ensure login is complete
  // 3. search a small set of likely roles
  // 4. open each job and apply only when the page is suitable
  // 5. stop safely on manual verification or anti-bot checks
  const context = await getSession()
  const page = await context.newPage()

  try {
    const canContinue = await ensureLogin(page)
    if (!canContinue) {
      console.log("Workflow paused for manual verification. Please finish the check in the browser and rerun the workflow.")
      console.log("The browser session will stay open so you can complete the challenge.")
      return
    }

    const searchUrl = buildSearchUrl()
    console.log("Searching jobs:", searchUrl)

    await page.goto(searchUrl, { waitUntil: "domcontentloaded" })

    if (await detectVerification(page)) {
      console.log("Verification is still active on the search page. Please complete it manually in the browser, then rerun the workflow.")
      console.log("The browser session will stay open so you can complete the challenge.")
      return
    }

    console.log("Job search results loaded.")

    const jobCards = page.locator(".job_seen_beacon")
    const count = await jobCards.count()
    console.log(`Found ${count} jobs.`)

    if (count === 0) {
      console.log("No jobs found. Ending workflow.")
      return
    }

    const jobsToApply = Math.min(count, 3)
    console.log(`Preparing to apply to ${jobsToApply} jobs.`)

    for (let i = 0; i < jobsToApply; i++) {
      const jobId = `job-${i}`
      console.log(`Opening job ${i + 1} of ${jobsToApply}...`)

      const job = jobCards.nth(i)
      await job.click()
      await page.waitForTimeout(1500)

      if (await isExternalApply(page)) {
        console.log("External/company-site apply detected. Skipping.")
        logStatus(jobId, "skipped", "External apply")
        continue
      }

      const applyButton = page.locator('text=Apply Now')

      if (!(await applyButton.count())) {
        console.log("No Apply Now button. Skipping.")
        logStatus(jobId, "skipped", "No Apply Now button")
        continue
      }

      console.log("Apply button found. Starting application...")
      await applyButton.click()
      await page.waitForTimeout(1500)

      try {
        await fillBasicInfo(page)
        await uploadResume(page)

        while (await clickNext(page)) {
          await fillBasicInfo(page)
          await uploadResume(page)

          if (await checkVerification(page)) {
            console.log("The browser session will stay open so you can complete the challenge.")
            return
          }
        }

        const submitted = await submitApplication(page)

        if (submitted) {
          console.log("Application submitted.")
          logStatus(jobId, "submitted")
        } else {
          console.log("Application not submitted (no submit button or flow ended).")
          logStatus(jobId, "failed", "No submit button or incomplete flow")
        }
      } catch (err) {
        console.log("Error during application:", err)
        logStatus(jobId, "failed", "Exception during apply flow")
      }

      await page.waitForTimeout(2000)
    }

    console.log("Workflow complete.")
  } catch (error) {
    console.log("Workflow stopped because the browser encountered a site verification or page issue.")
    console.log(error)
  }
}
