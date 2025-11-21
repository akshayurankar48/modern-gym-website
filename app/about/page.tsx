import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="bg-black min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-8">OUR STORY</h1>
                <div className="prose prose-invert prose-lg mx-auto text-gray-400">
                    <p className="mb-6">
                        IronGym was founded on a simple principle: <span className="text-white font-bold">Excellence is a habit.</span>
                    </p>
                    <p className="mb-6">
                        We started in a garage with rusty weights and a dream. Today, we are the premier destination for serious athletes and fitness enthusiasts who refuse to settle for mediocrity.
                    </p>
                    <p className="mb-10">
                        Our facility is equipped with the best machinery in the world, but our true strength lies in our community. We support each other, push each other, and celebrate every PR together.
                    </p>
                </div>
                <Link href="/register">
                    <Button size="lg" className="text-lg px-8 py-6">Join the Family</Button>
                </Link>
            </div>
        </div>
    );
}
