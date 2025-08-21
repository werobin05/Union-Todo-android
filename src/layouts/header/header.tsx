import { useState } from "react";
import { SideBar } from "../sidebar/sidebar";
import { AnimatePresence } from "motion/react";

export function Header() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  function toggleOpenSideBar() {
    setIsOpen(!isOpen);
  }

  return (
    <>
      <header className="bg-primary w-full h-24 flex items-center justify-center flex-row">
        <nav className="flex flex-row items-center pt-4">
          <span className="uppercase text-secondary text-3xl drop-shadow-secondary-show">
            union todo
          </span>

          <button
            onClick={toggleOpenSideBar}
            className="
                absolute right-2 
                p-1 rounded-xl transition-all
                active:bg-slate-600
                focus-visible:bg-slate-600
            ">
            <svg width="45" height="45" viewBox="0 0 51 51" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_4_3513)">
                    <path d="M8.5 12.75H42.5" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M8.5 25.5H42.5" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M8.5 38.25H42.5" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
                <defs>
                    <clipPath id="clip0_4_3513">
                        <rect width="51" height="51" fill="white"/>
                    </clipPath>
                </defs>
            </svg>

            </button>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && <SideBar onClose={toggleOpenSideBar}/>}
      </AnimatePresence>
    </>
  );
}
