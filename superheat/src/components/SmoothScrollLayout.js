"use client";

import { useEffect, useRef } from "react";

export default function SmoothScrollLayout({ children }) {
  const containerRef = useRef(null);
  const targetY  = useRef(0);   // 目标滚动值
  const currentY = useRef(0);  // 当前展示的滚动值
  const frameRef = useRef(0);  // requestAnimationFrame id

  useEffect(() => {
    // 根据内容高度，设置 body 的高度
    const updateBodyHeight = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        document.body.style.height = rect.height + "px";
      }
    };

    // 滚动时，只更新目标值
    const onScroll = () => {
      targetY.current = window.scrollY;
    };

    // 动画函数：让 currentY 慢慢追上 targetY
    const animate = () => {
      const diff = targetY.current - currentY.current;
      currentY.current += diff * 0.08; // 0.08 越小越“迟钝”

      if (containerRef.current) {
        containerRef.current.style.transform = `translateY(${-currentY.current}px)`;
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    updateBodyHeight();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", updateBodyHeight);
    frameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateBodyHeight);
      cancelAnimationFrame(frameRef.current);
      document.body.style.height = "";
      if (containerRef.current) {
        containerRef.current.style.transform = "";
      }
    };
  }, []);

  return (
    <div ref={containerRef}>
      {children}
    </div>
  );
}
