import { motion } from "framer-motion";
import { ArrowRight, Rocket } from "lucide-react";

function CTA() {
  return (
    <section className="px-6 py-24 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[32px] border border-violet-500/20 bg-gradient-to-br from-violet-600/20 via-slate-900 to-cyan-500/20 px-8 py-16 text-center lg:px-16"
        >
          {/* Glow Effects */}
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-2xl bg-violet-500/20 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-2xl bg-cyan-500/20 blur-3xl" />

          <div className="relative z-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/20">
              <Rocket
                size={32}
                className="text-violet-400"
              />
            </div>

            <h2 className="mt-8 text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
              Ready To Transform
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                {" "}
                Learning?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 leading-relaxed">
              Join the next generation of students, schools, and colleges
              embracing interactive, rewarding, and AI-powered growth.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 px-8 py-4 font-semibold transition hover:bg-violet-500 sm:w-auto">
                Join FTG
                <ArrowRight size={18} />
              </button>

              <button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 px-8 py-4 font-semibold transition hover:border-white/30 sm:w-auto">
                Partner With FTG
              </button>
            </div>

            {/* Small Stats */}
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              <div>
                <h3 className="text-3xl font-extrabold tracking-tight text-violet-400">
                  AI
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Powered Learning
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold tracking-tight text-cyan-400">
                  IQ
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Based Challenges
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold tracking-tight text-violet-400">
                  24/7
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Growth Opportunities
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CTA;