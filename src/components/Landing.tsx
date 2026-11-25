import Link from "next/link";

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#0b0b0d] p-3 text-[#f4f3ef] sm:p-4 lg:p-5">
      {/* Main Borderless Matte Dark Canvas Container */}
      <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] w-full flex-col justify-between overflow-hidden rounded-[28px] bg-[#131316] px-5 py-6 sm:px-10 sm:py-8 lg:px-14">
        {/* ==================== INTEGRATED TOP BAR ==================== */}
        <header className="flex items-center justify-between gap-4">
          {/* Brand Logo + Contact Tag */}
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              aria-label="Open Dashboard"
              className="flex flex-col gap-1.5 pr-1 md:hidden"
            >
              <span className="h-0.5 w-5 rounded-full bg-[#f4f3ef]" />
              <span className="h-0.5 w-3.5 rounded-full bg-zinc-400" />
            </Link>

            <Link href="/" className="flex items-center gap-3">
              <span className="inline-block h-7 w-3.5 rounded-r-full bg-[#7c3aed]" />
              <span className="hidden text-xs font-medium text-zinc-400 sm:inline">
                / catalog@bookstore.local
              </span>
            </Link>
          </div>

          {/* Center Dot-Separated Links (Desktop) */}
          <nav className="hidden items-center gap-3 text-xs font-medium text-zinc-300 md:flex">
            <Link href="/dashboard" className="transition hover:text-[#f4f3ef]">
              Catalog
            </Link>
            <span className="text-zinc-600">·</span>
            <Link href="/dashboard" className="transition hover:text-[#f4f3ef]">
              Collections
            </Link>
            <span className="text-zinc-600">·</span>
            <Link href="/dashboard" className="transition hover:text-[#f4f3ef]">
              Authors
            </Link>
          </nav>

          {/* Right Auth Actions */}
          <div className="flex items-center gap-4 sm:gap-5">
            <Link
              href="/login"
              className="text-xs font-semibold text-zinc-300 transition hover:text-[#f4f3ef]"
            >
              Login
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full bg-[#7c3aed] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#6d28d9]"
            >
              Get Started
            </Link>
          </div>
        </header>

        {/* ==================== MAIN HERO CONTENT ==================== */}
        <section className="my-auto grid grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12 lg:gap-8 lg:py-8">
          {/* Left Typography & Actions (5 Cols) */}
          <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
            <p className="text-xs font-medium tracking-wide text-zinc-400 sm:text-sm">
              Literature —{" "}
              <span className="text-zinc-200 underline decoration-[#7c3aed] decoration-2 underline-offset-4">
                Online Library
              </span>
            </p>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#f4f3ef] sm:text-5xl lg:text-[52px]">
              Organise your Books{" "}
              <span className="relative inline-block">
                <span className="relative z-10">the reading log</span>
                <span className="absolute bottom-1 left-0 right-0 h-2.5 rounded-full bg-[#7c3aed]" />
              </span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
              “Digital Shelves Organised
              <br />— Like a Physical Library”
            </p>

            {/* Primary CTA */}
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
              <Link
                href="/dashboard"
                className="rounded-full bg-[#f4f3ef] px-7 py-3.5 text-xs font-bold text-zinc-950 transition hover:bg-white"
              >
                Open Book Dashboard
              </Link>
            </div>

            {/* Stat Footer (Hand-Crafted SVG Spines) */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-8 lg:justify-start">
              {/* Stat 1: 5 Stars — Curated Collections */}
              <div className="flex items-center gap-1 text-left">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 26 26"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="4"
                      width="8"
                      height="18"
                      rx="2"
                      fill="#1e1e26"
                      stroke="#71717a"
                      strokeWidth="1.8"
                    />
                    <rect
                      x="4.5"
                      y="17"
                      width="5"
                      height="3.5"
                      rx="0.8"
                      fill="#f59e0b"
                    />
                    <rect
                      x="13"
                      y="6"
                      width="8"
                      height="16"
                      rx="2"
                      transform="rotate(-8 13 6)"
                      fill="#1e1e26"
                      stroke="#71717a"
                      strokeWidth="1.8"
                    />
                    <rect
                      x="14.5"
                      y="17.5"
                      width="5"
                      height="3"
                      rx="0.8"
                      transform="rotate(-8 13 6)"
                      fill="#7c3aed"
                    />
                  </svg>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#f4f3ef]">5 Stars</p>
                  <p className="text-xs text-zinc-400">
                    Curated{" "}
                    <Link
                      href="/dashboard"
                      className="text-[#f4f3ef] underline decoration-[#71717a] underline-offset-4 hover:decoration-[#f4f3ef]"
                    >
                      Collections
                    </Link>
                  </p>
                </div>
              </div>

              {/* Stat 2: 2M+ — Active Catalog Reads */}
              <div className="flex items-center gap-1 text-left">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 26 26"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      x="4"
                      y="7"
                      width="18"
                      height="6"
                      rx="2"
                      fill="#1e1e26"
                      stroke="#71717a"
                      strokeWidth="1.8"
                    />
                    <rect
                      x="16.5"
                      y="8.5"
                      width="4"
                      height="3"
                      rx="0.8"
                      fill="#10b981"
                    />
                    <rect
                      x="4"
                      y="14.5"
                      width="18"
                      height="6"
                      rx="2"
                      fill="#1e1e26"
                      stroke="#71717a"
                      strokeWidth="1.8"
                    />
                    <rect
                      x="16.5"
                      y="16"
                      width="4"
                      height="3"
                      rx="0.8"
                      fill="#f59e0b"
                    />
                  </svg>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#f4f3ef]">2M+</p>
                  <p className="text-xs text-zinc-400">
                    Active{" "}
                    <Link
                      href="/dashboard"
                      className="text-[#f4f3ef] underline decoration-[#71717a] underline-offset-4 hover:decoration-[#f4f3ef]"
                    >
                      Catalog Reads
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Minimalist 3-Shelf Bookshelf Illustration (7 Cols — Enlarged) */}
          <div className="flex items-center justify-center lg:col-span-7 lg:justify-end">
            <div className="w-full max-w-[480px] xl:max-w-[560px]">
              <svg
                viewBox="12 10 336 370"
                className="h-auto max-h-[56vh] w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Minimalist digital bookshelf illustration"
              >
                {/* Outer Shelf Frame */}
                <rect
                  x="16"
                  y="14"
                  width="328"
                  height="362"
                  rx="10"
                  fill="#131316"
                  stroke="#3f3f46"
                  strokeWidth="2.5"
                />

                {/* Shelf Dividers */}
                <line
                  x1="16"
                  y1="134"
                  x2="344"
                  y2="134"
                  stroke="#3f3f46"
                  strokeWidth="3"
                />
                <line
                  x1="16"
                  y1="254"
                  x2="344"
                  y2="254"
                  stroke="#3f3f46"
                  strokeWidth="3"
                />

                {/* ===== TOP SHELF ===== */}
                <rect
                  x="28"
                  y="36"
                  width="26"
                  height="96"
                  rx="3"
                  fill="#1e1e26"
                  stroke="#71717a"
                  strokeWidth="1.8"
                />
                <rect x="29" y="114" width="24" height="17" fill="#f59e0b" />

                <rect
                  x="56"
                  y="36"
                  width="24"
                  height="96"
                  rx="3"
                  fill="#1e1e26"
                  stroke="#71717a"
                  strokeWidth="1.8"
                />
                <rect x="57" y="114" width="22" height="17" fill="#7c3aed" />

                <rect
                  x="82"
                  y="30"
                  width="28"
                  height="102"
                  rx="3"
                  fill="#23232c"
                  stroke="#a1a1aa"
                  strokeWidth="1.8"
                />
                <text
                  x="96"
                  y="85"
                  fill="#e4e4e7"
                  fontSize="10"
                  fontWeight="600"
                  textAnchor="middle"
                  transform="rotate(-90 96 85)"
                >
                  Catalog
                </text>

                <g transform="rotate(-18 145 128)">
                  <rect
                    x="130"
                    y="34"
                    width="26"
                    height="96"
                    rx="3"
                    fill="#1e1e26"
                    stroke="#71717a"
                    strokeWidth="1.8"
                  />
                  <rect x="131" y="112" width="24" height="17" fill="#7c3aed" />
                </g>

                <rect
                  x="212"
                  y="108"
                  width="112"
                  height="24"
                  rx="3"
                  fill="#1e1e26"
                  stroke="#71717a"
                  strokeWidth="1.8"
                />
                <rect x="302" y="109" width="21" height="22" fill="#10b981" />

                {/* ===== MIDDLE SHELF ===== */}
                <rect
                  x="34"
                  y="228"
                  width="114"
                  height="24"
                  rx="3"
                  fill="#1e1e26"
                  stroke="#71717a"
                  strokeWidth="1.8"
                />
                <rect x="126" y="229" width="21" height="22" fill="#f59e0b" />

                <rect
                  x="44"
                  y="202"
                  width="102"
                  height="24"
                  rx="3"
                  fill="#23232c"
                  stroke="#a1a1aa"
                  strokeWidth="1.8"
                />
                <rect x="124" y="203" width="21" height="22" fill="#10b981" />

                {/* Minimalist Cat Sitting on Middle Shelf */}
                <g transform="translate(182, 168)">
                  <path
                    d="M54 78 C72 78, 74 56, 62 56 C54 56, 54 70, 52 78"
                    fill="#27272a"
                    stroke="#a1a1aa"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M14 84 C12 56, 20 42, 34 42 C48 42, 56 56, 54 84 Z"
                    fill="#27272a"
                    stroke="#e4e4e7"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M16 32 L14 14 L26 22 C31 20, 37 20, 42 22 L54 14 L52 32 C56 40, 50 48, 34 48 C18 48, 12 40, 16 32 Z"
                    fill="#27272a"
                    stroke="#e4e4e7"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M24 34 Q27 31 30 34"
                    stroke="#e4e4e7"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M38 34 Q41 31 44 34"
                    stroke="#e4e4e7"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="34" cy="39" r="1.8" fill="#f59e0b" />
                </g>

                {/* Leaning Book Right */}
                <g transform="rotate(14 295 245)">
                  <rect
                    x="284"
                    y="156"
                    width="25"
                    height="94"
                    rx="3"
                    fill="#1e1e26"
                    stroke="#71717a"
                    strokeWidth="1.8"
                  />
                  <rect x="285" y="232" width="23" height="17" fill="#f59e0b" />
                </g>

                {/* ===== BOTTOM SHELF ===== */}
                <g transform="rotate(-14 55 368)">
                  <rect
                    x="42"
                    y="276"
                    width="25"
                    height="96"
                    rx="3"
                    fill="#1e1e26"
                    stroke="#71717a"
                    strokeWidth="1.8"
                  />
                </g>
                <g transform="rotate(-14 86 368)">
                  <rect
                    x="72"
                    y="276"
                    width="25"
                    height="96"
                    rx="3"
                    fill="#23232c"
                    stroke="#a1a1aa"
                    strokeWidth="1.8"
                  />
                </g>

                <g transform="rotate(16 196 366)">
                  <rect
                    x="184"
                    y="276"
                    width="25"
                    height="96"
                    rx="3"
                    fill="#1e1e26"
                    stroke="#71717a"
                    strokeWidth="1.8"
                  />
                  <rect x="185" y="354" width="23" height="17" fill="#f59e0b" />
                </g>

                <rect
                  x="234"
                  y="272"
                  width="28"
                  height="100"
                  rx="3"
                  fill="#23232c"
                  stroke="#a1a1aa"
                  strokeWidth="1.8"
                />
                <text
                  x="248"
                  y="324"
                  fill="#e4e4e7"
                  fontSize="10"
                  fontWeight="600"
                  textAnchor="middle"
                  transform="rotate(-90 248 324)"
                >
                  Library
                </text>

                <rect
                  x="264"
                  y="276"
                  width="25"
                  height="96"
                  rx="3"
                  fill="#1e1e26"
                  stroke="#71717a"
                  strokeWidth="1.8"
                />
                <rect x="265" y="354" width="23" height="17" fill="#7c3aed" />

                <rect
                  x="291"
                  y="276"
                  width="25"
                  height="96"
                  rx="3"
                  fill="#1e1e26"
                  stroke="#71717a"
                  strokeWidth="1.8"
                />
                <rect x="292" y="354" width="23" height="17" fill="#10b981" />
              </svg>
            </div>
          </div>
        </section>

        {/* Subtle Bottom Spacer */}
        <div className="h-2" />
      </div>
    </div>
  );
}