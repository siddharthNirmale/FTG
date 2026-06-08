import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Brain,
  Building2,
  GraduationCap,
  Trophy,
  Users,
} from "lucide-react";

const studentBenefits = [
  {
    icon: Brain,
    text: "Improve logical thinking and problem-solving",
  },
  {
    icon: Trophy,
    text: "Participate in challenges and tournaments",
  },
  {
    icon: GraduationCap,
    text: "Learn through engaging experiences",
  },
];

const institutionBenefits = [
  {
    icon: Users,
    text: "Increase student engagement",
  },
  {
    icon: Brain,
    text: "Promote AI literacy and critical thinking",
  },
  {
    icon: BarChart3,
    text: "Track student participation and growth",
  },
];

function StudentsInstitutions() {
  return (
    <section
      id="students"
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
            For Students & Institutions
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
            Built For Everyone In
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              {" "}
              Education
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400 leading-relaxed">
            FTG empowers students to grow while helping schools and
            colleges create engaging, future-ready learning environments.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Students */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-transparent p-8"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/20">
              <GraduationCap className="text-violet-400" size={30} />
            </div>

            <h3 className="mt-6 text-3xl font-extrabold tracking-tight">
              For Students
            </h3>

            <p className="mt-4 text-slate-400 leading-relaxed">
              Turn learning into an exciting journey filled with
              challenges, rewards, achievements, and growth.
            </p>

            <div className="mt-8 space-y-5">
              {studentBenefits.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex gap-4"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                      <Icon size={20} />
                    </div>

                    <p>{item.text}</p>
                  </div>
                );
              })}
            </div>

            <button className="mt-10 flex items-center gap-2 rounded-2xl bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500">
              Join FTG
              <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* Institutions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-transparent p-8"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/20">
              <Building2 className="text-cyan-400" size={30} />
            </div>

            <h3 className="mt-6 text-3xl font-extrabold tracking-tight">
              For Schools & Colleges
            </h3>

            <p className="mt-4 text-slate-400 leading-relaxed">
              Create a modern learning environment with competitions,
              engagement tools, analytics, and AI-powered education.
            </p>

            <div className="mt-8 space-y-5">
              {institutionBenefits.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex gap-4"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10">
                      <Icon size={20} />
                    </div>

                    <p>{item.text}</p>
                  </div>
                );
              })}
            </div>

            <button className="mt-10 flex items-center gap-2 rounded-2xl bg-cyan-600 px-6 py-3 font-medium transition hover:bg-cyan-500">
              Partner With FTG
              <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>

        {/* Extra Highlight */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-8 text-center">
          <h3 className="text-2xl font-extrabold tracking-tight">
            One Platform. Unlimited Growth.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400 leading-relaxed">
            Whether you're a student looking to improve your skills
            or an institution seeking better engagement, FTG provides
            the tools to learn, compete, and grow.
          </p>
        </div>
      </div>
    </section>
  );
}

export default StudentsInstitutions;