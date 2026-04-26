import ActionButton from "@/components/ui/ActionButton";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

export default function IntroSection() {
  return (
    <section className="py-10 md:py-14">
      <SectionContainer>
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
          <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-[1fr_1fr]">
              <article className="rounded-[6px] bg-solar-black p-5">
                <img
                  src="/assets/Xh4uFxTdfUMAIlYxCPjTm1BIE.svg"
                  alt="Homey"
                  className="h-5 w-auto"
                  loading="lazy"
                />
                <p className="mt-5 text-[15px] leading-[1.45] text-solar-white">
                  &ldquo;Solvance is helping our business save $10k yearly in our
                  total electricity billing&rdquo;
                </p>
                <button className="mt-5 rounded-full bg-solar-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-solar-base transition-colors hover:bg-solar-strong">
                  Read testimonials
                </button>
              </article>

              <img
                src="/assets/Ww7cHE3lRFKIXLaQnYsMK9c3Ros.jpg"
                alt="Technician inspecting solar panels"
                className="h-full min-h-[210px] w-full rounded-[6px] object-cover"
                loading="lazy"
              />
            </div>

            <img
              src="/assets/3z6up8RYlqyTVrOZVNvnqn1Z05A.png"
              alt="Solar-powered home"
              className="h-[210px] w-full rounded-[6px] object-cover"
              loading="lazy"
            />
          </div>

          <div className="pt-2 md:pt-1">
            <SectionEyebrow label="About us" />

            <h2 className="mt-4 text-balance text-[44px] font-semibold leading-[1] tracking-[-0.03em] text-solar-primary md:text-[64px]">
              Clean Energy for Homes & Businesses
            </h2>

            <p className="mt-6 max-w-[560px] text-[18px] leading-[1.45] text-solar-secondary">
              Our mission is simple to help you reduce energy costs, lower your
              carbon footprint, and gain energy independence with cutting-edge
              technology and expert service.
            </p>

            <ActionButton className="mt-14">Start a project</ActionButton>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
