import { useEffect, useRef, useState } from "react";

type Counter = { label: string; value: number };

const counters: Counter[] = [
  { label: "Members", value: 1200 },
  { label: "Active Ministries", value: 18 },
  { label: "Volunteers", value: 420 },
];

const useCountUp = (target: number, triggerRef: React.RefObject<HTMLDivElement>) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = triggerRef.current;
    if (!node) return;

    const observer: IntersectionObserver | null = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const duration = 1200;
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          setCount(Math.floor(t * target));
          if (t < 1) requestAnimationFrame(step);
          else setCount(target);
        };
        requestAnimationFrame(step);
        if (observer) observer.disconnect();
      }
    });

    observer.observe(node);
    return () => observer && observer.disconnect();
  }, [target, triggerRef]);

  return count;
};

const AnimatedCounters = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="py-12">
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {counters.map((c) => (
          <CounterItem key={c.label} counter={c} triggerRef={containerRef} />
        ))}
      </div>
    </div>
  );
};

const CounterItem = ({ counter, triggerRef }: { counter: Counter; triggerRef: React.RefObject<HTMLDivElement> }) => {
  const value = useCountUp(counter.value, triggerRef);
  return (
    <div className="bg-background/60 glass-card rounded-xl p-6 hover:scale-105 transition-transform">
      <p className="font-display text-3xl font-bold text-primary">{value}</p>
      <p className="text-sm text-muted-foreground mt-2">{counter.label}</p>
    </div>
  );
};

export default AnimatedCounters;
