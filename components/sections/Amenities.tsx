"use client";

import { motion } from "framer-motion";
import { Music, Coffee, Flame, Gamepad2, Users, Trophy } from "lucide-react";

const amenities = [
    {
        title: "Party Place",
        description: "The ultimate venue for night-long celebrations under the valley stars.",
        icon: Users,
        color: "text-red-500"
    },
    {
        title: "Pool Game Club",
        description: "Challenge your friends to a game of pool in our vibrant club setup.",
        icon: Trophy,
        color: "text-yellow-500"
    },
    {
        title: "Bonfire Area",
        description: "Gather around the fire, share stories, and feel the warmth of the mountains.",
        icon: Flame,
        color: "text-orange-500"
    },
    {
        title: "Rooftop Cafe",
        description: "Sip on your favorite brew while overlooking the majestic Parvati Valley.",
        icon: Coffee,
        color: "text-green-500"
    },
    {
        title: "Volleyball & Badminton",
        description: "Get active with our outdoor sports facilities.",
        icon: Gamepad2,
        color: "text-blue-400"
    },
    {
        title: "Live Music Vibe",
        description: "Immerse yourself in acoustic live music and Bob Marley rhythms.",
        icon: Music,
        color: "text-purple-400"
    }
];

export default function Amenities() {
    return (
        <section id="amenities" className="py-24 relative overflow-hidden bg-black/50">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 drop-shadow-md">
                            Feel The <span className="text-rasta-gradient">Vibration</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                            More than just a stay. Experience the vibrant culture and activities at The Hideout.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {amenities.map((amenity, index) => {
                        const Icon = amenity.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="glass-panel rounded-xl p-6 group hover:bg-white/5 transition-colors relative overflow-hidden"
                            >
                                <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Icon size={100} />
                                </div>
                                <div className={`w-12 h-12 rounded-lg bg-black/50 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    <Icon className={amenity.color} size={24} />
                                </div>
                                <h3 className="text-xl font-bold mb-2 font-heading">{amenity.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {amenity.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
