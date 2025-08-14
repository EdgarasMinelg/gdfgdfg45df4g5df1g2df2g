import { cn } from "@/lib/utils";

export interface TestimonialAuthor {
  name: string;
  role: string;
}

interface TestimonialCardProps {
  author: TestimonialAuthor;
  text: string;
  className?: string;
}

export function TestimonialCard({ 
  author,
  text,
  className 
}: TestimonialCardProps) {
  return (
    <div className={cn(
      "flex w-[320px] shrink-0 flex-col gap-3 rounded-xl bg-muted/50 p-6",
      "hover:bg-muted/80 transition-colors duration-200",
      className
    )}>
      <p className="text-base text-white leading-relaxed">"{text}"</p>
      <div className="flex items-center gap-2">
        <div>
          <p className="text-base font-medium leading-none text-white">{author.name}</p>
          <p className="text-sm text-white mt-1">{author.role}</p>
        </div>
      </div>
    </div>
  );
}