"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";
import { useState } from "react";

export default function ClientDashboard() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState("overview");

  // The Copper Mart Brand Details
  const shopInfo = {
    name: "The Copper Mart",
    logo: "https://i.ibb.co/60BFG6Zj/1c5a6965973a047659b56679013cc9eb-Photoroom.png",
    whatsapp: "01566098082",
    facebook: "https://www.facebook.com/profile.php?id=61592403489571",
    instagram: "https://www.instagram.com/thecoppermart",
    discord: "https://discord.gg/dmrZCYa5qv",
  };

  // Sample Order Data (Database থেকে ডায়নামিকভাবে আসবে)
  const orders = [
    { id: "TCM-C4568A", status: "PENDING", price: "৳445.50", statusBg: "bg-amber-500/20 text-amber-400 border border-amber-500/30" },
    { id: "TCM-7657A4", status: "CANCELLED", price: "৳445.50", statusBg: "bg-red-500/20 text-red-400 border border-red-500/30" },
  ];

  return (
    <>
      {/* Favicon & Title Set */}
      <Head>
        <title>Dashboard - {shopInfo.name}</title>
        <link rel="shortcut icon" href={shopInfo.logo} />
      </Head>

      <div className="min-h-screen bg-[#07090e] text-slate-100 p-4 md:p-10 font-sans">
        {/* Header Bar */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-[#0f141c] border border-slate-800/80 p-5 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14 bg-[#151b26] rounded-xl p-2 border border-amber-500/20 flex items-center justify-center">
              <Image
                src={shopInfo.logo}
                alt={shopInfo.name}
                width={50}
                height={50}
                className="object-contain"
                priority
              />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                Hi, {session?.user?.name || "Customer"}
              </h1>
              <p className="text-slate-400 text-sm">{session?.user?.email || "user@example.com"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            {/* Admin Access Button */}
            {session?.user?.role === "admin" && (
              <Link
                href="/admin/dashboard"
                className="flex items-center gap-2 px-4 py-2.5 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-xl hover:bg-amber-500/20 transition text-sm font-semibold shadow-lg shadow-amber-500/5"
              >
                🛡️ Admin Panel
              </Link>
            )}

            <button
              onClick={() => signOut()}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 text-slate-300 border border-slate-700 rounded-xl hover:bg-slate-700 transition text-sm font-semibold"
            >
              ↳ Sign Out
            </button>
          </div>
        </div>

        {/* Dashboard Main Content */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar Tabs */}
          <div className="bg-[#0f141c] border border-slate-800/80 rounded-2xl p-3 space-y-1.5 h-fit">
            {[
              { id: "overview", label: "Overview", icon: "📦" },
              { id: "orders", label: "Orders", icon: "🧾" },
              { id: "downloads", label: "Downloads", icon: "📥" },
              { id: "wishlist", label: "Wishlist", icon: "🤍" },
              { id: "wallet", label: "Wallet", icon: "💳" },
              { id: "notifications", label: "Notifications", icon: "🔔" },
              { id: "settings", label: "Settings", icon: "⚙️" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  activeTab === item.id
                    ? "bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-lg shadow-amber-600/20"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Section / Main View */}
          <div className="md:col-span-3 bg-[#0f141c] border border-slate-800/80 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-6 text-amber-500 capitalize">{activeTab}</h2>

            {/* Overview Content */}
            {activeTab === "overview" && (
              <>
                {/* Stat Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: "ORDERS", value: "2" },
                    { label: "DELIVERED KEYS", value: "1" },
                    { label: "WISHLIST", value: "0" },
                    { label: "TOTAL SPENT", value: "৳891.00" },
                  ].map((stat, index) => (
                    <div key={index} className="bg-[#151b26] border border-slate-800/80 rounded-xl p-4">
                      <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{stat.label}</span>
                      <p className="text-2xl font-extrabold mt-2 text-amber-400">{stat.value}</p>
                    </div>
                  ))}
                </div>

                {/* Recent Orders List */}
                <h3 className="text-md font-semibold text-slate-300 mb-4">Recent Orders</h3>
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 bg-[#151b26] border border-slate-800/60 rounded-xl hover:border-amber-500/30 transition"
                    >
                      <span className="text-sm font-mono text-slate-300 font-semibold">{order.id}</span>
                      <div className="flex items-center gap-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${order.statusBg}`}>
                          {order.status}
                        </span>
                        <span className="text-sm font-bold text-slate-100">{order.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Placeholder for Other Tabs */}
            {activeTab !== "overview" && (
              <div className="bg-[#151b26] border border-slate-800/80 rounded-xl p-12 text-center text-slate-400">
                <p className="text-lg font-medium">{activeTab.toUpperCase()} section data will load here.</p>
              </div>
            )}

            {/* Community & Support Links Section */}
            <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-wrap gap-4 justify-between items-center text-xs text-slate-400">
              <p>© {new Date().getFullYear()} {shopInfo.name}. All rights reserved.</p>
              <div className="flex gap-4">
                <a href={shopInfo.facebook} target="_blank" rel="noreferrer" className="hover:text-amber-400 transition">Facebook</a>
                <a href={shopInfo.instagram} target="_blank" rel="noreferrer" className="hover:text-amber-400 transition">Instagram</a>
                <a href={shopInfo.discord} target="_blank" rel="noreferrer" className="hover:text-amber-400 transition">Discord Server</a>
                <a href={`https://wa.me/${shopInfo.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-amber-400 transition">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}