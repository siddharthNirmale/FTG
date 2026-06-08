import { motion } from "framer-motion";
import {
  Coins,
  Gamepad2,
  GraduationCap,
  TrendingUp,
} from "lucide-react";

const steps = [
  {
    icon: GraduationCap,
    title: "Learn",
    description:
      "Explore AI-powered learning modules, quizzes, and educational content.",
  },
  {
    icon: Gamepad2,
    title: "Play",
    description:
      "Participate in IQ games, challenges, and interactive learning experiences.",
  },
  {
    icon: Coins,
    title: "Earn",
    description:
      "Collect rewards, achievements, badges, and coins for your progress.",
  },
  {
    icon: TrendingUp,
    title: "Grow",
    description:
      "Track improvement, climb leaderboards, and unlock new opportunities.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="px-6 py-24 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-2xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            How It Works
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
            A Simple Journey To
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              {" "}
              Student Growth
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400 leading-relaxed">
            FTG transforms learning into an engaging cycle of
            knowledge, challenges, rewards, and continuous growth.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-20">
          {/* Desktop Line */}
          <div className="absolute left-0 top-16 hidden h-[2px] w-full bg-gradient-to-r from-violet-500 via-cyan-500 to-violet-500 lg:block" />

          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.15,
                    duration: 0.5,
                  }}
                  className="relative"
                >
                  {/* Number */}
                  <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/20 bg-slate-950">
                    <span className="text-lg font-extrabold tracking-tight text-violet-400">
                      {index + 1}
                    </span>
                  </div>

                  {/* Card */}
                  <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-8 text-center backdrop-blur">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">
                      <Icon
                        size={28}
                        className="text-violet-400"
                      />
                    </div>

                    <h3 className="mt-6 text-2xl font-semibold">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-slate-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-violet-500/10 to-cyan-500/10 p-8 text-center"
        >
          <h3 className="text-2xl font-extrabold tracking-tight">
            Every Action Leads To Growth
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400 leading-relaxed">
            Learn new skills, challenge yourself, earn rewards,
            and continuously improve through an engaging ecosystem
            designed for students.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default HowItWorks;