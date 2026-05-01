import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, MapPin, Mail, Instagram, Facebook, Dumbbell, ChevronDown, CheckCircle, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    // Scroll observer for navbar active state
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.5 }
        );

        document.querySelectorAll('section').forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    const navLinks = [
        { label: 'About', href: '#about' },
        { label: 'Memberships', href: '#memberships' },
        { label: 'Why Us', href: '#whyus' },
        { label: 'Contact', href: '#contact' },
    ];

    const handleScroll = (e, targetId) => {
        e.preventDefault();
        setMobileMenuOpen(false);
        const element = document.getElementById(targetId.replace('#', ''));
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Counter animation component
    const AnimatedCounter = ({ target, label }) => {
        const [count, setCount] = useState(0);
        const containerRef = useRef(null);

        useEffect(() => {
            const observer = new IntersectionObserver(
                (entries) => {
                    if (entries[0].isIntersecting) {
                        const increment = Math.ceil(target / 50);
                        const interval = setInterval(() => {
                            setCount((prev) => {
                                if (prev + increment >= target) {
                                    clearInterval(interval);
                                    return target;
                                }
                                return prev + increment;
                            });
                        }, 30);
                        observer.unobserve(entries[0].target);
                    }
                },
                { threshold: 0.5 }
            );

            if (containerRef.current) observer.observe(containerRef.current);
            return () => observer.disconnect();
        }, [target]);

        return (
            <div ref={containerRef} className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-orange-500 mb-3 tabular-nums">{count}+</div>
                <p className="text-gray-300 text-base md:text-lg leading-relaxed">{label}</p>
            </div>
        );
    };

    return (
        <div className="bg-black text-white overflow-x-hidden">
            {/* Navbar */}
            <motion.nav
                className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/70 border-b border-orange-500/20"
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
                        {/* Logo */}
                        <motion.div
                            className="flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                        >
                            <Dumbbell className="w-6 sm:w-8 md:w-10 text-orange-500" />
                            <span className="text-sm sm:text-xl md:text-2xl font-black tracking-tighter">FLORIDA BARBELL</span>
                        </motion.div>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-6 lg:gap-8">
                            {navLinks.map((link) => (
                                <motion.a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => handleScroll(e, link.href)}
                                    className={`text-base font-semibold transition-all duration-200 outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-black rounded px-2 py-1 ${activeSection === link.href.replace('#', '')
                                        ? 'text-orange-500'
                                        : 'text-gray-300 hover:text-white'
                                        }`}
                                    whileHover={{ scale: 1.02 }}
                                    whileFocus={{ scale: 1.02 }}
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            <motion.a
                                href="#contact"
                                onClick={(e) => handleScroll(e, '#contact')}
                                className="px-6 py-3 bg-orange-500 text-white text-base font-semibold rounded-full hover:bg-orange-600 transition-all duration-300 min-h-[44px] flex items-center justify-center outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-black shadow-lg hover:shadow-xl hover:shadow-orange-500/40"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                Join Now
                            </motion.a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 hover:bg-orange-500/10 rounded-lg transition-colors"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500" />
                            ) : (
                                <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500" />
                            )}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: mobileMenuOpen ? 1 : 0, height: mobileMenuOpen ? 'auto' : 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden overflow-hidden border-t border-orange-500/20"
                    >
                        <div className="px-3 sm:px-4 py-4 sm:py-6 space-y-3 sm:space-y-4">
                            {navLinks.map((link) => (
                                <motion.a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => handleScroll(e, link.href)}
                                    className="block text-gray-300 hover:text-white font-semibold transition-colors py-2"
                                    whileHover={{ x: 4 }}
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            <motion.a
                                href="#contact"
                                onClick={(e) => handleScroll(e, '#contact')}
                                className="block w-full px-6 py-3 sm:py-4 bg-orange-500 text-white font-semibold rounded-full text-center text-sm sm:text-base hover:bg-orange-600 transition-all duration-300 mt-4 shadow-lg hover:shadow-xl hover:shadow-orange-500/40"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Join Now
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </motion.nav>

            {/* Hero Section */}
            <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 px-3 sm:px-4 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-amber-500/20 to-black/80 z-0" />
                <div className="grain-overlay" />
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-orange-500/10 rounded-full blur-3xl z-0" />

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <h1 className="font-serif text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight mb-4 sm:mb-6 tracking-tighter transition-all duration-700 text-white drop-shadow-lg">
                            Train Like a<br /><span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">Champion</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                        className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed px-3 sm:px-0 transition-all duration-700 font-light tracking-wide"
                    >
                        Old-school powerlifting. Real community. 24/7 access. No shortcuts, just hard work and real results.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                        className="flex flex-col xs:flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12"
                    >
                        <motion.a
                            href="#memberships"
                            onClick={(e) => handleScroll(e, '#memberships')}
                            className="px-8 py-4 bg-orange-500 text-white font-bold rounded-full text-base md:text-lg hover:bg-orange-600 transition-all duration-300 min-h-[48px] flex items-center justify-center shadow-lg hover:shadow-2xl hover:shadow-orange-500/50 outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-black relative overflow-hidden group"
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <span className="relative z-10">See Memberships</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.a>
                        <motion.a
                            href="#contact"
                            onClick={(e) => handleScroll(e, '#contact')}
                            className="px-8 py-4 border-2 border-orange-500 text-orange-500 font-bold rounded-full text-base md:text-lg hover:bg-orange-500 hover:text-white transition-all duration-300 min-h-[48px] flex items-center justify-center backdrop-blur-sm outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-black shadow-lg hover:shadow-2xl hover:shadow-orange-500/30 group"
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <span className="relative z-10">Contact Us</span>
                        </motion.a>
                    </motion.div>

                    {/* Stats Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 max-w-3xl mx-auto pt-12 sm:pt-16"
                    >
                        <AnimatedCounter target={500} label="Active Members" />
                        <AnimatedCounter target={7} label="Years Strong" />
                        <AnimatedCounter target={98} label="Equipment Pieces" />
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <ChevronDown className="w-8 h-8 text-orange-500" />
                </motion.div>
            </section>

            {/* Decorative Divider */}
            <div className="section-divider" />

            {/* About Section */}
            <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-24 px-3 sm:px-4 md:px-6 lg:px-8 relative">
                <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center"
                    >
                        {/* Left: Story */}
                        <div>
                        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-white tracking-tight drop-shadow-md">Our Story</h2>
                            <p className="text-gray-300 text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed mb-4 sm:mb-6">
                                Family owned and operated since 2017, Florida Barbell was built with one purpose: to create a true old-school training environment for athletes of all levels.
                            </p>
                            <p className="text-gray-300 text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed mb-4 sm:mb-6">
                                Inspired by legendary gyms like Metroflex and Westside Barbell, we set out to build a place where serious work gets done — no distractions, no shortcuts, just hard training and real results.
                            </p>
                            <p className="text-gray-300 text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed">
                                This isn't just a gym — it's a family. Walk in ready to work. Walk out healthy, happy, and STRONG.
                            </p>
                        </div>

                        {/* Right: Values */}
                        <motion.div
                            className="space-y-6"
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            {[
                                { title: 'Community Focused', desc: 'More than a gym—a family of dedicated athletes' },
                                { title: '24/7 Access', desc: 'Train on your schedule, whenever you\'re ready' },
                                { title: 'Premium Equipment', desc: 'Wide array of equipment for any fitness level' },
                                { title: 'Real Results', desc: 'Serious training, no shortcuts, guaranteed progress' },
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    className="flex gap-3 sm:gap-4 p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl bg-orange-500/5 border border-orange-500/10 hover:border-orange-500/30 transition-all duration-300 hover:bg-orange-500/10"
                                    initial={{ opacity: 0, x: 40 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.1 * idx }}
                                    whileHover={{ x: 4 }}
                                >
                                    <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <h3 className="font-bold text-white text-base">{item.title}</h3>
                                        <p className="text-gray-300 text-sm">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Decorative Divider */}
            <div className="section-divider" />

            {/* Memberships Section */}
            <section id="memberships" className="py-12 sm:py-16 md:py-20 lg:py-24 px-3 sm:px-4 md:px-6 lg:px-8 relative">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-orange-500/5 rounded-full blur-3xl" />

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-8 sm:mb-12"
                    >
                        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-white tracking-tight drop-shadow-md">Flexible Membership Options</h2>
                        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">Choose the plan that fits your commitment level</p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, staggerChildren: 0.1 }}
                    >
                        {[
                            { name: 'Day Pass', price: '$5', features: ['24-hour access', 'Full gym facilities', 'Locker room access', 'Perfect for visitors'] },
                            { name: 'Week Pass', price: '$15', features: ['7-day access', 'Full gym facilities', 'Locker room access', 'Great for trials'], popular: true },
                            { name: 'Monthly', price: '$34.99', features: ['Full month access', 'All facilities included', 'Member community', '+$49.99 annual fee'], best: true },
                        ].map((plan, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                whileHover={{ y: -8 }}
                                className={`rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-300 ${plan.best
                                    ? 'bg-orange-500/20 border-2 border-orange-500 lg:scale-105 shadow-xl'
                                    : 'bg-white/5 border border-white/10 hover:border-orange-500/50 hover:shadow-lg'
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="inline-block bg-orange-500 text-white text-xs font-bold px-3 sm:px-4 py-1 rounded-full mb-3 sm:mb-4">
                                        MOST POPULAR
                                    </div>
                                )}
                                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                                <div className="text-4xl sm:text-5xl font-black text-orange-500 mb-6">
                                    {plan.price}
                                    {plan.name !== 'Day Pass' && <span className="text-lg sm:text-xl text-gray-400">/mo</span>}
                                </div>
                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-200 text-base">
                                            <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <motion.a
                                    href="tel:727-776-0542"
                                    className={`w-full px-4 sm:px-6 lg:px-8 py-3 sm:py-3 lg:py-4 font-bold rounded-full transition-all duration-300 text-center block min-h-[48px] flex items-center justify-center text-xs sm:text-base ${plan.best
                                        ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-lg hover:shadow-orange-500/50 hover:shadow-2xl'
                                        : 'bg-white/10 text-white hover:bg-orange-500 hover:text-white hover:shadow-lg hover:shadow-orange-500/30'
                                        }`}
                                    whileHover={{ scale: 1.05, y: -1 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    Get Started
                                </motion.a>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Decorative Divider */}
            <div className="section-divider" />

            {/* Why Us Section */}
            <section id="whyus" className="py-12 sm:py-16 md:py-20 lg:py-24 px-3 sm:px-4 md:px-6 lg:px-8 relative">
                <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-orange-500/5 rounded-full blur-3xl" />

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-8 sm:mb-12"
                    >
                        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-white tracking-tight drop-shadow-md">Why Florida Barbell</h2>
                        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">Real testimonials from our community</p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ staggerChildren: 0.1 }}
                    >
                        {[
                            { name: 'Wes Riley', text: 'Amazing powerlifting gym, awesome people and awesome owners. 10/10.' },
                            { name: 'Rob Zayas', text: 'Awesome place to train! Good people, very helpful, positive environment. Been there over a year and never been happier!' },
                            { name: 'Ant Gig', text: 'Wide array of equipment for a great workout. Everything you need to reach your goals.' },
                        ].map((testimonial, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                whileHover={{ y: -4 }}
                                className="bg-white/5 border border-white/10 rounded-lg sm:rounded-xl p-4 sm:p-6 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg"
                            >
                                <div className="flex gap-1 mb-3 sm:mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-gray-300 mb-3 sm:mb-4 leading-relaxed text-xs sm:text-base">{testimonial.text}</p>
                                <p className="font-bold text-white text-sm sm:text-base">— {testimonial.name}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Decorative Divider */}
            <div className="section-divider" />

            {/* Gallery Section */}
            <section id="gallery" className="py-12 sm:py-16 md:py-20 lg:py-24 px-3 sm:px-4 md:px-6 lg:px-8 relative">
                <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-8 sm:mb-12"
                    >
                        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-white tracking-tight drop-shadow-md">Our Facility</h2>
                        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">Premium equipment. Old-school training environment. Real community.</p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ staggerChildren: 0.1 }}
                    >
                        {[
                            { url: 'https://static.wixstatic.com/media/ba519b_868595ed2e6e485cad5ec9e53e76cbf9~mv2.jpg/v1/fill/w_444,h_333,al_c,q_80,usm_0.66_1.00_0.01/ba519b_868595ed2e6e485cad5ec9e53e76cbf9~mv2.jpg', alt: 'Professional gym equipment' },
                            { url: 'https://static.wixstatic.com/media/d21a28_e225e35d53ba41a5a7423fb5f9fa77bc~mv2.jpeg/v1/fill/w_444,h_333,al_c,q_80,usm_0.66_1.00_0.01/d21a28_e225e35d53ba41a5a7423fb5f9fa77bc~mv2.jpeg', alt: 'Weight training setup' },
                            { url: 'https://static.wixstatic.com/media/d21a28_c155aa638f2442a396571ac30e315819~mv2.jpg/v1/fill/w_400,h_347,al_c,q_80,usm_0.66_1.00_0.01/d21a28_c155aa638f2442a396571ac30e315819~mv2.jpg', alt: 'Barbell workout' },
                            { url: 'https://static.wixstatic.com/media/d21a28_2bddfb77fb834bf39c723bbc179ec76f~mv2.jpeg/v1/fill/w_444,h_333,al_c,q_80,usm_0.66_1.00_0.01/d21a28_2bddfb77fb834bf39c723bbc179ec76f~mv2.jpeg', alt: 'Strength training' },
                        ].map((image, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                whileHover={{ scale: 1.03 }}
                                className="relative h-64 sm:h-72 md:h-80 lg:h-96 rounded-lg sm:rounded-xl overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900"
                            >
                                <img
                                    src={image.url}
                                    alt={image.alt}
                                    loading="lazy"
                                    onError={(e) => { e.target.style.display = 'none'; }}
                                    className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent group-hover:from-amber-500/20 transition-all duration-300" />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Decorative Divider */}
            <div className="section-divider" />

            {/* Contact Section */}
            <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 px-3 sm:px-4 md:px-6 lg:px-8 relative">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-orange-500/5 rounded-full blur-3xl" />

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12"
                    >
                        {/* Contact Info */}
                        <div>
                            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-white tracking-tight drop-shadow-md">Get in Touch</h2>

                            <motion.div
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                className="space-y-4 sm:space-y-6"
                            >
                                <motion.a
                                    href="tel:727-776-0542"
                                    className="flex gap-4 items-start p-4 rounded-lg bg-orange-500/5 border border-orange-500/30 hover:border-orange-500 transition-all duration-200 group outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-black"
                                    whileHover={{ x: 4 }}
                                >
                                    <Phone className="w-6 h-6 text-orange-500 flex-shrink-0 group-hover:scale-110 transition-transform mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-400 font-medium">Call Us</p>
                                        <p className="text-lg font-bold text-white">727-776-0542</p>
                                    </div>
                                </motion.a>

                                <motion.a
                                    href="https://maps.google.com/?q=805+Live+Oak+St,+Tarpon+Springs,+FL+34689"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex gap-4 items-start p-4 rounded-lg bg-orange-500/5 border border-orange-500/30 hover:border-orange-500 transition-all duration-200 group outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-black"
                                    whileHover={{ x: 4 }}
                                >
                                    <MapPin className="w-6 h-6 text-orange-500 flex-shrink-0 group-hover:scale-110 transition-transform mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-400 font-medium">Visit Us</p>
                                        <p className="font-semibold text-base text-white">805 Live Oak St</p>
                                        <p className="text-white text-base">Tarpon Springs, FL 34689</p>
                                    </div>
                                </motion.a>

                                <div className="pt-4 sm:pt-6 border-t border-white/10">
                                    <p className="text-gray-300 mb-4 text-base">Open 24/7 for members</p>
                                    <p className="text-gray-200 text-base leading-relaxed mb-6">
                                        Join our community of dedicated athletes. Experience the difference of training in a true powerlifting environment.
                                    </p>
                                    <motion.a
                                        href="tel:727-776-0542"
                                        className="inline-flex px-8 py-4 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 transition-all duration-200 min-h-[48px] items-center justify-center text-base shadow-md hover:shadow-lg outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-black"
                                        whileHover={{ scale: 1.03, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        Call to Join
                                    </motion.a>
                                </div>
                            </motion.div>
                        </div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white/5 border border-white/10 rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8"
                        >
                            <form className="space-y-4 sm:space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-base text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-amber-500/50 transition-all duration-200"
                                        placeholder="Your name"
                                        aria-label="Your name"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">Phone</label>
                                    <input
                                        id="phone"
                                        type="tel"
                                        required
                                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-base text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-amber-500/50 transition-all duration-200"
                                        placeholder="(727) 000-0000"
                                        aria-label="Your phone number"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-base text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-amber-500/50 transition-all duration-200"
                                        placeholder="your@email.com"
                                        aria-label="Your email address"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">Message</label>
                                    <textarea
                                        id="message"
                                        required
                                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-base text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-amber-500/50 transition-all duration-200 resize-none h-32"
                                        placeholder="Tell us about your fitness goals..."
                                        aria-label="Your message"
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    className="w-full px-6 py-4 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 transition-all duration-200 min-h-[48px] text-base outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-black shadow-md hover:shadow-lg"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Send Message
                                </motion.button>
                            </form>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 py-8 sm:py-12 px-3 sm:px-4 md:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8"
                    >
                        {/* Brand */}
                        <div>
                            <div className="flex items-center gap-2 mb-3 sm:mb-4">
                                <Dumbbell className="w-5 sm:w-6 h-5 sm:h-6 text-orange-500" />
                                <span className="text-base sm:text-lg font-black tracking-tighter">FLORIDA BARBELL</span>
                            </div>
                            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                                Family-owned powerlifting gym. Built on community. Open 24/7 for members.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="font-bold text-white mb-3 sm:mb-4 text-sm sm:text-base">Quick Links</h4>
                            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-400">
                                <li><a href="#about" className="hover:text-orange-500 transition-colors">About</a></li>
                                <li><a href="#memberships" className="hover:text-orange-500 transition-colors">Memberships</a></li>
                                <li><a href="#whyus" className="hover:text-orange-500 transition-colors">Why Us</a></li>
                                <li><a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a></li>
                            </ul>
                        </div>

                        {/* Social & Contact */}
                        <div>
                            <h4 className="font-bold text-white mb-3 sm:mb-4 text-sm sm:text-base">Connect</h4>
                            <div className="flex gap-3 sm:gap-4 mb-4 sm:mb-6">
                                <motion.a
                                    href="https://www.instagram.com/florida_barbell/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-orange-500 hover:bg-orange-500/10 transition-colors"
                                    whileHover={{ scale: 1.1 }}
                                    aria-label="Instagram"
                                >
                                    <Instagram className="w-4 sm:w-5 h-4 sm:h-5 text-gray-400 hover:text-orange-500" />
                                </motion.a>
                                <motion.a
                                    href="https://www.facebook.com/Floridabarbell/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-orange-500 hover:bg-orange-500/10 transition-colors"
                                    whileHover={{ scale: 1.1 }}
                                    aria-label="Facebook"
                                >
                                    <Facebook className="w-4 sm:w-5 h-4 sm:h-5 text-gray-400 hover:text-orange-500" />
                                </motion.a>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-400">
                                <a href="tel:727-776-0542" className="hover:text-orange-500 transition-colors">727-776-0542</a>
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="border-t border-white/10 pt-8 text-center text-sm text-gray-400"
                    >
                        <p>&copy; 2026 Florida Barbell. All rights reserved.</p>
                        <p className="mt-2">Train Hard. Build Strong. Join the Family.</p>
                    </motion.div>
                </div >
            </footer >
            <Analytics />
        </div>
    );
}
