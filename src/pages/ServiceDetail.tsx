import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Monitor, Database, HardDrive, Shield, Zap, Settings, Award, Users, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import PageTransition from "@/components/effects/PageTransition";

const serviceData: Record<string, any> = {
    "it-consultancy-support": {
        title: "IT Consultancy & Support",
        icon: Monitor,
        description: "Expert guidance and hands-on support to optimize your IT infrastructure, streamline processes, and ensure seamless technology operations.",
        fullDescription: "In today's fast-paced digital landscape, having a reliable IT partner is crucial. Our IT Consultancy & Support services are designed to help businesses of all sizes navigate complex technology challenges. We provide strategic advice to align your IT infrastructure with your business goals, ensuring scalability and efficiency.",
        benefits: ["Reduced downtime & increased productivity", "Optimized performance tuning", "Cost-effective infrastructure planning", "24/7 expert technical support"],
        color: "205",
        image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=1200"
    },
    "data-storage-management": {
        title: "Data Storage & Management",
        icon: Database,
        description: "Secure and scalable solutions for storing, organizing, and managing your data.",
        fullDescription: "Data is the new oil. Our Data Storage & Management solutions ensure that your critical business information is stored securely, organized efficiently, and easily accessible when you need it. We offer both on-premise and cloud-based storage solutions tailored to your specific requirements.",
        benefits: ["Automated secure backups", "Diverse hybrid storage options", "Data redundancy & disaster recovery", "Granular access controls"],
        color: "195",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200"
    },
    "computer-rental-sales": {
        title: "Computer Rental & Sales",
        icon: HardDrive,
        description: "Flexible options for renting or purchasing high-quality computer systems.",
        fullDescription: "Whether you need to equip a temporary workforce or upgrade your entire office, our Computer Rental & Sales service has you covered. We offer a wide range of high-performance desktops, laptops, and servers from top brands at competitive prices.",
        benefits: ["Flexible rental terms (Daily/Monthly)", "Latest hardware specifications", "Maintenance & replacement included", "Bulk purchase discounts"],
        color: "215",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1200"
    },
    "data-recovery": {
        title: "Data Recovery",
        icon: Zap,
        description: "Comprehensive data recovery services that restore lost or corrupted data.",
        fullDescription: "Data loss can be catastrophic. Our Data Recovery experts use advanced techniques to retrieve lost, corrupted, or accidentally deleted data from hard drives, SSDs, RAID arrays, and other storage media. We minimize downtime and help you get back to business quickly.",
        benefits: ["High success rate recovery", "Strict confidential handling", "Support for all storage devices", "Emergency express services"],
        color: "190",
        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200"
    },
    "network-security": {
        title: "Network Security",
        icon: Shield,
        description: "Protect your business with advanced network security solutions.",
        fullDescription: "Cyber threats are evolving every day. Our Network Security services provide robust protection for your business against malware, ransomware, phishing, and other cyber attacks. We implement multi-layered security protocols to safeguard your improved network and sensitive data.",
        benefits: ["Real-time threat monitoring", "Intrusion detection systems", "Regular vulnerability assessments", "Next-gen firewall management"],
        color: "200",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200"
    },
    "it-infrastructure": {
        title: "IT Infrastructure",
        icon: Settings,
        description: "Robust and scalable IT infrastructure solutions for your business operations.",
        fullDescription: "A strong IT foundation is key to business growth. We design, implement, and manage robust IT infrastructure solutions that support your current operations and future expansion. From structured cabling to server room setup, we handle it all.",
        benefits: ["Scalable network architecture", "High-availability design", "Future-proof technology stack", "Comprehensive lifecycle management"],
        color: "210",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200"
    },
};

const ServiceDetail = () => {
    const { slug } = useParams();
    const service = serviceData[slug || ""];

    if (!service) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Service Not Found</h2>
                    <Link to="/services" className="text-accent hover:underline">Return to Services</Link>
                </div>
            </div>
        );
    }

    const Icon = service.icon;

    return (
        <PageTransition colorAccent="hsl(170 80% 50%)">
            <div className="relative bg-background text-foreground overflow-x-hidden page-service-detail">

                {/* ===== HERO — Immersive Image Background ===== */}
                <section className="relative h-[60vh] min-h-[500px] flex items-center overflow-hidden">
                    <div className="absolute inset-0">
                        <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = "/placeholder.svg";
                                target.onerror = null;
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    </div>

                    <div className="container mx-auto px-6 relative z-10 pt-20">
                        <Link to="/services" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-8 group bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
                            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                            Back to Services
                        </Link>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="max-w-3xl"
                        >
                            <div
                                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg backdrop-blur-md"
                                style={{
                                    background: `hsl(${service.color} 100% 50% / 0.15)`,
                                    border: `1px solid hsl(${service.color} 100% 50% / 0.3)`
                                }}
                            >
                                <Icon size={32} style={{ color: `hsl(${service.color} 100% 70%)` }} />
                            </div>

                            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-tight">
                                {service.title}
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                                {service.description}
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* ===== CONTENT SECTION ===== */}
                <section className="py-20 relative">
                    <div className="container mx-auto px-6 grid lg:grid-cols-[2fr_1fr] gap-12">

                        {/* Left Column: Details */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="dimension-card p-8 md:p-12 mb-10 relative overflow-hidden group">
                                {/* Accent line */}
                                <div
                                    className="absolute top-0 left-0 w-1 h-full opacity-50 transition-opacity group-hover:opacity-100"
                                    style={{ background: `linear-gradient(to bottom, hsl(${service.color} 100% 50%), transparent)` }}
                                />

                                <h2 className="text-2xl font-heading font-bold mb-6 flex items-center gap-3">
                                    Overview
                                </h2>
                                <p className="text-muted-foreground text-lg leading-relaxed mb-10">
                                    {service.fullDescription}
                                </p>

                                <h3 className="text-lg font-heading font-bold mb-6 text-foreground flex items-center gap-2">
                                    Key Benefits
                                </h3>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {service.benefits.map((benefit: string, i: number) => (
                                        <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-secondary/20 border border-white/5 hover:border-white/10 transition-colors">
                                            <div
                                                className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                                                style={{ background: `hsl(${service.color} 100% 50% / 0.15)` }}
                                            >
                                                <CheckCircle2 size={12} style={{ color: `hsl(${service.color} 100% 70%)` }} />
                                            </div>
                                            <span className="text-sm font-medium text-foreground/90">{benefit}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* CTA Box */}
                            <div className="rounded-2xl p-8 md:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10">
                                <div
                                    className="absolute inset-0 opacity-10"
                                    style={{ background: `linear-gradient(135deg, hsl(${service.color} 100% 50%), transparent)` }}
                                />
                                <div className="relative z-10 text-center md:text-left">
                                    <h3 className="text-2xl font-bold font-heading mb-2 text-white">Need this solution?</h3>
                                    <p className="text-white/60">Get a tailored quote for your organization.</p>
                                </div>
                                <Link
                                    to="/contact"
                                    className="relative z-10 px-8 py-3 rounded-lg font-bold text-sm bg-white text-black hover:bg-white/90 transition-colors flex items-center gap-2"
                                >
                                    Start Project <ArrowRight size={16} />
                                </Link>
                            </div>
                        </motion.div>

                        {/* Right Column: Sidebar */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="space-y-6"
                        >
                            <div className="dimension-card p-6">
                                <h3 className="font-bold font-heading mb-6 flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground">
                                    <Award size={16} /> Why Choose Us
                                </h3>
                                <ul className="space-y-4">
                                    {[
                                        "13+ Years Experience",
                                        "Certified Professionals",
                                        "24/7 Support Available",
                                        "Custom Solutions",
                                        "99% Client Satisfaction"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm text-foreground/80 pb-3 border-b border-border/20 last:border-0 last:pb-0">
                                            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="dimension-card p-6">
                                <h3 className="font-bold font-heading mb-6 flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground">
                                    <Users size={16} /> Industries
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {["Manufacturing", "Healthcare", "Finance", "Education", "Retail", "Logistics", "IT Services"].map((tag) => (
                                        <span key={tag} className="px-3 py-1.5 bg-secondary/40 rounded-md text-xs font-medium text-muted-foreground border border-white/5 hover:border-accent/30 hover:text-accent transition-colors cursor-default">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default ServiceDetail;
