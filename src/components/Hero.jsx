import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Coins,
  Play,
  Trophy,
} from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-20 lg:px-10">
      {/* Background */}
      <div className="absolute left-1/2 top-20 h-[400px] w-[400px] -translate-x-1/2 rounded-2xl bg-violet-600/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center lg:text-left"
        >
          <span className="inline-flex rounded-2xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            🚀 AI-Powered Gamified Learning
          </span>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight leading-tight sm:text-6xl lg:text-7xl">
            Learn.
            <br />
            Play.
            <br />
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              Grow.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 leading-relaxed sm:text-lg lg:mx-0">
            FTG transforms education into an exciting journey through
            AI-powered learning, IQ games, leaderboards, rewards,
            challenges, and competitions.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <button className="flex items-center justify-center gap-2 rounded-2xl bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500">
              Join FTG
              <ArrowRight size={18} />
            </button>

            <button className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 px-6 py-3 transition hover:border-white/30">
              <Play size={18} />
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-4 text-center lg:text-left">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                AI
              </h3>
              <p className="text-xs text-slate-500 sm:text-sm">
                Powered Learning
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                IQ
              </h3>
              <p className="text-xs text-slate-500 sm:text-sm">
                Challenges
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                24/7
              </h3>
              <p className="text-xs text-slate-500 sm:text-sm">
                Growth
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative flex justify-center"
        >
          {/* Floating Card 1 */}
          <div className="absolute left-0 top-10 hidden rounded-2xl border border-violet-500/20 bg-slate-900/80 p-4 backdrop-blur lg:block">
            <div className="flex items-center gap-3">
              <Trophy className="text-yellow-400" />
              <div>
                <p className="text-xs text-slate-500">
                  Leaderboard
                </p>
                <h4 className="font-semibold">
                  Rank #12
                </h4>
              </div>
            </div>
          </div>

          {/* Floating Card 2 */}
          <div className="absolute right-0 top-28 hidden rounded-2xl border border-cyan-500/20 bg-slate-900/80 p-4 backdrop-blur lg:block">
            <div className="flex items-center gap-3">
              <Coins className="text-yellow-500" />
              <div>
                <p className="text-xs text-slate-500">
                  Rewards
                </p>
                <h4 className="font-semibold">
                  1,250 Coins
                </h4>
              </div>
            </div>
          </div>

          {/* PHONE MOCKUP */}
          <div className="w-full max-w-[340px] rounded-[36px] border border-white/10 bg-slate-900 p-4 shadow-2xl shadow-violet-900/20">
            <div className="rounded-[28px] bg-gradient-to-b from-slate-800 to-slate-900 p-5">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-semibold">
                  FTG Dashboard
                </h3>

                <Brain className="text-violet-400" />
              </div>

              <div className="rounded-2xl bg-violet-500/15 p-4">
                <p className="text-sm text-slate-400 leading-relaxed">
                  Daily Progress
                </p>

                <h2 className="mt-2 text-4xl font-extrabold tracking-tight">
                  87%
                </h2>
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-xl bg-slate-800 p-4">
                  🧠 AI Quiz Completed
                </div>

                <div className="rounded-xl bg-slate-800 p-4">
                  🏆 Weekly Tournament
                </div>

                <div className="rounded-xl bg-slate-800 p-4">
                  🎯 Daily Challenge
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;