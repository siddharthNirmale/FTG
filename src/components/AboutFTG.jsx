import { motion } from "framer-motion";
import { Sparkles, Target } from "lucide-react";

function AboutFTG() {
  return (
    <section
      id="about"
      className="relative px-6 py-24 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="rounded-2xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            About FTG
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
            The Future of Learning is
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              {" "}
              Interactive
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-400 leading-relaxed">
            FTG (Fun To Grow) is a next-generation gamified edutainment
            platform that combines AI-powered learning, IQ-based games,
            challenges, rewards, and leaderboards into one engaging
            ecosystem.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-8 backdrop-blur lg:col-span-1"
          >
            <h3 className="text-2xl font-extrabold tracking-tight">
              What Makes FTG Special?
            </h3>

            <p className="mt-4 leading-relaxed text-slate-400 leading-relaxed">
              Instead of separating education and entertainment, FTG
              combines them. Students can learn new concepts, solve
              challenges, compete with peers, earn rewards, and track
              their growth in a fun and motivating environment.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-transparent p-8"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/20">
              <Sparkles className="text-violet-400" />
            </div>

            <h3 className="text-2xl font-extrabold tracking-tight">
              Vision
            </h3>

            <p className="mt-4 text-slate-400 leading-relaxed">
              To become the world's most engaging platform for student
              growth by combining technology, education, and
              gamification.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-transparent p-8"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/20">
              <Target className="text-cyan-400" />
            </div>

            <h3 className="text-2xl font-extrabold tracking-tight">
              Mission
            </h3>

            <p className="mt-4 text-slate-400 leading-relaxed">
              To make learning interactive, rewarding, and enjoyable
              for every student through innovation, competition,
              and continuous growth.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutFTG;