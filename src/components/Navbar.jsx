"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar({ user }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between">

          {/* =========================
              LOGO
          ========================== */}

          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center bg-red-700 text-sm font-bold text-white">
              I
            </div>

            <span className="text-[21px] font-bold tracking-[-0.04em] text-slate-950">
              IdeaVault
            </span>
          </Link>


          {/* =========================
              DESKTOP NAVIGATION
          ========================== */}

          <nav className="hidden items-center gap-1 md:flex">

            <NavLink href="/">
              Home
            </NavLink>

            <NavLink href="/ideas">
              Ideas
            </NavLink>

            {/* Show these before login too */}
            <NavLink href="/add-idea">
              Add Idea
            </NavLink>

            <NavLink href="/my-ideas">
              My Ideas
            </NavLink>

            <NavLink href="/my-interactions">
              Interactions
            </NavLink>

          </nav>


          {/* =========================
              RIGHT SIDE
          ========================== */}

          <div className="hidden items-center gap-6 md:flex">

            {!user ? (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
                >
                  Log in
                </Link>

                <Link
                  href="/register"
                  className="bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800"
                >
                  Get started
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/profile"
                  className="flex items-center gap-3"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-xs font-semibold text-red-700">
                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>

                  <span className="text-sm font-medium text-slate-700">
                    {user.name || "Profile"}
                  </span>
                </Link>

                <button
                  className="text-sm font-medium text-slate-500 transition hover:text-red-700"
                >
                  Log out
                </button>
              </>
            )}

          </div>


          {/* =========================
              MOBILE BUTTON
          ========================== */}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center border border-slate-300 text-lg text-slate-800 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? "×" : "☰"}
          </button>

        </div>


        {/* =========================
            MOBILE MENU
        ========================== */}

        {mobileOpen && (
          <div className="border-t border-slate-200 py-5 md:hidden">

            <nav className="flex flex-col">

              <MobileLink
                href="/"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </MobileLink>

              <MobileLink
                href="/ideas"
                onClick={() => setMobileOpen(false)}
              >
                Ideas
              </MobileLink>

              {/* Show all navigation before login too */}

              <MobileLink
                href="/add-idea"
                onClick={() => setMobileOpen(false)}
              >
                Add Idea
              </MobileLink>

              <MobileLink
                href="/my-ideas"
                onClick={() => setMobileOpen(false)}
              >
                My Ideas
              </MobileLink>

              <MobileLink
                href="/my-interactions"
                onClick={() => setMobileOpen(false)}
              >
                My Interactions
              </MobileLink>


              {user && (
                <MobileLink
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                >
                  Profile
                </MobileLink>
              )}


              {!user && (
                <div className="mt-5 flex gap-3">

                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-slate-800"
                  >
                    Log in
                  </Link>

                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 bg-red-700 px-4 py-2.5 text-center text-sm font-semibold text-white"
                  >
                    Get started
                  </Link>

                </div>
              )}

            </nav>

          </div>
        )}

      </div>
    </header>
  );
}


/* =========================
   DESKTOP NAV ITEM
========================== */

function NavLink({ href, children }) {
  return (
    <Link
      href={href}
      className="group relative px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-950"
    >
      {children}

      <span className="absolute bottom-0 left-3 right-3 h-px origin-left scale-x-0 bg-red-700 transition-transform duration-200 group-hover:scale-x-100" />
    </Link>
  );
}


/* =========================
   MOBILE NAV ITEM
========================== */

function MobileLink({ href, children, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="border-b border-slate-100 py-3.5 text-sm font-medium text-slate-700 transition hover:text-red-700"
    >
      {children}
    </Link>
  );
}