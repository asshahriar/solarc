import SectionContainer from "@/components/ui/SectionContainer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

const BLOGS = [
  {
    title: "The future of solar energy",
    description:
      "Discover the latest advancements in solar technology and how they're making renewable energy more accessible.",
    image: "/assets/dxvX5Vs68WkomUzNFaGqMHsxA.png",
    category: "Solar Installation",
    readTime: "8 mins read",
    author: "Cheyenne Westervelt",
    date: "January 28, 2025",
    avatar: "/assets/SgUBfGsqRohxLyTdZxr2cCuMXM0.png",
  },
  {
    title: "Understanding heat pumps",
    description:
      "Discover the latest advancements in solar technology and how they're making renewable energy more accessible.",
    image: "/assets/d6OpiB3CaUHjoLzzZHREgQ6tOQU.png",
    category: "Solar Installation",
    readTime: "5 mins read",
    author: "Craig Septimus",
    date: "January 28, 2025",
    avatar: "/assets/PlcVB6AikEmLjkqqMvquZfhTc.png",
  },
  {
    title: "Government incentives for solar",
    description:
      "Discover the latest advancements in solar technology and how they're making renewable energy more accessible.",
    image: "/assets/hkX4plQOGxPUvcHS2gVv1Q4ivI8.png",
    category: "Solar Energy",
    readTime: "0 mins read",
    author: "Cheyenne Westervelt",
    date: "December 24, 2024",
    avatar: "/assets/SgUBfGsqRohxLyTdZxr2cCuMXM0.png",
  },
];

export default function BlogSection() {
  return (
    <section className="py-16 md:py-20">
      <SectionContainer>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionEyebrow label="Blogs" />
            <h2 className="mt-4 text-[44px] font-semibold leading-[1] tracking-[-0.03em] text-solar-primary md:text-[64px]">
              Insights & updates
            </h2>
          </div>

          <a
            href="#"
            className="pb-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-solar-primary transition-colors hover:text-solar-accent"
          >
            View all blogs ↗
          </a>
        </div>

        <div className="mt-8 grid gap-4 md:mt-9 md:grid-cols-3">
          {BLOGS.map((post) => (
            <article
              key={post.title}
              className="overflow-hidden rounded-[10px] border border-solar-border bg-solar-white"
            >
              <img
                src={post.image}
                alt={post.title}
                className="h-[220px] w-full object-cover"
                loading="lazy"
              />

              <div className="p-4">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.08em]">
                  <span className="rounded-full bg-solar-base px-2.5 py-1 text-solar-white">
                    {post.category}
                  </span>
                  <span className="text-solar-secondary">{post.readTime}</span>
                </div>

                <h3 className="mt-4 text-[31px] font-semibold leading-[1.05] tracking-[-0.02em] text-solar-primary">
                  {post.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.45] text-solar-secondary">
                  {post.description}
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <img
                    src={post.avatar}
                    alt={post.author}
                    className="h-9 w-9 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-[14px] font-semibold text-solar-primary">
                      {post.author}
                    </p>
                    <p className="text-[13px] text-solar-secondary">{post.date}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
