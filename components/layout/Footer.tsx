import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black text-gray-400 py-16 border-t border-white/10 relative overflow-hidden">
            {/* Subtle Gradient Line */}
            <div className="absolute top-0 inset-x-0 h-px bg-rasta-gradient" />

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-2xl font-heading font-bold tracking-tighter mb-4">
                            <span className="text-rasta-gradient">THE</span>
                            <span className="text-white">HIDEOUT</span>
                        </div>
                        <p className="text-sm leading-relaxed max-w-xs">
                            Experience the rhythm of the mountains in Parvati Valley. Where luxury meets nature in perfect harmony.
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="text-white font-semibold font-heading uppercase tracking-widest text-sm mb-6">Contact Us</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-3">
                                <MapPin size={18} className="text-red-500" />
                                <span>Kasol, Parvati Valley, Himachal Pradesh</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-yellow-500" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-green-500" />
                                <span>hello@himalayanhideout.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div className="space-y-4">
                        <h4 className="text-white font-semibold font-heading uppercase tracking-widest text-sm mb-6">Follow The Vibe</h4>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 hover:text-white transition-all">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 hover:text-white transition-all">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/10 text-center text-xs flex flex-col md:flex-row items-center justify-between gap-4">
                    <p>&copy; {new Date().getFullYear()} The Himalayan Hideout. All rights reserved.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
