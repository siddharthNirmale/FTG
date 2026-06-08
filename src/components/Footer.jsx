import {
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
} from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-16 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500">
                <GraduationCap size={24} />
              </div>

              <div>
                <h3 className="text-xl font-extrabold tracking-tight">FTG</h3>
                <p className="text-sm text-slate-500">
                  Fun To Grow
                </p>
              </div>
            </div>

            <p className="mt-5 text-slate-400 leading-relaxed">
              Transforming education through AI, gamification,
              competition, and rewards.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-4 font-semibold">
              Product
            </h4>

            <ul className="space-y-3 text-slate-400 leading-relaxed">
              <li>
                <a href="#features" className="hover:text-white">
                  Features
                </a>
              </li>

              <li>
                <a href="#how-it-works" className="hover:text-white">
                  How It Works
                </a>
              </li>

              <li>
                <a href="#faq" className="hover:text-white">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="mb-4 font-semibold">
              Solutions
            </h4>

            <ul className="space-y-3 text-slate-400 leading-relaxed">
              <li>
                <a href="#students" className="hover:text-white">
                  Students
                </a>
              </li>

              <li>
                <a href="#students" className="hover:text-white">
                  Schools
                </a>
              </li>

              <li>
                <a href="#students" className="hover:text-white">
                  Colleges
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold">
              Contact
            </h4>

            <div className="space-y-4 text-slate-400 leading-relaxed">
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>hello@ftg.ai</span>
              </div>

              <div className="flex gap-4 pt-2">
                <a
                  href="#"
                  className="rounded-xl border border-white/10 p-2 transition hover:border-violet-500"
                >
                  <Instagram size={18} />
                </a>

                <a
                  href="#"
                  className="rounded-xl border border-white/10 p-2 transition hover:border-violet-500"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href="#"
                  className="rounded-xl border border-white/10 p-2 transition hover:border-violet-500"
                >
                  <Twitter size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-500 md:flex-row">
          <p>
            © 2026 FTG. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;