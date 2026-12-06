"use client";

// Vengeance UI Animated Button
// https://www.vengenceui.com/components/my-animated-button

import { motion, useReducedMotion } from "framer-motion";

type AnimatedButtonProps = {
  children?: React.ReactNode;
  className?: string;
  href?: string;
  as?: "a" | "button";
};

/**
 * AnimatedButton
 * Theme-aware press used for the email link. `as="a"` renders an anchor.
 */
const AnimatedButton = ({
  children = "Browse Components",
  className = "",
  href,
  as = "button",
}: AnimatedButtonProps) => {
  const reduce = useReducedMotion();
  const motionProps = {
    whileHover: reduce ? undefined : { scale: 1.01 },
    whileTap: reduce ? undefined : { scale: 0.97 },
    transition: {
      type: "spring" as const,
      stiffness: 500,
      damping: 30,
      mass: 0.5,
    },
    // Set a CSS variable `--shine` that we override for dark mode via Tailwind.
    className: [
      "group inline-flex items-center justify-center px-6 py-2 rounded-none relative overflow-hidden bg-[var(--accent)] text-[var(--accent-ink)] font-medium",
      "[--shine:rgba(255,255,255,.72)]",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  };
  const inner = (
    <>
      {/* Text with shine mask */}
      <motion.span
        className="tracking-wide font-light flex items-center justify-center h-full w-full relative z-10"
        style={{
          WebkitMaskImage:
            "linear-gradient(-75deg, white calc(var(--mask-x) + 20%), rgba(255,255,255,0.55) calc(var(--mask-x) + 30%), white calc(var(--mask-x) + 100%))",
          maskImage:
            "linear-gradient(-75deg, white calc(var(--mask-x) + 20%), rgba(255,255,255,0.55) calc(var(--mask-x) + 30%), white calc(var(--mask-x) + 100%))",
        }}
        initial={{ "--mask-x": "100%" }}
        animate={{ "--mask-x": reduce ? "100%" : "-100%" }}
        transition={{
          repeat: reduce ? 0 : Infinity,
          duration: reduce ? 0 : 1.8,
          ease: "linear",
          repeatDelay: reduce ? 0 : 3.4,
        }}
      >
        {children}
      </motion.span>

      {/* Border shine effect uses the --shine variable so it adapts to theme */}
      <motion.span
        className="block absolute inset-0 rounded-none p-px"
        style={{
          background:
            "linear-gradient(-75deg, transparent 30%, var(--shine) 50%, transparent 70%)",
          backgroundSize: "200% 100%",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
        }}
        initial={{ backgroundPosition: "100% 0", opacity: 0 }}
        animate={
          reduce
            ? { backgroundPosition: "100% 0", opacity: 0 }
            : { backgroundPosition: ["100% 0", "0% 0"], opacity: [0, 1, 0] }
        }
        transition={{
          duration: reduce ? 0 : 1.8,
          repeat: reduce ? 0 : Infinity,
          ease: "linear",
          repeatDelay: reduce ? 0 : 3.4,
        }}
      />
    </>
  );

  if (as === "a") {
    return (
      <motion.a href={href} {...motionProps}>
        {inner}
      </motion.a>
    );
  }

  return <motion.button {...motionProps}>{inner}</motion.button>;
};

export default AnimatedButton;
