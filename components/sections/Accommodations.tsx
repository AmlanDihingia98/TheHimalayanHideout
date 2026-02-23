"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const accommodations = [
    {
        title: "Reggae Rooms",
        description: "Cozy and vibrant rooms with panoramic valley views. Perfect for unwinding to the rhythm of nature.",
        image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop",
        tags: ["En-Suite", "Mountain View", "King Bed"]
    },
    {
        title: "Tribal Tents",
        description: "Experience the outdoors in comfort. Our premium tents offer a raw, starry-night experience.",
        image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=2070&auto=format&fit=crop",
        tags: ["Star Gazing", "Bonfire Proximity", "Twin Beds"]
    },
    {
        title: "Highland Cottages",
        description: "Private, secluded, and luxurious. The ultimate retreat with a distinct Rasta charm.",
        image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2070&auto=format&fit=crop",
        tags: ["Private Deck", "Fireplace", "Premium"]
    }
];

export default function Accommodations() {
    return (
        <section id="accommodations" className="py-24 bg-background relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 drop-shadow-md">
                            Sleep <span className="text-rasta-gradient">Easy</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                            Find your perfect sanctuary in the mountains. From cozy rooms to immersive tents.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {accommodations.map((acc, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="overflow-hidden group hover:border-rasta-gradient transition-all duration-300">
                                <div className="h-64 overflow-hidden relative rounded-t-lg -mx-6 -mt-6 mb-6">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                                    <img
                                        src={acc.image}
                                        alt={acc.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                    />
                                    <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
                                        {acc.tags.map(tag => (
                                            <span key={tag} className="text-xs font-semibold bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded inline-block">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <CardHeader className="px-0 pt-0">
                                    <CardTitle className="text-2xl mb-2">{acc.title}</CardTitle>
                                    <CardDescription className="text-base text-gray-400">
                                        {acc.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="px-0 pb-0 mt-4">
                                    <Button variant="outline" className="w-full border-white/10 hover:border-yellow-500/50 hover:bg-yellow-500/10 hover:text-yellow-500 transition-colors">
                                        View Details
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
