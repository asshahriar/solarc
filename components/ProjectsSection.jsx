import ActionButton from "@/components/ui/ActionButton";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

const RESULTS = [
  ["Power rating", "10 KVA"],
  ["Batteries", "12.5 KW"],
  ["Solar panels", "20 Panels"],
  ["Annual savings", "$1,500"],
  ["ROI", "6 Years"],
  ["CO₂ saved/yr", "6 tons of CO₂"],
];

const TAGS = [
  ["Solar panels", "/assets/9Md0otzi4BmlRGLBUweH2O0ejU.svg"],
  ["Battery storage", "/assets/EFFO220V6qC1daMZtJFNGTf21RU.svg"],
];

export default function ProjectsSection() {
  return (
    <section className="py-16 md:py-24">
      <SectionContainer>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionEyebrow label="Projects" />
            <h2 className="mt-4 max-w-[700px] text-balance text-[44px] font-semibold leading-[1] tracking-[-0.03em] text-solar-primary md:text-[64px]">
              We bring renewable energy to every space
            </h2>
          </div>
          <a
            href="#"
            className="pb-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-solar-primary transition-colors hover:text-solar-accent"
          >
            View all projects ↗
          </a>
        </div>

        <div className="mt-16 md:mt-64">
          <article className="grid overflow-hidden rounded-[12px] border border-solar-border bg-solar-white shadow-[0_10px_36px_-24px_rgba(0,0,0,0.45)] md:grid-cols-[1.2fr_1fr]">
            <div className="p-5 md:p-8">
              <h3 className="text-[42px] font-semibold leading-[1] tracking-[-0.03em] text-solar-primary">
                The Martinez Family Home
              </h3>
              <p className="mt-4 max-w-[680px] text-[15px] leading-[1.45] text-solar-secondary">
                Frequent blackouts and high energy bills due to rising grid
                costs. A 6.5kWp solar system with battery backup to provide
                reliable power during outages.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {TAGS.map(([label, icon]) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-solar-border bg-solar-strong px-3 py-1 text-[11px] font-medium uppercase tracking-[0.05em] text-solar-primary"
                  >
                    <img src={icon} alt="" aria-hidden="true" className="h-4 w-4" />
                    {label}
                  </span>
                ))}
              </div>

              <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.12em] text-solar-secondary">
                Result
              </p>

              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {RESULTS.map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-[6px] border border-solar-border bg-solar-strong px-4 py-3"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-solar-secondary">
                      {label}
                    </p>
                    <p className="mt-1 text-[24px] font-semibold leading-[1.05] tracking-[-0.02em] text-solar-primary">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <ActionButton className="mt-8">View project</ActionButton>
            </div>

            <div className="relative min-h-[240px] p-4 md:p-5">
              <img
                src="/assets/TSpGPXgCkoVsAK0XnkasVGcdQ.png"
                alt="Engineers standing on solar rooftop"
                className="h-full w-full rounded-[10px] object-cover"
                loading="lazy"
              />
            </div>
          </article>
        </div>
      </SectionContainer>
    </section>
  );
}
