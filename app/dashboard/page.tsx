import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/login");
    }

    return (
        <div className="min-h-screen bg-black pt-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-8 mb-8">
                    <h1 className="text-3xl font-bold text-white mb-4">
                        Welcome back, <span className="text-rose-500">{session.user?.name || session.user?.email}</span>
                    </h1>
                    <p className="text-gray-400">
                        You are now logged in. This is your personal dashboard where you can track your progress, manage bookings, and update your profile.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6">
                        <h2 className="text-xl font-bold text-white mb-4">Upcoming Classes</h2>
                        <p className="text-gray-500 mb-4">No classes booked yet.</p>
                        <Link href="/classes">
                            <Button variant="outline" className="w-full">Book a Class</Button>
                        </Link>
                    </div>

                    <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6">
                        <h2 className="text-xl font-bold text-white mb-4">Membership Status</h2>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-gray-400">Plan</span>
                            <span className="text-white font-bold bg-rose-600/20 text-rose-500 px-2 py-1 rounded text-sm">Active</span>
                        </div>
                        <Button variant="outline" className="w-full">Manage Membership</Button>
                    </div>

                    <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6">
                        <h2 className="text-xl font-bold text-white mb-4">Recent Activity</h2>
                        <p className="text-gray-500">No recent activity.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
