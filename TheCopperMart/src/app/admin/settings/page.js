"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

export default function AdminSettingsPage() {
  const [saveSuccess, setSaveSuccess] = useState(false);

  // অ্যাডমিন ট্যাবস
  const adminTabs = [
    { name: "Overview", path: "/admin" },
    { name: "Orders", path: "/admin/orders" },
    { name: "Products", path: "/admin/products" },
    { name: "Categories", path: "/admin/catagory" },
    { name: "Coupons", path: "/admin/cupon" },
    { name: "Settings", path: "/admin/settings", active: true },
  ];

  // ওয়েবসাইট গ্লোবাল সেটিংস স্টেট
  const [settings, setSettings] = useState({
    siteName: "The Copper Mart",
    siteLogo: "https://i.ibb.co/60BFG6Zj/1c5a6965973a047659b56679013cc9eb-Photoroom.png",
    supportEmail: "support@thecoppermart.com",
    whatsappNumber: "01566098082",
    facebookPage: "https://www.facebook.com/profile.php?id=61592403489571",
    instagramProfile: "https://www.instagram.com/thecoppermart",
    discordInvite: "https://discord.gg/dmrZCYa5qv",
    discordWebhook: "https://discord.com/api/webhooks/1527947316718211092/ZwL9M0ewNdMBWOlBHdERyc4wvmVN8k_elaL3QUFppShs6wi10i8-hgFh6sRa_G0cy6bg",
    bkashPersonal: "01566098082",
    nagadPersonal: "01566098082",
    maintenanceMode: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <>
      <Head>
        <title>Store Settings - {settings.siteName}</title>
        <link rel="shortcut icon" href={settings.siteLogo} />
      </Head>

      <div className="min-h-screen bg-[#07090e] text-slate-100 p-4 md:p-10 font-sans">
        {/* Top Header */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 bg-[#0f141c] border border-amber-500/20 rounded-xl p-2 flex items-center justify-center">
              <Image src={settings.siteLogo} alt={settings.siteName} width={40} height={40} className="object-contain" />
            </div>
            <div>
              <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-md text-[10px] font-bold uppercase tracking-wider">
                🛡️ Control Panel
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-white mt-1">Global Settings</h1>
            </div>
          </div>

          <Link
            href="/client/dashboard"
            className="px-4 py-2 bg-slate-800 text-slate-300 border border-slate-700 rounded-xl hover:bg-slate-700 transition text-xs font-semibold"
          >
            ← Back to Store
          </Link>
        </div>

        {/* Navigation Tabs */}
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

        {/* Settings Form */}
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* General Settings */}
            <div className="bg-[#0f141c] border border-slate-800/80 rounded-2xl p-6 shadow-xl">
              <h2 className="text-base font-bold text-amber-400 mb-4 pb-2 border-b border-slate-800 flex items-center gap-2">
                <span>⚙️</span> Store Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Store Name</label>
                  <input
                    type="text"
                    required
                    value={settings.siteName}
                    onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Logo Image URL</label>
                  <input
                    type="url"
                    required
                    value={settings.siteLogo}
                    onChange={(e) => setSettings({ ...settings, siteLogo: e.target.value })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            {/* Contact & Social Links */}
            <div className="bg-[#0f141c] border border-slate-800/80 rounded-2xl p-6 shadow-xl">
              <h2 className="text-base font-bold text-amber-400 mb-4 pb-2 border-b border-slate-800 flex items-center gap-2">
                <span>🌐</span> Social Media & Support Channels
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">WhatsApp Support Number</label>
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Discord Server Invite URL</label>
                  <input
                    type="url"
                    value={settings.discordInvite}
                    onChange={(e) => setSettings({ ...settings, discordInvite: e.target.value })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Facebook Page URL</label>
                  <input
                    type="url"
                    value={settings.facebookPage}
                    onChange={(e) => setSettings({ ...settings, facebookPage: e.target.value })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Instagram Profile URL</label>
                  <input
                    type="url"
                    value={settings.instagramProfile}
                    onChange={(e) => setSettings({ ...settings, instagramProfile: e.target.value })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            {/* Payment & Webhooks */}
            <div className="bg-[#0f141c] border border-slate-800/80 rounded-2xl p-6 shadow-xl">
              <h2 className="text-base font-bold text-amber-400 mb-4 pb-2 border-b border-slate-800 flex items-center gap-2">
                <span>💳</span> Payment & Integration Settings
              </h2>
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">bKash Send Money Number</label>
                    <input
                      type="text"
                      value={settings.bkashPersonal}
                      onChange={(e) => setSettings({ ...settings, bkashPersonal: e.target.value })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">Nagad Send Money Number</label>
                    <input
                      type="text"
                      value={settings.nagadPersonal}
                      onChange={(e) => setSettings({ ...settings, nagadPersonal: e.target.value })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Discord Contact Form Webhook URL</label>
                  <input
                    type="url"
                    required
                    value={settings.discordWebhook}
                    onChange={(e) => setSettings({ ...settings, discordWebhook: e.target.value })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex items-center justify-between">
              {saveSuccess ? (
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-4 py-2.5 rounded-xl">
                  ✓ Settings saved successfully!
                </span>
              ) : (
                <span></span>
              )}

              <button
                type="submit"
                className="px-8 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-amber-600/20"
              >
                Save All Settings
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}