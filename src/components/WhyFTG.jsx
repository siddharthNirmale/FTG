import { motion } from "framer-motion";
import { BookOpen, Gamepad2, Trophy, Zap } from "lucide-react";

function WhyFTG() {
  const problems = [
    {
      icon: BookOpen,
      title: "Passive Learning",
      description:
        "Traditional learning often feels one-sided and difficult to stay engaged with.",
    },
    {
      icon: Gamepad2,
      title: "Entertainment Gap",
      description:
        "Students spend hours on games and entertainment while educational content struggles to hold attention.",
    },
  ];

  const solutions = [
    {
      icon: Zap,
      title: "Interactive Learning",
      description:
        "AI-powered quizzes, challenges, and activities make learning engaging.",
    },
    {
      icon: Trophy,
      title: "Rewards & Competition",
      description:
        "Leaderboards, achievements, and rewards motivate students to grow.",
    },
  ];

  return (
    <section className="px-6 py-24 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="rounded-2xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            Why FTG Exists
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
            Learning Should Feel Like
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              {" "}
              Progress
            </span>
            , Not A Chore
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400 leading-relaxed">
            FTG was created to bridge the gap between education and
            engagement by combining learning, gaming, competition,
            and rewards into a single experience.
          </p>
        </motion.div>

        {/* Comparison */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Traditional */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-red-500/20 bg-red-500/5 p-8"
          >
            <h3 className="mb-8 text-2xl font-extrabold tracking-tight text-red-300">
              Traditional Learning
            </h3>

            <div className="space-y-6">
              {problems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h4 className="font-semibold">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* FTG */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-violet-500/20 bg-violet-500/5 p-8"
          >
            <h3 className="mb-8 text-2xl font-extrabold tracking-tight text-violet-300">
              The FTG Approach
            </h3>

            <div className="space-y-6">
              {solutions.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h4 className="font-semibold">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-8 text-center"
        >
          <h3 className="text-2xl font-extrabold tracking-tight">
            Students already love games.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400 leading-relaxed">
            FTG uses that same excitement, competition, and reward
            system to make learning more engaging, enjoyable, and
            effective.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default WhyFTG;