interface Props {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE = { sm: "h-4 w-4 border-2", md: "h-8 w-8 border-2", lg: "h-12 w-12 border-4" };

export default function Spinner({ size = "md", className = "" }: Props) {
  return (
    <div
      className={`${SIZE[size]} rounded-full border-brand-200 border-t-brand-600 animate-spin ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
