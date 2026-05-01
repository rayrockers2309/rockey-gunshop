"use client";

import { motion, AnimatePresence } from "framer-motion";
import { GripHorizontal, Moon, RefreshCcw, Sun } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

const Skiper4 = () => {
  const [scale, setScale] = useState(0);
  const [gap, setGap] = useState(0);
  const [flexDirection, setFlexDirection] = useState("row");

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5">
      <motion.div
        className="relative flex items-center justify-center gap-1"
        animate={{
          gap: gap ? `${gap}px` : "4px",
          scale: scale ? `${scale / 20}` : "1",
        }}
        style={{
          flexDirection: flexDirection === "column" ? "column" : "row",
        }}
        transition={{ duration: 0.35 }}
      >
        <motion.div layout>
          <ThemeToggleButton2 className={cn("size-12 p-2")} />
        </motion.div>
      </motion.div>

      {/* options */}
      <Options
        scale={scale}
        setScale={setScale}
        gap={gap}
        setGap={setGap}
        setFlexDirection={setFlexDirection}
      />
    </div>
  );
};

export { Skiper4 };

type OptionsProps = {
  scale: number;
  setScale: (value: number) => void;
  gap: number;
  setGap: (value: number) => void;
  setFlexDirection: (value: string) => void;
};

const Options = ({
  scale,
  setScale,
  gap,
  setGap,
  setFlexDirection,
}: OptionsProps) => {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <motion.div
      className="top-30 border-foreground/10 bg-muted2 absolute right-1/2 flex w-[245px] translate-x-1/2 flex-col gap-3 rounded-3xl border p-3 backdrop-blur-sm lg:right-4 lg:translate-x-0"
      drag={isDragging}
      dragMomentum={false}
    >
      <div className="flex items-center justify-between">
        <span
          onPointerDown={() => setIsDragging(true)}
          onPointerUp={() => setIsDragging(false)}
          className="size-4 cursor-grab active:cursor-grabbing"
        >
          <GripHorizontal className="size-4 opacity-50" />
        </span>

        <p
          onClick={() => {
            setScale(0);
            setGap(0);
            setFlexDirection("row");
          }}
          className="hover:bg-foreground/10 group flex cursor-pointer items-center justify-center gap-2 rounded-lg px-2 py-1 text-sm opacity-50"
        >
          Options
          <span className="group-active:-rotate-360 rotate-0 cursor-pointer transition-all duration-300 group-hover:rotate-90">
            <RefreshCcw className="size-4 opacity-50" />
          </span>{" "}
        </p>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center justify-between py-1">
          <p className="text-sm opacity-50">Scale </p>
          <input
            type="range"
            min={0}
            max={100}
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            aria-label="Scale adjustment slider"
            className="bg-muted [&::-webkit-slider-runnable-track]:to-background [&::-webkit-slider-thumb]:bg-muted-foreground h-1.5 w-[150px] cursor-pointer appearance-none overflow-clip rounded-lg [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-moz-range-track]:bg-gradient-to-r [&::-moz-range-track]:from-blue-500 [&::-moz-range-track]:to-[#4F4F4E] [&::-moz-range-track]:bg-no-repeat [&::-webkit-slider-runnable-track]:bg-gradient-to-r [&::-webkit-slider-runnable-track]:from-blue-500 [&::-webkit-slider-runnable-track]:bg-no-repeat [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full"
            data-progress={scale}
          />
          <div className="flex items-center justify-between py-1">
            <p className="text-sm opacity-50">Gap </p>
            <input
              type="range"
              min={0}
              max={100}
              value={gap}
              onChange={(e) => setGap(Number(e.target.value))}
              aria-label="Gap adjustment slider"
              className="bg-muted [&::-webkit-slider-runnable-track]:to-background [&::-webkit-slider-thumb]:bg-muted-foreground h-1.5 w-[150px] cursor-pointer appearance-none overflow-clip rounded-lg [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-moz-range-track]:bg-gradient-to-r [&::-moz-range-track]:from-blue-500 [&::-moz-range-track]:to-[#4F4F4E] [&::-moz-range-track]:bg-no-repeat [&::-webkit-slider-runnable-track]:bg-gradient-to-r [&::-webkit-slider-runnable-track]:from-blue-500 [&::-webkit-slider-runnable-track]:bg-no-repeat [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full"
              data-progress={gap}
            />
          </div>
        </div>

        <div className="mt-1 flex items-center justify-between py-1">
          <p className="text-sm opacity-50">Flex </p>
          <div className="flex items-center justify-end gap-2">
            <button
              className="cursor-pointer text-sm opacity-50 hover:opacity-100"
              onClick={() => setFlexDirection("column")}
            >
              coloumn
            </button>
            <button
              className="cursor-pointer text-sm opacity-50 hover:opacity-100"
              onClick={() => setFlexDirection("row")}
            >
              Row
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};


//..................................................... //
export const ThemeToggleButton2 = ({
  className = "",
}: {
  className?: string;
}) => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        className={cn(
          "relative flex size-10 items-center justify-center rounded-full border border-orange-300 bg-orange-50 dark:border-yellow-700 dark:bg-yellow-900",
          "transition-all duration-300 ease-out hover:bg-orange-100 hover:shadow-md hover:scale-105 dark:hover:bg-yellow-800",
          "active:scale-95 active:transition-transform active:duration-100",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:focus-visible:ring-yellow-400",
          className,
        )}
        disabled
        aria-label="Theme toggle"
      >
        <Sun className="size-4 text-orange-600 dark:text-yellow-400" />
      </button>
    );
  }

  const isDark = theme === "dark";

  const createLightweightRipple = () => {
    if (!buttonRef.current) return;

    const button = buttonRef.current;
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const size = Math.min(window.innerWidth, window.innerHeight) * 1.5;
    
    const ripple = document.createElement('div');
    ripple.className = 'lightweight-ripple';
    ripple.style.cssText = `
      position: fixed;
      left: ${centerX - size / 2}px;
      top: ${centerY - size / 2}px;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transform: scale(0);
      opacity: 0.15;
    `;
    
    if (isDark) {
      // Switching to light mode - orange ripple
      ripple.style.background = `radial-gradient(circle, rgba(249, 115, 22, 0.3) 0%, transparent 70%)`;
    } else {
      // Switching to dark mode - yellow ripple
      ripple.style.background = `radial-gradient(circle, rgba(234, 179, 8, 0.3) 0%, transparent 70%)`;
    }
    
    document.body.appendChild(ripple);
    
    requestAnimationFrame(() => {
      ripple.style.transform = 'scale(1)';
      ripple.style.opacity = '0';
    });
    
    setTimeout(() => {
      if (document.body.contains(ripple)) {
        document.body.removeChild(ripple);
      }
    }, 650);
  };

  const toggleTheme = () => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    createLightweightRipple();
    
    document.body.classList.add('theme-transitioning');
    
    setTimeout(() => {
      setTheme(isDark ? "light" : "dark");
    }, 100);
    
    setTimeout(() => {
      setIsTransitioning(false);
      document.body.classList.remove('theme-transitioning');
    }, 700);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "theme-toggle-button relative flex size-10 items-center justify-center rounded-full border overflow-hidden",
        "border-orange-300 bg-orange-50 dark:border-yellow-700 dark:bg-yellow-900",
        "transition-all duration-300 ease-out hover:bg-orange-100 hover:shadow-md hover:scale-105 dark:hover:bg-yellow-800",
        "active:scale-95 active:transition-transform active:duration-100",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:focus-visible:ring-yellow-400",
        "disabled:pointer-events-none disabled:opacity-50",
        isTransitioning && "scale-110 shadow-lg ring-2 ring-orange-500/30 dark:ring-yellow-400/30",
        className,
      )}
      onClick={toggleTheme}
      disabled={isTransitioning}
    >
      {/* Ripple effect */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ scale: 0, opacity: 0.4 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 0.6, 
              ease: "easeOut"
            }}
            className={cn(
              "absolute inset-0 rounded-full",
              isDark ? "bg-orange-400/40" : "bg-yellow-400/40"
            )}
          />
        )}
      </AnimatePresence>

      {/* Sun icon */}
      <motion.div
        initial={false}
        animate={{
          scale: isDark ? 0 : 1,
          rotate: isDark ? -90 : 0,
        }}
        transition={{ 
          duration: 0.25,
          ease: "easeOut"
        }}
        className="absolute"
      >
        <Sun className="size-4 text-orange-600 dark:text-orange-500" />
      </motion.div>

      {/* Moon icon */}
      <motion.div
        initial={false}
        animate={{
          scale: isDark ? 1 : 0,
          rotate: isDark ? 0 : 90,
        }}
        transition={{ 
          duration: 0.25,
          ease: "easeOut"
        }}
        className="absolute"
      >
        <Moon className="size-4 text-yellow-400 dark:text-yellow-300" />
      </motion.div>

      {/* Hover effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.1 }}
        transition={{ duration: 0.2 }}
        style={{
          background: isDark 
            ? 'linear-gradient(135deg, rgba(234, 179, 8, 0.2), rgba(252, 211, 77, 0.1))'
            : 'linear-gradient(135deg, rgba(249, 115, 22, 0.2), rgba(254, 215, 170, 0.1))'
        }}
      />
    </button>
  );
};

