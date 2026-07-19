interface Props {
  rating: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
}

const SIZE = { sm: "text-sm", md: "text-base", lg: "text-xl" };

export default function StarRating({ rating, max = 5, size = "md", showValue = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-1 ${SIZE[size]}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < Math.round(rating) ? "text-amber-400" : "text-gray-300"}>
          ★
        </span>
      ))}
      {showValue && <span className="text-gray-500 ml-1 font-medium">{rating.toFixed(1)}</span>}
    </span>
  );
}
