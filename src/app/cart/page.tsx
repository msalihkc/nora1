'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from "@/components/layout/Header";
import { useCart } from '@/context/CartContext';

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, subtotal, clearCart } = useCart() as any; // Type assertion since context might not have updateQuantity exposed in interface yet, I need to check Context

    // Wait, I only added addToCart, removeFromCart, clearCart. I didn't add updateQuantity to the interface in CartContext.tsx previously.
    // I should stick to what I implemented: removeFromCart.
    // I'll add increment/decrement logic if easy, or just use remove for now.
    // Actually, I should probably update CartContext to support quantity updates properly, but for now I'll stick to the interface I defined. 
    // Let's implement basics.

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-12">
                <h1 className="text-4xl font-serif font-bold text-secondary mb-8">Your Basket</h1>

                {cart.length === 0 ? (
                    <div className="text-center py-20 bg-stone-50 rounded-2xl">
                        <p className="text-xl text-stone-500 mb-6">Your basket is empty.</p>
                        <Link
                            href="/shop"
                            className="inline-block px-8 py-3 bg-primary text-white font-medium rounded-full hover:bg-primary/90 transition-colors"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-6">
                            {cart.map((item: any) => (
                                <div key={item.id} className="flex gap-6 p-6 bg-white rounded-xl shadow-sm border border-stone-100 items-center">
                                    <div className="w-24 h-24 bg-stone-100 rounded-lg flex-shrink-0 flex items-center justify-center text-xs text-stone-400">
                                        [Img]
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className="text-lg font-bold text-secondary">{item.name}</h3>
                                        <p className="text-stone-500 text-sm">{item.category}</p>
                                        <p className="font-medium text-stone-900 mt-1">${item.price.toFixed(2)}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <div className="text-sm text-stone-500">Qty: {item.quantity}</div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-red-500 text-sm hover:underline"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <button
                                onClick={clearCart}
                                className="text-sm text-stone-500 hover:text-stone-800 underline"
                            >
                                Clear Cart
                            </button>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-sm border border-stone-100 h-fit">
                            <h2 className="text-xl font-bold text-secondary mb-6">Order Summary</h2>
                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-stone-600">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-stone-600">
                                    <span>Shipping</span>
                                    <span>Calculated at checkout</span>
                                </div>
                                <div className="border-t border-stone-100 pt-4 flex justify-between font-bold text-lg text-secondary">
                                    <span>Total</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                            </div>
                            <Link
                                href="/checkout"
                                className="block w-full text-center px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary/90 transition-all shadow-md"
                            >
                                Proceed to Checkout
                            </Link>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
