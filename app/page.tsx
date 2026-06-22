"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Activity, ArrowUp, ArrowDown, Users, Star, Check, Sparkles, ArrowRight, Bell, Settings, Search, ChevronDown, Eye, Download, AlertCircle, Clock, Mail } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { APP_NAME, APP_TAGLINE, APP_ACCENT, pricingTiers } from "@/lib/data";

// ── Inline mock data ─────────────────────────────────────────────

const revenueData = [
  { month: "Jan", mrr: 42000, arr: 504000 },
  { month: "Feb", mrr: 47500, arr: 570000 },
  { month: "Mar", mrr: 51200, arr: 614400 },
  { month: "Apr", mrr: 49800, arr: 597600 },
  { month: "May", mrr: 58300, arr: 699600 },
  { month: "Jun", mrr: 63100, arr: 757200 },
  { month: "Jul", mrr: 71400, arr: 856800 },
  { month: "Aug", mrr: 78900, arr: 946800 },
  { month: "Sep", mrr: 84200, arr: 1010400 },
  { month: "Oct", mrr: 91500, arr: 1098000 },
  { month: "Nov", mrr: 97300, arr: 1167600 },
  { month: "Dec", mrr: 104800, arr: 1257600 },
];

const userGrowthData = [
  { week: "W1", active: 1240, churned: 80 },
  { week: "W2", active: 1380, churned: 65 },
  { week: "W3", active: 1520, churned: 90 },
  { week: "W4", active: 1610, churned: 55 },
  { week: "W5", active: 1790, churned: 70 },
  { week: "W6", active: 1950, churned: 48 },
  { week: "W7", active: 2140, churned: 62 },
  { week: "W8", active: 2380, churned: 41 },
];

const conversionData = [
  { stage: "Visitors", value: 48200 },
  { stage: "Sign-ups", value: 9640 },
  { stage: "Activated", value: 4820 },
  { stage: "Paying", value: 1928 },
  { stage: "Retained", value: 1543 },
];

const channelData = [
  { name: "Organic", value: 38, color: "#6366f1" },
  { name: "Paid", value: 27, color: "#8b5cf6" },
  { name: "Referral", value: 19, color: "#a78bfa" },
  { name: "Direct", value: 16, color: "#c4b5fd" },
];

const kpiCards = [
  {
    label: "Monthly Recurring Revenue",
    value: "$104,800",
    change: "+14.2%",
    positive: true,
    icon: Activity,
    sub: "vs last month",
  },
  {
    label: "Active Users",
    value: "24,381",
    change: "+8.7%",
    positive: true,
    icon: Users,
    sub: "vs last month",
  },
  {
    label: "Churn Rate",
    value: "1.9%",
    change: "-0.4pp",
    positive: true,
    icon: ArrowDown,
    sub: "vs last month",
  },
  {
    label: "Avg. Revenue Per User",
    value: "$4.30",
    change: "+5.1%",
    positive: true,
    icon: Star,
    sub: "vs last month",
  },
];

const features = [
  {
    icon: Activity,
    title: "Real-Time Event Streaming",
    description:
      "Ingest millions of events per second with sub-100ms latency. Every click, conversion, and cancellation surfaces instantly in your dashboards.",
    badge: "Core",
  },
  {
    icon: Eye,
    title: "Cohort and Retention Analysis",
    description:
      "Understand exactly when and why users disengage. Slice cohorts by acquisition channel, plan, or custom attribute to find your stickiest segments.",
    badge: "Insights",
  },
  {
    icon: Bell,
    title: "Intelligent Alerting",
    description:
      "Set threshold-based or anomaly-detection alerts. Get notified via Slack, email, or webhook before a metric goes off the rails.",
    badge: "Alerts",
  },
  {
    icon: Download,
    title: "One-Click Data Exports",
    description:
      "Export any chart or raw dataset to CSV, JSON, or push directly to your data warehouse. Your data, your rules.",
    badge: "Export",
  },
  {
    icon: Settings,
    title: "Custom Metric Builder",
    description:
      "Compose derived metrics from any combination of raw events. No SQL required — just a clean formula editor with live preview.",
    badge: "Builder",
  },
  {
    icon: Users,
    title: "Team Workspaces",
    description:
      "Invite your whole team with role-based access. Analysts, engineers, and executives each see exactly what they need.",
    badge: "Teams",
  },
];

const testimonials = [
  {
    quote:
      "Pulse replaced four separate tools for us. Our team went from weekly reporting to live dashboards in under a day.",
    author: "Mia Chen",
    role: "Head of Growth, Luma",
    avatar: "/images/testimonial-mia-chen.jpg",
    rating: 5,
  },
  {
    quote:
      "The cohort analysis alone saved us from a pricing mistake that would have cost us 20% of our MRR. Worth every penny.",
    author: "James Okafor",
    role: "CEO, Stackwise",
    avatar: "/images/testimonial-james-okafor.jpg",
    rating: 5,
  },
  {
    quote:
      "I've tried every analytics platform. Pulse is the first one my non-technical founders actually open every morning.",
    author: "Sara Lindqvist",
    role: "CTO, Flowbase",
    avatar: "/images/testimonial-sara-lindqvist.jpg",
    rating: 5,
  },
];

const recentActivity = [
  { icon: Users, text: "Acme Corp upgraded to Growth plan", time: "2m ago", type: "upgrade" },
  { icon: AlertCircle, text: "Churn spike detected in cohort W3", time: "14m ago", type: "alert" },
  { icon: Mail, text: "Weekly digest sent to 12 team members", time: "1h ago", type: "info" },
  { icon: Clock, text: "Retention report exported by @james", time: "3h ago", type: "info" },
];

// ── Reusable sub-components (inline) ────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 tracking-wide uppercase">
      <Sparkles className="w-3 h-3" />
      {children}
    </span>
  );
}

function StatBadge({ positive, value }: { positive: boolean; value: string }) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-md ${
        positive
          ? "bg-emerald-500/10 text-emerald-400"
          : "bg-rose-500/10 text-rose-400"
      }`}
    >
      {positive ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
      {value}
    </span>
  );
}

// ── Custom Tooltip for recharts ──────────────────────────────────
function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1a1a2e] border border-white/10 rounded-xl px-3 py-2 shadow-xl text-xs">
      <p className="text-slate-400 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-semibold">
          {p.name}: {typeof p.value === "number" ? p.value.toLocaleString() : p.value}
        </p>
      ))}
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"mrr" | "arr">("mrr");

  const motionProps = (variants: Variants) =>
    shouldReduceMotion
      ? {}
      : { variants, initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-80px" } };

  return (
    <main className="bg-[#0a0a14] text-white overflow-x-hidden">
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-violet-600/8 rounded-full blur-[100px]" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6"
            >
              <motion.div variants={fadeInUp}>
                <SectionLabel>Now in public beta</SectionLabel>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-[1.08]"
              >
                Analytics that{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                  move as fast
                </span>{" "}
                as your product
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg text-slate-400 leading-relaxed max-w-lg text-pretty"
              >
                {APP_TAGLINE} Track MRR, churn, activation, and retention in one
                unified workspace — no data engineering required.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
                <Link
                  href="#pricing"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-sm transition-all duration-200 shadow-[0_0_24px_rgba(99,102,241,0.35)] hover:shadow-[0_0_32px_rgba(99,102,241,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  Start Free Trial
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#features"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-slate-200 font-semibold text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  See how it works
                </Link>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex items-center gap-6 pt-2">
                {[
                  { label: "No credit card required" },
                  { label: "14-day free trial" },
                  { label: "Cancel anytime" },
                ].map((item) => (
                  <span key={item.label} className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Check className="w-3.5 h-3.5 text-indigo-400" />
                    {item.label}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: live dashboard preview */}
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="relative"
            >
              {/* Dashboard card */}
              <div className="relative rounded-2xl bg-[#12121f] border border-white/10 shadow-[0_8px_64px_rgba(0,0,0,0.6)] overflow-hidden">
                {/* Fake top bar */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/8 bg-[#0f0f1c]">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-semibold text-slate-300">Overview</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 border border-white/8 text-xs text-slate-400">
                      <Clock className="w-3 h-3" />
                      Last 30 days
                      <ChevronDown className="w-3 h-3" />
                    </div>
                    <div className="w-6 h-6 rounded-md bg-white/5 border border-white/8 flex items-center justify-center">
                      <Search className="w-3 h-3 text-slate-400" />
                    </div>
                  </div>
                </div>

                {/* KPI row */}
                <div className="grid grid-cols-2 gap-px bg-white/5 border-b border-white/8">
                  {kpiCards.slice(0, 4).map((kpi) => (
                    <div key={kpi.label} className="bg-[#12121f] px-4 py-3">
                      <p className="text-[10px] text-slate-500 mb-1 truncate">{kpi.label}</p>
                      <div className="flex items-end gap-2">
                        <span className="text-lg font-bold text-white tracking-tight">{kpi.value}</span>
                        <StatBadge positive={kpi.positive} value={kpi.change} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mini chart */}
                <div className="px-4 pt-4 pb-2">
                  <p className="text-[10px] text-slate-500 mb-2 uppercase tracking-wider">MRR Trend</p>
                  <ResponsiveContainer width="100%" height={120}>
                    <AreaChart data={revenueData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="mrr"
                        stroke="#6366f1"
                        strokeWidth={2}
                        fill="url(#heroGrad)"
                        dot={false}
                      />
                      <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Activity feed */}
                <div className="border-t border-white/8 px-4 py-3 space-y-2">
                  {recentActivity.slice(0, 2).map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <span
                        className={`flex-shrink-0 w-5 h-5 rounded-md flex items-center justify-center ${
                          item.type === "alert"
                            ? "bg-rose-500/10 text-rose-400"
                            : item.type === "upgrade"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-indigo-500/10 text-indigo-400"
                        }`}
                      >
                        <item.icon className="w-3 h-3" />
                      </span>
                      <span className="text-[10px] text-slate-400 flex-1 truncate">{item.text}</span>
                      <span className="text-[10px] text-slate-600 flex-shrink-0">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-3 py-2 backdrop-blur-sm shadow-lg"
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold text-emerald-400">Live data</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-indigo-500/10 border border-indigo-500/30 rounded-xl px-3 py-2 backdrop-blur-sm shadow-lg"
              >
                <div className="flex items-center gap-1.5">
                  <ArrowUp className="w-3 h-3 text-indigo-400" />
                  <span className="text-xs font-semibold text-indigo-300">MRR up 14.2% this month</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── METRICS SECTION ───────────────────────────────────── */}
      <section id="metrics" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0d0d1a]">
        <div className="max-w-7xl mx-auto">
          <motion.div {...motionProps(fadeInUp)} className="text-center mb-16">
            <SectionLabel>Live Metrics</SectionLabel>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              Every number that matters, in one place
            </h2>
            <p className="mt-4 text-slate-400 max-w-xl mx-auto leading-relaxed text-pretty">
              From top-of-funnel traffic to bottom-line revenue, Pulse surfaces the metrics your team
              actually acts on — updated in real time.
            </p>
          </motion.div>

          {/* KPI cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
          >
            {kpiCards.map((kpi) => (
              <motion.div
                key={kpi.label}
                variants={scaleIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="relative rounded-2xl bg-[#12121f] border border-white/8 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)] hover:border-indigo-500/30 transition-colors duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                    <kpi.icon className="w-4 h-4 text-indigo-400" />
                  </span>
                  <StatBadge positive={kpi.positive} value={kpi.change} />
                </div>
                <p className="text-2xl font-bold text-white tracking-tight">{kpi.value}</p>
                <p className="text-xs text-slate-500 mt-1">{kpi.label}</p>
                <p className="text-[10px] text-slate-600 mt-0.5">{kpi.sub}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Revenue chart */}
          <div className="grid lg:grid-cols-3 gap-6">
            <motion.div
              {...motionProps(slideInLeft)}
              className="lg:col-span-2 rounded-2xl bg-[#12121f] border border-white/8 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)]"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-semibold text-white">Revenue Overview</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Monthly and annual recurring revenue</p>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-white/5 border border-white/8">
                  {(["mrr", "arr"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-200 ${
                        activeTab === tab
                          ? "bg-indigo-500 text-white shadow-sm"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {tab.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) =>
                      activeTab === "arr"
                        ? `$${(v / 1000000).toFixed(1)}M`
                        : `$${(v / 1000).toFixed(0)}k`
                    }
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey={activeTab}
                    name={activeTab.toUpperCase()}
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    fill="url(#revenueGrad)"
                    dot={false}
                    activeDot={{ r: 4, fill: "#6366f1", stroke: "#fff", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Channel breakdown */}
            <motion.div
              {...motionProps(slideInRight)}
              className="rounded-2xl bg-[#12121f] border border-white/8 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)]"
            >
              <h3 className="text-sm font-semibold text-white mb-1">Acquisition Channels</h3>
              <p className="text-xs text-slate-500 mb-6">Where your users come from</p>
              <div className="flex justify-center mb-6">
                <ResponsiveContainer width={160} height={160}>
                  <PieChart>
                    <Pie
                      data={channelData}
                      cx="50%"
                      cy="50%"
                      innerRadius={48}
                      outerRadius={72}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {channelData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (!active || !payload || payload.length === 0) return null;
                        const d = payload[0];
                        return (
                          <div className="bg-[#1a1a2e] border border-white/10 rounded-xl px-3 py-2 shadow-xl text-xs">
                            <p className="text-slate-300 font-semibold">{d.name}: {d.value}%</p>
                          </div>
                        );
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2.5">
                {channelData.map((ch) => (
                  <div key={ch.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: ch.color }} />
                      <span className="text-xs text-slate-400">{ch.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${ch.value}%`, backgroundColor: ch.color }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-300 w-8 text-right">{ch.value}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* User growth + conversion funnel */}
          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            <motion.div
              {...motionProps(fadeInUp)}
              className="rounded-2xl bg-[#12121f] border border-white/8 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)]"
            >
              <h3 className="text-sm font-semibold text-white mb-1">Weekly Active Users</h3>
              <p className="text-xs text-slate-500 mb-6">Active vs. churned over 8 weeks</p>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={userGrowthData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="active" name="Active" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="churned" name="Churned" fill="#f43f5e" radius={[4, 4, 0, 0]} opacity={0.7} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              {...motionProps(fadeInUp)}
              className="rounded-2xl bg-[#12121f] border border-white/8 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)]"
            >
              <h3 className="text-sm font-semibold text-white mb-1">Conversion Funnel</h3>
              <p className="text-xs text-slate-500 mb-6">Visitor to retained customer</p>
              <div className="space-y-3">
                {conversionData.map((stage, i) => {
                  const pct = Math.round((stage.value / (conversionData[0]?.value ?? 1)) * 100);
                  return (
                    <div key={stage.stage}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-slate-400">{stage.stage}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-white">
                            {stage.value.toLocaleString()}
                          </span>
                          <span className="text-[10px] text-slate-600">{pct}%</span>
                        </div>
                      </div>
                      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, #6366f1, #8b5cf6)`,
                            opacity: 1 - i * 0.12,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURES SECTION ──────────────────────────────────── */}
      <section id="features" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0a0a14]">
        <div className="max-w-7xl mx-auto">
          <motion.div {...motionProps(fadeInUp)} className="max-w-2xl mb-16">
            <SectionLabel>Features</SectionLabel>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              Built for teams who move fast
            </h2>
            <p className="mt-4 text-slate-400 leading-relaxed text-pretty">
              Pulse is designed around the workflows of modern SaaS teams. No data engineering
              backlog, no waiting for reports — just answers.
            </p>
          </motion.div>

          {/* Asymmetric bento grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                variants={fadeInUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative rounded-2xl bg-[#12121f] border border-white/8 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)] hover:border-indigo-500/25 transition-colors duration-300 ${
                  i === 0 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                    <feat.icon className="w-5 h-5 text-indigo-400" />
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/5 border border-white/8 text-slate-500 uppercase tracking-wider">
                    {feat.badge}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-white mb-2">{feat.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feat.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Inline line chart feature callout */}
          <motion.div
            {...motionProps(fadeInUp)}
            className="mt-6 rounded-2xl bg-gradient-to-br from-indigo-500/8 to-violet-500/5 border border-indigo-500/15 p-8 flex flex-col lg:flex-row items-center gap-8"
          >
            <div className="flex-1">
              <SectionLabel>Retention Intelligence</SectionLabel>
              <h3 className="mt-3 text-xl font-bold text-white tracking-tight">
                Know exactly when users fall off — and why
              </h3>
              <p className="mt-3 text-slate-400 text-sm leading-relaxed max-w-md">
                Pulse's cohort engine segments users by any attribute and plots their retention curve
                automatically. Spot the inflection point, fix the experience, and watch the curve
                flatten.
              </p>
              <Link
                href="#pricing"
                className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
              >
                Start analyzing retention <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="w-full lg:w-80 flex-shrink-0">
              <ResponsiveContainer width="100%" height={160}>
                <LineChart
                  data={[
                    { day: "D1", cohortA: 100, cohortB: 100 },
                    { day: "D7", cohortA: 72, cohortB: 58 },
                    { day: "D14", cohortA: 61, cohortB: 44 },
                    { day: "D30", cohortA: 52, cohortB: 31 },
                    { day: "D60", cohortA: 47, cohortB: 22 },
                    { day: "D90", cohortA: 43, cohortB: 16 },
                  ]}
                  margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <YAxis
                    tick={{ fontSize: 10, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `${v}%`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="cohortA" name="Cohort A" stroke="#6366f1" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="cohortB" name="Cohort B" stroke="#f43f5e" strokeWidth={2} dot={false} strokeDasharray="4 2" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ──────────────────────────────────────── */}
      <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0d0d1a]">
        <div className="max-w-7xl mx-auto">
          <motion.div {...motionProps(fadeInUp)} className="text-center mb-16">
            <SectionLabel>Testimonials</SectionLabel>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              Trusted by teams shipping fast
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.author}
                variants={scaleIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-2xl bg-[#12121f] border border-white/8 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)] flex flex-col gap-4"
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-white/8">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-8 h-8 rounded-full object-cover ring-1 ring-white/10"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">{t.author}</p>
                    <p className="text-[10px] text-slate-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Logo strip */}
          <motion.div {...motionProps(fadeIn)} className="mt-16 text-center">
            <p className="text-xs text-slate-600 uppercase tracking-widest mb-8">
              Powering analytics at
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-30">
              {["Luma", "Stackwise", "Flowbase", "Meridian", "Orbit", "Capsule"].map((name) => (
                <span key={name} className="text-lg font-bold text-slate-300 tracking-tight">
                  {name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PRICING ───────────────────────────────────────────── */}
      <section id="pricing" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0a0a14]">
        <div className="max-w-7xl mx-auto">
          <motion.div {...motionProps(fadeInUp)} className="text-center mb-16">
            <SectionLabel>Pricing</SectionLabel>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              Simple pricing, no surprises
            </h2>
            <p className="mt-4 text-slate-400 max-w-lg mx-auto leading-relaxed text-pretty">
              Start free for 14 days. No credit card required. Upgrade when you're ready.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid md:grid-cols-3 gap-6 items-stretch"
          >
            {pricingTiers.map((tier) => (
              <motion.div
                key={tier.name}
                variants={scaleIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative rounded-2xl p-6 flex flex-col gap-5 transition-colors duration-300 ${
                  tier.highlighted
                    ? "bg-indigo-500/10 border border-indigo-500/40 shadow-[0_0_40px_rgba(99,102,241,0.15)]"
                    : "bg-[#12121f] border border-white/8 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)]"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-semibold bg-indigo-500 text-white shadow-lg">
                      <Sparkles className="w-3 h-3" /> Most Popular
                    </span>
                  </div>
                )}

                <div>
                  <p className="text-sm font-semibold text-white">{tier.name}</p>
                  <div className="flex items-end gap-1 mt-2">
                    <span className="text-3xl font-bold text-white tracking-tight">{tier.price}</span>
                    {tier.period && (
                      <span className="text-sm text-slate-500 mb-1">{tier.period}</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{tier.description}</p>
                </div>

                <ul className="space-y-2.5 flex-1">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-300">{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="#"
                  className={`w-full text-center py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    tier.highlighted
                      ? "bg-indigo-500 hover:bg-indigo-400 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                      : "bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-slate-200"
                  }`}
                >
                  {tier.cta}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT / CTA ───────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0d0d1a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: about copy */}
            <motion.div {...motionProps(slideInLeft)} className="flex flex-col gap-6">
              <SectionLabel>About Pulse</SectionLabel>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                Built by a team obsessed with clarity
              </h2>
              <p className="text-slate-400 leading-relaxed text-pretty">
                We started Pulse after spending years at high-growth SaaS companies, watching
                engineering teams build bespoke dashboards that were outdated the moment they
                shipped. We knew there was a better way.
              </p>
              <p className="text-slate-400 leading-relaxed text-pretty">
                Today, Pulse serves over 1,200 SaaS teams across 40 countries. Our mission is
                simple: make data-driven decisions the default, not the exception.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-2">
                {[
                  { value: "1,200+", label: "Teams" },
                  { value: "40", label: "Countries" },
                  { value: "99.9%", label: "Uptime SLA" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-[#12121f] border border-white/8 p-4 text-center">
                    <p className="text-xl font-bold text-indigo-400 tracking-tight">{stat.value}</p>
                    <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: CTA card */}
            <motion.div {...motionProps(slideInRight)}>
              <div className="relative rounded-2xl bg-gradient-to-br from-indigo-500/12 to-violet-500/8 border border-indigo-500/20 p-8 shadow-[0_0_60px_rgba(99,102,241,0.1)] overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-[80px]" />
                </div>
                <div className="relative">
                  <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 mb-5">
                    <Activity className="w-6 h-6 text-indigo-400" />
                  </span>
                  <h3 className="text-2xl font-bold text-white tracking-tight mb-3">
                    Ready to see your data clearly?
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    Join 1,200 SaaS teams who replaced their spreadsheets and fragmented tools with
                    Pulse. Set up takes under 10 minutes.
                  </p>
                  <Link
                    href="#pricing"
                    className="inline-flex items-center gap-2 w-full justify-center py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-sm transition-all duration-200 shadow-[0_0_24px_rgba(99,102,241,0.35)] hover:shadow-[0_0_32px_rgba(99,102,241,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 mb-3"
                  >
                    Start your free trial
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <p className="text-center text-xs text-slate-600">
                    No credit card required. 14-day free trial.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}