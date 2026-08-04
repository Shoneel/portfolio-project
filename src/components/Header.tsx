import type { Dispatch, SetStateAction } from "react";
import { brandName, navigation } from "../content";
import { requestResume } from "../lib/resumeRequest";

const headerBrand = "SHONZI";

type HeaderProps = { activeSection: string; menuOpen: boolean; setMenuOpen: Dispatch<SetStateAction<boolean>> };

export function Header({ activeSection, menuOpen, setMenuOpen }: HeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080808]/82 backdrop-blur-xl">
      <nav aria-label="Primary" className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <a href="#home" onClick={() => setMenuOpen(false)} className="flex items-center gap-3" aria-label={`${brandName}, home`}>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f5d000] text-black" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M13.2 2 4.8 13.1h5.9L9.8 22l9.4-12.3h-6.1L13.2 2Z" />
            </svg>
          </span>
          <span className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-white sm:block">{headerBrand}</span>
        </a>
        <div className="hidden items-center gap-1 xl:flex">
          {navigation.map((item) => <a key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? "page" : undefined} className={`nav-link ${activeSection === item.id ? "nav-link-active" : ""}`}>{item.label}</a>)}
          <a href="#contact" onClick={requestResume} className="ml-3 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#f5d000] hover:text-[#f5d000]">Request resume</a>
        </div>
        <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 xl:hidden">
          <span className="relative h-4 w-5"><span className={`absolute left-0 top-1 h-px w-5 bg-white transition ${menuOpen ? "translate-y-1 rotate-45" : ""}`} /><span className={`absolute bottom-1 left-0 h-px w-5 bg-white transition ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`} /></span>
        </button>
      </nav>
      <div id="mobile-navigation" className={`overflow-hidden bg-[#0c0c0c] transition-[max-height] duration-300 xl:hidden ${menuOpen ? "max-h-[34rem]" : "max-h-0"}`}>
        <div className="grid gap-1 px-5 py-5 sm:px-8">{navigation.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)} className={`rounded-lg px-4 py-3 text-base font-medium ${activeSection === item.id ? "bg-[#f5d000] text-black" : "text-white/70"}`}>{item.label}</a>)}</div>
      </div>
    </header>
  );
}
