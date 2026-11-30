"use client"

import { useEffect, useRef, useState } from "react"

import styles from "./ProductWorkflowPreview.module.css"

const steps = ["Appointment", "Client Context", "Visit", "Checkout"] as const

function AppointmentPanel() {
  return (
    <div className={styles.panelContent}>
      <header className={styles.screenHeader}>
        <h3>Calendar</h3><span>Tuesday · Day</span>
      </header>
      <div className={styles.toolbar}><span>Today</span><strong>Day</strong><span>Week</span><span>Appointments</span></div>
      <div className={styles.calendar}>
        <div className={styles.times}>9:00<br />10:00<br />11:00<br />12:00</div>
        <div className={styles.day}><b>Maria</b><div className={styles.appointment}><strong>Maria Chen</strong><span>Colour appointment</span><span>10:15</span></div></div>
        <div className={styles.day}><b>Olivia</b></div>
        <div className={styles.day}><b>Sofia</b></div>
      </div>
    </div>
  )
}

function ClientPanel() {
  return (
    <div className={styles.panelContent}>
      <header className={styles.screenHeader}><h3>Maria Chen</h3><span>Client profile</span></header>
      <div className={styles.summary}>
        <div><small>Last visit</small><b>Oct 18</b></div><div><small>Next appointment</small><b>Today · 10:15</b></div>
        <div><small>Open balance</small><b>—</b></div><div><small>SMS consent</small><b>Allowed</b></div>
      </div>
      <div className={styles.workCard}><div><small>CURRENT WORK</small><b>Colour appointment</b><p>The current appointment stays with the client record.</p></div><span>Open visit</span></div>
    </div>
  )
}

function VisitPanel() {
  return (
    <div className={styles.panelContent}>
      <header className={styles.screenHeader}><h3>Visit workspace</h3><span>Maria Chen · Colour</span></header>
      <div className={styles.visitGrid}>
        <div className={styles.detailCard}><small>CURRENT WORK</small><h4>Service in progress</h4><p><span>Professional</span><b>Olivia</b></p><p><span>Scheduled</span><b>10:15–11:45</b></p><em>Finish service when the work is complete</em></div>
        <div className={styles.detailCard}><small>VISIT FINANCIAL SUMMARY</small><h4>Checkout readiness</h4><p><span>Service</span><b>Colour</b></p><p><span>Status</span><b>Open</b></p><p><span>Payment</span><b>Not recorded</b></p></div>
      </div>
    </div>
  )
}

function CheckoutPanel() {
  return (
    <div className={styles.panelContent}>
      <header className={styles.screenHeader}><h3>Visit checkout</h3><span>Maria Chen · Colour</span></header>
      <div className={styles.summary}>
        <div><small>Professional</small><b>Olivia</b></div><div><small>Scheduled duration</small><b>90 min</b></div>
        <div><small>Actual duration</small><b>88 min</b></div><div><small>Checkout state</small><b>Payment recorded</b></div>
      </div>
      <div className={styles.complete}><strong>Payment complete<small>Receipt available below</small></strong><b>$145.00</b></div>
      <div className={styles.trail}><small>FINANCIAL HISTORY</small><p><span>Payment received</span><b>+$145.00 USD</b></p></div>
    </div>
  )
}

const panels = [AppointmentPanel, ClientPanel, VisitPanel, CheckoutPanel]

export function ProductWorkflowPreview() {
  const [active, setActive] = useState(0)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  function stop() {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  function select(index: number, focus = false) {
    stop()
    setActive(index)
    if (focus) requestAnimationFrame(() => tabs.current[index]?.focus())
  }

  function play() {
    stop()
    setActive(0)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    ;[1, 2, 3].forEach((index) => {
      timers.current.push(setTimeout(() => setActive(index), 900 * index))
    })
  }

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const sequence = reduced
      ? [setTimeout(() => setActive(3), 0)]
      : [1, 2, 3].map((index) => setTimeout(() => setActive(index), 900 * index))
    timers.current = sequence
    return () => sequence.forEach(clearTimeout)
  }, [])

  return (
    <div className={styles.demo}>
      <div className={styles.stage}>
        <div className={styles.app}>
          <div className={styles.appBar}><b>VISAXACRM · OPERATIONS</b><span aria-hidden="true">● ● ●</span></div>
          <div className={styles.productShell}>
            <aside className={styles.side} aria-hidden="true"><strong>WORKSPACE</strong>{steps.map((step, index) => <span key={step} className={index === active ? styles.sideActive : ""}>{step}</span>)}</aside>
            <div className={styles.viewport}>
              {panels.map((Panel, index) => (
                <section
                  key={steps[index]}
                  id={`workflow-panel-${index}`}
                  role="tabpanel"
                  aria-labelledby={`workflow-tab-${index}`}
                  className={styles.state}
                  hidden={active !== index}
                >
                  <Panel />
                </section>
              ))}
              <div className={styles.progress} aria-hidden="true">{steps.map((step, index) => <span key={step} className={index <= active ? styles.progressActive : ""} />)}</div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.caption}><span>Illustrative product preview</span><span>Appointment → Client Context → Visit → Checkout</span></div>
      <div className={styles.controls}>
        <div className={styles.tabs} role="tablist" aria-label="Product workflow">
          {steps.map((step, index) => <button key={step} ref={(node) => { tabs.current[index] = node }} id={`workflow-tab-${index}`} type="button" role="tab" aria-selected={active === index} aria-controls={`workflow-panel-${index}`} tabIndex={active === index ? 0 : -1} onClick={() => select(index)} onKeyDown={(event) => {
            if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return
            event.preventDefault()
            const next = event.key === "Home" ? 0 : event.key === "End" ? steps.length - 1 : event.key === "ArrowRight" ? (index + 1) % steps.length : (index - 1 + steps.length) % steps.length
            select(next, true)
          }}>{step}</button>)}
        </div>
        <button className={styles.replay} type="button" onClick={play} aria-label="Replay product workflow"><span aria-hidden="true">↻</span> Replay</button>
      </div>
    </div>
  )
}
