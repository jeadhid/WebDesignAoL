import { HTMLAttributes, ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    hoverEffect?: boolean;
}

export default function Card({
    className,
    children,
    hoverEffect = false,
    ...props
}: CardProps) {
    return (
        <div
            className={cn(
                "bg-white rounded-2xl p-6 shadow-sm border border-green-50",
                hoverEffect && "hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
