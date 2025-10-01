import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DemoDay } from '@/lib/api';

interface PastDemoDaysSectionProps {
  pastDemoDays: DemoDay[];
}

export function PastDemoDaysSection({ pastDemoDays }: PastDemoDaysSectionProps) {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Past Demo Days</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-light dark:text-muted-dark">
            Explore projects from our past events and see the incredible talent from our community.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {pastDemoDays.map((event, index) => (
            <Card key={index} className="bg-card-light dark:bg-card-dark rounded-lg overflow-hidden border-border-light dark:border-border-dark flex flex-col">
              <a href={event.video_link} target="_blank" rel="noopener noreferrer" className="block">
              <img 
                alt={`Demo Day ${index + 1}`} 
                className="h-48 w-full object-cover" 
                src={event.video_thumbnail}
              />
              </a>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold">Demo Day {index + 1}</h3>
                <p className="mt-2 text-sm text-muted-light dark:text-muted-dark">Watch the highlights and project presentations</p>
                <Button variant="outline" className="mt-auto w-full" asChild>
                  <a href={event.video_link} target="_blank" rel="noopener noreferrer">
                    Watch Video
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