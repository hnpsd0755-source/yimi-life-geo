import Link from "next/link";

export function ViewSpecifications({ href = "#specification-title", label = "View Specifications" }: { href?: string; label?: string }) {
  return <Link href={href} className="button-secondary">{label}</Link>;
}
