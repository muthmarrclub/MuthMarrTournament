import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trophy, Calendar, Users, Shield } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen pt-16">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0F0F0F]" />

                <div className="relative z-10 text-center px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-8xl font-black mb-6 tracking-tighter"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">MUTH MAAR</span>
                        <br />
                        <span className="text-white">CLUB</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
                    >
                        The Ultimate Free Fire Max Tournament. Prove your skills, dominate the arena.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <Link
                            to="/register"
                            className="inline-block bg-gradient-to-r from-red-600 to-orange-600 text-white text-xl font-bold px-10 py-4 rounded-full hover:scale-105 transition-transform shadow-lg shadow-red-600/30"
                        >
                            JOIN TOURNAMENT
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<Trophy className="w-12 h-12 text-yellow-500" />}
                        title="Huge Prize Pool"
                        description="Compete for the grand prize and exclusive rewards."
                    />
                    <FeatureCard
                        icon={<Users className="w-12 h-12 text-blue-500" />}
                        title="Squad vs Squad"
                        description="Bring your best team and coordinate for victory."
                    />
                    <FeatureCard
                        icon={<Shield className="w-12 h-12 text-green-500" />}
                        title="Fair Play"
                        description="Anti-cheat monitoring and professional moderation."
                    />
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-red-500/50 transition-colors"
    >
        <div className="mb-4">{icon}</div>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </motion.div>
);

export default LandingPage;
