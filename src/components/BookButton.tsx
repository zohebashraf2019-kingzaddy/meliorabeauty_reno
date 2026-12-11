import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

type Variant = "primary" | "gold" | "outline" | "light";

export default function BookButton({
  href = site.booking,
  label = "Book Appointment",
  variant = "primary",
  className = "",
  service,
}: {
  href?: string;
  label?: string;
  variant?: Variant;
  className?: string;
  service?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={service ? `${label}: ${service} (opens Square booking in a new tab)` : `${label} (opens in a new tab)`}
      className={`btn-${variant} ${className}`}
    >
      {label}
      <ArrowUpRight className="h-4 w-4" aria-hidden />
    </a>
  );
}
