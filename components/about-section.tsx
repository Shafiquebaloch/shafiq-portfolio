"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import img from "../public/shafique-pic.jpeg"

export function AboutSection() {
  const interests = ["Web Development", "Open Source", "AI/ML", "Mobile Apps", "Cloud Computing"]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Passionate developer with a love for creating innovative solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-96 w-full">
                  <Image
                    src={img}
                    alt="Shafiq Bugti"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold mb-4">Hello! I'm Shafiq</h3>
              <div className="space-y-4 text-muted-foreground text-pretty">
                <p>
                  I'm a passionate full-stack developer with over 5 years of experience building web applications that
                  solve real-world problems. My journey in tech started with curiosity about how websites work, and it
                  has evolved into a deep love for creating exceptional digital experiences.
                </p>
                <p>
                  I specialize in modern JavaScript frameworks, particularly React and Next.js, and I'm always excited
                  to learn new technologies. When I'm not coding, you can find me contributing to open-source projects
                  or exploring the latest in AI and machine learning.
                </p>
                <p>
                  I believe in writing clean, maintainable code and creating user-centered designs that make a
                  difference. Let's work together to bring your ideas to life!
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-3">Interests & Hobbies</h4>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <Badge key={interest} variant="secondary">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
