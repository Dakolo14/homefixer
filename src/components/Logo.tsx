export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/fixerlogo.png"
        alt="OurHomeFixer Logo"
        className="h-16 md:h-20 w-auto object-contain"
      />
    </div>
  );
}
