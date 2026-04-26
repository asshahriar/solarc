import ActionButton from "@/components/ui/ActionButton";
import SectionContainer from "@/components/ui/SectionContainer";

const TRUSTED_AVATARS = [
  "/assets/3IvL39GMeaJmPejY4pipfB3WdE.png",
  "/assets/GLrVj3KWjxhUSZpefVFEi4H5ibA.png",
  "/assets/krMrWSZE5PcTUxGNAgfsKrT0.png",
];

export default function HeroSection() {
  return (
    <section className="pt-2 md:pt-4">
      <SectionContainer className="max-w-[1840px] px-2 md:px-4">
        <div className="relative overflow-hidden rounded-[10px] border border-solar-border-dark/60 bg-gradient-to-b from-[#e7e7e7] via-[#363636] to-solar-black px-6 pb-12 pt-20 md:px-12 md:pb-20 md:pt-28">
          <div className="max-w-[760px]">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-solar-muted-foreground">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-solar-accent" />
              Empowering green energy since 1990
            </p>

            <h1 className="mt-6 text-balance text-[44px] font-semibold leading-[0.98] tracking-[-0.03em] text-solar-white md:text-[78px]">
              Switch to <span className="text-solar-accent">Solar</span> & enjoy
              energy independence
            </h1>

            <p className="mt-5 max-w-[620px] text-[16px] text-solar-muted-foreground">
              Reliable solar solutions that cut your bills and reduce your carbon
              footprint.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ActionButton>Start a project</ActionButton>
              <ActionButton variant="secondary">Learn more</ActionButton>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                {TRUSTED_AVATARS.map((avatar, index) => (
                  <img
                    key={avatar}
                    src={avatar}
                    alt={`Happy customer ${index + 1}`}
                    className="h-7 w-7 rounded-full border-2 border-solar-black object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
              <p className="text-[12px] text-solar-muted-foreground">
                Trusted by +500 residential homes
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
