"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

export default function ClientHomePage() {
  const [contactName, setContactName] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);

  // The Copper Mart Brand Details
  const shopInfo = {
    name: "The Copper Mart",
    logo: "https://i.ibb.co/60BFG6Zj/1c5a6965973a047659b56679013cc9eb-Photoroom.png",
    whatsapp: "01566098082",
    facebook: "https://www.facebook.com/profile.php?id=61592403489571",
    instagram: "https://www.instagram.com/thecoppermart",
    discord: "https://discord.gg/dmrZCYa5qv",
    contactWebhook: "https://discord.com/api/webhooks/1527947316718211092/ZwL9M0ewNdMBWOlBHdERyc4wvmVN8k_elaL3QUFppShs6wi10i8-hgFh6sRa_G0cy6bg",
  };

  // Sample Featured Products (Database থেকে অটোমেটিক আসবে)
  const featuredProducts = [
    {
      id: "1",
      title: "PlayStation Network Gift Card",
      slug: "psn-network-card",
      subtitle: "Instant Digital Code",
      category: "Gift Cards",
      price: 1200,
      oldPrice: 1500,
      badge: "Hot",
      monogram: "PSN",
      gradient: "linear-gradient(135deg, #1e1b4b, #312e81)",
    },
    {
      id: "2",
      title: "Discord Nitro 1 Month",
      slug: "discord-nitro-1-month",
      subtitle: "Boost Your Server",
      category: "Gaming Subscriptions",
      price: 450,
      oldPrice: 550,
      badge: "Best Seller",
      monogram: "NITRO",
      gradient: "linear-gradient(135deg, #31104b, #581c87)",
    },
    {
      id: "3",
      title: "Spotify Premium 3 Months",
      slug: "spotify-premium-3-months",
      subtitle: "Ad-Free Music Experience",
      category: "Gaming Subscriptions",
      price: 350,
      oldPrice: 400,
      badge: "New",
      monogram: "SPOT",
      gradient: "linear-gradient(135deg, #064e3b, #047857)",
    },
  ];

  // Discord Webhook মেসেজ সেন্ড করার হ্যান্ডলার
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactName || !contactMsg) return;

    setIsSending(true);
    try {
      await fetch(shopInfo.contactWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embeds: [
            {
              title: "📩 New Contact Message",
              color: 14261011, // Copper/Amber Color
              fields: [
                { name: "Sender / Email", value: contactName, inline: true },
                { name: "Message", value: contactMsg },
              ],
              footer: { text: "The Copper Mart Website Contact Form" },
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });

      setSendSuccess(true);
      setContactName("");
      setContactMsg("");
      setTimeout(() => setSendSuccess(false), 4000);
    } catch (error) {
      console.error("Failed to send webhook message:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <Head>
        <title>{shopInfo.name} - Instant Digital Goods & Top-Up</title>
        <link rel="shortcut icon" href={shopInfo.logo} />
      </Head>

      <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-amber-500 selection:text-black">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-40 bg-[#07090e]/80 backdrop-blur-md border-b border-slate-800/80 px-4 md:px-10 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link href="/client" className="flex items-center gap-3">
              <div className="relative w-10 h-10 bg-[#0f141c] border border-amber-500/30 rounded-xl p-1.5 flex items-center justify-center">
                <Image src={shopInfo.logo} alt={shopInfo.name} width={32} height={32} className="object-contain" />
              </div>
              <span className="font-extrabold text-lg md:text-xl tracking-tight text-white">{shopInfo.name}</span>
            </Link>

            <div className="flex items-center gap-4">
              <Link href="/client/product" className="text-sm font-semibold text-slate-300 hover:text-amber-400 transition hidden sm:block">
                All Products
              </Link>
              <Link href="/client/dashboard" className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl transition shadow-lg shadow-amber-600/20">
                Dashboard
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Banner Section */}
        <section className="relative px-4 md:px-10 py-16 md:py-24 max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold mb-6">
            <span>🚀 Instant Key Delivery & 24/7 Support</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white max-w-4xl leading-tight">
            Elevate Your Gaming & Digital Experience with <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">{shopInfo.name}</span>
          </h1>

          <p className="mt-6 text-slate-400 text-sm md:text-base max-w-2xl leading-relaxed">
            Get instant access to gift cards, game top-ups, and subscriptions with safe and reliable bKash payments and 24/7 Discord support.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/client/product" className="px-6 py-3.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold rounded-xl text-sm transition shadow-xl shadow-amber-600/20">
              Browse Store Catalog 🛒
            </Link>
            <a href={shopInfo.discord} target="_blank" rel="noreferrer" className="px-6 py-3.5 bg-[#0f141c] border border-slate-800 hover:border-slate-700 text-slate-200 font-bold rounded-xl text-sm transition">
              Join Discord Server 💬
            </a>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="px-4 md:px-10 py-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: "⚡", title: "Instant Delivery", desc: "Get your digital keys and product logins within seconds." },
            { icon: "🛡️", title: "Safe & Secure Payment", desc: "Pay seamlessly using bKash Send Money & local options." },
            { icon: "💬", title: "24/7 Customer Support", desc: "Reach out via Discord or WhatsApp for instant help." },
          ].map((feat, index) => (
            <div key={index} className="bg-[#0f141c] border border-slate-800/80 rounded-2xl p-6 hover:border-amber-500/30 transition">
              <span className="text-3xl">{feat.icon}</span>
              <h3 className="text-lg font-bold text-white mt-3">{feat.title}</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </section>

        {/* Featured Products Section */}
        <section className="px-4 md:px-10 py-16 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-500">Popular Choice</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">Featured Products</h2>
            </div>
            <Link href="/client/product" className="text-xs font-bold text-amber-400 hover:underline">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-[#0f141c] border border-slate-800/80 rounded-2xl overflow-hidden hover:border-amber-500/40 transition duration-300 group flex flex-col justify-between">
                <div className="h-44 w-full relative p-4 flex flex-col justify-between" style={{ background: product.gradient }}>
                  <span className="self-start px-2.5 py-1 bg-black/40 backdrop-blur-md text-amber-400 border border-amber-500/30 text-[10px] font-extrabold uppercase rounded-lg">
                    {product.badge}
                  </span>
                  <div className="flex items-center justify-center h-full">
                    <span className="text-3xl font-black text-white/30 tracking-widest">{product.monogram}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold text-amber-500 uppercase">{product.category}</span>
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-amber-400 transition mt-1">{product.title}</h3>
                    <p className="text-xs text-slate-400 mt-1">{product.subtitle}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800/60 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-500 line-through mr-2">৳{product.oldPrice}</span>
                      <span className="text-lg font-extrabold text-amber-400">৳{product.price}</span>
                    </div>
                    <Link href={`/client/product`} className="px-3.5 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl transition">
                      Order Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Us Form (Sends to Discord Webhook) */}
        <section className="px-4 md:px-10 py-16 max-w-4xl mx-auto">
          <div className="bg-[#0f141c] border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl">
            <h2 className="text-2xl font-bold text-white text-center">Have Any Questions?</h2>
            <p className="text-xs text-slate-400 text-center mt-1">Send us a direct message. Our team will respond on Discord/WhatsApp.</p>

            <form onSubmit={handleContactSubmit} className="mt-8 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Your Name / Contact Info</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John / Discord Tag / Email"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full bg-[#151b26] border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Message</label>
                <textarea
                  rows="4"
                  required
                  placeholder="How can we help you?"
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  className="w-full bg-[#151b26] border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-amber-500"
                ></textarea>
              </div>

              {sendSuccess && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs text-center font-semibold">
                  ✓ Message sent successfully to our Discord support team!
                </div>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-sm transition shadow-lg shadow-amber-600/20 disabled:opacity-50"
              >
                {isSending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#05070a] border-t border-slate-800/80 px-4 md:px-10 py-10 mt-16 text-xs text-slate-400">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <Image src={shopInfo.logo} alt={shopInfo.name} width={28} height={28} className="object-contain" />
              <span className="font-bold text-slate-200">{shopInfo.name}</span>
            </div>

            <p>© {new Date().getFullYear()} {shopInfo.name}. All rights reserved.</p>

            <div className="flex gap-4">
              <a href={shopInfo.facebook} target="_blank" rel="noreferrer" className="hover:text-amber-400 transition">Facebook</a>
              <a href={shopInfo.instagram} target="_blank" rel="noreferrer" className="hover:text-amber-400 transition">Instagram</a>
              <a href={shopInfo.discord} target="_blank" rel="noreferrer" className="hover:text-amber-400 transition">Discord</a>
              <a href={`https://wa.me/${shopInfo.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-amber-400 transition">WhatsApp</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}