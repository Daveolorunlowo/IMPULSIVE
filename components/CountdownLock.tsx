import React from 'react';

export default function CountdownLock() {
  return (
    <main className="fixed inset-0 z-[99999] flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black p-[clamp(1rem,5vw,3rem)] text-center text-white">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 z-[1] h-full w-full object-cover grayscale brightness-50"
      >
        <source src="/Hero-new-video.mp4" type="video/mp4" />
      </video>

      <div className="fixed inset-0 z-[2] bg-[radial-gradient(circle_at_center,rgba(128,0,0,0.4)_0%,rgba(0,0,0,0.95)_80%,#000000_100%)]" />

      <div className="relative z-[20] flex w-full max-w-[800px] flex-col items-center">
        <img
          src="/images/impulsive-logo-new-removebg-preview.png"
          alt="IMPULSIVE Logo"
          className="mb-10 w-[clamp(100px,15vw,150px)] max-w-[80vw] object-contain"
        />

        <h1 className="mb-6 font-syne text-[clamp(1.4rem,7vw,5rem)] font-extrabold uppercase leading-tight tracking-wide text-white">
          Site is temporarily closed
        </h1>

        <div className="mb-8 h-[2px] w-20 bg-[#800000]" />

        <p className="max-w-2xl px-2 text-[clamp(0.9rem,2vw,1.25rem)] leading-relaxed text-white/65">
          We&apos;re temporarily closed while we prepare what&apos;s next. Please check back soon.
        </p>
      </div>
    </main>
  );
}
