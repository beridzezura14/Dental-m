export default function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <span className="relative inline-block h-20 w-36 shrink-0 overflow-hidden align-middle">
      <img
        src="/LOGO.png"
        alt="Dental M"
        width={200}
        height={200}
        className={`absolute left-1/2 -top-9 h-40 w-40 max-w-none -translate-x-1/2 object-contain ${dark ? "invert" : ""}`}
      />
    </span>
  );
}
