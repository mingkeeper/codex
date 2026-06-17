"use client";

import { CalendarCheck, Menu, PawPrint, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { href: "#services", label: "服务" },
  { href: "#pricing", label: "价目" },
  { href: "#process", label: "流程" },
  { href: "#booking", label: "预约" },
  { href: "#store", label: "到店" }
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isOpen);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-20 border-b border-[#e7d9ca]/85 bg-[#fff8ef]/90 backdrop-blur-[18px]">
      <nav
        className="mx-auto flex min-h-[72px] max-w-[1180px] items-center justify-between gap-6 px-4 md:px-5"
        aria-label="主导航"
      >
        <a
          className="inline-flex min-w-0 items-center gap-3 font-extrabold"
          href="#top"
          aria-label="毛球研究所 Pet Spa 首页"
          onClick={() => setIsOpen(false)}
        >
          <span className="grid size-[42px] flex-none place-items-center rounded-lg bg-[#2d8c7e] text-[#fffaf4] shadow-[0_10px_24px_rgba(45,140,126,0.2)]">
            <PawPrint size={24} strokeWidth={2.3} aria-hidden="true" />
          </span>
          <span className="grid min-w-0 leading-[1.18]">
            毛球研究所
            <span className="hidden text-xs font-bold text-[#66716e] sm:block">
              Pet Spa & Grooming
            </span>
          </span>
        </a>

        <button
          className="grid size-11 place-items-center rounded-lg border border-[#e7d9ca] bg-[#fffaf4] text-[#26302f] min-[981px]:hidden"
          type="button"
          aria-label={isOpen ? "关闭导航" : "打开导航"}
          aria-expanded={isOpen}
          aria-controls="navLinks"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? (
            <X size={22} strokeWidth={2.2} aria-hidden="true" />
          ) : (
            <Menu size={22} strokeWidth={2.2} aria-hidden="true" />
          )}
        </button>

        <div
          className={`${
            isOpen ? "grid" : "hidden"
          } fixed inset-x-3.5 top-[72px] gap-0.5 rounded-lg border border-[#e7d9ca] bg-[#fffaf4] p-2.5 shadow-[0_18px_50px_rgba(55,44,34,0.12)] min-[981px]:static min-[981px]:flex min-[981px]:items-center min-[981px]:gap-1 min-[981px]:border-0 min-[981px]:bg-transparent min-[981px]:p-0 min-[981px]:shadow-none`}
          id="navLinks"
        >
          {links.map((link) => (
            <a
              key={link.href}
              className="rounded-lg px-3 py-3.5 text-sm font-bold text-[#40504c] outline-none hover:bg-white focus-visible:bg-white min-[981px]:py-2.5"
              href={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          className="hidden items-center gap-2 rounded-lg bg-[#26302f] px-3.5 py-2.5 text-sm font-extrabold text-white outline-none hover:bg-[#121918] focus-visible:bg-[#121918] min-[981px]:inline-flex"
          href="#booking"
        >
          <CalendarCheck size={17} strokeWidth={2.2} aria-hidden="true" />
          立即预约
        </a>
      </nav>
    </header>
  );
}
