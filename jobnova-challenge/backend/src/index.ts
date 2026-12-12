import { runAutomation } from "./automation/indeedClient"

async function main() {
  console.log("Starting Indeed auto-apply workflow...")

  await runAutomation()

  console.log("Workflow complete.")
}

main()
