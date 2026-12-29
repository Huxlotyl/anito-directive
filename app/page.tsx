
import Image from "next/image";

export default function Home() {
  return (
    <main className="relative h-screen overflow-hidden bg-[#080E20] text-[#E5E5F0]">

      {/* BACKGROUND ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_50%,rgba(70,77,139,0.16),transparent_55%)]" />

        <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_center,transparent_0%,#080E20_100%)]" />

        <div className="absolute -top-40 left-1/4 h-[600px] w-[600px] rounded-full border border-[#A9A9D4]/10" />

        <div className="absolute -top-24 left-[28%] h-[480px] w-[480px] rounded-full border border-[#A9A9D4]/10" />

        {/* Subtle grain texture */}
        <div className="absolute inset-0 opacity-[0.1] bg-[radial-gradient(#D5D5E8_0.6px,transparent_0.6px)] [background-size:4px_4px]" />

      </div>

      {/* HEADER */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 lg:px-14">

        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0">
            <Image
              src="/images/anito_logo.svg"
              alt="ANITO Directive Logo"
              fill
              priority
              className="object-contain"
            />
          </div>

          <div>
            <p className="text-sm font-semibold tracking-[0.18em]">
              THE ANITO DIRECTIVE
            </p>
            <p className="mt-1 text-[11px] tracking-[0.28em] text-[#929CB9]">
              For Omnevante Intelligence
            </p>
          </div>
        </div>

      </header>

      {/* MAIN CONTENT */}
      <section className="relative z-10 grid min-h-[calc(100vh-104px)] w-full max-w-[1500px] mx-auto grid-cols-1 items-center gap-8 px-8 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:px-20 lg:translate-y-[-5%]">
        {/* LEFT: HAND ARTWORK */}
        <div className="relative flex min-h-[420px] items-center justify-center lg:min-h-[680px]">

          {/* Decorative circles */}
          <div className="pointer-events-none absolute h-[440px] w-[440px] rounded-full border border-[#A9A9D4]/10 md:h-[560px] md:w-[560px]" />

          <div className="pointer-events-none absolute h-[360px] w-[360px] rounded-full border border-dashed border-[#A9A9D4]/10 md:h-[470px] md:w-[470px]" />

          {/* Hand image */}
          <div className="relative h-[300px] w-full max-w-[480px] md:h-[600px] overflow-hidden">

            <Image
              src="/images/auth_hand.png"
              alt="ANITO observing hand illustration"
              fill
              priority
              className="object-contain invert scale-150 object-[center_35% translate-y-[30%]"
              sizes="(max-width: 1024px) 90vw, 50vw"
            />

          </div>
        </div>

        {/* RIGHT: AUTHENTICATION */}
        <div className="mx-auto w-full max-w-[440px] py-5 lg:mx-0 lg:ml-0 lg:-translate-x-2">

          <div className="mb-10">
            {/* <p className="mb-4 text-[10px] tracking-[0.3em] text-[#A9A9D4]">
              ANITO ACCESS PORTAL
            </p> */}

            <h1 className="font-serif text-3xl font-normal tracking-wide text-[#E5E5F0] md:text-4xl">
              ANITO ACCESS PORTAL
            </h1>
          </div>

          {/* LOGIN FORM */}
          <div className="space-y-6">

            <div>
              <label
                htmlFor="personnel-id"
                className="mb-3 block text-[10px] tracking-[0.2em] text-[#B8B9D8]"
              >
                PERSONNEL IDENTIFICATION
              </label>

              <input
                id="personnel-id"
                type="text"
                placeholder="Enter your personnel ID"
                className="h-12 w-full border border-[#687397]/40 bg-[#111B32]/70 px-4 text-sm text-[#E5E5F0] outline-none transition-all placeholder:text-[#697590] focus:border-[#A9A9D4] focus:bg-[#16223C]"
              />
            </div>

            <div>
              <label
                htmlFor="access-credentials"
                className="mb-3 block text-[10px] tracking-[0.2em] text-[#B8B9D8]"
              >
                ACCESS CREDENTIALS
              </label>

              <input
                id="access-credentials"
                type="password"
                placeholder="Enter your password"
                className="h-12 w-full border border-[#687397]/40 bg-[#111B32]/70 px-4 text-sm text-[#E5E5F0] outline-none transition-all placeholder:text-[#697590] focus:border-[#A9A9D4] focus:bg-[#16223C]"
              />
            </div>

            <button
              type="button"
              className="group flex h-12 w-full items-center justify-center gap-3 bg-[#B8B9D8] text-[10px] font-semibold tracking-[0.24em] text-[#10172B] transition-all hover:bg-[#D5D5E8]"
            >
              AUTHENTICATE
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>

          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#687397]/60 pt-5 text-[9px] tracking-[0.12em] text-[#697590]">
            {/* SECURITY NOTICE */}
            <p className="text-[9px] leading-5 tracking-[0.20em] text-[#A9A9D4]">
              THIS NETWORK IS RESTRICTED TO AUTHORIZED PERSONNEL OF
              THE ANITO DIRECTIVE. UNAUTHORIZED ACCESS IS PROHIBITED.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}
