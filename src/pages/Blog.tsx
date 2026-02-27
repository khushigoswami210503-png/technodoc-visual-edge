import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight, TrendingUp, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import PageTransition from "@/components/effects/PageTransition";

const featuredPost = {
  title: "The Future of Network Security in 2025",
  excerpt: "Explore emerging threats and cutting-edge solutions that are reshaping how enterprises protect their digital assets in an AI-powered world.",
  date: "Jan 15, 2025",
  readTime: "5 min read",
  category: "Security",
  slug: "future-of-network-security",
  color: "200",
  image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
};

const posts = [
  { title: "Why Cloud Migration is No Longer Optional", excerpt: "Businesses that delay cloud adoption risk falling behind. Here's what you need to know about making the switch.", date: "Jan 8, 2025", readTime: "4 min read", category: "Cloud", slug: "cloud-migration-guide", color: "195", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600" },
  { title: "Building Scalable Software for Enterprise", excerpt: "Key architectural patterns and best practices for developing software that grows with your business.", date: "Dec 28, 2024", readTime: "6 min read", category: "Development", slug: "scalable-software-best-practices", color: "210", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600" },
  { title: "IT Infrastructure Planning for Logistics", excerpt: "How logistics companies can optimize their technology stack for better efficiency and cost savings.", date: "Dec 20, 2024", readTime: "5 min read", category: "Consultancy", slug: "it-infrastructure-logistics", color: "215", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600" },
  { title: "Zero Trust Architecture: A Complete Guide", excerpt: "Understanding and implementing zero trust security models in modern enterprise environments.", date: "Dec 12, 2024", readTime: "7 min read", category: "Security", slug: "zero-trust-architecture-guide", color: "205", image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?auto=format&fit=crop&q=80&w=600" },
  { title: "Top 5 Trends in IT for Finance Firms", excerpt: "From AI-powered fraud detection to blockchain compliance — discover what's driving innovation in fintech.", date: "Dec 5, 2024", readTime: "4 min read", category: "Industry", slug: "fintech-it-trends", color: "190", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=600" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const Blog = () => {
  return (
    <PageTransition colorAccent="hsl(180 80% 55%)">
      <div className="relative bg-background text-foreground overflow-x-hidden page-blog">

        {/* ===== FEATURED POST HERO — Full Bleed ===== */}
        <section className="relative min-h-[75vh] flex items-end overflow-hidden">
          {/* Background: Featured post image */}
          <div className="absolute inset-0">
            <img
              src={featuredPost.image}
              alt={featuredPost.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
          </div>

          {/* Scan line effect */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(205 100% 62% / 0.015) 2px, hsl(205 100% 62% / 0.015) 4px)',
            }}
          />

          <div className="container mx-auto px-6 relative z-10 pb-20 pt-40">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-accent/20 text-accent border border-accent/30 backdrop-blur-sm">
                  Featured
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium border border-border/20 text-muted-foreground backdrop-blur-sm bg-white/5">
                  {featuredPost.category}
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4 leading-[1.05]">
                {featuredPost.title}
              </h1>

              <p className="text-muted-foreground text-lg mb-6 max-w-lg">{featuredPost.excerpt}</p>

              <div className="flex items-center gap-6 mb-8">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Calendar size={14} className="text-accent" /> {featuredPost.date}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock size={14} className="text-accent" /> {featuredPost.readTime}
                </span>
              </div>

              <Link
                to={`/blog/${featuredPost.slug}`}
                className="btn-dimension inline-flex items-center gap-2 px-8 py-4 text-sm"
              >
                <span className="relative z-10 flex items-center gap-2">Read Article <ArrowRight size={16} /></span>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ===== LATEST POSTS — Grid ===== */}
        <section className="py-20 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-between mb-12"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="text-accent" size={24} />
                <h2 className="text-2xl font-heading font-bold text-foreground">Latest Articles</h2>
              </div>
              <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp size={14} className="text-accent" />
                <span>{posts.length + 1} articles published</span>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {posts.map((post) => (
                <motion.div key={post.title} variants={itemVariants}>
                  <Link to={`/blog/${post.slug}`}>
                    <div className="dimension-card overflow-hidden h-full group">
                      {/* Image */}
                      <div className="h-48 relative overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                        <span
                          className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm"
                          style={{
                            borderColor: `hsl(${post.color} 100% 50% / 0.3)`,
                            color: `hsl(${post.color} 100% 62%)`,
                            background: `hsl(${post.color} 100% 50% / 0.15)`,
                          }}
                        >
                          {post.category}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                          <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                          <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                        </div>
                        <h3 className="font-heading font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{post.excerpt}</p>
                        <span className="inline-flex items-center gap-1 text-accent text-sm font-medium group-hover:gap-2 transition-all duration-300">
                          Read More <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== NEWSLETTER CTA ===== */}
        <section className="py-20 relative">
          <div className="container mx-auto px-6 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="dimension-card p-10 md:p-14 text-center relative overflow-hidden"
            >
              <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent" />
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-accent/5 rounded-full blur-[80px]" />
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-heading font-bold mb-3">Stay in the Loop</h3>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  Get the latest tech insights and Technodoc updates delivered to your inbox.
                </p>
                <div className="flex gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="input-holographic flex-1"
                  />
                  <button className="btn-dimension px-6 py-3 shrink-0">
                    <span className="relative z-10 text-sm">Subscribe</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Blog;
