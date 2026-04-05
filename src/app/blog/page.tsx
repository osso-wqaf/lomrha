import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Web Development, AI & Security Blog - Expert Insights & Tutorials",
  description:
    "Learn about web development, AI integration, automation, and security best practices. Expert tutorials, guides, and insights from Lomrah's development team.",
  keywords: [
    "web development blog",
    "AI tutorials",
    "Next.js guides",
    "security best practices",
    "automation tutorials",
    "OWASP guides",
    "programming blog",
    "tech blog"
  ],
  openGraph: {
    title: "Web Development, AI & Security Blog - Expert Insights",
    description: "Expert tutorials and insights on web development, AI, automation, and security.",
    type: "website",
  },
  alternates: {
    canonical: "/blog",
  },
};

const blogPosts = [
  {
    slug: "nextjs-vs-react-2024",
    title: "Next.js vs React: Which Should You Choose for Your Project in 2024?",
    excerpt: "A comprehensive comparison between Next.js and React to help you make the right choice for your web application. Learn about SSR, SSG, performance, and when to use each framework.",
    category: "Web Development",
    readTime: "8 min read",
    date: "2024-04-05",
    featured: true,
    tags: ["Next.js", "React", "Web Development", "SSR"],
  },
  {
    slug: "build-secure-web-application-2024",
    title: "How to Build a Secure Web Application in 2024: Complete Guide",
    excerpt: "Learn OWASP best practices and security measures to protect your web applications from common vulnerabilities. A step-by-step guide for developers.",
    category: "Security",
    readTime: "12 min read",
    date: "2024-04-03",
    featured: true,
    tags: ["Security", "OWASP", "Web Development", "Best Practices"],
  },
  {
    slug: "ai-chatbot-development-guide",
    title: "AI Chatbot Development: Complete Guide to Building Intelligent Chatbots",
    excerpt: "Master AI chatbot development with GPT-4, LangChain, and modern AI technologies. Build intelligent, context-aware chatbots for your business.",
    category: "AI Solutions",
    readTime: "10 min read",
    date: "2024-04-01",
    featured: true,
    tags: ["AI", "Chatbots", "GPT-4", "LangChain"],
  },
  {
    slug: "n8n-automation-tutorial",
    title: "n8n Automation Tutorial: Automate Your Business Workflows in 2024",
    excerpt: "Learn how to automate business processes with n8n. Step-by-step tutorial with real-world examples and workflow templates.",
    category: "Automation",
    readTime: "9 min read",
    date: "2024-03-28",
    featured: false,
    tags: ["Automation", "n8n", "Workflows", "Productivity"],
  },
  {
    slug: "business-processes-to-automate",
    title: "10 Business Processes You Should Automate Today",
    excerpt: "Discover the top business processes that can be automated to save time, reduce errors, and increase efficiency. Practical examples and ROI analysis included.",
    category: "Automation",
    readTime: "7 min read",
    date: "2024-03-25",
    featured: false,
    tags: ["Automation", "Business", "Productivity"],
  },
  {
    slug: "integrate-gpt4-application",
    title: "How to Integrate OpenAI GPT-4 into Your Application",
    excerpt: "A practical guide to integrating GPT-4 into your applications. Learn API usage, best practices, and cost optimization strategies.",
    category: "AI Solutions",
    readTime: "11 min read",
    date: "2024-03-22",
    featured: false,
    tags: ["AI", "GPT-4", "OpenAI", "Integration"],
  },
];

const categories = ["All", "Web Development", "AI Solutions", "Automation", "Security"];

export default function BlogPage() {
  const featuredPosts = blogPosts.filter(post => post.featured);
  const recentPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-lomrah-dark via-lomrah-dark-800 to-lomrah-dark py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-lomrah-blue bg-lomrah-blue/10 border border-lomrah-blue/20 rounded-full">
                Expert Insights & Tutorials
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Learn Web Development, AI &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lomrah-blue to-blue-400">
                  Security
                </span>
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Expert tutorials, guides, and insights on modern web development, AI integration, automation, and security best practices.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  category === "All"
                    ? "bg-lomrah-blue text-white shadow-lg"
                    : "bg-slate-100 text-slate-700 hover:bg-lomrah-blue/10 hover:text-lomrah-blue"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-lomrah-dark mb-12 text-center">
              Featured Articles
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post, index) => (
              <ScrollReveal key={post.slug} delay={index * 100}>
                <article className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-lomrah-blue/40 hover:shadow-xl transition-all duration-300">
                  <div className="h-48 bg-gradient-to-br from-lomrah-blue/10 to-blue-50 flex items-center justify-center">
                    <div className="text-6xl font-bold text-lomrah-blue/20">
                      {post.title.charAt(0)}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-4 text-sm text-slate-600">
                      <span className="px-3 py-1 bg-lomrah-blue/10 text-lomrah-blue rounded-full font-medium">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-lomrah-dark mb-3 group-hover:text-lomrah-blue transition-colors line-clamp-2">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-slate-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Calendar className="h-4 w-4" />
                        <time dateTime={post.date}>
                          {new Date(post.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </time>
                      </div>

                      <Link 
                        href={`/blog/${post.slug}`}
                        className="text-lomrah-blue font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                      >
                        Read More
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-lomrah-dark mb-12 text-center">
              Recent Articles
            </h2>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto space-y-8">
            {recentPosts.map((post, index) => (
              <ScrollReveal key={post.slug} delay={index * 100}>
                <article className="bg-white p-6 rounded-xl border border-slate-200 hover:border-lomrah-blue/40 hover:shadow-lg transition-all duration-300">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="md:w-48 h-32 bg-gradient-to-br from-lomrah-blue/10 to-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="text-5xl font-bold text-lomrah-blue/20">
                        {post.title.charAt(0)}
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3 text-sm text-slate-600">
                        <span className="px-3 py-1 bg-lomrah-blue/10 text-lomrah-blue rounded-full font-medium">
                          {post.category}
                        </span>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{post.readTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <time dateTime={post.date}>
                            {new Date(post.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}
                          </time>
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-lomrah-dark mb-2 hover:text-lomrah-blue transition-colors">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>

                      <p className="text-slate-600 mb-4">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {post.tags.slice(0, 3).map(tag => (
                            <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">
                              #{tag}
                            </span>
                          ))}
                        </div>

                        <Link 
                          href={`/blog/${post.slug}`}
                          className="text-lomrah-blue font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                        >
                          Read More
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-lomrah-dark to-lomrah-dark-800 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Need Expert Help with Your Project?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Our team is ready to help you build secure, scalable, and intelligent solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-lomrah-blue hover:bg-lomrah-blue-dark">
                <Link href="/contact">
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-lomrah-dark">
                <Link href="/services">View Our Services</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
