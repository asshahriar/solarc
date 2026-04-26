export default function SectionContainer({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-[1300px] px-5 md:px-10 ${className}`}>
      {children}
    </div>
  );
}
