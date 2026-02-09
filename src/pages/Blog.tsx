import { Calendar, Clock, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import GlassCard from "@/components/GlassCard";

const posts = [
  {
    title: "The Future of Network Security in 2025",
    excerpt: "Explore emerging threats and cutting-edge solutions that are reshaping how enterprises protect their digital assets.",
    date: "Jan 15, 2025",
    readTime: "5 min read",
    category: "Security",
  },
  {
    title: "Why Cloud Migration is No Longer Optional",
    excerpt: "Businesses that delay cloud adoption risk falling behind. Here's what you need to know about making the switch.",
    date: "Jan 8, 2025",
    readTime: "4 min read",
    category: "Cloud",
  },
  {
    title: "Building Scalable Software for Enterprise",
    excerpt: "Key architectural patterns and best practices for developing software that grows with your business.",
    date: "Dec 28, 2024",
    readTime: "6 min read",
    category: "Development",
  },
  {
    title: "IT Infrastructure Planning for Logistics",
    excerpt: "How logistics companies can optimize their technology stack for better efficiency and cost savings.",
    date: "Dec 20, 2024",
    readTime: "5 min read",
    category: "Consultancy",
  },
  {
    title: "Zero Trust Architecture: A Complete Guide",
    excerpt: "Understanding and implementing zero trust security models in modern enterprise environments.",
    date: "Dec 12, 2024",
    readTime: "7 min read",
    category: "Security",
  },
  {
    title: "Top 5 Trends in IT for Finance Firms",
    excerpt: "From AI-powered fraud detection to blockchain compliance — discover what's driving innovation in fintech.",
    date: "Dec 5, 2024",
    readTime: "4 min read",
    category: "Industry",
  },
];

const Blog = () => {
  return (
    <div className="pt-28">
      <section className="section-padding">
        <div className="container mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-accent text-sm font-medium uppercase tracking-wider">Our Blog</span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold mt-3 mb-6">
                Insights & <span className="gradient-text">Updates</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Stay ahead with the latest in technology, security, and digital innovation.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <ScrollReveal key={post.title} delay={i * 0.1}>
                <GlassCard className="p-0 overflow-hidden h-full group">
                  <div className="h-48 bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
                    <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-accent text-sm font-medium group-hover:gap-2 transition-all">
                      Read More <ArrowRight size={14} />
                    </span>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
