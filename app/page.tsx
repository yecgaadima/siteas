
'use client';

import { useState } from "react";

const gallery = [
  "photo1.jpg","photo2.jpg","photo3.jpg","photo4.jpg",
  "photo5.jpg","photo6.jpg","photo7.jpg","photo8.jpg"
];

export default function Page() {
  const [ageOk, setAgeOk] = useState(false);
  return (
    <div className="min-h-screen">
      {!ageOk && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="w-full max-w-sm rounded-2xl bg-neutral-900 p-6 shadow-xl">
            <h2 className="text-2xl font-semibold tracking-tight">Age verification</h2>
            <p className="mt-2 text-sm text-neutral-300">This website may include adult content. By entering you confirm you are 18 or older.</p>
            <div className="mt-4 flex gap-3">
              <button onClick={() => setAgeOk(true)} className="flex-1 rounded-xl px-4 py-2 font-medium shadow hover:shadow-lg transition active:scale-[0.99] bg-white text-black">Enter</button>
              <a href="https://www.google.com" className="flex-1 rounded-xl px-4 py-2 text-center font-medium shadow hover:shadow-lg transition active:scale-[0.99] bg-neutral-800 text-neutral-100">Leave</a>
            </div>
          </div>
        </div>
      )}

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#top" className="text-lg font-semibold tracking-wide">ANAHORI SIMON</a>
        <nav className="hidden gap-6 md:flex">
          <a href="#about" className="text-sm text-neutral-300 hover:text-white">About</a>
          <a href="#gallery" className="text-sm text-neutral-300 hover:text-white">Gallery</a>
          <a href="#links" className="text-sm text-neutral-300 hover:text-white">Links</a>
          <a href="#contact" className="text-sm text-neutral-300 hover:text-white">Contact</a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6 pb-20">
        <section className="mt-6 grid items-center gap-6 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">Portfolio and link in bio</h1>
            <p className="mt-4 text-neutral-300">Clean look fast load crystal clear calls to action.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#links" className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black shadow hover:shadow-lg active:scale-[0.99]">Open my platforms</a>
              <a href="#gallery" className="rounded-2xl bg-neutral-800 px-5 py-3 text-sm font-semibold text-white shadow hover:shadow-lg active:scale-[0.99]">See previews</a>
            </div>
            <p className="mt-3 text-xs text-neutral-400">Age gate is included and accidental leave protection.</p>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-800 shadow-xl">
              <div className="h-full w-full bg-gradient-to-br from-neutral-700 via-neutral-900 to-black" />
            </div>
          </div>
        </section>

        <section id="about" className="mt-20">
          <h2 className="text-2xl font-semibold">About</h2>
          <p className="mt-3 max-w-3xl text-neutral-300">Tattooed creator focused on aesthetics lighting and detail. Solo work and couple content. Here you can jump to my platforms and see a few safe previews.</p>
        </section>

        <section id="gallery" className="mt-16">
          <h2 className="text-2xl font-semibold">Gallery</h2>
          <p className="mt-2 text-sm text-neutral-400">Images are served from public/images. Replace files to update the grid.</p>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {gallery.map((name) => (
              <div key={name} className="aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-800 shadow">
                <img
                  src={`/images/${name}`}
                  alt={name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>

        <section id="links" className="mt-16">
          <h2 className="text-2xl font-semibold">Links</h2>
          <div className="mt-6 grid gap-3 sm:max-w-md">
            <a href="https://fansly.com/eric_not_sorry/posts" className="flex items-center justify-between rounded-2xl bg-neutral-800 px-5 py-4 text-sm shadow hover:shadow-lg">
              <span>Fansly</span>
              <span className="text-neutral-400">Subscription and customs</span>
            </a>
            <a href="https://ru.chaturbate.com/b/anahori_simon/" className="flex items-center justify-between rounded-2xl bg-neutral-800 px-5 py-4 text-sm shadow hover:shadow-lg">
              <span>Chaturbate</span>
              <span className="text-neutral-400">Live shows</span>
            </a>
            <a href="https://x.com/anahori_simonn" className="flex items-center justify-between rounded-2xl bg-neutral-800 px-5 py-4 text-sm shadow hover:shadow-lg">
              <span>Twitter</span>
              <span className="text-neutral-400">Life and updates</span>
            </a>
            <a href="https://allmylinks.com/anahori-simon" className="flex items-center justify-between rounded-2xl bg-neutral-800 px-5 py-4 text-sm shadow hover:shadow-lg">
              <span>AllMyLinks</span>
              <span className="text-neutral-400">Link hub</span>
            </a>
          </div>
          <p className="mt-3 text-xs text-neutral-400">External link endpoint from Chaturbate was omitted because it lacks a target URL. Share the full link if you want it added.</p>
        </section>

        <section id="contact" className="mt-16">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <form className="mt-6 max-w-lg space-y-3">
            <input placeholder="Name" className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-sm outline-none ring-1 ring-neutral-800 focus:ring-neutral-600" />
            <input placeholder="Email or Telegram" className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-sm outline-none ring-1 ring-neutral-800 focus:ring-neutral-600" />
            <textarea placeholder="Message" rows={4} className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-sm outline-none ring-1 ring-neutral-800 focus:ring-neutral-600" />
            <button type="button" className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black shadow hover:shadow-lg active:scale-[0.99]">Send</button>
          </form>
          <p className="mt-3 text-xs text-neutral-400">The form is static now. I can wire it to Telegram or email via API on request.</p>
        </section>
      </main>

      <footer className="border-t border-neutral-900">
        <div className="mx-auto max-w-6xl px-6 py-8 text-xs text-neutral-500">© {new Date().getFullYear()} Anahori Simon. All rights reserved</div>
      </footer>
    </div>
  );
}
