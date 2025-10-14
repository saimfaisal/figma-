import React from "react";

export default function Hero() {
  return (
    <section className="  bg-[#FFF6F3] py-16">
      {/* Left phone (partially hidden at bottom) */}
      <div className="hidden md:block absolute left-0 bottom-[-80px]">
        <div className="relative w-[220px] h-[440px] bg-white rounded-[2.5rem] border-[6px] border-gray-800 shadow-xl rotate-[-6deg] overflow-hidden">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-gray-500 rounded-full" />
          <div className="p-5 mt-8 text-center">
            <h3 className="text-lg font-semibold text-slate-900">Manage your</h3>
            <p className="text-lg font-semibold text-slate-900">daily tasks</p>
            <p className="mt-2 text-sm text-gray-500">
              Track, schedule, and organize your tasks efficiently using SaaSto.
            </p>
            <button className="mt-6 w-full rounded-full bg-orange-500 py-2 text-sm font-medium text-white hover:bg-orange-600 transition">
              Get Started
            </button>
          </div>
        </div>
      </div>

      {/* Right phone (partially hidden at bottom) */}
      <div className="hidden md:block absolute right-0 bottom-[-80px]">
        <div className="relative w-[240px] h-[460px] bg-white rounded-[2.5rem] border-[6px] border-gray-800 shadow-xl rotate-[6deg] overflow-hidden">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-gray-500 rounded-full" />
          <div className="p-5 mt-8">
            <h3 className="text-lg font-semibold text-slate-900">Weekly Task</h3>
            <div className="mt-3 space-y-3">
              <div className="rounded-xl bg-purple-100 p-3">
                <div className="text-sm font-medium text-slate-900">UI/UX Design</div>
                <div className="text-xs text-gray-600">Pending</div>
              </div>
              <div className="rounded-xl bg-yellow-100 p-3">
                <div className="text-sm font-medium text-slate-900">Development</div>
                <div className="text-xs text-gray-600">In Progress</div>
              </div>
              <div className="rounded-xl bg-green-100 p-3">
                <div className="text-sm font-medium text-slate-900">Testing</div>
                <div className="text-xs text-gray-600">Completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center text-center mx-auto max-w-6xl px-6">
        <h1 className="max-w-[38rem] text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 relative">
          A collaborative{" "}
          <span className="relative inline-block">
            Time
            {/* Curved underline */}
            <svg
              viewBox="58 0 42 8"
              className="absolute left-0 bottom-0 w-full h-15"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 5 Q25 0, 50 5 T100 5"
                fill="transparent"
                stroke="#F97316"
                strokeWidth="2"
              />
            </svg>
          </span>{" "}
          Tracking that you Need
        </h1>

        <p className="mt-4 max-w-2xl text-base text-slate-600">
          A clean, modern timer system to help teams track time, collaborate and finish tasks faster. Focus on what matters — we do the rest for you.
        </p>

        <div className="mt-6">
          <a
            href="#"
            className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-orange-600 transition"
          >
            Start 14-days trial
          </a>
        </div>

        {/* Stats Section */}
        <section className="py-12 mt-80 rounded-2xl shadow-sm w-3/4">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-3xl font-bold text-black-600">15k+</h3>
              <p className="text-sm text-gray-500 mt-1">Active users</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-black-600">30k</h3>
              <p className="text-sm text-gray-500 mt-1">Total downloads</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-black-600">10k</h3>
              <p className="text-sm text-gray-500 mt-1">Customers</p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
