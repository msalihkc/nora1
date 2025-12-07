import React from 'react';
import Header from "@/components/layout/Header";

export default function CheckoutPage() {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-12 flex items-center justify-center">
                <div className="text-center max-w-md">
                    <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-serif font-bold text-secondary mb-4">Checkout</h1>
                    <p className="text-stone-600 mb-8">
                        This is a placeholder for the checkout process. In a real application, this would include shipping address forms and payment gateway integration (e.g., Stripe).
                    </p>
                    <a href="/" className="text-primary font-medium hover:underline">Return to Home</a>
                </div>
            </main>
        </div>
    );
}
