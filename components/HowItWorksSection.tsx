import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Edit, 
  Phone, 
  CheckCircle, 
  Star, 
  Settings, 
  Presentation,
  FileText,
  MessageSquare 
} from 'lucide-react';

const steps = [
  {
    step: 1,
    title: 'Register',
    description: 'Sign up to express your interest in participating.',
    icon: Edit,
    align: 'right'
  },
  {
    step: 2,
    title: 'Mentor Call',
    description: 'Schedule a call with a mentor to discuss your project idea.',
    icon: Phone,
    align: 'left'
  },
  {
    step: 3,
    title: 'Project Decision',
    description: 'Finalize your project scope and goals with your mentor.',
    icon: CheckCircle,
    align: 'right'
  },
  {
    step: 4,
    title: 'Become Pro',
    description: 'Upgrade to a Pro account for full access to resources.',
    icon: Star,
    align: 'left'
  },
  {
    step: 5,
    title: 'Build Project',
    description: 'Develop your project with guidance from your mentor.',
    icon: Settings,
    align: 'right'
  },
  {
    step: 6,
    title: 'Showcase',
    description: 'Present your project to peers and mentors at Demo Day.',
    icon: Presentation,
    align: 'left'
  },
  {
    step: 7,
    title: 'Resume Integration',
    description: 'Add your polished project to your professional resume.',
    icon: FileText,
    align: 'right'
  },
  {
    step: 8,
    title: 'Interview Prep',
    description: 'Use your project experience to ace your job interviews.',
    icon: MessageSquare,
    align: 'left'
  }
];

export function HowItWorksSection() {
  return (
    <section className="py-6 sm:py-10 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            How It Works: Your Path to Demo Day
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-light dark:text-muted-dark">
            A clear, step-by-step guide to get you ready for the big day.
          </p>
        </div>
        <div className="mt-16">
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-border-light dark:bg-border-dark"></div>
            <div className="space-y-12 md:space-y-0">
              {steps.map((step, index) => (
                <div key={index} className={`relative md:grid md:grid-cols-2 md:gap-x-16 items-center ${index > 0 ? 'mt-12' : ''}`}>
                  <div className={step.align === 'right' ? 'md:text-right' : 'md:col-start-2'}>
                    <Card className="inline-block bg-card-light dark:bg-card-dark p-6 border-border-light dark:border-border-dark">
                      <div className="flex items-center gap-4">
                        {step.align === 'left' && (
                          <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary">
                            <step.icon className="h-6 w-6" />
                          </div>
                        )}
                        <h3 className="text-lg font-semibold">{step.step}. {step.title}</h3>
                        {step.align === 'right' && (
                          <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary">
                            <step.icon className="h-6 w-6" />
                          </div>
                        )}
                      </div>
                      <p className="mt-2 text-base text-muted-light dark:text-muted-dark">
                        {step.description}
                      </p>
                    </Card>
                  </div>
                  <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-background-light dark:ring-background-dark"></div>
                  <div className="h-12 md:hidden"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}