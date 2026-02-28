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
    const baseClasses = "flex items-center justify-center h-12 text-base font-bold tracking-wide transition-all";
    const variants = {
        primary: "ed-btn-primary",
        outline: "ed-btn-outline",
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
