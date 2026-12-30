"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  children?: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
};

/**
 * Обёртка для плавного появления блока при прокрутке.
 * Повторяет поведение .reveal + IntersectionObserver из исходной HTML-версии.
 */
export default function Reveal({
  children,
  as,
  className = "",
  style,
}: RevealProps) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = visible ? `reveal on ${className}` : `reveal ${className}`;

  return (
    <Tag ref={ref} className={cls.trim()} style={style}>
      {children}
    </Tag>
  );
}
