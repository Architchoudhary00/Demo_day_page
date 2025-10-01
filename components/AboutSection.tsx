import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Users, Briefcase } from 'lucide-react';
import Link from "next/link"
export function AboutSection() {
  return (
    <section className="py-16 sm:py-18" id="about">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">About Demo Day</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-light dark:text-muted-dark">
            Demo Day is a stage for our learners to present real-world projects and get mentor feedback.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card className="text-center p-8 bg-card-light dark:bg-card-dark border-border-light dark:border-border-dark">
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary mx-auto">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-lg font-bold medium">For Students</h3>
            <p className="mt-2 text-base text-muted-light dark:text-muted-dark">
              Showcase your skills, build your portfolio, and land your dream job.
            </p>
          </Card>
          <Card className="text-center p-8 bg-card-light dark:bg-card-dark border-border-light dark:border-border-dark">
            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary mx-auto">
              <Briefcase className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-lg font-bold medium">For Mentors</h3>
            <p className="mt-2 text-base text-muted-light dark:text-muted-dark">
              Discover new talent, provide valuable feedback, and shape future innovators.
            </p>
          </Card>
        </div>
        <div className="mt-12 text-center">
        </div>
      </div>
    </section>
  );
}