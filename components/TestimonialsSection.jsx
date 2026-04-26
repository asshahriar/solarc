import SectionContainer from "@/components/ui/SectionContainer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

const TEXT_REVIEWS = [
  {
    quote:
      "Solvance made the switch to solar effortless. The team was professional, and now my energy bills are significantly lower. Highly recommend!",
    name: "Jakob Stanton",
    role: "Homeowner",
    avatar: "/assets/Zfy6pJQb5AKLFpOvJjAkSdVvgk.png",
  },
  {
    quote:
      "From the first consultation to the final installation, Solvance was on point. Great service, top-quality panels, and zero hassle. Highly recommended!",
    name: "Ryan Bothman",
    role: "Homeowner",
    avatar: "/assets/xZzbifz2Py6H9kbrwoISPf7Tds.png",
  },
  {
    quote:
      "We needed a large-scale solar setup with reliable battery backup, and Solvance delivered. Their expertise and support made a complex project smooth and successful.",
    name: "Maria Franci",
    role: "Property Developer",
    avatar: "/assets/sH5elbKDrnAWM8XKTnD3nyyfiwE.png",
  },
  {
    quote:
      "Our commercial installation was seamless. The team delivered on time, answered all our questions, and the energy savings are real. Solvance knows what they're doing.",
    name: "Jakob Stanton",
    role: "Commercial Client",
    avatar: "/assets/vuFOSqefxKwzbnvOsvJyCdHQs.png",
  },
];

const VIDEO_REVIEWS = [
  {
    image: "/assets/testimonial-video-woman-crop.png",
    name: "Kaylynn Gouse",
    role: "Business Owner",
  },
  {
    image: "/assets/testimonial-video-man-crop.png",
    name: "Jaxson Curtis",
    role: "Industrial Client",
  },
];

function Stars({ dark = true }) {
  return (
    <p className={`mt-4 text-[20px] leading-none ${dark ? "text-[#f3a300]" : "text-[#f9b52b]"}`}>
      ★ ★ ★ ★ ★
    </p>
  );
}

function TextReviewCard({ quote, name, role, avatar }) {
  return (
    <article className="rounded-[12px] border border-solar-border bg-solar-white p-5">
      <p className="text-[48px] leading-none text-solar-primary">&ldquo;</p>
      <p className="mt-2 text-[15px] leading-[1.5] text-solar-primary">{quote}</p>
      <Stars />

      <div className="mt-5 flex items-center gap-3">
        <img
          src={avatar}
          alt={name}
          className="h-10 w-10 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <p className="text-[14px] font-semibold text-solar-primary">{name}</p>
          <p className="text-[13px] text-solar-secondary">{role}</p>
        </div>
      </div>
    </article>
  );
}

function VideoReviewCard({ image, name, role }) {
  return (
    <article className="group relative overflow-hidden rounded-[12px]">
      <img
        src={image}
        alt={`${name} video review`}
        className="h-full min-h-[320px] w-full object-cover"
        loading="lazy"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-solar-black via-solar-black/25 to-transparent" />

      <div className="absolute bottom-4 left-4 right-4">
        <Stars dark={false} />
        <p className="mt-3 text-[32px] font-semibold leading-[1] tracking-[-0.02em] text-solar-white">
          {name}
        </p>
        <p className="mt-1 text-[14px] text-solar-muted-foreground">{role}</p>
      </div>

      <button
        aria-label={`Play ${name} testimonial`}
        className="absolute bottom-4 right-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-solar-white/30 transition-colors group-hover:bg-solar-white/45"
      >
        <img
          src="/assets/wY7GF9RxUffAXhVNHl9HGS0iRA8.svg"
          alt=""
          aria-hidden="true"
          className="h-5 w-5"
        />
      </button>
    </article>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-20">
      <SectionContainer>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionEyebrow label="Testimonials" />
            <h2 className="mt-4 text-[44px] font-semibold leading-[1] tracking-[-0.03em] text-solar-primary md:text-[64px]">
              Reviews from our clients
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <img
              src="/assets/14F2Cg2g9A9i0ueU4ekrywZf3mM.svg"
              alt="Trustpilot rating badge"
              className="h-10 w-auto rounded-[8px] border border-solar-border bg-solar-white p-2"
              loading="lazy"
            />
            <img
              src="/assets/5VY0N9LFHFTAXFRN0Pe07b0rbo.svg"
              alt="Google reviews badge"
              className="h-10 w-auto rounded-[8px] border border-solar-border bg-solar-white p-2"
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3">
          <TextReviewCard {...TEXT_REVIEWS[0]} />
          <TextReviewCard {...TEXT_REVIEWS[1]} />
          <VideoReviewCard {...VIDEO_REVIEWS[0]} />
          <VideoReviewCard {...VIDEO_REVIEWS[1]} />
          <TextReviewCard {...TEXT_REVIEWS[2]} />
          <TextReviewCard {...TEXT_REVIEWS[3]} />
        </div>
      </SectionContainer>
    </section>
  );
}
