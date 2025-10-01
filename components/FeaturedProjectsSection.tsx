import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FeaturedProject } from '@/lib/api';

interface FeaturedProjectsSectionProps {
  featuredProjects: FeaturedProject[];
}

export function FeaturedProjectsSection({ featuredProjects }: FeaturedProjectsSectionProps) {
  return (
    <section className="py-12 sm:py-18">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Featured Projects</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-light dark:text-muted-dark">
            A glimpse into the innovative projects built by our talented students.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <Card key={index} className="bg-card-light dark:bg-card-dark rounded-lg overflow-hidden border-border-light dark:border-border-dark">
              <a href={project.project_link} target="_blank" rel="noopener noreferrer" className="block">
              <img 
                alt={project.project_name} 
                className="h-56 w-full object-cover" 
                src={project.project_thumbnail}
              />
              </a>
              <div className="p-6">
                <h3 className="text-lg font-semibold">{project.project_name}</h3>
                <p className="mt-1 text-sm text-muted-light dark:text-muted-dark">
                  Tech Stack: {project.tech_stack}
                </p>
                <p className="mt-2 text-sm font-medium">By {project.student_name}</p>
                <Button variant="outline" className="mt-4 w-full" asChild>
                  <a href={project.project_link} target="_blank" rel="noopener noreferrer">
                    View Project
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}