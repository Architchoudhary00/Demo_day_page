'use client';

import { Card } from '@/components/ui/card';
import { Rss, Mic, Briefcase, Users, Trophy } from 'lucide-react';
import { motion } from "framer-motion";

const features = [
  {
    icon: Rss,
    title: 'Build a Job-Ready Portfolio',
    description: 'Showcase your skills with a standout project.'
  },
  {
    icon: Mic,
    title: 'Ace Your Interviews',
    description: 'Gain confidence by presenting your work.'
  },
  {
    icon: Briefcase,
    title: 'Connect with Top Recruiters',
    description: 'Land your dream job with industry connections.'
  },
  {
    icon: Users,
    title: 'Expand Your Network',
    description: 'Meet mentors, peers, and professionals.'
  },
  {
    icon: Trophy,
    title: 'Win Exciting Prizes',
    description: 'Get rewarded for your outstanding project.'
  }
];

export function FeaturesCarousel() {
  return (
    <section className="py-10 sm:py-8 bg-gradient-to-b from-background-light via-background-light/90 to-background-light dark:from-background-dark dark:via-background-dark/90 dark:to-background-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl sm:text-4xl font-extrabold text-foreground-light dark:text-foreground-dark mb-10">
          Why Join Demo Day?
        </h2>

        <div className="flex overflow-x-auto space-x-6 pb-6 snap-x snap-mandatory">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="snap-center"
            >
              <Card className="flex-none w-80 p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark text-center flex flex-col items-center justify-center rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-r from-sky-400 to-sky-500 mb-4 shadow-lg">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground-light dark:text-foreground-dark">{feature.title}</h3>
                <p className="mt-2 text-base text-muted-light dark:text-muted-dark">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
