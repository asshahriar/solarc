import ActionButton from "@/components/ui/ActionButton";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

const QUESTIONS = [
  "What types of photography services do you offer?",
  "Where is your studio located?",
  "Is my data and work safe?",
  "How long does a typical photoshoot take?",
  "When will I receive my final photos?",
];

export default function FAQSection() {
  return (
    <section className="py-16 md:py-20">
      <SectionContainer className="max-w-[980px]">
        <div className="text-center">
          <SectionEyebrow label="FAQ" className="justify-center" />
          <h2 className="mt-4 text-balance text-[52px] font-semibold leading-[1] tracking-[-0.03em] text-solar-primary md:text-[68px]">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-8 space-y-2 rounded-[10px] border border-solar-border bg-solar-white p-2 md:mt-10">
          {QUESTIONS.map((question) => (
            <details
              key={question}
              className="group rounded-[8px] border border-solar-border px-4 py-1 open:bg-solar-strong"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[15px] font-medium text-solar-primary">
                <span>{question}</span>
                <span className="text-[22px] leading-none text-solar-secondary transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-3 text-[14px] leading-[1.45] text-solar-secondary">
                Solvance provides guidance from consultation through installation.
                Share your energy needs and our team will provide the best setup.
              </p>
            </details>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <ActionButton>Start a project</ActionButton>
          <p className="max-w-[560px] text-[14px] leading-[1.5] text-solar-secondary">
            Still have questions? We&apos;re here to help! Whether you&apos;re
            curious about installation, costs, or how solar works, our team is
            ready to guide.
          </p>
        </div>
      </SectionContainer>
    </section>
  );
}
