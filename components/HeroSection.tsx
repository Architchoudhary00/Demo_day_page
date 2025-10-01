'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { NextDemoDay } from '@/lib/api';

interface HeroSectionProps {
  nextDemoDay: NextDemoDay;
}

interface CountdownProps {
  targetDate: string;
}

function CountdownTimer({ targetDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="grid grid-cols-4 gap-4 my-6 text-foreground-light dark:text-foreground-dark">
      <div className="text-center">
        <div className="text-4xl font-bold">{timeLeft.days}</div>
        <div className="text-sm uppercase tracking-wide text-muted-light dark:text-muted-dark">Days</div>
      </div>
      <div className="text-center">
        <div className="text-4xl font-bold">{timeLeft.hours}</div>
        <div className="text-sm uppercase tracking-wide text-muted-light dark:text-muted-dark">Hours</div>
      </div>
      <div className="text-center">
        <div className="text-4xl font-bold">{timeLeft.minutes}</div>
        <div className="text-sm uppercase tracking-wide text-muted-light dark:text-muted-dark">Minutes</div>
      </div>
      <div className="text-center">
        <div className="text-4xl font-bold">{timeLeft.seconds}</div>
        <div className="text-sm uppercase tracking-wide text-muted-light dark:text-muted-dark">Seconds</div>
      </div>
    </div>
  );
}

export function HeroSection({ nextDemoDay }: HeroSectionProps) {
  return (
    <section className="py-20 sm:py-28 text-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
          <span className="block">SkillCaptain Demo Day</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-muted-light dark:text-muted-dark">
          Where our learners showcase their best projects to mentors and peers.
        </p>
        <div className="mt-10 max-w-3xl mx-auto">
          <Card className="p-6 sm:p-8 bg-card-light dark:bg-card-dark border-border-light dark:border-border-dark">
            <h3 className="text-lg font-semibold text-primary">Next Demo Day: {nextDemoDay.date}</h3>
            <CountdownTimer targetDate={nextDemoDay.timestamp} />
            <div className="grid grid-cols-1 gap-4">
              <Button 
                size="lg" 
                className="w-full"
              >
                Register as Student
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}