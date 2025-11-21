"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const plans = [
    {
        name: "Basic",
        price: "$29",
        period: "/month",
        features: ["Access to gym floor", "Locker room access", "Free WiFi", "1 Guest pass/month"],
        recommended: false,
    },
    {
        name: "Pro",
        price: "$59",
        period: "/month",
        features: ["24/7 Access", "All Group Classes", "Sauna & Steam Room", "Unlimited Guest passes", "Free Personal Training Session"],
        recommended: true,
    },
    {
        name: "Elite",
        price: "$99",
        period: "/month",
        features: ["Everything in Pro", "Private Locker", "Towel Service", "Nutrition Consultation", "Priority Support"],
        recommended: false,
    },
];

export function Pricing() {
    return (
        <section className="py-24 bg-black relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-900/10 via-black to-black pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">MEMBERSHIP PLANS</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Choose the plan that fits your goals. No hidden fees, cancel anytime.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative p-8 rounded-2xl border ${plan.recommended
                                    ? "bg-zinc-900 border-rose-600 shadow-2xl shadow-rose-900/20 scale-105 z-10"
                                    : "bg-zinc-950 border-white/10 hover:border-white/20"
                                } flex flex-col`}
                        >
                            {plan.recommended && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-rose-600 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                            <div className="flex items-baseline mb-6">
                                <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                                <span className="text-gray-400 ml-2">{plan.period}</span>
                            </div>

                            <ul className="space-y-4 mb-8 flex-grow">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start">
                                        <Check className="h-5 w-5 text-rose-500 mr-3 shrink-0" />
                                        <span className="text-gray-300 text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link href="/register" className="w-full">
                                <Button
                                    variant={plan.recommended ? "default" : "outline"}
                                    className="w-full py-6 text-lg"
                                >
                                    Choose {plan.name}
                                </Button>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
