import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description: string;
}

export function HealthcareSectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-3xl text-center"
    >
      {eyebrow ? (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.38em] text-cyan-300/90">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-4xl font-bold tracking-[-0.03em] md:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-muted-foreground md:text-lg">
        {description}
      </p>
    </motion.div>
  );
}
