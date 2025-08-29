"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import Image from "next/image"

const blogPosts = [
  {
    title: "Building Scalable React Applications with TypeScript",
    excerpt:
      "Learn how to structure large React applications using TypeScript for better maintainability and developer experience.",
    image: "https://picsum.photos/400/250?random=7",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "React",
    slug: "building-scalable-react-applications",
  },
  {
    title: "Next.js 14: What's New and How to Upgrade",
    excerpt:
      "Explore the latest features in Next.js 14 and learn how to migrate your existing applications to take advantage of new capabilities.",
    image: "https://picsum.photos/400/250?random=8",
    date: "2024-01-10",
    readTime: "6 min read",
    category: "Next.js",
    slug: "nextjs-14-whats-new",
  },
  {
    title: "Mastering Tailwind CSS: Advanced Techniques",
    excerpt:
      "Discover advanced Tailwind CSS techniques to create beautiful, responsive designs with better performance and maintainability.",
    image: "https://picsum.photos/400/250?random=9",
    date: "2024-01-05",
    readTime: "10 min read",
    category: "CSS",
    slug: "mastering-tailwind-css",
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">Latest Blog Posts</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Thoughts, tutorials, and insights about web development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <CardHeader className="p-0">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge>{post.category}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors text-balance">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-pretty">{post.excerpt}</p>
                  <div className="flex items-center text-sm text-muted-foreground space-x-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button variant="ghost" className="p-0 h-auto group-hover:text-primary">
                    Read More
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button size="lg" variant="outline">
            View All Posts
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
