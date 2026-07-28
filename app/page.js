"use client";

import { signIn, signOut, useSession } from "next-auth/react";

function AuthButton() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;

  if (session) {
    return (
      <div className="auth-user">
        {session.user?.image && (
          <img src={session.user.image} alt={session.user.name || "user"} />
        )}
        <span>{session.user?.name}</span>
        <button className="auth-btn" onClick={() => signOut()}>
          Sign out
        </button>
      </div>
    );
  }

  return (
    <button className="auth-btn" onClick={() => signIn("google")}>
      Sign in with Google
    </button>
  );
}

export default function Home() {
  return (
    <>
      <header>
        <div className="nav">
          <div className="brand">
            <svg className="ring-mark" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="18" stroke="#2B1B12" strokeWidth="1.3" opacity="0.35" />
              <circle cx="20" cy="20" r="12" stroke="#C9A227" strokeWidth="1.6" />
              <circle cx="20" cy="20" r="4.5" fill="#2B1B12" />
            </svg>
            Kafya
          </div>
          <div className="nav-actions">
            <AuthButton />
            <a className="cta-mini" href="#cta">Try it free</a>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="stain s3" aria-hidden="true"></div>
        <div className="stain s1" aria-hidden="true"></div>
        <div className="stain s2" aria-hidden="true"></div>
        <div className="wrap">
          <span className="eyebrow">Built for independent cafés</span>
          <h1>Run your café on <em>knowledge, not guesswork</em></h1>
          <p className="lede">
            Kafya tracks your stock, rings up orders, and shows you today&apos;s numbers
            in one place — instead of splitting your attention between a paper log,
            the till, and memory.
          </p>
          <div className="hero-ctas" id="cta">
            <a className="btn-primary" href="#">Try Kafya free</a>
            <a className="btn-ghost" href="#features">See how it works</a>
          </div>
          <div className="trust">No credit card · Set up in minutes · Works offline</div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Three tools, one job</span>
            <h2>Everything your café needs to run itself</h2>
          </div>
          <div className="grid">
            <div className="card">
              <div className="mark">☕</div>
              <h3>Stock that tracks itself</h3>
              <p>Kafya watches every kilo of beans and every liter of milk in real time, and warns you days before you run out — not minutes.</p>
            </div>
            <div className="card">
              <div className="mark">⚡</div>
              <h3>A register that never stops</h3>
              <p>Ring up an order and print the receipt in seconds. Kafya keeps working even when the internet doesn&apos;t.</p>
            </div>
            <div className="card">
              <div className="mark">📊</div>
              <h3>Today&apos;s numbers, made clear</h3>
              <p>See your best-selling drink and your real rush hours, without opening a single spreadsheet.</p>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="footer-top">
            <div>
              <div className="brand">
                <svg className="ring-mark" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="18" stroke="#FFFDF9" strokeWidth="1.3" opacity="0.3" />
                  <circle cx="20" cy="20" r="12" stroke="#C9A227" strokeWidth="1.6" />
                  <circle cx="20" cy="20" r="4.5" fill="#FFFDF9" />
                </svg>
                Kafya
              </div>
              <p className="brand-line">A management tool built for independent café owners — not big chains.</p>
            </div>
            <div className="footer-cols">
              <div className="footer-col">
                <h4>Product</h4>
                <ul>
                  <li><a href="#features">Features</a></li>
                  <li><a href="#">Pricing</a></li>
                  <li><a href="#">FAQ</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Kafya</h4>
                <ul>
                  <li><a href="#">Our story</a></li>
                  <li><a href="tel:+967775423624">Contact</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Kafya. All rights reserved.</span>
            <span>Built with love in Shabwah</span>
          </div>
        </div>
      </footer>
    </>
  );
}
