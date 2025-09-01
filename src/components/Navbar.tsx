"use client";

import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const [navH, setNavH] = useState(0);
  const navRef = useRef<HTMLElement | null>(null);

  // Show after slight scroll; hide only when back at very top
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 40);
    onScroll(); // initialize (in case load mid-scroll)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Measure navbar height for spacer
  useEffect(() => {
    const measure = () => {
      if (navRef.current) setNavH(navRef.current.offsetHeight || 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <>
      {/* Fixed nav so it doesn't create a gap when hidden */}
      <nav
        ref={navRef as any}
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          // fade + slide
          visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none",
          // styling when visible
          visible ? "bg-black/90 backdrop-blur shadow-sm" : "bg-transparent",
        ].join(" ")}
      >
        <div className="max-w-screen-xl mx-auto p-4 flex md:flex-wrap items-center justify-between">
          <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img
              src="/home/NavLogo.png"
              className="h-10                                                                                                                                                  "
              alt="Logo"
            />
            <span className="self-center text-2xl font-semibold text-white whitespace-nowrap">
              OLGC YA
            </span>
          </a>

          <div className="text-white md:w-auto " id="navbar-default">
            <ul className="!bg-black/90 !bg-transparent backdrop-blur shadow-sm font-medium flex text-white flex-col md:p-0 mt-4 bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 ">
              <li>
                <a href="#" className="block py-2 px-3 text-white bg-blue-700 rounded-sm md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500" aria-current="page">Home</a>
              </li>
              <li>
                <a href="#" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">About</a>
              </li>
              <li>
                <a href="#" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Services</a>
              </li>
              <li>
                <a href="#" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Pricing</a>
              </li>
              <li>
                <a href="#" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Contact</a>
              </li>
            </ul>
          </div>

        </div>
      </nav>

      {/* Spacer only when visible to avoid content jump under fixed nav */}
      <div style={{ height: visible ? navH : 0 }} />
    </>
  );
}
