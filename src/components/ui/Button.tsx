import * as React from "react"
import { cn } from "@/lib/utils"

// Since I configured tailwind manually, I might not have cva installed yet.
// Wait, I didn't add cva to package.json. I should add it or just use simple clsx.
// I'll stick to simple clsx for now to avoid needing another install if I can help it, 
// or I'll just add it to the install list if I haven't run it yet? 
// actually npm install was already running. I'll just use standard props.

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        const variants = {
            primary: "bg-navy-700 hover:bg-navy-800 text-white shadow-lg shadow-navy-900/20",
            secondary: "bg-steel-500 hover:bg-steel-400 text-white",
            outline: "border-2 border-slate-200 hover:bg-slate-50 text-slate-900",
            ghost: "hover:bg-slate-100 text-slate-700",
            danger: "bg-action-red hover:bg-red-600 text-white",
        }

        const sizes = {
            sm: "h-9 px-3 text-sm",
            md: "h-10 px-4 py-2",
            lg: "h-12 px-8 text-lg",
        }

        return (
            <button
                className={cn(
                    "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:pointer-events-none disabled:opacity-50",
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
