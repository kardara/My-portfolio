import React from "react";

const SectionHeading: React.FC<{ title: string; children?: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-12 grid gap-x-12 gap-y-5 sm:mb-16 lg:grid-cols-12 lg:items-end">
    <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] lg:col-span-7">{title}</h2>
    {children && <p className="max-w-lg text-lg text-muted lg:col-span-5">{children}</p>}
  </div>
);

export default SectionHeading;
