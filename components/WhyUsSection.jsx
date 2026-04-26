import SectionContainer from "@/components/ui/SectionContainer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

const REASONS = [
  {
    icon: "/assets/9Md0otzi4BmlRGLBUweH2O0ejU.svg",
    title: "Expert installation",
    description:
      "Our team is skilled in designing and implementing energy systems for all types of properties.",
  },
  {
    icon: "/assets/EFFO220V6qC1daMZtJFNGTf21RU.svg",
    title: "Premium technology",
    description:
      "We partner with leading manufacturers to bring you the best solar, battery, and EV charging solutions.",
  },
  {
    icon: "/assets/FJXxXK95ucgcrtoqqoc7SII6acQ.svg",
    title: "Long-term savings",
    description:
      "Our energy solutions are designed to reduce electricity costs and maximize efficiency.",
  },
  {
    icon: "/assets/G3kzGawChYUnh72sfBXfYWcs.svg",
    title: "End-to-end support",
    description:
      "From consultation to installation and maintenance, we provide full-service solutions tailored to your needs.",
  },
  {
    icon: "/assets/LqqEm67tDI1QSzRfHuSg1NVwy6A.svg",
    title: "Financing options available",
    description:
      "Flexible payment plans and financing solutions to make renewable energy accessible for everyone.",
  },
  {
    icon: "/assets/MVGsBMqh4Yd8QmpzrefjVdfmx0.svg",
    title: "Proven track record",
    description:
      "Thousands of successful installations and satisfied customers across residential, commercial, and industrial sectors.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <img
        src="/assets/s4b5awMN2t1YqVJFUaqitSBd4o.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#8ea4b2]/90 via-[#6f8697]/85 to-solar-black/95" />

      <SectionContainer className="relative z-10">
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div>
            <SectionEyebrow label="Why us" dark />
            <h2 className="mt-4 text-balance text-[44px] font-semibold leading-[1] tracking-[-0.03em] text-solar-white md:text-[64px]">
              Why choose Solvance?
            </h2>
          </div>
          <p className="max-w-[520px] pt-7 text-[18px] leading-[1.45] text-solar-muted-foreground md:justify-self-end">
            We take pride in delivering high-quality, future-proof renewable
            energy solutions. With years of experience and a team of certified
            experts.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3">
          {REASONS.map((reason) => (
            <article
              key={reason.title}
              className="rounded-[10px] border border-solar-border bg-solar-white p-5 shadow-[0_8px_25px_-18px_rgba(0,0,0,0.45)]"
            >
              <img
                src={reason.icon}
                alt=""
                aria-hidden="true"
                className="h-6 w-6"
                loading="lazy"
              />
              <h3 className="mt-4 text-[24px] font-semibold leading-[1.1] tracking-[-0.02em] text-solar-primary md:text-[30px]">
                {reason.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.45] text-solar-secondary">
                {reason.description}
              </p>
            </article>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
