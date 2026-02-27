import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Share2, MessageSquare, Linkedin, Twitter, Facebook, User, Tag } from "lucide-react";
import { motion } from "framer-motion";
import PageTransition from "@/components/effects/PageTransition";
import FloatingOrbs from "@/components/effects/FloatingOrbs";
import NotFound from "./NotFound";

const posts: Record<string, any> = {
    "future-of-network-security": {
        title: "The Future of Network Security in 2025",
        date: "Jan 15, 2025",
        readTime: "5 min read",
        category: "Security",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
        color: "200",
        content: `
            <p className="lead text-xl text-muted-foreground mb-8">As we move further into 2025, the landscape of network security is shifting beneath our feet. The traditional perimeter-based security model is dead, replaced by Zero Trust architectures and AI-driven threat detection systems.</p>
            
            <h2 className="text-2xl font-bold mt-8 mb-4">The Rise of AI in Cybersecurity</h2>
            <p className="mb-6">Artificial Intelligence is no longer just a buzzword; it's a critical component of modern defense strategies. AI algorithms can analyze vast amounts of network traffic in real-time, identifying anomalies and potential threats faster than any human analyst could.</p>
            
            <div className="bg-accent/5 border-l-4 border-accent p-6 my-8 rounded-r-lg">
                <p className="italic text-lg">"Security is not a product, but a process. It requires constant vigilance and adaptation."</p>
                <p className="text-sm font-bold mt-2 text-accent">— Bruce Schneier</p>
            </div>

            <h2 className="text-2xl font-bold mt-8 mb-4">Zero Trust: Never Trust, Always Verify</h2>
            <p className="mb-6">The core principle of Zero Trust is simple: trust no one, inside or outside the network. Every access request must be authenticated, authorized, and encrypted. This approach minimizes the attack surface and prevents lateral movement by attackers.</p>
            
            <h2 className="text-2xl font-bold mt-8 mb-4">What This Means for Enterprises</h2>
            <p className="mb-6">For businesses, this evolution means that investing in robust security infrastructure is no longer optional. It's a fundamental requirement for operational resilience and regulatory compliance. Companies must audit their current systems and prepare for a future where threats are automated and sophisticated.</p>
        `,
    },
    "cloud-migration-guide": {
        title: "Why Cloud Migration is No Longer Optional",
        date: "Jan 8, 2025",
        readTime: "4 min read",
        category: "Cloud",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
        color: "195",
        content: `
            <p className="text-lg mb-6">Cloud computing has transformed from a competitive advantage to a business necessity. Companies that cling to legacy on-premise systems are finding themselves outpaced by agile competitors who leverage the scalability and flexibility of the cloud.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Cost Efficiency and Scalability</h2>
            <p className="mb-6">One of the primary drivers for cloud adoption is cost. By moving to the cloud, businesses can convert capital expenditure (CapEx) into operating expenditure (OpEx), paying only for the resources they use. Need more power during peak season? Scale up instantly. Business slow?</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Enhanced Collaboration</h2>
            <p className="mb-6">Cloud platforms enable seamless collaboration across distributed teams. With data stored centrally and accessible from anywhere, employees can work together in real-time, boosting productivity and innovation.</p>
        `,
    },
    "scalable-software-best-practices": {
        title: "Building Scalable Software for Enterprise",
        date: "Dec 28, 2024",
        readTime: "6 min read",
        category: "Development",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200",
        color: "210",
        content: `
            <p className="text-lg mb-6">Scalability is the holy grail of enterprise software development. It's the ability of a system to handle growing amounts of work by adding resources to the system.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Microservices Architecture</h2>
            <p className="mb-6">Moving away from monolithic architectures to microservices allows different components of an application to scale independently. This isolation prevents a failure in one module from bringing down the entire system.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Database Optimization</h2>
            <p className="mb-6">Your database is often the bottleneck. Implementing read replicas, sharding, and efficient caching strategies like Redis can dramatically improve performance under load.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Load Balancing and Distributed Systems</h2>
            <p className="mb-6">Modern scalable systems rely on load balancers to distribute traffic across multiple servers. Technologies like Kubernetes help orchestrate containerized applications, ensuring optimal resource utilization.</p>
        `,
    },
    "it-infrastructure-logistics": {
        title: "IT Infrastructure Planning for Logistics",
        date: "Dec 20, 2024",
        readTime: "5 min read",
        category: "Consultancy",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200",
        color: "215",
        content: `
            <p className="text-lg mb-6">The logistics industry is undergoing a digital transformation. Real-time tracking, automated warehouses, and data-driven decision-making are now critical to staying competitive.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Real-Time Fleet Management</h2>
            <p className="mb-6">Modern logistics companies require real-time visibility into their fleet operations. GPS tracking, IoT sensors, and cloud-based management systems allow dispatchers to optimize routes and respond to delays immediately.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Warehouse Automation</h2>
            <p className="mb-6">Automated picking systems and robotic process automation can dramatically increase warehouse efficiency. Integrated inventory management systems ensure accurate stock levels and reduce human error.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Data Analytics and Insights</h2>
            <p className="mb-6">Advanced analytics can help logistics companies identify bottlenecks, predict maintenance needs, and optimize supply chain operations for maximum efficiency and cost savings.</p>
        `,
    },
    "zero-trust-architecture-guide": {
        title: "Zero Trust Architecture: A Complete Guide",
        date: "Dec 12, 2024",
        readTime: "7 min read",
        category: "Security",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?auto=format&fit=crop&q=80&w=1200",
        color: "205",
        content: `
            <p className="text-lg mb-6">Zero Trust is a security paradigm that requires all users and devices to be authenticated and authorized before accessing any resources on a network.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Core Principles of Zero Trust</h2>
            <p className="mb-6">The foundation of Zero Trust rests on several key principles: assume breach, verify expplicitly, secure every path, and automate context-driven access control.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Implementation Strategies</h2>
            <p className="mb-6">Implementing Zero Trust requires a phased approach. Start by identifying critical assets, implement strong authentication mechanisms, and continuously monitor network activity for anomalies.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Tools and Technologies</h2>
            <p className="mb-6">Technologies like multi-factor authentication, endpoint detection and response, and security information and event management (SIEM) are essential components of a Zero Trust architecture.</p>
        `,
    },
    "fintech-it-trends": {
        title: "Top 5 Trends in IT for Finance Firms",
        date: "Dec 5, 2024",
        readTime: "4 min read",
        category: "Industry",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200",
        color: "190",
        content: `
            <p className="text-lg mb-6">The financial services industry is rapidly evolving with technology. From blockchain to artificial intelligence, these trends are reshaping how financial institutions operate.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">1. AI-Powered Fraud Detection</h2>
            <p className="mb-6">Machine learning algorithms can now detect fraudulent transactions with greater accuracy than traditional rule-based systems, protecting both firms and customers.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">2. Blockchain and Distributed Ledgers</h2>
            <p className="mb-6">Blockchain technology is enabling faster, more transparent transactions while reducing operational costs and settlement times in financial networks.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">3. Cloud Migration</h2>
            <p className="mb-6">Financial institutions are moving away from expensive on-premise infrastructure toward cloud-based solutions that offer scalability and cost efficiency.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">4. API Ecosystems</h2>
            <p className="mb-6">Open banking APIs are creating new opportunities for fintech companies to build integrated financial solutions and serve customers with innovative services.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">5. Cybersecurity Innovation</h2>
            <p className="mb-6">As cyber threats evolve, financial firms are investing in advanced security measures including zero-trust architecture and behavioral analytics.</p>
        `,
    },
};

const BlogPost = () => {
    const { slug } = useParams();
    const post = posts[slug || ""];

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <NotFound />
            </div>
        );
    }

    return (
        <PageTransition colorAccent="hsl(145 70% 50%)">
            <div className="bg-background text-foreground overflow-x-hidden pb-20 page-blog-post">

                {/* ===== HERO — Full Bleed Image ===== */}
                <section className="relative h-[60vh] min-h-[500px] flex items-end overflow-hidden group">
                    <div className="absolute inset-0">
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

                        {/* Scan line overlay */}
                        <div
                            className="absolute inset-0 pointer-events-none opacity-20"
                            style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 4px)' }}
                        />
                    </div>

                    <div className="container mx-auto px-6 relative z-10 pb-16">
                        <Link to="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 hover:border-accent/50">
                            <ArrowLeft size={16} /> Back to Blog
                        </Link>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="max-w-4xl"
                        >
                            <div className="flex flex-wrap items-center gap-4 mb-6">
                                <span
                                    className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md"
                                    style={{
                                        backgroundColor: `hsl(${post.color} 100% 50% / 0.2)`,
                                        color: `hsl(${post.color} 100% 75%)`,
                                        borderColor: `hsl(${post.color} 100% 50% / 0.3)`,
                                        borderWidth: '1px'
                                    }}
                                >
                                    {post.category}
                                </span>
                                <span className="flex items-center gap-1.5 text-sm text-white/80">
                                    <Calendar size={14} className="text-accent" /> {post.date}
                                </span>
                                <span className="flex items-center gap-1.5 text-sm text-white/80">
                                    <Clock size={14} className="text-accent" /> {post.readTime}
                                </span>
                            </div>

                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight text-white drop-shadow-lg">
                                {post.title}
                            </h1>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold">TS</div>
                                <div>
                                    <p className="text-sm font-bold text-white">TechnoDoc Team</p>
                                    <p className="text-xs text-white/60">Editorial Staff</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ===== CONTENT ===== */}
                <article className="container mx-auto px-6 max-w-3xl relative -mt-10 z-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="dimension-card p-8 md:p-12 bg-background border-t-0 shadow-2xl"
                    >
                        <div
                            className="prose prose-invert prose-lg max-w-none prose-headings:font-heading prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-accent prose-blockquote:border-accent prose-strong:text-foreground"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Share & Tags Footer */}
                        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                    <Tag size={16} /> Tags:
                                </span>
                                <div className="flex gap-2">
                                    <span className="text-xs bg-secondary/50 px-2 py-1 rounded text-muted-foreground">Technology</span>
                                    <span className="text-xs bg-secondary/50 px-2 py-1 rounded text-muted-foreground">Innovation</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-muted-foreground">Share:</span>
                                <div className="flex gap-2">
                                    <button className="w-8 h-8 rounded-full bg-secondary/30 flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-white transition-all">
                                        <Twitter size={14} />
                                    </button>
                                    <button className="w-8 h-8 rounded-full bg-secondary/30 flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-white transition-all">
                                        <Linkedin size={14} />
                                    </button>
                                    <button className="w-8 h-8 rounded-full bg-secondary/30 flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-white transition-all">
                                        <Facebook size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </article>

                {/* ===== READ NEXT ===== */}
                <section className="container mx-auto px-6 max-w-4xl mt-20">
                    <h3 className="text-2xl font-bold font-heading mb-8">Read Next</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        {Object.entries(posts)
                            .filter(([key]) => key !== slug)
                            .slice(0, 2)
                            .map(([key, p]: [string, any]) => (
                                <Link key={key} to={`/blog/${key}`} className="group">
                                    <div className="dimension-card overflow-hidden h-full hover:border-accent/40 transition-all">
                                        <div className="h-48 overflow-hidden relative">
                                            <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                                        </div>
                                        <div className="p-6">
                                            <div className="text-xs text-accent font-bold uppercase tracking-wider mb-2">{p.category}</div>
                                            <h4 className="text-xl font-bold font-heading mb-3 group-hover:text-accent transition-colors">{p.title}</h4>
                                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                                <span>{p.date}</span>
                                                <span>{p.readTime}</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                    </div>
                </section>

            </div>
        </PageTransition>
    );
};

export default BlogPost;
