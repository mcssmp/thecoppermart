"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

export default function AdminCategoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  // The Copper Mart Brand Details
  const shopInfo = {
    name: "The Copper Mart",
    logo: "https://i.ibb.co/60BFG6Zj/1c5a6965973a047659b56679013cc9eb-Photoroom.png",
  };

  // অ্যাডমিন ট্যাবস
  const adminTabs = [
    { name: "Overview", path: "/admin" },
    { name: "Orders", path: "/admin/orders" },
    { name: "Products", path: "/admin/products" },
    { name: "Categories", path: "/admin/catagory", active: true },
    { name: "Coupons", path: "/admin/coupons" },
    { name: "Settings", path: "/admin/settings" },
  ];

  // ডামি ক্যাটাগরি লিস্ট (Database থেকে ডায়নামিকভাবে আসবে)
  const [categories, setCategories] = useState([
    {
      id: "cat_1",
      name: "Gift Cards",
      slug: "gift-cards",
      description: "PSN, Xbox, Steam & Apple digital gift cards",
      icon: "🎁",
      productCount: 14,
      isActive: true,
    },
    {
      id: "cat_2",
      name: "Gaming Subscriptions",
      slug: "gaming-subscriptions",
      description: "Discord Nitro, Spotify Premium, Game Pass",
      icon: "⚡",
      productCount: 8,
      isActive: true,
    },
    {
      id: "cat_3",
      name: "In-Game Top-Up",
      slug: "in-game-top-up",
      description: "PUBG UC, Free Fire Diamonds, Valorant Points",
      icon: "💎",
      productCount: 22,
      isActive: true,
    },
  ]);

  // নতুন ক্যাটাগরি বা এডিট এর স্টেট
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    icon: "📦",
    isActive: true,
  });

  // মোডাল ওপেন হ্যান্ডলার
  const openModal = (category = null) => {
    if (category) {
      setEditingCategory(category);
      setFormData(category);
    } else {
      setEditingCategory(null);
      setFormData({
        name: "",
        slug: "",
        description: "",
        icon: "📦",
        isActive: true,
      });
    }
    setIsModalOpen(true);
  };

  // সেভ বা আপডেট হ্যান্ডলার
  const handleSaveCategory = (e) => {
    e.preventDefault();
    if (editingCategory) {
      // এডিট করা
      setCategories(
        categories.map((cat) => (cat.id === editingCategory.id ? { ...cat, ...formData } : cat))
      );
    } else {
      // নতুন ক্যাটাগরি যোগ করা
      const newCat = {
        ...formData,
        id: `cat_${Date.now()}`,
        productCount: 0,
      };
      setCategories([...categories, newCat]);
    }
    setIsModalOpen(false);
  };

  // ক্যাটাগরি ডিলিট হ্যান্ডলার
  const handleDeleteCategory = (id) => {
    if (confirm("Are you sure you want to delete this category?")) {
      setCategories(categories.filter((cat) => cat.id !== id));
    }
  };

  // সার্চ ফিল্টার
  const filteredCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.slug.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Head>
        <title>Categories - Admin Control Panel | {shopInfo.name}</title>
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
              <h1 className="text-2xl font-bold tracking-tight text-white mt-1">Category Management</h1>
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

        {/* Main Content Box */}
        <div className="max-w-7xl mx-auto">
          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mb-6">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0f141c] border border-slate-800 rounded-xl px-4 py-2.5 pl-10 text-xs text-slate-200 focus:outline-none focus:border-amber-500 transition"
              />
              <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs">🔍</span>
            </div>

            {/* Add Category Button */}
            <button
              onClick={() => openModal()}
              className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-amber-600/20 flex items-center justify-center gap-2"
            >
              <span>+</span> Add New Category
            </button>
          </div>

          {/* Category Table / Grid */}
          <div className="bg-[#0f141c] border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#151b26] text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="py-4 px-6">Category</th>
                    <th className="py-4 px-6">Slug</th>
                    <th className="py-4 px-6">Description</th>
                    <th className="py-4 px-6 text-center">Products</th>
                    <th className="py-4 px-6 text-center">Status</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredCategories.length > 0 ? (
                    filteredCategories.map((cat) => (
                      <tr key={cat.id} className="hover:bg-slate-800/30 transition">
                        <td className="py-4 px-6 font-semibold text-slate-100 flex items-center gap-3">
                          <span className="text-xl p-2 bg-[#151b26] border border-slate-800 rounded-lg">{cat.icon}</span>
                          <span>{cat.name}</span>
                        </td>
                        <td className="py-4 px-6 font-mono text-slate-400">{cat.slug}</td>
                        <td className="py-4 px-6 text-slate-400 max-w-xs truncate">{cat.description || "—"}</td>
                        <td className="py-4 px-6 text-center font-bold text-amber-400">{cat.productCount}</td>
                        <td className="py-4 px-6 text-center">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              cat.isActive
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                : "bg-slate-700/30 text-slate-400 border border-slate-700"
                            }`}
                          >
                            {cat.isActive ? "ACTIVE" : "INACTIVE"}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex justify-end items-center gap-2">
                            <button
                              onClick={() => openModal(cat)}
                              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition font-medium"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteCategory(cat.id)}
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
                      <td colSpan="6" className="py-12 text-center text-slate-500">
                        No categories found. Click "+ Add New Category" to create one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Add / Edit Category Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#0f141c] border border-slate-800 w-full max-w-lg rounded-2xl p-6 relative shadow-2xl">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
                <h3 className="text-lg font-bold text-slate-100">
                  {editingCategory ? "Edit Category" : "Add New Category"}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white text-lg">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveCategory} className="space-y-4 text-xs">
                <div className="grid grid-cols-4 gap-3">
                  <div className="col-span-1">
                    <label className="text-slate-400 block mb-1 font-semibold">Icon / Emoji</label>
                    <input
                      type="text"
                      value={formData.icon}
                      onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-center text-lg text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="col-span-3">
                    <label className="text-slate-400 block mb-1 font-semibold">Category Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Gift Cards"
                      value={formData.name}
                      onChange={(e) => {
                        const name = e.target.value;
                        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
                        setFormData({ ...formData, name, slug });
                      }}
                      className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Slug</label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-semibold">Description</label>
                  <textarea
                    rows="3"
                    placeholder="Short summary about products in this category..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-[#151b26] border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500"
                  ></textarea>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="catActive"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="accent-amber-600 rounded"
                  />
                  <label htmlFor="catActive" className="text-slate-300 font-semibold cursor-pointer">
                    Active Category (Visible to Customers)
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
                    Save Category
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