'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ParallaxProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function Parallax({ children, speed = 0.5, className = '', style }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.to(element, {
        yPercent: -100 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, element);

    return () => ctx.revert();
  }, [speed]);

  return <div ref={ref} className={className} style={style}>{children}</div>;
}

interface PinProps {
  children: React.ReactNode;
  pinSpacing?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function Pin({ children, pinSpacing = true, className = '', style }: PinProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: element,
        start: 'top top',
        end: '+=500',
        pin: true,
        pinSpacing,
        anticipatePin: 1,
      });
    }, element);

    return () => ctx.revert();
  }, [pinSpacing]);

  return <div ref={ref} className={className} style={style}>{children}</div>;
}

interface RevealProps {
  children: React.ReactNode;
  trigger?: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  className?: string;
  style?: React.CSSProperties;
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
}

export function GSAPReveal({
  children,
  trigger,
  start = 'top 80%',
  end = 'bottom 20%',
  scrub = false,
  className = '',
  style,
  from = { opacity: 0, y: 50 },
  to = { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const triggerElement = trigger ? document.querySelector(trigger) : triggerRef.current || element;
    if (!element || !triggerElement) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(element, from, {
        ...to,
        scrollTrigger: {
          trigger: triggerElement,
          start,
          end,
          scrub,
          toggleActions: scrub ? undefined : 'play none none reverse',
        },
      });
    }, element);

    return () => ctx.revert();
  }, [trigger, start, end, scrub, from, to]);

  return (
    <div ref={trigger ? triggerRef : ref} className={className} style={style}>
      {children}
    </div>
  );
}

interface TextScrambleProps {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
}

export function TextScramble({ text, className = '', delay = 0, speed = 30 }: TextScrambleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayText, setDisplayText] = React.useState('');
  const chars = '!<>-_\\/[]{}—=+*^?#________';

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reset',
        },
      });

      let iteration = 0;
      const targetText = text;

      timeline.to(element, {
        duration: 0,
        delay,
        onStart: () => {
          const interval = setInterval(() => {
            if (iteration >= targetText.length) {
              clearInterval(interval);
              return;
            }
            element.textContent = targetText.slice(0, iteration + 1);
            iteration++;
          }, speed);
        },
      });
    }, element);

    return () => ctx.revert();
  }, [text, delay, speed]);

  return <span ref={ref} className={className}>{displayText}</span>;
}

import React from 'react';