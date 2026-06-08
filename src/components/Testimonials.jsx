import { motion } from "framer-motion";
import {
  Quote,
  Trophy,
  Brain,
  GraduationCap,
} from "lucide-react";

const testimonials = [
  {
    icon: Trophy,
    name: "Competitive Students",
    role: "Leaderboards & Challenges",
    quote:
      "Compete with peers, climb rankings, and turn learning into an exciting journey of achievement.",
  },
  {
    icon: Brain,
    name: "Problem Solvers",
    role: "IQ Games & Learning",
    quote:
      "Sharpen logical thinking, critical reasoning, and decision-making through interactive challenges.",
  },
  {
    icon: GraduationCap,
    name: "Growth Focused Learners",
    role: "AI Powered Education",
    quote:
      "Build skills consistently through personalized learning experiences and measurable progress.",
  },
];

function Testimonials() {
  return (
    <section className="px-6 py-24 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-2xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            Student Success
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
            Designed For Every Type Of
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              {" "}
              Learner
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400 leading-relaxed">
            FTG combines education, competition, rewards, and AI
            to create an experience students genuinely enjoy.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -8,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-8 backdrop-blur"
              >
                <div className="absolute right-6 top-6 text-violet-500/20">
                  <Quote size={40} />
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">
                  <Icon
                    size={28}
                    className="text-violet-400"
                  />
                </div>

                <p className="mt-6 leading-relaxed text-slate-300">
                  "{item.quote}"
                </p>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <h4 className="font-semibold">
                    {item.name}
                  </h4>

                  <p className="mt-1 text-sm text-slate-500">
                    {item.role}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-cyan-500/10 p-8 text-center"
        >
          <h3 className="text-2xl font-extrabold tracking-tight">
            Learning Becomes Meaningful When It Feels Rewarding
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400 leading-relaxed">
            FTG helps students stay engaged, build skills, and
            achieve measurable growth through gamified learning.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;