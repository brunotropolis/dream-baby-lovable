export default function SectionDivider({ light = false }: { light?: boolean }) {
  return (
    <div className="relative z-10 -mb-7 flex justify-center">
      <div
        className={`flex h-14 w-14 -translate-y-7 items-center justify-center rounded-full shadow-md ${
          light ? "bg-white text-navy" : "bg-white text-navy"
        }`}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </div>
  );
}
