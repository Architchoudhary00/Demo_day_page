/* eslint-disable @next/next/no-img-element */
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    quote: "SkillCaptain cleared the confusion I had and gave me a clear path to follow. The mentors patiently guided me through every doubt, no matter how small. The problem-solving sessions and constant mentor support made complex concepts easier to understand and apply in real-world scenarios. This guidance has been instrumental in shaping both my technical skills and confidence.",
    name: "Vedant Salvi",
    role: "Software Engineer Intern at Krida",
    image: "/Vedant.png"
  },
  {
    quote: "When I started at SkillCaptain, I was a manual tester who had never written a line of code. The program didn't just teach me the syntax of Java and JavaScript; it taught me how to think like a developer. The most important skill I gained was the confidence to speak up, ask questions, and tackle challenges head-on. This personal growth is what truly prepared me for a career in software development.It’s a true career launchpad—I've seen it in my own journey and in the success of my peers who are now landing great jobs.",
    name: "Ekta Jha",
    role: "Python Developer at Stealth",
    image: "/Ekta.png"
  },
  {
    quote: "When I joined SkillCaptain, it was like finally having someone in my corner. I could ask my mentor the stupid questions I was too embarrassed to ask elsewhere, and they would patiently explain it. The sessions where we solved actual problems were the real game-changer—that's when all the theory finally clicked. Now, I don't just know things; I feel confident I can actually use my skills to get a job done.",
    name: "Arvind Kumar",
    role: "Software Engineer at Qeevitech Solutions",
    image: "/Arvind.png"
  }
];

export function SuccessStoriesSection() {
  return (
    <section className="py-8 sm:py-10 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Success Stories</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-light dark:text-muted-dark">
            See how Demo Day has launched the careers of our talented alumni.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card-light dark:bg-card-dark border-border-light dark:border-border-dark p-8 flex flex-col items-center text-center">
              <img 
                alt={`Profile photo of ${testimonial.name}`} 
                className="w-24 h-24 rounded-full object-cover" 
                src={testimonial.image}
              />
              <p className="mt-6 text-base text-foreground-light dark:text-foreground-dark italic leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="mt-4">
                <p className="text-lg font-bold">{testimonial.name}</p>
                <p className="text-sm text-primary">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
        
      </div>
    </section>
  );
}