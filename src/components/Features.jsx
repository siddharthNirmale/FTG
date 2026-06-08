import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  Brain,
  Coins,
  Gamepad2,
  Trophy,
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Learning",
    description:
      "Personalized learning modules and quizzes tailored to every student.",
  },
  {
    icon: Brain,
    title: "IQ Challenges",
    description:
      "Improve logical thinking and problem-solving through brain-training activities.",
  },
  {
    icon: Gamepad2,
    title: "Interactive Games",
    description:
      "Learn while playing through engaging educational game experiences.",
  },
  {
    icon: Trophy,
    title: "Leaderboards",
    description:
      "Compete with friends and students across schools and colleges.",
  },
  {
    icon: Coins,
    title: "Rewards System",
    description:
      "Earn achievements, badges, coins, and unlock exciting rewards.",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description:
      "Monitor growth, performance, achievements, and learning milestones.",
  },
];

function Features() {
  return (
    <section
      id="features"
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
            Core Features
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
            Everything Students Need
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              {" "}
              To Grow
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400 leading-relaxed">
            FTG combines AI, gaming, competition, rewards, and
            performance tracking into one unified platform.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.5,
                }}
                whileHover={{
                  y: -8,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-8 backdrop-blur"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-violet-500/0 to-cyan-500/0 opacity-0 transition duration-500 group-hover:opacity-100 group-hover:from-violet-500/10 group-hover:to-cyan-500/10" />

                <div className="relative">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">
                    <Icon
                      size={28}
                      className="text-violet-400"
                    />
                  </div>

                  <h3 className="text-xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-relaxed text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Highlight */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-cyan-500/10 p-8 text-center"
        >
          <h3 className="text-2xl font-extrabold tracking-tight">
            Learn. Play. Earn. Repeat.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400 leading-relaxed">
            Every feature inside FTG is designed to make learning
            engaging, competitive, and rewarding for students.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Features;