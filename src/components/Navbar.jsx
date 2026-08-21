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
            <Link
              href="/"
              className="px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Home
            </Link>

            <Link
              href="/ideas"
              className="px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Ideas
            </Link>

            <Link
              href="/add-ideas"
              className="px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Add Idea
            </Link>

            <Link
              href="/my-ideas"
              className="px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              My Ideas
            </Link>

            <Link
              href="/my-interactions"
              className="px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Interactions
            </Link>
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
                  type="button"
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
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center border border-slate-300 text-lg text-slate-800 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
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

              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="border-b border-slate-100 py-3.5 text-sm font-medium text-slate-700 transition hover:text-red-700"
              >
                Home
              </Link>

              <Link
                href="/ideas"
                onClick={() => setMobileOpen(false)}
                className="border-b border-slate-100 py-3.5 text-sm font-medium text-slate-700 transition hover:text-red-700"
              >
                Ideas
              </Link>

              <Link
                href="/add-ideas"
                onClick={() => setMobileOpen(false)}
                className="border-b border-slate-100 py-3.5 text-sm font-medium text-slate-700 transition hover:text-red-700"
              >
                Add Idea
              </Link>

              <Link
                href="/my-ideas"
                onClick={() => setMobileOpen(false)}
                className="border-b border-slate-100 py-3.5 text-sm font-medium text-slate-700 transition hover:text-red-700"
              >
                My Ideas
              </Link>

              <Link
                href="/my-interactions"
                onClick={() => setMobileOpen(false)}
                className="border-b border-slate-100 py-3.5 text-sm font-medium text-slate-700 transition hover:text-red-700"
              >
                My Interactions
              </Link>

              {/* Profile - Only when logged in */}
              {user && (
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-slate-100 py-3.5 text-sm font-medium text-slate-700 transition hover:text-red-700"
                >
                  Profile
                </Link>
              )}

              {/* Login/Register - Only when logged out */}
              {!user && (
                <div className="mt-5 flex gap-3">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-slate-800 transition hover:bg-slate-50"
                  >
                    Log in
                  </Link>

                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 bg-red-700 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-red-800"
                  >
                    Get started
                  </Link>
                </div>
              )}

              {/* Logout - Only when logged in */}
              {user && (
                <button
                  type="button"
                  className="mt-5 w-full border border-red-200 px-4 py-2.5 text-sm font-medium text-red-700 transition hover:bg-red-50"
                >
                  Log out
                </button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}