"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

export default function AdminDashboardOverview() {
  // The Copper Mart Brand Details
  const shopInfo = {
    name: "The Copper Mart",
    logo: "https://i.ibb.co/60BFG6Zj/1c5a6965973a047659b56679013cc9eb-Photoroom.png",
  };

  // অ্যাডমিন ট্যাবস
  const adminTabs = [
    { name: "Overview", path: "/admin", active: true },
    { name: "Orders", path: "/admin/orders" },
    { name: "Products", path: "/admin/products" },
    { name: "Categories", path: "/admin/catagory" },
    { name: "Coupons", path: "/admin/cupon" },
    { name: "Settings", path: "/admin/settings" },
  ];

  // ড্যাশবোর্ড ওভারভিউ স্ট্যাটস
  const stats = [
    { label: "Total Revenue", value: "৳45,200", change: "+12.5%", icon: "💰", color: "from-amber-500/20 to-amber-600/10" },
    { label: "Total Orders", value: "128", change: "+8%", icon: "📦", color: "from-blue-500/20 to-blue-600/10" },
    { label: "Pending Orders", value: "5", change: "Requires Action", icon: "⏳", color: "from-yellow-500/20 to-yellow-600/10" },
    { label: "Active Products", value: "34", change: "2 Out of stock", icon: "🎮", color: "from-emerald-500/20 to-emerald-600/10" },
  ];

  // রিসেন্ট অর্ডারস
  const recentOrders = [
    { id: "ORD-9821", customer: "tanvir@gmail.com", product: "PSN $20 Gift Card", amount: 2400, status: "Completed", time: "10 mins ago" },
    { id: "ORD-9820", customer: "rahim_gamer", product: "Discord Nitro 1 Month", amount: 450, status: "Pending", time: "25 mins ago" },
    { id: "ORD-9819", customer: "sakib_99", product: "Spotify Premium 3 Months", amount: 350, status: "Processing", time: "1 hour ago" },
  ];

  return (
    <>
      <Head>
        <title>Admin Overview - {shopInfo.name}</title>
        <link rel="shortcut icon" href={shopInfo.logo} />
      </Head>

      <div className="min-h-screen bg-[#07090e] text-slate-100 p-4 md:p-10 font-sans">
        {/* Top Navigation Bar */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 bg-[#0f141c] border border-amber-500/20 rounded-xl p-2 flex items-center justify-center">
              <Image src={shopInfo.logo} alt={shopInfo.name} width={40} height={40} className="object-contain" />
            </div>
            <div>
              <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-md text-[10px] font-bold uppercase tracking-wider">
                🛡️ Control Panel
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-white mt-1">Admin Dashboard</h1>
            </div>
          </div>

          <Link
            href="/client/dashboard"
            className="px-4 py-2 bg-slate-800 text-slate-300 border border-slate-700 rounded-xl hover:bg-slate-700 transition text-xs font-semibold"
          >
            ← Back to Store
          </Link>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-slate-800/80 no-scrollbar">
          {adminTabs.map((tab) => (
            <Link
              key={tab.name}
              href={tab.path}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                tab.active
                  ? "bg-amber-600 text-white shadow-lg shadow-amber-600/20"
                  : "bg-[#0f141c] text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800"
              }`}
            >
              {tab.name}
            </Link>
          ))}
        </div>

        {/* Dashboard Content */}
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, idx) => (
              <div
                key={idx}
                className={`bg-[#0f141c] border border-slate-800 rounded-2xl p-5 bg-gradient-to-br ${s.color} hover:border-amber-500/30 transition duration-300`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-2xl p-2 bg-[#151b26] border border-slate-800 rounded-xl">{s.icon}</span>
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-1 rounded-md border border-amber-500/20">
                    {s.change}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-white mt-4">{s.value}</h3>
                <p className="text-xs font-semibold text-slate-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Recent Activity & Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Orders Table */}
            <div className="lg:col-span-2 bg-[#0f141c] border border-slate-800/80 rounded-2xl p-6 shadow-xl">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-base font-bold text-white">Recent Orders</h2>
                  <p className="text-xs text-slate-400">Latest customer purchases across the store</p>
                </div>
                <Link href="/admin/orders" className="text-xs font-bold text-amber-400 hover:underline">
                  View All Orders →
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#151b26] text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="py-3 px-4">Order ID</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Product</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {recentOrders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-slate-800/30 transition">
                        <td className="py-3 px-4 font-mono font-bold text-amber-400">{ord.id}</td>
                        <td className="py-3 px-4 text-slate-200">{ord.customer}</td>
                        <td className="py-3 px-4 font-medium text-slate-300">{ord.product}</td>
                        <td className="py-3 px-4 font-bold text-white">৳{ord.amount}</td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              ord.status === "Completed"
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                : ord.status === "Pending"
                                ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                                : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                            }`}
                          >
                            {ord.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Management Actions */}
            <div className="bg-[#0f141c] border border-slate-800/80 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <h2 className="text-base font-bold text-white mb-2">Quick Actions</h2>
                <p className="text-xs text-slate-400 mb-6">Manage your shop components directly</p>

                <div className="space-y-3">
                  <Link
                    href="/admin/products"
                    className="flex items-center justify-between p-3 bg-[#151b26] border border-slate-800 rounded-xl hover:border-amber-500/40 transition group"
                  >
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-amber-400">+ Add New Product</span>
                    <span className="text-slate-500">→</span>
                  </Link>

                  <Link
                    href="/admin/catagory"
                    className="flex items-center justify-between p-3 bg-[#151b26] border border-slate-800 rounded-xl hover:border-amber-500/40 transition group"
                  >
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-amber-400">📁 Manage Categories</span>
                    <span className="text-slate-500">→</span>
                  </Link>

                  <Link
                    href="/admin/cupon"
                    className="flex items-center justify-between p-3 bg-[#151b26] border border-slate-800 rounded-xl hover:border-amber-500/40 transition group"
                  >
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-amber-400">🎟️ Create Discount Coupon</span>
                    <span className="text-slate-500">→</span>
                  </Link>

                  <Link
                    href="/admin/settings"
                    className="flex items-center justify-between p-3 bg-[#151b26] border border-slate-800 rounded-xl hover:border-amber-500/40 transition group"
                  >
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-amber-400">⚙️ Store Settings</span>
                    <span className="text-slate-500">→</span>
                  </Link>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 text-center">
                <p className="text-[11px] text-slate-500">The Copper Mart Admin v2.0</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}