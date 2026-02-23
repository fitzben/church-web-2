"use client";

import Preloader from "./Preloader";
import SearchPopup from "./SearchPopup";
import Offcanvas from "./Offcanvas";
import MobileMenu from "./MobileMenu";
import Header from "./Header";
import TemplateScripts from "./TemplateScripts";

export default function TemplateLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Preloader />
      <SearchPopup />
      <div className="overlay"></div>
      <div className="side-overlay"></div>
      <div id="toast-container"></div>
      <div className="back-to-top-wrapper">
        <button id="back_to_top" type="button" className="back-to-top-btn">
          <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 6L6 1L1 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <div className="cursor"></div>
      <span className="dot"></span>
      <Offcanvas />
      <MobileMenu />
      <Header />
      {children}
      <TemplateScripts />
    </>
  );
}
