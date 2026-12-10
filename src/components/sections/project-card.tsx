"use client";

import { motion } from "framer-motion";
import { ExternalLink, Mail } from "lucide-react";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { GithubIcon } from "@/components/ui/icons";
import type { Project } from "@/data/projects";
import { fadeUp } from "@/lib/animations";

import { ProjectCover } from "./project-cover";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div variants={fadeUp} className="h-full">
      <Card className="group flex h-full flex-col overflow-hidden transition-colors hover:border-border-strong">
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="h-full transition-transform duration-500 group-hover:scale-105">
              <ProjectCover title={project.title} category={project.category} />
            </div>
          )}

          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {project.featured && <Badge variant="accent">Featured</Badge>}
            {project.status === "in-progress" && <Badge variant="outline">Building</Badge>}
            {project.status === "coming-soon" && (
              <Badge variant="outline" className="bg-background/70 backdrop-blur-sm">
                Coming soon
              </Badge>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold leading-snug text-foreground">
              {project.title}
            </h3>
            <span className="shrink-0 font-mono text-xs text-muted-foreground">
              {project.period}
            </span>
          </div>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="outline">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-4 border-t border-border pt-4 text-sm">
            {project.cta && (
              <a
                href={project.cta.href}
                className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-foreground"
              >
                <Mail size={15} />
                {project.cta.label}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <GithubIcon size={15} />
                Source
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ExternalLink size={15} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
