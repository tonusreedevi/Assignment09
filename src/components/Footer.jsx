import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Main Footer */}

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}

          <div className="lg:col-span-1">

            <Link
              href="/"
              className="text-2xl font-bold tracking-tight"
            >
              Idea<span className="text-red-500">Vault</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-6 text-slate-400">
              A platform for sharing ideas, discovering
              possibilities, and connecting people who want
              to build something meaningful.
            </p>

          </div>


          {/* Platform */}

          <div>

            <h3 className="text-sm font-semibold">
              Platform
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <FooterLink href="/ideas">
                Ideas
              </FooterLink>

              <FooterLink href="/categories">
                Categories
              </FooterLink>

              <FooterLink href="/trending">
                Trending
              </FooterLink>

              <FooterLink href="/about">
                About
              </FooterLink>

            </div>

          </div>


          {/* Community */}

          <div>

            <h3 className="text-sm font-semibold">
              Community
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <FooterLink href="/add-idea">
                Share an Idea
              </FooterLink>

              <FooterLink href="/my-ideas">
                My Ideas
              </FooterLink>

              <FooterLink href="/my-interactions">
                My Interactions
              </FooterLink>

              <FooterLink href="/faq">
                FAQ
              </FooterLink>

            </div>

          </div>


          {/* Contact */}

          <div>

            <h3 className="text-sm font-semibold">
              Get in touch
            </h3>

            <p className="mt-5 text-sm leading-6 text-slate-400">
              Have a question or an interesting idea?
              We'd love to hear from you.
            </p>

            <a
              href="mailto:hello@ideavault.com"
              className="mt-4 inline-block text-sm font-medium text-white transition hover:text-red-400"
            >
              hello@ideavault.com
            </a>

            {/* Social */}

            <div className="mt-6 flex gap-4">

              <a
                href="#"
                className="text-sm text-slate-400 transition hover:text-white"
              >
                LinkedIn
              </a>

              <a
                href="#"
                className="text-sm text-slate-400 transition hover:text-white"
              >
                X
              </a>

              <a
                href="#"
                className="text-sm text-slate-400 transition hover:text-white"
              >
                GitHub
              </a>

            </div>

          </div>

        </div>


        {/* Bottom */}

        <div className="flex flex-col gap-4 border-t border-slate-800 py-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} IdeaVault. All rights reserved.
          </p>

          <div className="flex gap-6">

            <Link
              href="/privacy"
              className="transition hover:text-white"
            >
              Privacy
            </Link>

            <Link
              href="/terms"
              className="transition hover:text-white"
            >
              Terms
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}


function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="text-sm text-slate-400 transition hover:text-white"
    >
      {children}
    </Link>
  );
}