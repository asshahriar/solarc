import ActionButton from "@/components/ui/ActionButton";
import SectionContainer from "@/components/ui/SectionContainer";

const NAV_LINKS = ["About", "Services", "Projects", "Blog"];

export default function BottomCtaSection() {
  return (
    <section className="pt-2 md:pt-4">
      <SectionContainer>
        <div className="overflow-hidden rounded-t-[8px] border border-solar-border-dark/60 bg-solar-black">
          <div className="relative">
            <img
              src="/assets/YwqxbTHgm8zqEvnKAYVWrFrvebo.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-80"
            />
            <div className="relative grid gap-7 px-6 py-10 md:grid-cols-2 md:items-end md:px-10 md:py-14">
              <h2 className="max-w-[560px] text-balance text-[44px] font-semibold leading-[1] tracking-[-0.03em] text-solar-white md:text-[60px]">
                Ready to go solar? Let&apos;s make it happen.
              </h2>

              <div className="md:justify-self-end">
                <p className="max-w-[520px] text-[16px] leading-[1.45] text-solar-muted-foreground">
                  Discover how easy it is to transform your home and business
                  with energy-efficient solutions. Whether you&apos;re ready to
                  start your journey or just exploring your options, we&apos;re
                  here to guide you every step of the way.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ActionButton>Start a project</ActionButton>
                  <ActionButton variant="secondary">Learn more</ActionButton>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-solar-border bg-solar-white px-4 py-3 md:px-6">
            <img
              src="/assets/Xh4uFxTdfUMAIlYxCPjTm1BIE.svg"
              alt="Solvance"
              className="h-6 w-auto"
              loading="lazy"
            />

            <nav className="flex flex-wrap items-center gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-[11px] font-semibold uppercase tracking-[0.09em] text-solar-primary transition-colors hover:text-solar-accent"
                >
                  {link}
                </a>
              ))}
              <ActionButton className="py-1.5">Start a project</ActionButton>
            </nav>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
