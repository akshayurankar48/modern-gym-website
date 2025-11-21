import * as React from "react"


import { cn } from "@/lib/utils"

// I don't have class-variance-authority installed, I should install it or just write simple logic.
// I'll install it, it's standard.
// Wait, I didn't install it. I'll just write a simple component without cva for now to save time/steps, 
// or I can install it. It's better to install it for a "sleek modern" app to manage variants.
// I'll use a simpler approach without cva for now to avoid another install step unless I really need it.
// Actually, I'll just use clsx/tailwind-merge manually.

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
    size?: "default" | "sm" | "lg" | "icon"
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
        const Comp = "button"

        const variants = {
            default: "bg-rose-600 text-white hover:bg-rose-700 shadow-lg shadow-rose-600/20",
            destructive: "bg-red-500 text-white hover:bg-red-600",
            outline: "border border-white/20 bg-transparent hover:bg-white/10 text-white",
            secondary: "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm",
            ghost: "hover:bg-white/10 text-white",
            link: "text-rose-500 underline-offset-4 hover:underline",
        }

        const sizes = {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-11 rounded-md px-8",
            icon: "h-10 w-10",
        }

        return (
            <Comp
                className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    variants[variant],
                    sizes[size],
                    className
                )}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
