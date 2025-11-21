"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const classes = [
    { name: "HIIT", time: "06:00 AM", trainer: "Alex", duration: "45 min" },
    { name: "Powerlifting", time: "07:00 AM", trainer: "Sarah", duration: "60 min" },
    { name: "Yoga Flow", time: "08:00 AM", trainer: "Mike", duration: "60 min" },
    { name: "CrossFit", time: "05:00 PM", trainer: "Alex", duration: "60 min" },
    { name: "Boxing", time: "06:00 PM", trainer: "John", duration: "45 min" },
    { name: "Spin", time: "07:00 PM", trainer: "Lisa", duration: "45 min" },
];

export default function ClassesPage() {
    return (
        <div className="bg-black min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">CLASS SCHEDULE</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Join our high-energy group classes led by expert instructors.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {classes.map((cls, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-zinc-900/50 border border-white/10 p-6 rounded-xl hover:border-rose-500/50 transition-colors"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-2xl font-bold text-white">{cls.name}</h3>
                                <span className="bg-rose-600/20 text-rose-500 px-2 py-1 rounded text-sm font-bold">{cls.time}</span>
                            </div>
                            <div className="space-y-2 text-gray-400 mb-6">
                                <p>Trainer: <span className="text-white">{cls.trainer}</span></p>
                                <p>Duration: <span className="text-white">{cls.duration}</span></p>
                            </div>
                            <Button className="w-full">Book Class</Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
