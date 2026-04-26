import SectionContainer from "@/components/ui/SectionContainer";

const FOOTER_LOGOS = [
  "/assets/0E1CJceRtVTqHhsP0WHJWhYn4.svg",
  "/assets/A8RplKr82CFEehmHPTTazrg1Py0.svg",
  "/assets/ApNAx2lpQQYAauHsJTv2S5QBI.svg",
  "/assets/F7zYFoovm32fbEEygGMt3mpV2Qg.svg",
  "/assets/qiSivtZNWlhB7n3xQay2EPC7Go.svg",
  "/assets/tVSJvhnDlfAmrMmSweb93Y7nB3c.svg",
];

const LINKS = ["Home", "About", "Services", "Projects", "Blog", "Contact"];
const CMS_PAGES = ["Projects (CMS)", "Blog (CMS)"];
const OTHER_PAGES = [
  "Terms and conditions",
  "Privacy policy",
  "Changelog",
  "License",
  "Styleguide",
  "404",
];

export default function FooterSection() {
  return (
    <footer className="mt-6 bg-solar-black py-12 md:py-16">
      <SectionContainer>
        <div className="grid gap-10 border-b border-solar-border-dark pb-10 md:grid-cols-[1.25fr_1fr] md:gap-16">
          <div>
            <img
              src="/assets/zIAqruepcx4k6xg18wdAvQYic.svg"
              alt="Solvance"
              className="h-7 w-auto"
              loading="lazy"
            />

            <p className="mt-5 max-w-[420px] text-[14px] leading-[1.5] text-solar-muted-foreground">
              Get our free, 5-min bi-monthly newsletter. Trusted by 500k+ ESG
              leaders to master sustainability and drive impactful action across
              all Environmental, Social, and Governance aspects.
            </p>

            <form className="mt-5 max-w-[420px] space-y-2">
              <input
                type="email"
                name="email"
                placeholder="john@company.com"
                className="w-full rounded-[6px] border border-solar-border-dark bg-solar-white px-3 py-2.5 text-[14px] text-solar-primary"
              />
              <button
                type="submit"
                className="w-full rounded-[6px] bg-solar-accent px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-solar-base transition-colors hover:bg-solar-accent-strong"
              >
                Subscribe
              </button>
            </form>

            <p className="mt-3 text-[12px] text-solar-muted-foreground">
              We care about your data in our privacy policy.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-solar-muted-foreground">
                Links
              </p>
              <ul className="mt-3 space-y-2">
                {LINKS.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[14px] text-solar-muted-foreground transition-colors hover:text-solar-white"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-solar-muted-foreground">
                CMS Pages
              </p>
              <ul className="mt-3 space-y-2">
                {CMS_PAGES.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[14px] text-solar-muted-foreground transition-colors hover:text-solar-white"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-solar-muted-foreground">
                Other Pages
              </p>
              <ul className="mt-3 space-y-2">
                {OTHER_PAGES.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[14px] text-solar-muted-foreground transition-colors hover:text-solar-white"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8">
          <p className="text-center text-[12px] uppercase tracking-[0.11em] text-solar-muted-foreground">
            Trusted by leading global brands
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-3 md:grid-cols-6">
            {FOOTER_LOGOS.map((logo) => (
              <div
                key={logo}
                className="flex h-16 items-center justify-center border border-solar-border-dark bg-solar-strong-dark/40"
              >
                <img
                  src={logo}
                  alt="Brand logo"
                  className="h-7 w-auto max-w-[130px]"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[13px] text-solar-muted-foreground">
          <p>Solvance, all rights reserved, 2025</p>
          <div className="flex items-center gap-3">
            <span>Connect with us:</span>
            <a
              href="#"
              aria-label="Facebook"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-solar-border-dark text-[11px]"
            >
              f
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-solar-border-dark text-[11px]"
            >
              t
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-solar-border-dark text-[11px]"
            >
              in
            </a>
          </div>
        </div>
      </SectionContainer>
    </footer>
  );
}
