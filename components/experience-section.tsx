"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, GraduationCap } from "lucide-react"

const experiences = [
  {
    type: "work",
    title: "Senior Full Stack Developer",
    company: "TechCorp Solutions",
    period: "2022 - Present",
    description:
      "Lead development of enterprise web applications using Next.js and TypeScript. Mentored junior developers and implemented best practices for code quality and performance.",
    technologies: ["Next.js", "TypeScript", "React", "Node.js", "AWS"],
  },
  {
    type: "work",
    title: "Full Stack Developer",
    company: "Digital Innovations Inc.",
    period: "2020 - 2022",
    description:
      "Developed and maintained multiple client projects, focusing on responsive design and user experience. Collaborated with design teams to implement pixel-perfect interfaces.",
    technologies: ["React", "JavaScript", "Python", "Django", "PostgreSQL"],
  },
  {
    type: "work",
    title: "Frontend Developer",
    company: "StartupXYZ",
    period: "2019 - 2020",
    description:
      "Built responsive web applications from scratch and optimized existing codebases for better performance. Worked closely with UX designers to create intuitive user interfaces.",
    technologies: ["React", "JavaScript", "CSS3", "HTML5", "Git"],
  },
  {
    type: "education",
    title: "Bachelor of Computer Science",
    company: "University of Technology",
    period: "2015 - 2019",
    description:
      "Graduated with honors. Focused on software engineering, algorithms, and data structures. Completed several projects in web development and mobile applications.",
    technologies: ["Java", "Python", "C++", "Database Design", "Software Engineering"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">Experience & Education</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            My professional journey and educational background
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative flex items-start"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>

                  {/* Timeline icon */}
                  <div className="absolute left-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center z-20">
                    {exp.type === "work" ? (
                      <Briefcase className="h-4 w-4 text-primary-foreground" />
                    ) : (
                      <GraduationCap className="h-4 w-4 text-primary-foreground" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="ml-16 flex-1">
                    <Card className="hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                          <h3 className="text-xl font-bold text-balance">{exp.title}</h3>
                          <Badge variant="outline">{exp.period}</Badge>
                        </div>
                        <p className="text-primary font-medium mb-3">{exp.company}</p>
                        <p className="text-muted-foreground mb-4 text-pretty">{exp.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
