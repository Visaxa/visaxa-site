import assert from "node:assert/strict"
import fs from "node:fs/promises"
import test from "node:test"

const page = await fs.readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8")
const preview = await fs.readFile(new URL("../src/components/site/ProductWorkflowPreview.tsx", import.meta.url), "utf8")

test("homepage hero preserves approved copy and working CTA destinations", () => {
  assert.match(page, /SALON MANAGEMENT SOFTWARE/)
  assert.match(page, /Run your salon\./)
  assert.match(page, /Keep every step connected\./)
  assert.match(page, /href="\/contact"/)
  assert.match(page, /href="#daily-path"/)
  assert.match(page, /id="daily-path"/)
})

test("product preview exposes the approved four-step accessible workflow", () => {
  for (const step of ["Appointment", "Client Context", "Visit", "Checkout"]) {
    assert.match(preview, new RegExp(`"${step}"`))
  }
  assert.match(preview, /role="tablist"/)
  assert.match(preview, /role="tabpanel"/)
  assert.match(preview, /aria-selected=/)
  assert.match(preview, /aria-controls=/)
  assert.match(preview, /prefers-reduced-motion: reduce/)
  assert.match(preview, /Replay product workflow/)
})
