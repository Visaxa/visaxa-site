import Link from "next/link"
import {
  CalendarDays,
  ChevronRight,
  CreditCard,
  SearchCheck,
  UsersRound,
} from "lucide-react"

import { Container } from "@/components/site/Container"
import { ProductWorkflowPreview } from "@/components/site/ProductWorkflowPreview"
import { Reveal } from "@/components/site/Reveal"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const dailyPath = [
  {
    title: "Plan the day",
    description:
      "Keep appointments tied to the client, service, professional, and available time.",
    icon: CalendarDays,
  },
  {
    title: "Know the client",
    description:
      "Bring the client record and visit context into the work instead of reconstructing it from memory.",
    icon: UsersRound,
  },
  {
    title: "Complete the visit",
    description:
      "Carry the appointment into the visit, checkout, payment record, and receipt without starting over.",
    icon: CreditCard,
  },
] as const

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <div className="bg-[#f5f3eb] text-[#17201c]">
        <Container className="max-w-7xl py-10 sm:py-14 lg:py-16">
          <section className="grid gap-9 min-[1101px]:grid-cols-[minmax(0,0.82fr)_minmax(560px,1.18fr)] min-[1101px]:items-center min-[1101px]:gap-14">
          <Reveal>
            <div className="max-w-3xl space-y-5">
              <Badge className="border-0 bg-transparent px-0 text-[10px] font-bold tracking-[0.16em] text-[#315949] shadow-none" variant="secondary">SALON MANAGEMENT SOFTWARE</Badge>
              <h1 className="max-w-[760px] text-balance font-serif text-[2.55rem] font-normal leading-[1.01] tracking-[-0.045em] sm:text-[4rem] min-[1101px]:text-[4.6rem]">
                Run your salon. <span className="text-[#315949]">Keep every step connected.</span>
              </h1>
              <p className="max-w-2xl text-pretty text-base leading-7 text-[#626b66] sm:text-lg sm:leading-8">
                From appointments and client records to visits and checkout,
                Visaxa keeps your salon&apos;s daily work connected.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 rounded-full bg-[#17201c] px-6 text-white hover:bg-[#315949]">
                  <Link href="/contact" data-analytics-event="product_cta_click" data-analytics-id="home-hero-walkthrough" data-analytics-category="product_cta">
                    Request a walkthrough
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="link" className="h-12 justify-start px-1 text-[#17201c] underline underline-offset-4">
                  <Link href="#daily-path" data-analytics-id="home-hero-daily-path" data-analytics-category="navigation">See the daily path</Link>
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ProductWorkflowPreview />
          </Reveal>
          </section>
        </Container>
      </div>
      <Container className="pb-16 sm:pb-24">
        <section className="border-t pt-14" aria-labelledby="daily-path">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <h2 id="daily-path" className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Follow the work, not a feature count.
              </h2>
              <p className="text-pretty leading-7 text-muted-foreground">
                Visaxa starts with the operational chain a salon repeats every day.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {dailyPath.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <Card className="h-full">
                  <CardHeader>
                    <item.icon className="size-5 text-primary" aria-hidden="true" />
                    <CardTitle className="pt-2 text-lg">{item.title}</CardTitle>
                    <CardDescription className="leading-6">{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-8 rounded-2xl border bg-muted/20 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <SearchCheck className="size-4" aria-hidden="true" />
                Research before a product decision
              </div>
              <h2 className="text-3xl font-semibold tracking-tight">
                Start with the operating problem.
              </h2>
              <p className="leading-7 text-muted-foreground">
                Visaxa Research helps salon owners separate process problems,
                product limits, migration risk, and evidence before comparing
                systems.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <Button asChild size="lg" variant="outline">
              <Link href="/research" data-analytics-id="home-research-entry" data-analytics-category="editorial">Explore Research</Link>
            </Button>
          </Reveal>
        </section>
      </Container>
    </div>
  )
}
