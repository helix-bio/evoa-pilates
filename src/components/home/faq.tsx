"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { homeFaqs, type FaqItem } from "@/lib/faqs";
import { SparkText } from "@/components/ui/spark-text";
import { wipeProps } from "@/components/ui/reveal";

export type { FaqItem };

/* The homepage uses it as is. Other pages (Classes) pass their own heading and questions and get the same design. */
export function Faq({
  heading = "Have questions?",
  items = homeFaqs,
  defaultOpenId = "02",
  plain = false,
}: {
  heading?: string;
  items?: FaqItem[];
  defaultOpenId?: string | null;
  /** a quieter heading for inner pages: no wipe and no gold full stop, smaller, so it does not repeat the page title's recipe */
  plain?: boolean;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      data-header-theme="light"
      className="py-20 sm:py-24 md:py-28 lg:py-36 bg-mint text-neutral-900 w-full overflow-hidden relative"
    >
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 xl:px-24 relative z-10">
        {/* Top-Left Heading with Smooth Entrance */}
        <div className={plain ? "mb-8 sm:mb-12 pt-2 pr-6" : "mb-14 sm:mb-20 md:mb-24 pt-2 pr-6"}>
          {plain ? (
            <h2 className="font-title text-[34px] sm:text-[44px] md:text-[52px] font-normal text-ink tracking-[-0.01em] leading-[1.1]">{heading}</h2>
          ) : (
            <motion.h2
              {...wipeProps}
              className="font-display text-[44px] sm:text-[60px] md:text-[78px] lg:text-[92px] text-neutral-900 tracking-normal leading-[1.05] pr-4 inline-block transform-gpu"
            >
              <SparkText iDots={false}>{heading}</SparkText>
            </motion.h2>
          )}
        </div>

        {/* Full-Width Minimalist Accordion List with Staggered Entrance */}
        <div className="w-full border-t border-black/15 divide-y divide-black/15">
          {items.map((faq, index) => {
            const isOpen = openId === faq.id;

            return (
              <motion.div
                key={faq.id}
                initial={plain ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.75,
                  delay: 0.08 + index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="w-full"
              >
                {/* The whole row is clickable; the question is the real button (inside its heading) for keyboards and screen
                    readers. The answer is always in the page, only folded away, so search and answer engines can read it. */}
                <div
                  onClick={() => toggleItem(faq.id)}
                  className="w-full py-7 sm:py-8 md:py-10 grid grid-cols-12 gap-4 items-start text-left cursor-pointer group"
                >
                  {/* Far-Left Number: 01, 02... */}
                  <div className="col-span-2 sm:col-span-1 md:col-span-1">
                    <span className="font-sans text-[13px] sm:text-[14px] md:text-[15px] font-medium text-ink/60 tracking-widest select-none block pt-1.5 sm:pt-2">
                      {faq.number}
                    </span>
                  </div>

                  {/* Small gutter so the question lines up under the heading rhythm */}
                  <div className="hidden md:block md:col-span-1 lg:col-span-2" />

                  {/* Question and Expandable Answer */}
                  <div className="col-span-9 sm:col-span-10 md:col-span-9 lg:col-span-8 pr-4 sm:pr-8">
                    <h3 className="font-title text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-normal tracking-normal text-ink leading-[1.2] transition-colors group-hover:text-black">
                      <button type="button" aria-expanded={isOpen} aria-controls={`faq-${faq.id}`} className="w-full text-left cursor-pointer">
                        {faq.question}
                      </button>
                    </h3>

                    <motion.div
                      id={`faq-${faq.id}`}
                      inert={!isOpen}
                      initial={false}
                      animate={isOpen ? "open" : "closed"}
                      variants={{
                        open: {
                          height: "auto",
                          opacity: 1,
                          transition: { height: { duration: 0.32, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 0.2, delay: 0.06 } },
                        },
                        closed: {
                          height: 0,
                          opacity: 0,
                          transition: { height: { duration: 0.2, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 0.1 } },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <p className="font-sans font-normal text-[15px] sm:text-[16px] md:text-[17px] leading-[1.7] text-ink/85 pt-4 pb-1 max-w-2xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  </div>

                  {/* Far-right arrow: points down when closed, flips to point up when open */}
                  <div className="col-span-1 flex justify-end select-none pt-1 sm:pt-1.5">
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 380, damping: 22 }}
                      className={`inline-flex transition-colors duration-300 ${isOpen ? "text-spark" : "text-ink"}`}
                    >
                      <ChevronDown className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.4} />
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
