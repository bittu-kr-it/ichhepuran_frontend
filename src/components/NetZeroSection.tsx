import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { NetZeroContent } from "@/lib/types";
import BlobAccent from "@/components/ui/BlobAccent";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

export default function NetZeroSection({ content }: { content: NetZeroContent }) {
  return (
    <section id="net-zero" className="relative overflow-hidden bg-forest-dark py-24 text-white">
      {/* Decorative Blobs */}
      <BlobAccent color="mustard" opacity={0.07} className="-top-32 -left-32 h-[34rem] w-[34rem]" />
      <BlobAccent color="sage" opacity={0.08} className="top-1/3 -right-32 h-[42rem] w-[42rem]" />
      <BlobAccent color="forest" opacity={0.12} className="-bottom-32 left-1/4 h-[36rem] w-[36rem]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-16">
        {/* Section Header */}
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow color="mustard" variant="badge">
              {content.eyebrow}
            </Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white lg:text-5xl">
              {content.title}
            </h2>
            <div className="mt-4 h-1 w-20 rounded-full bg-mustard" />
          </Reveal>

          {/* Definition Callout */}
          <Reveal delay={0.05} className="mt-8">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md lg:p-8">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-mustard">
                <Icons.Sparkles className="h-4 w-4" />
                <span>What Net Zero Truly Means</span>
              </div>
              <p className="mt-3 text-base leading-relaxed text-white/90 lg:text-lg">
                {content.definition}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Global vs National Commitments */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {/* World's Goal */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-8 shadow-sm backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.09]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                    🌍
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium tracking-wide text-white/80">
                    {content.worldGoalBadge}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-white">
                  {content.worldGoalTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {content.worldGoalText}
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4 text-xs font-semibold uppercase tracking-wider text-sage">
                Target Pathway: 1.5°C Global Ceiling
              </div>
            </div>
          </Reveal>

          {/* India's Net Zero Goal */}
          <Reveal delay={0.15}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-mustard/20 bg-gradient-to-br from-mustard/[0.08] to-white/[0.02] p-8 shadow-sm backdrop-blur-sm transition-all hover:border-mustard/40 hover:bg-mustard/[0.12]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mustard/15 text-2xl">
                    🇮🇳
                  </span>
                  <span className="rounded-full border border-mustard/30 bg-mustard/15 px-3.5 py-1 text-xs font-medium tracking-wide text-mustard">
                    {content.indiaGoalBadge}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-white">
                  {content.indiaGoalTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {content.indiaGoalText}
                </p>
              </div>

              {content.indiaPortalHighlight && (
                <div className="mt-6 rounded-xl border border-mustard/30 bg-mustard/10 p-3.5 text-xs text-white/90">
                  <span className="font-semibold text-mustard">Portal Launch: </span>
                  {content.indiaPortalHighlight}
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* How Can an NGO Like Ichhe Puran Participate? */}
        <div className="mt-20">
          <Reveal>
            <div className="max-w-3xl">
              <Eyebrow color="mustard">On-The-Ground Action</Eyebrow>
              <h3 className="mt-2 font-display text-3xl font-bold text-white lg:text-4xl">
                {content.ngoRoleTitle}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/70">
                {content.ngoRoleSubtitle}
              </p>
            </div>
          </Reveal>

          {/* 6 Action Pillars */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {content.focusAreas.map((area, index) => {
              const Icon = (Icons[area.icon as keyof typeof Icons] ??
                Icons.Trees) as LucideIcon;
              return (
                <Reveal key={area.title} delay={index * 0.06}>
                  <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 hover:border-mustard/40 hover:bg-white/[0.08] hover:shadow-lg">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest border border-white/10 text-mustard transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-6 w-6" strokeWidth={1.75} />
                        </span>
                        <span className="font-display text-xs font-bold tracking-widest text-white/30">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h4 className="mt-5 font-display text-lg font-semibold text-white">
                        {area.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-white/65">
                        {area.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Corporate Participation Approach */}
        <div className="mt-24 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-8 lg:p-12">
          <Reveal className="text-center max-w-2xl mx-auto">
            <Eyebrow color="mustard">Corporate Pathway</Eyebrow>
            <h3 className="mt-2 font-display text-3xl font-bold text-white lg:text-4xl">
              {content.corporateApproachTitle}
            </h3>
            <p className="mt-3 text-sm text-white/70">
              {content.corporateApproachSubtitle}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.corporateSteps.map((stepItem, index) => (
              <Reveal key={stepItem.step} delay={index * 0.08}>
                <div className="relative flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.05] p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-mustard/20 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-mustard">
                        Step 0{index + 1}
                      </span>
                      {index < content.corporateSteps.length - 1 && (
                        <Icons.ArrowRight className="hidden h-4 w-4 text-white/20 lg:block" />
                      )}
                    </div>
                    <h4 className="mt-4 font-display text-xl font-bold text-white">
                      {stepItem.step}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-white/65">
                      {stepItem.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Ichhe Puran – Corporate Partnership Model */}
          <div className="mt-16 border-t border-white/10 pt-12">
            <Reveal className="text-center max-w-2xl mx-auto">
              <h4 className="font-display text-2xl font-bold text-white lg:text-3xl">
                {content.modelTitle}
              </h4>
              <p className="mt-2 font-display text-base italic text-mustard">
                {content.modelTagline}
              </p>
            </Reveal>

            {/* Workflow Diagram */}
            <Reveal delay={0.1} className="mt-8">
              <div className="flex flex-wrap items-center justify-center gap-2.5 lg:gap-3">
                {content.modelFlow.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2.5 lg:gap-3">
                    <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90 shadow-sm backdrop-blur-sm">
                      {step}
                    </span>
                    {idx < content.modelFlow.length - 1 && (
                      <Icons.ChevronRight className="h-4 w-4 text-mustard/70 flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Customer-Centric CSR Program Box */}
            <Reveal delay={0.15} className="mt-10">
              <div className="mx-auto max-w-3xl rounded-2xl border border-mustard/30 bg-mustard/[0.09] p-6 lg:p-8 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-mustard text-charcoal">
                    <Icons.Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="font-display text-base font-bold text-white">
                      Customer-Facing Environmental CSR
                    </h5>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">
                      {content.customerCsrText}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* The Larger Vision Statement */}
        <Reveal delay={0.2} className="mt-20">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-r from-forest via-[#164632] to-forest p-8 text-center shadow-xl lg:p-14">
            <Icons.Quote className="mx-auto h-12 w-12 text-mustard/30" />
            <blockquote className="mx-auto mt-4 max-w-4xl font-display text-xl font-medium italic leading-relaxed text-white lg:text-2xl">
              {content.visionQuote}
            </blockquote>
            <p className="mx-auto mt-6 max-w-2xl text-xs leading-relaxed text-white/70">
              {content.visionContext}
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button href="/contact" variant="primary" size="lg">
                Partner with Us for Net Zero
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
