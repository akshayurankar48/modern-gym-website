import { Dumbbell, Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center space-x-2 mb-4">
                            <Dumbbell className="h-8 w-8 text-rose-600" />
                            <span className="text-xl font-bold text-white tracking-wider">IRON<span className="text-rose-600">GYM</span></span>
                        </Link>
                        <p className="text-gray-400 text-sm">
                            Forging elite fitness through discipline, community, and state-of-the-art equipment.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/classes" className="hover:text-rose-500 transition-colors">Classes</Link></li>
                            <li><Link href="/pricing" className="hover:text-rose-500 transition-colors">Pricing</Link></li>
                            <li><Link href="/about" className="hover:text-rose-500 transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-rose-500 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Support</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/faq" className="hover:text-rose-500 transition-colors">FAQ</Link></li>
                            <li><Link href="/terms" className="hover:text-rose-500 transition-colors">Terms of Service</Link></li>
                            <li><Link href="/privacy" className="hover:text-rose-500 transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Connect</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-rose-500 transition-colors"><Instagram className="h-6 w-6" /></a>
                            <a href="#" className="text-gray-400 hover:text-rose-500 transition-colors"><Twitter className="h-6 w-6" /></a>
                            <a href="#" className="text-gray-400 hover:text-rose-500 transition-colors"><Facebook className="h-6 w-6" /></a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} IronGym. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
