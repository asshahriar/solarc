import ActionButton from "@/components/ui/ActionButton";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

const SERVICE_ITEMS = [
  {
    title: "Solar system installation",
    description:
      "Generate your own clean energy. Harness the sun's power to lower electricity bills and reduce carbon emissions with our expert solar installations.",
    image: "/assets/3JAKF4YXoT3XzNmSQp5Q7BbmWjc.png",
    points: [
      "High-performance solar panels from trusted manufacturers",
      "Expert installation and ongoing support",
      "Grid-tied and off-grid solar system options",
      "Advanced monitoring for real-time energy tracking",
    ],
    imageLeft: true,
  },
  {
    title: "Battery storage solutions",
    description:
      "Store energy for when you need it most. Maximize your energy independence by storing excess solar power for use during peak hours or outages.",
    image: "/assets/zzcMQZn051gi8xZQZ32Fjbc8z4I.png",
    points: [
      "Reliable battery storage for homes and businesses",
      "Reduce reliance on the grid and lower energy costs",
      "Seamless integration with new or existing solar systems",
      "Backup power during outages for uninterrupted electricity",
      "Smart energy management with remote monitoring",
    ],
    imageLeft: false,
  },
  {
    title: "EV charger installation",
    description:
      "Charge your electric vehicle with ease. Fast, efficient, and future-ready EV charging solutions for homes and businesses.",
    image: "/assets/azKETUa9mHgiR38kdFvAPevco.png",
    points: [
      "Home and workplace EV charging solutions",
      "Smart charging options with mobile app connectivity",
      "Fast-charging technology for quick power-ups",
      "Compatible with all major EV brands",
      "Weather-resistant and durable charger designs",
    ],
    imageLeft: true,
  },
];

function Bullet({ children }) {
  return (
    <li className="flex items-start gap-3 text-[15px] leading-[1.45] text-solar-muted-foreground">
      <img
        src="/assets/1M3RfUMUYQSnkr6NNdSxw3eyU.svg"
        alt=""
        aria-hidden="true"
        className="mt-1 h-5 w-5 shrink-0"
      />
      <span>{children}</span>
    </li>
  );
}

function ServiceRow({ title, description, image, points, imageLeft }) {
  const media = (
    <img
      src={image}
      alt={title}
      className="h-[260px] w-full rounded-[10px] object-cover md:h-[530px]"
      loading="lazy"
    />
  );

  const content = (
    <article className="flex h-full flex-col justify-center">
      <h3 className="text-[44px] font-semibold leading-[1] tracking-[-0.03em] text-solar-white md:text-[52px]">
        {title}
      </h3>
      <p className="mt-5 max-w-[560px] text-[18px] leading-[1.45] text-solar-muted-foreground">
        {description}
      </p>

      <ul className="mt-7 space-y-3">
        {points.map((point) => (
          <Bullet key={point}>{point}</Bullet>
        ))}
      </ul>

      <ActionButton variant="secondary" className="mt-8 w-fit">
        Start a project
      </ActionButton>
    </article>
  );

  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      {imageLeft ? (
        <>
          {media}
          {content}
        </>
      ) : (
        <>
          {content}
          {media}
        </>
      )}
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-[#0f4b36] py-14 md:py-20">
      <div className="pointer-events-none absolute right-[-180px] top-[-240px] h-[680px] w-[680px] rounded-full border border-solar-white/5" />
      <div className="pointer-events-none absolute right-[-100px] top-[-140px] h-[520px] w-[520px] rounded-full border border-solar-white/5" />

      <SectionContainer>
        <SectionEyebrow label="Services" dark />
        <h2 className="mt-4 max-w-[680px] text-balance text-[44px] font-semibold leading-[1] tracking-[-0.03em] text-solar-white md:text-[64px]">
          We bring renewable energy to every space
        </h2>

        <div className="mt-12 space-y-12 md:mt-14 md:space-y-16">
          {SERVICE_ITEMS.map((item) => (
            <ServiceRow key={item.title} {...item} />
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
