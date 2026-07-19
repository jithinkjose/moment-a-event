import type { ReactNode } from "react";

type Variant = "brand" | "green" | "yellow" | "blue" | "gray" | "red";

const STYLES: Record<Variant, string> = {
  brand: "bg-brand-100 text-brand-700",
  green: "bg-green-100 text-green-700",
  yellow: "bg-yellow-100 text-yellow-800",
  blue: "bg-blue-100 text-blue-700",
  gray: "bg-gray-100 text-gray-600",
  red: "bg-red-100 text-red-700",
};

interface Props {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

export default function Badge({ children, variant = "gray", className = "" }: Props) {
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full ${STYLES[variant]} ${className}`}>
      {children}
    </span>
  );
}
