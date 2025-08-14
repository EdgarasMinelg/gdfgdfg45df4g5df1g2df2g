import { cn } from "@/lib/utils";
import { TestimonialCard, TestimonialAuthor } from "./testimonial-card";

interface TestimonialsSectionProps {
  title: string;
  testimonials: Array<{
    author: TestimonialAuthor;
    text: string;
  }>;
  className?: string;
}

export function TestimonialsSection({ 
  title,
  testimonials,
  className 
}: TestimonialsSectionProps) {
  return (
    <section className={cn(
      "py-12 px-4 relative overflow-hidden",
      className
    )}>
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 glow text-center">
          {title}
        </h2>
        
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <div className="group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)] flex-row [--duration:40s]">
            <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused]">
              {[...Array(4)].map((_, setIndex) => (
                testimonials.map((testimonial, i) => (
                  <TestimonialCard 
                    key={`${setIndex}-${i}`}
                    {...testimonial}
                  />
                ))
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-black sm:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-black sm:block" />
        </div>
      </div>
    </section>
  );
}