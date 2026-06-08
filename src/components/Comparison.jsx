import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisonData = [
  {
    feature: "Learning Experience",
    traditional: "Passive Content",
    ftg: "Interactive Learning",
  },
  {
    feature: "Motivation",
    traditional: "Limited",
    ftg: "Rewards & Achievements",
  },
  {
    feature: "Competition",
    traditional: "Rare",
    ftg: "Leaderboards & Tournaments",
  },
  {
    feature: "Technology",
    traditional: "Static",
    ftg: "AI-Powered",
  },
  {
    feature: "Progress Tracking",
    traditional: "Basic",
    ftg: "Real-Time Analytics",
  },
  {
    feature: "Engagement",
    traditional: "Low",
    ftg: "Gamified Experience",
  },
];

function Comparison() {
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
            Why FTG Is Different
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
            Built For The Next Generation
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400 leading-relaxed">
            Traditional learning platforms focus only on education.
            FTG combines learning, gaming, competition, rewards,
            and AI into one ecosystem.
          </p>
        </motion.div>

        {/* Table */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl backdrop-blur">
          {/* Header Row */}
          <div className="grid grid-cols-3 border-b border-white/10">
            <div className="p-5 font-semibold text-slate-500">
              Feature
            </div>

            <div className="border-l border-white/10 p-5 text-center font-semibold text-red-300">
              Traditional
            </div>

            <div className="border-l border-white/10 p-5 text-center font-semibold text-violet-300">
              FTG
            </div>
          </div>

          {comparisonData.map((item) => (
            <div
              key={item.feature}
              className="grid grid-cols-3 border-b border-white/5 last:border-none"
            >
              <div className="p-5 text-sm font-medium">
                {item.feature}
              </div>

              <div className="flex items-center justify-center gap-2 border-l border-white/10 p-5 text-center text-slate-400 leading-relaxed">
                <X
                  size={18}
                  className="text-red-400"
                />
                <span className="text-sm">
                  {item.traditional}
                </span>
              </div>

              <div className="flex items-center justify-center gap-2 border-l border-white/10 p-5 text-center">
                <Check
                  size={18}
                  className="text-green-400"
                />
                <span className="text-sm text-white">
                  {item.ftg}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Card */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-cyan-500/10 p-8 text-center"
        >
          <h3 className="text-2xl font-extrabold tracking-tight">
            More Than Learning
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400 leading-relaxed">
            FTG turns student growth into an engaging experience
            where every lesson, challenge, and achievement feels
            meaningful.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Comparison;