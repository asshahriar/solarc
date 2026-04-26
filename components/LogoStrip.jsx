import SectionContainer from "@/components/ui/SectionContainer";

const LOGOS = [
  "/assets/2UXLx6AycG2LjsnBTBjs6oN6l64.svg",
  "/assets/ghMP1svC7AVeFjAlzXimE548QY.svg",
  "/assets/I7gCwR7lFrWfXGg5F7BKdZn4fTI.svg",
  "/assets/pFGhA84Ywvr0gIxLggplBloFqAo.svg",
  "/assets/tQuTlcFPt48Ct3ecFNuB94nJCI.svg",
  "/assets/wN44aDUf1Cm1doWmokoAAN60Axg.svg",
];

export default function LogoStrip() {
  return (
    <section className="py-12 md:py-14">
      <SectionContainer>
        <div className="grid grid-cols-2 gap-x-8 gap-y-6 opacity-55 md:grid-cols-6">
          {LOGOS.map((logo) => (
            <div key={logo} className="flex justify-center">
              <img
                src={logo}
                alt="Partner logo"
                className="h-7 w-auto max-w-[120px]"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
