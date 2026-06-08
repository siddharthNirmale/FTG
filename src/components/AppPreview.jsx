import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  Gift,
  LayoutDashboard,
  Trophy,
} from "lucide-react";
import { useState } from "react";

const tabs = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "leaderboard",
    label: "Leaderboard",
    icon: Trophy,
  },
  {
    id: "rewards",
    label: "Rewards",
    icon: Gift,
  },
  {
    id: "challenges",
    label: "Challenges",
    icon: Brain,
  },
];

function AppPreview() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderScreen = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-4">
            <div className="rounded-2xl bg-violet-500/15 p-4">
              <p className="text-sm text-slate-400 leading-relaxed">
                Daily Progress
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
                87%
              </h2>
            </div>

            <div className="rounded-xl bg-slate-800 p-4">
              AI Quiz Completed
            </div>

            <div className="rounded-xl bg-slate-800 p-4">
              Weekly Challenge Active
            </div>
          </div>
        );

      case "leaderboard":
        return (
          <div className="space-y-3">
            <div className="rounded-xl bg-yellow-500/10 p-4">
              🥇 Alex — 2450 XP
            </div>

            <div className="rounded-xl bg-slate-800 p-4">
              🥈 Sarah — 2290 XP
            </div>

            <div className="rounded-xl bg-slate-800 p-4">
              🥉 Rahul — 2140 XP
            </div>
          </div>
        );

      case "rewards":
        return (
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-800 p-4 text-center">
              🏆
              <p className="mt-2 text-sm">
                Champion
              </p>
            </div>

            <div className="rounded-xl bg-slate-800 p-4 text-center">
              🎯
              <p className="mt-2 text-sm">
                Sharpshooter
              </p>
            </div>

            <div className="rounded-xl bg-slate-800 p-4 text-center">
              ⚡
              <p className="mt-2 text-sm">
                Speedster
              </p>
            </div>

            <div className="rounded-xl bg-slate-800 p-4 text-center">
              🧠
              <p className="mt-2 text-sm">
                Genius
              </p>
            </div>
          </div>
        );

      case "challenges":
        return (
          <div className="space-y-4">
            <div className="rounded-xl bg-slate-800 p-4">
              🧠 IQ Challenge
            </div>

            <div className="rounded-xl bg-slate-800 p-4">
              ⚡ Logic Sprint
            </div>

            <div className="rounded-xl bg-slate-800 p-4">
              🎯 Daily Quiz Battle
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="px-6 py-24 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center">
          <span className="rounded-2xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            App Preview
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
            Experience FTG In Action
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400 leading-relaxed">
            Explore a glimpse of the interactive learning
            experience designed for students.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-2xl px-5 py-3 transition ${activeTab === tab.id
                  ? "bg-violet-600 text-white"
                  : "border border-white/10 text-slate-400 leading-relaxed hover:text-white"
                  }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Preview Area */}
        <div className="mt-16 flex justify-center">
          <motion.div
            layout
            className="w-full max-w-sm rounded-[40px] border border-white/10 bg-slate-900 p-4 shadow-2xl shadow-violet-900/20"
          >
            <div className="rounded-[30px] bg-gradient-to-b from-slate-800 to-slate-900 p-5">
              <div className="mb-6 flex justify-between">
                <h3 className="font-semibold">
                  FTG App
                </h3>

                <div className="h-2 w-2 rounded-2xl bg-green-400" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -15,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                >
                  {renderScreen()}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AppPreview;