import { cn } from "../../lib/utils"

const Button = ({ className, variant = "default", ...props }) => {
  return (
    <button
      className={cn(
        "px-4 py-2 rounded-md font-semibold text-sm",
        variant === "default" && "bg-blue-500 text-white",
        className
      )}
      {...props}
    />
  )
}

export { Button }
