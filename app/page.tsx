"use client";
import React from "react";

const Dashboard = () => {
  const stats = [
    { label: "Total Bookings", value: "1,250", change: "+12%", positive: true },
    { label: "Total Revenue", value: "$250,000", change: "+12%", positive: true },
    { label: "Active Packages", value: "50", change: "-5%", positive: false },
    { label: "Registered Users", value: "5,000", change: "+12%", positive: true },
  ];

  const topDestinations = [
    { name: "Mountain Hiking Adventures", value: 85 },
    { name: "Beach Getaway", value: 15 },
    { name: "City Exploration Tour", value: 30 },
    { name: "Wildlife Safari", value: 55 },
    { name: "Mountain Hiking Adventure", value: 90 },
    { name: "Cultural Heritage Trip", value: 20 },
  ];

  const topPicks = [
    { name: "Paris", value: 25, color: "bg-blue-400" },
    { name: "Tokyo", value: 50, color: "bg-emerald-400" },
    { name: "London", value: 60, color: "bg-rose-400" },
    { name: "Rome", value: 95, color: "bg-amber-400" },
    { name: "Barcelona", value: 25, color: "bg-indigo-400" },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold" style={{ color: "var(--text)" }}>Dashboard</h1>
        <p className="text-sm font-medium mt-1" style={{ color: "var(--text-muted)" }}>Welcome back, Mr. Hanley</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="card p-6 flex flex-col items-center justify-center text-center">
            <p className="text-sm font-bold mb-2" style={{ color: "var(--text-sub)" }}>{stat.label}</p>
            <p className="text-3xl font-extrabold mb-2" style={{ color: "var(--text)" }}>{stat.value}</p>
            <p className={`text-xs font-bold ${stat.positive ? "text-emerald-500" : "text-rose-500"}`}>
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      {/* Middle Section: Chart and Side Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Bookings Chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="mb-6 text-left">
            <h2 className="text-xl font-extrabold" style={{ color: "var(--text)" }}>Monthly Bookings</h2>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-sm font-bold" style={{ color: "var(--text-sub)" }}>Bookings</span>
              <span className="text-lg font-extrabold" style={{ color: "var(--text)" }}>1,234</span>
              <span className="text-xs font-bold text-emerald-500 ml-1">This month +12%</span>
            </div>
          </div>

          <div className="h-64 w-full relative pt-4">
            {/* Simple SVG Line Chart */}
            <svg viewBox="0 0 1000 200" className="w-full h-full overflow-visible">
              <path
                d="M0,80 Q50,20 100,50 T200,80 T300,120 T400,60 T500,100 T600,80 T700,40 T800,150 T900,60 T1000,80"
                fill="none"
                stroke="#1e293b"
                strokeWidth="3"
                className="dark:stroke-slate-300"
              />
              {/* Data points for visual interest */}
              <circle cx="900" cy="60" r="4" fill="#1e293b" className="dark:fill-white" />
            </svg>

            {/* X-Axis Labels */}
            <div className="flex justify-between mt-6 text-[11px] font-bold" style={{ color: "var(--text-muted)" }}>
              {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Nov"].map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Top Destinations - Right Card */}
        <div className="card p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-sm font-extrabold" style={{ color: "var(--text)" }}>Top Destinations</h2>
            <p className="text-xl font-extrabold" style={{ color: "var(--text)" }}>120</p>
          </div>
          <div className="space-y-4">
            {topDestinations.map((dest, i) => (
              <div key={i} className="space-y-1">
                <p className="text-[11px] font-bold" style={{ color: "var(--text-sub)" }}>{dest.name}</p>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-slate-300 dark:bg-slate-600 rounded-full"
                    style={{ width: `${dest.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Top Picks Destination */}
      <div className="card p-6">
        <h2 className="text-lg font-extrabold mb-8" style={{ color: "var(--text)" }}>Top Picks Destination</h2>
        <div className="space-y-6">
          <div className="flex items-center text-[11px] font-bold mb-2 uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            <span className="w-40">Top Destinations</span>
          </div>
          {topPicks.map((pick, i) => (
            <div key={i} className="flex items-center gap-6">
              <span className="w-40 text-xs font-bold whitespace-nowrap" style={{ color: "var(--text-sub)" }}>{pick.name}</span>
              <div className="flex-1 h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${pick.color} rounded-full border-r-2 border-white/20`}
                  style={{ width: `${pick.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
