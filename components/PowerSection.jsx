import SectionContainer from "@/components/ui/SectionContainer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

const FEATURES = [
  {
    title: "Smarter Energy",
    description:
      "Lower your utility bills and dramatically increase home efficiency with clean power.",
    icon: "/assets/9Md0otzi4BmlRGLBUweH2O0ejU.svg",
  },
  {
    title: "Eco Power",
    description:
      "Go green and confidently power your home with clean, renewable solar energy.",
    icon: "/assets/EFFO220V6qC1daMZtJFNGTf21RU.svg",
  },
  {
    title: "Energy Independence",
    description:
      "Produce your own power and reliably protect against unpredictable rising costs.",
    icon: "/assets/FJXxXK95ucgcrtoqqoc7SII6acQ.svg",
  },
];

export default function PowerSection() {
  return (
    <section className="py-12 md:py-16">
      <SectionContainer>
        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-12">
          <div>
            <SectionEyebrow label="What we power" />
            <h2 className="mt-4 max-w-[700px] text-balance text-[44px] font-semibold leading-[1] tracking-[-0.03em] text-solar-primary md:text-[64px]">
              We bring renewable energy to every space
            </h2>
          </div>
          <p className="max-w-[520px] pt-7 text-[18px] leading-[1.45] text-solar-secondary md:justify-self-end">
            Power your home with clean, renewable energy. Our solar solutions
            help you cut electricity costs, reduce grid reliance, and enjoy a
            more sustainable lifestyle.
          </p>
        </div>

        <img
          src="/assets/what-we-power.jpg"
          alt="Hand gesture in front of solar panels"
          className="mt-8 h-[260px] w-full rounded-[10px] object-cover md:mt-10 md:h-[560px]"
          loading="lazy"
        />

        <div className="mt-8 grid gap-7 md:mt-10 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <article key={feature.title}>
              <img
                src={feature.icon}
                alt=""
                aria-hidden="true"
                className="h-5 w-5"
                loading="lazy"
              />
              <h3 className="mt-3 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-solar-primary md:text-[31px]">
                {feature.title}
              </h3>
              <p className="mt-2 max-w-[380px] text-[15px] leading-[1.5] text-solar-secondary">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
