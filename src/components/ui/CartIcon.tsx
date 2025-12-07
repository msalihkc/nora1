'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartIcon() {
    const { totalItems } = useCart();

    return (
        <Link
            href="/cart"
            className="relative p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Shopping Cart"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 5c.07.286.074.58.012.863l-.567 2.651c-.139.654-.666 1.137-1.32 1.205l-13.844.757c-.66.036-1.228-.426-1.423-1.07l-1.3-4.298c-.1-.322-.09-.661.03-.974l1.246-3.235c.24-.623.824-1.056 1.488-1.107l14.417-1.103Z"
                />
            </svg>
            {totalItems > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-primary rounded-full">
                    {totalItems}
                </span>
            )}
        </Link>
    );
}
