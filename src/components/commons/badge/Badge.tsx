import { cva } from "class-variance-authority"
import { cn } from "../../../lib/utils"
import type { BadgeProps } from "./BadgeProps"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-brand-600/20 text-brand-300 hover:bg-brand-600/30",
        secondary: "border-transparent bg-gray-800 text-gray-300 hover:bg-gray-700",
        destructive: "border-transparent bg-red-600/20 text-red-400",
        outline: "text-gray-300 border-gray-700",
        accent: "border-transparent bg-amber-500/20 text-amber-300 hover:bg-amber-500/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
