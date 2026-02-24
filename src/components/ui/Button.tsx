import React from "react";
import Link from "next/link";

type ButtonProps = {
    href?: string;
    onClick?: () => void;
    children: React.ReactNode;
    className?: string;
    variant?: "primary" | "outline";
    fullWidth?: boolean;
};

export function Button({ href, onClick, children, className = "", variant = "primary", fullWidth = false }: ButtonProps) {
    const baseClasses = "flex items-center justify-center rounded-lg h-12 text-base font-bold tracking-wide transition-all";
    const variants = {
        primary: "bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30",
        outline: "bg-transparent border-2 border-primary/30 hover:bg-primary/5 text-primary dark:border-white/30 dark:hover:bg-white/10 dark:text-white backdrop-blur-sm",
    };
    const widthClass = fullWidth ? "w-full" : "px-8";

    const combinedClasses = `${baseClasses} ${variants[variant]} ${widthClass} ${className}`;

    if (href) {
        return (
            <Link href={href} className={combinedClasses} onClick={onClick}>
                {children}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={combinedClasses}>
            {children}
        </button>
    );
}
