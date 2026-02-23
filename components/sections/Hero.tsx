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
                    src="/images/hero-bg-new.png"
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
                    <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/30 text-primary text-sm tracking-widest font-semibold uppercase backdrop-blur-md">
                        Coming Soon to Kasol
                    </span>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white tracking-tight drop-shadow-2xl">
                        The Himalayan <br />
                        <span className="text-rasta-gradient drop-shadow-md">Hideout</span>
                    </h1>

                    <p className="max-w-xl mx-auto text-lg md:text-xl text-gray-200 font-light leading-relaxed">
                        Where nature sleeps by day and beats by night. Experience the ultimate luxury escape in the heart of the Parvati Valley.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
