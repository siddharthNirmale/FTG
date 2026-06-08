import { GraduationCap, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { name: "About", href: "#about" },
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Students", href: "#students" },
  { name: "FAQ", href: "#faq" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${scrolled
          ? "border-b border-white/10 bg-[#030712]/80 backdrop-blur-xl"
          : "bg-transparent"
          }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500">
              <GraduationCap size={22} />
            </div>

            <div>
              <h2 className="font-extrabold tracking-tight text-white">
                FTG
              </h2>

              <p className="text-xs text-slate-500">
                Fun To Grow
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-slate-400 leading-relaxed transition hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <button className="rounded-2xl bg-violet-600 px-5 py-2.5 text-sm font-medium transition hover:bg-violet-500">
              Join FTG
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(true)}
            className="lg:hidden"
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-300 lg:hidden ${menuOpen
          ? "visible opacity-100"
          : "invisible opacity-0"
          }`}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        {/* Menu */}
        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm border-l border-white/10 bg-[#030712] p-6 transition-transform duration-300 ${menuOpen
            ? "translate-x-0"
            : "translate-x-full"
            }`}
        >
          <div className="mb-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500">
                <GraduationCap size={20} />
              </div>

              <div>
                <h2 className="font-extrabold tracking-tight">
                  FTG
                </h2>

                <p className="text-xs text-slate-500">
                  Fun To Grow
                </p>
              </div>
            </div>

            <button
              onClick={() => setMenuOpen(false)}
            >
              <X size={28} />
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-lg text-slate-300 transition hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <button className="mt-10 w-full rounded-2xl bg-violet-600 py-3 font-medium transition hover:bg-violet-500">
            Join FTG
          </button>
        </div>
      </div>
    </>
  );
}

export default Navbar;