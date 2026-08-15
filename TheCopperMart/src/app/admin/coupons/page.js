"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

export default function AdminCouponPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);

  // The Copper Mart Brand Details
  const shopInfo = {
    name: "The Copper Mart",
    logo: "https://i.ibb.co/60BFG6Zj/1c5a6965973a047659b56679013cc9eb-Photoroom.png",
  };

  // অ্যাডমিন নেভিগেশন ট্যাব
  const adminTabs = [
    { name: "Overview", path: "/admin" },
    { name: "Orders", path: "/admin/orders" },
    { name: "Products", path: "/admin/products" },
    { name: "Categories", path: "/admin/catagory" },
    { name: "Coupons", path: "/admin/cupon", active: true },
    { name: "Settings", path: "/admin/settings" },
  ];

  // ডামি কুপন ডাটা
  const [coupons, setCoupons] = useState([
    {
      id: "coup_1",
      code: "COPPER10",
      discountType: "percentage", // percentage / fixed
      discountValue: 10, // 10%
      minSpend: 500,
      usageLimit: 100,
      usedCount: 14,
      expiresAt: "2026-12-31",
      isActive: true,
    },
    {
      id: "coup_2",
      code: "BKASH50",
      discountType: "fixed",
      discountValue: 50, // ৳50 Off
      minSpend: 1000,
      usageLimit: 50,
      usedCount: 50,
      expiresAt: "2026-08-01",
      isActive: false,
    },
  ]);

  // ফরম স্টেট
  const [formData, setFormData] = useState({
    code: "",
    discountType: "percentage",
    discountValue: 0,
    minSpend: 0,
    usageLimit: 100,
    expiresAt: "",
    isActive: true,
  });

  // মোডাল ওপেন হ্যান্ডলার
  const openModal = (coupon = null) => {
    if (coupon) {
      setEditingCoupon(coupon);
      setFormData(coupon);
    } else {
      setEditingCoupon(null);
      setFormData({
        code: "",
        discountType: "percentage",
        discountValue: 0,
        minSpend: 0,
        usageLimit: 100,
        expiresAt: "",
        isActive: true,
      });
    }
    setIsModalOpen(true);
  };

  // কুপন সেভ / আপডেট
  const handleSaveCoupon = (e) => {
    e.preventDefault();
    if (editingCoupon) {
      setCoupons(
        coupons.map((c) => (c.id === editingCoupon.id ? { ...c, ...formData } : c))
      );
    } else {
      const newCoupon = {
        ...formData,
        id: `coup_${Date.now()}`,
        code: formData.code.toUpperCase(),
        usedCount: 0,
      };
      setCoupons([...coupons, newCoupon]);
    }
    setIsModalOpen(false);
  };

  // কুপন ডিলিট
  const handleDeleteCoupon = (id) => {
    if (confirm("Are you sure you want to delete this coupon?")) {
      setCoupons(coupons.filter((c) => c.id !== id));
    }
  };

  // কুপন সার্চ ফিল্টার
  const filteredCoupons = coupons.filter((c) =>
    c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Head>
        <title>Coupon Management - {shopInfo.name}</title>
        <link rel="shortcut icon" href={shopInfo.logo} />
      </Head>

      <div className="min-h-screen bg-[#07090e] text-slate-100 p-4 md:p-10 font-sans">
        {/* Top Header */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 bg-[#0f141c] border border-amber-500/20 rounded-xl p-2 flex items-center justify-center">
              <Image src={shopInfo.logo} alt={shopInfo.name} width={40} height={40} className="object-contain" />
            </div>
            <div>
              <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-md text-[10px] font-bold uppercase tracking-wider">
                🛡️ Control Panel
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-white mt-1">Discount Coupons</h1>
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

        {/* Main Content Area */}
        <div className="max-w-7xl mx-auto">
          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search coupon codes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0f141c] border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-xs text-slate-200 focus:outline-none focus:border-amber-500 transition"
              />
              <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs">🔍</span>
            </div>

            <button
              onClick={() => openModal()}
              className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-amber-600/20 flex items-center justify-center gap-2"
            >
              <span>+</span> Create Coupon
            </button>
          </div>

          {/* Coupons Table */}
          <div className="bg-[#0f141c] border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#151b26] text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="py-4 px-6">Coupon Code</th>
                    <th className="py-4 px-6">Discount</th>
                    <th className="py-4 px-6">Min Spend</th>
                    <th className="py-4 px-6 text-center">Usage</th>
                    <th className="py-4 px-6">Expiry Date</th>
                    <th className="py-4 px-6 text-center">Status</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredCoupons.length > 0 ? (
                    filteredCoupons.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-800/30 transition">
                        <td className="py-4 px-6 font-mono font-bold text-amber-400 text-sm tracking-wide">
                          🎟️ {c.code}
                        </td>
                        <td className="py-4 px-6 font-semibold text-slate-100">
                          {c.discountType === "percentage" ? `${c.discountValue}% OFF` : `৳${c.discountValue} OFF`}
                        </td>
                        <td className="py-4 px-6 text-slate-400">৳{c.minSpend}</td>
                        <td className="py-4 px-6 text-center text-slate-300">
                          <span className="font-bold text-amber-500">{c.usedCount}</span> / {c.usageLimit}
                        </td>
                        <td className="py-4 px-6 text-slate-400 font-mono">{c.expiresAt || "No Expiry"}</td>
                        <td className="py-4 px-6 text-center">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              c.isActive
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                : "bg-red-500/20 text-red-400 border border-red-500/30"
                            }`}
                          >
                            {c.isActive ? "ACTIVE" : "EXPIRED/INACTIVE"}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex justify-end items-center gap-2">
                            <button
                              onClick={() => openModal(c)}
                              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition font-medium"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteCoupon(c.id)}
                              className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-lg transition font-medium"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="py-12 text-center text-slate-500">
                        No coupon codes found. Click "+ Create Coupon" to add one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Modal Form */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#0f141c] border border-slate-800 w-full max-w-lg rounded-2xl p-6 relative shadow-2xl">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
                <h3 className="text-lg font-bold text-slate-100">
                  {editingCoupon ? "Edit Coupon" : "Create New Coupon"}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white text-lg">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveCoupon} className="space-y-4 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Coupon Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. COPPER20"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 font-mono font-bold text-amber-400 focus:outline-none focus:border-amber-500 uppercase"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">Discount Type</label>
                    <select
                      value={formData.discountType}
                      onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-amber-500"
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed Amount (৳)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">
                      Discount Value ({formData.discountType === "percentage" ? "%" : "৳"})
                    </label>
                    <input
                      type="number"
                      required
                      value={formData.discountValue}
                      onChange={(e) => setFormData({ ...formData, discountValue: Number(e.target.value) })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">Minimum Spend (৳)</label>
                    <input
                      type="number"
                      value={formData.minSpend}
                      onChange={(e) => setFormData({ ...formData, minSpend: Number(e.target.value) })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 font-semibold">Usage Limit</label>
                    <input
                      type="number"
                      value={formData.usageLimit}
                      onChange={(e) => setFormData({ ...formData, usageLimit: Number(e.target.value) })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Expiry Date</label>
                  <input
                    type="date"
                    value={formData.expiresAt}
                    onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="coupActive"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="accent-amber-600 rounded"
                  />
                  <label htmlFor="coupActive" className="text-slate-300 font-semibold cursor-pointer">
                    Active Coupon Code
                  </label>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 bg-slate-800 text-slate-300 rounded-xl font-medium hover:bg-slate-700 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-500 transition shadow-lg shadow-amber-600/20"
                  >
                    Save Coupon
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}