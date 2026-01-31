"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero-bg.jpg"
                    alt="The Himalayan Hideout Landscape"
                    fill
                    className="object-cover brightness-50"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-background/90" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-accent/20 border border-accent/30 text-accent text-sm tracking-widest font-semibold uppercase backdrop-blur-md">
                        Coming Soon to Kasol
                    </span>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white tracking-tight drop-shadow-2xl">
                        The Himalayan <br />
                        <span className="text-gold-gradient">Hideout</span>
                    </h1>

                    <p className="max-w-xl mx-auto text-lg md:text-xl text-gray-200 font-light leading-relaxed">
                        Where nature sleeps by day and beats by night. Experience the ultimate luxury escape in the heart of the Parvati Valley.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                        <Button size="lg" variant="gold" className="text-base px-8 h-12">
                            Join the Waitlist
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
