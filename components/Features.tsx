"use client";

import { motion } from "framer-motion";
import { Dumbbell, Users, Clock, Trophy } from "lucide-react";

const features = [
    {
        icon: <Dumbbell className="h-10 w-10 text-rose-500" />,
        title: "Premium Equipment",
        description: "Train with the best. Our gym is stocked with top-tier Hammer Strength and Eleiko equipment.",
    },
    {
        icon: <Users className="h-10 w-10 text-rose-500" />,
        title: "Expert Trainers",
        description: "Our certified coaches are here to guide you, whether you're a beginner or a pro athlete.",
    },
    {
        icon: <Clock className="h-10 w-10 text-rose-500" />,
        title: "24/7 Access",
        description: "Fitness doesn't sleep. Access our facility anytime, day or night, with secure keycard entry.",
    },
    {
        icon: <Trophy className="h-10 w-10 text-rose-500" />,
        title: "Proven Results",
        description: "Join a community of winners. We provide the environment you need to achieve your goals.",
    },
];

export function Features() {
    return (
        <section className="py-24 bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">WHY CHOOSE US</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        We're not just a gym; we're a sanctuary for self-improvement.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 hover:border-rose-500/50 transition-colors group"
                        >
                            <div className="mb-6 bg-black/50 w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
