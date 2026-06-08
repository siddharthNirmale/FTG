import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What is FTG?",
    answer:
      "FTG (Fun To Grow) is a gamified edutainment platform that combines AI-powered learning, IQ games, challenges, rewards, and leaderboards into one engaging ecosystem.",
  },
  {
    question: "Who can use FTG?",
    answer:
      "FTG is designed primarily for students who want to improve their skills through interactive learning experiences, competitions, and rewards.",
  },
  {
    question: "How does FTG make learning fun?",
    answer:
      "Students can learn through AI-powered quizzes, participate in IQ challenges, compete on leaderboards, earn rewards, and track their progress in a game-like environment.",
  },
  {
    question: "Can schools and colleges partner with FTG?",
    answer:
      "Yes. Institutions can organize competitions, improve student engagement, promote AI literacy, and monitor participation through FTG.",
  },
  {
    question: "Does FTG offer rewards and achievements?",
    answer:
      "Absolutely. Students can earn coins, badges, achievements, rankings, and recognition by actively participating in learning activities and challenges.",
  },
  {
    question: "Is FTG mobile friendly?",
    answer:
      "Yes. FTG is designed to provide a seamless experience across mobile devices, tablets, and desktops.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="px-6 py-24 lg:px-20"
    >
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-2xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
            Got Questions?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400 leading-relaxed">
            Everything you need to know about FTG and how it helps
            students, schools, and colleges grow.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="mt-16 space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.05,
              }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-xl backdrop-blur"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <span className="pr-4 font-medium">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition-transform duration-300 ${activeIndex === index
                    ? "rotate-180"
                    : ""
                    }`}
                />
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0,
                    }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                  >
                    <div className="border-t border-white/10 px-6 py-5 text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;