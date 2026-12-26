import React from "react";
import { motion } from "framer-motion";
import type { Icon } from "@primer/octicons-react";
import Reveal from "./Reveal";

const SectionHeading: React.FC<{ title: string; icon: Icon; children?: React.ReactNode }> = ({ title, icon: Glyph, children }) => (
  <div className="mb-8 sm:mb-14">
    <motion.h2
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="flex items-center gap-4 overflow-hidden pb-2 text-4xl font-extrabold [font-stretch:115%] sm:gap-5 sm:text-6xl">
      <span className="text-muted" aria-hidden="true">
        <Glyph size={40} className="h-8 w-8 sm:h-10 sm:w-10" />
      </span>
      <motion.span
        className="block"
        variants={{ hidden: { y: "115%" }, show: { y: 0 } }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {title}
      </motion.span>
    </motion.h2>
    {children && (
      <Reveal delay={0.1}>
        <p className="mt-3 max-w-2xl text-lg text-muted">{children}</p>
      </Reveal>
    )}
  </div>
);

export default SectionHeading;
