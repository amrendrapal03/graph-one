"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import { useSignals } from "@/context/SignalContext";
import { fetchApiProducts, mapApiToCard, type ProductCard } from "@/data/fetchProducts";

// Helper for image fallback or google favicons
const PLACEHOLDER_DOMAINS = new Set(["theresanaiforthat.com"]);

function ProductLogo({
  domain,
  name,
  logoUrl,
  className,
}: {
  domain: string;
  name: string;
  logoUrl?: string;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);
  const source =
    logoUrl ||
    (domain && !PLACEHOLDER_DOMAINS.has(domain)
      ? `https://www.google.com/s2/favicons?sz=128&domain=${domain}`
      : "");

  if (errored || !source) {
    return (
      <div
        className={`flex items-center justify-center bg-[#222222] text-white font-bold ${className ?? ""}`}
      >
        {name?.charAt(0)?.toUpperCase() ?? "?"}
      </div>
    );
  }

  return (
    <img src={source} alt={name} className={className} onError={() => setErrored(true)} />
  );
}

// Get creator name from slug
function getProductCreator(slug: string): string {
  const map: Record<string, string> = {
    chatgpt: "OpenAI",
    claude: "Anthropic",
    perplexity: "Perplexity AI",
    "github-copilot": "GitHub",
    midjourney: "Midjourney",
    cursor: "Anysphere",
    runway: "Runway",
    elevenlabs: "ElevenLabs",
    "notion-ai": "Notion",
    descript: "Descript",
    "canva-ai": "Canva",
    "stable-diffusion": "Stability AI",
    sora: "OpenAI",
    gemini: "Google",
    "dall-e": "OpenAI",
    suno: "Suno",
    devin: "Cognition AI",
    v0: "Vercel",
    "figma-ai": "Figma",
    grammarly: "Grammarly",
    jasper: "Jasper AI",
    synthesia: "Synthesia",
    heygen: "HeyGen",
    lindy: "Lindy",
    replit: "Replit",
    pika: "Pika Labs",
    "copy-ai": "Copy.ai",
    superhuman: "Superhuman",
    "leonardo-ai": "Leonardo AI",
    udio: "Udio",
    phind: "Phind",
    tome: "Tome",
    "luma-dream-machine": "Luma AI",
    "flux-1": "Black Forest Labs",
    "elevenlabs-reader": "ElevenLabs"
  };
  return map[slug] || "AI Lab";
}

// Convert category display tab label to internal category matching key
function getCategoryFilterKey(label: string): string {
  if (label.startsWith("All")) return "All";
  if (label.includes("Agents")) return "agents";
  if (label.includes("Coding")) return "code";
  if (label.includes("Infrastructure")) return "infrastructure";
  if (label.includes("Search")) return "search";
  if (label.includes("Video")) return "video";
  if (label.includes("Voice")) return "voice";
  return label;
}

const fallbackProducts: ProductCard[] = [
  { id: 1, slug: "cursor", name: "Cursor", tagline: "The AI-first code editor built for speed and vibe coding.", categories: ["Code", "Developer Tools"], badge: "🔥 Trending in Coding", likes: "8.3K", comments: "173", domain: "cursor.sh" },
  { id: 2, slug: "claude", name: "Claude", tagline: "AI assistant for thoughtful work and collaboration.", categories: ["Chat", "Productivity"], badge: "❤️ Most used this week", likes: "6.7K", comments: "89", domain: "claude.ai" },
  { id: 3, slug: "midjourney", name: "Midjourney", tagline: "AI image generator for creators and designers.", categories: ["Image", "Design"], badge: "⭐ Top rated in Image", likes: "5.5K", comments: "386", domain: "midjourney.com" },
  { id: 4, slug: "chatgpt", name: "ChatGPT", tagline: "Conversational AI for any question or task.", categories: ["Chat", "Artificial Intelligence"], badge: "❤️ Most used this week", likes: "5.1K", comments: "341", domain: "chat.openai.com" },
  { id: 5, slug: "runway", name: "Runway", tagline: "AI video creation platform for everyone.", categories: ["Video", "Audio"], badge: "⬆️ Fastest growing", likes: "3.9K", comments: "210", domain: "runwayml.com" },
  { id: 6, slug: "elevenlabs", name: "ElevenLabs", tagline: "AI voice synthesis and audio tools.", categories: ["Voice", "Audio"], badge: "🔥 Trending in Voice", likes: "3.2K", comments: "175", domain: "elevenlabs.io" },
  { id: 7, slug: "perplexity", name: "Perplexity", tagline: "AI search engine for real-time answers.", categories: ["Search", "Productivity"], badge: "❤️ Most used this week", likes: "2.9K", comments: "144", domain: "perplexity.ai" },
  { id: 8, slug: "notion-ai", name: "Notion AI", tagline: "AI notes, docs and knowledge workspace.", categories: ["Productivity", "Writing"], badge: "", likes: "2.6K", comments: "128", domain: "notion.so" },
  { id: 9, slug: "descript", name: "DescriptAI", tagline: "Edit audio & video like a doc.", categories: ["Video", "Audio"], badge: "", likes: "2.3K", comments: "98", domain: "descript.com" },
  { id: 10, slug: "canva-ai", name: "Canva AI", tagline: "Design anything with AI, together.", categories: ["Design", "Productivity"], badge: "", likes: "2.1K", comments: "86", domain: "canva.com" },
  { id: 11, slug: "github-copilot", name: "GitHub Copilot", tagline: "AI pair programmer that suggests code in real time.", categories: ["Code", "Developer Tools"], badge: "🔥 Trending in Coding", likes: "7.8K", comments: "412", domain: "github.com" },
  { id: 12, slug: "stable-diffusion", name: "Stable Diffusion", tagline: "Open-source AI image generation model.", categories: ["Image", "Design"], badge: "", likes: "4.2K", comments: "267", domain: "stability.ai" },
  { id: 13, slug: "sora", name: "Sora", tagline: "AI video generation from text prompts by OpenAI.", categories: ["Video", "Agents"], badge: "⬆️ Fastest growing", likes: "4.8K", comments: "523", domain: "openai.com" },
  { id: 14, slug: "gemini", name: "Google Gemini", tagline: "Multimodal AI model by Google for text, code, and images.", categories: ["Chat", "Agents"], badge: "❤️ Most used this week", likes: "4.5K", comments: "198", domain: "gemini.google.com" },
  { id: 15, slug: "dall-e", name: "DALL·E 3", tagline: "Generate images from natural language descriptions.", categories: ["Image", "Artificial Intelligence"], badge: "", likes: "3.8K", comments: "245", domain: "openai.com" },
  { id: 16, slug: "suno", name: "Suno", tagline: "Generate full songs with vocals and instruments from text.", categories: ["Voice", "Audio"], badge: "🔥 Trending in Voice", likes: "3.1K", comments: "189", domain: "suno.com" },
  { id: 17, slug: "devin", name: "Devin", tagline: "Autonomous AI software engineer that codes, tests, and deploys.", categories: ["Code", "Agents"], badge: "⬆️ Fastest growing", likes: "5.2K", comments: "634", domain: "cognition.ai" },
  { id: 18, slug: "v0", name: "v0 by Vercel", tagline: "Generate production-ready UI from text prompts.", categories: ["Code", "Design"], badge: "🔥 Trending in Coding", likes: "4.1K", comments: "312", domain: "v0.dev" },
  { id: 19, slug: "figma-ai", name: "Figma AI", tagline: "AI design tools built into Figma for faster workflows.", categories: ["Design", "Productivity"], badge: "", likes: "2.8K", comments: "156", domain: "figma.com" },
  { id: 20, slug: "grammarly", name: "Grammarly", tagline: "AI writing assistant for grammar, tone, and clarity.", categories: ["Productivity", "Writing"], badge: "", likes: "3.4K", comments: "201", domain: "grammarly.com" },
  { id: 21, slug: "jasper", name: "Jasper", tagline: "AI platform for marketing content and brand copy.", categories: ["Productivity", "Writing"], badge: "", likes: "1.9K", comments: "87", domain: "jasper.ai" },
  { id: 22, slug: "synthesia", name: "Synthesia", tagline: "Create AI avatar videos in minutes, no camera needed.", categories: ["Video", "Productivity"], badge: "", likes: "2.4K", comments: "134", domain: "synthesia.io" },
  { id: 23, slug: "heygen", name: "HeyGen", tagline: "AI video generation with talking avatars for business.", categories: ["Video", "Productivity"], badge: "", likes: "2.0K", comments: "98", domain: "heygen.com" },
  { id: 24, slug: "lindy", name: "Lindy AI", tagline: "Build AI agents that handle email, scheduling, and workflows.", categories: ["Agents", "Productivity"], badge: "⬆️ Fastest growing", likes: "1.6K", comments: "67", domain: "lindy.ai" },
  { id: 25, slug: "replit", name: "Replit AI", tagline: "AI coding assistant built into the Replit cloud IDE.", categories: ["Code", "Developer Tools"], badge: "", likes: "2.7K", comments: "156", domain: "replit.com" },
  { id: 26, slug: "pika", name: "Pika", tagline: "Turn text or images into short stylized video clips.", categories: ["Video", "Image"], badge: "", likes: "1.8K", comments: "94", domain: "pika.art" },
  { id: 27, slug: "copy-ai", name: "Copy.ai", tagline: "AI copywriting for emails, ads, and marketing at scale.", categories: ["Productivity", "Writing"], badge: "", likes: "1.5K", comments: "72", domain: "copy.ai" },
  { id: 28, slug: "superhuman", name: "Superhuman", tagline: "AI-powered email client built for speed and inbox zero.", categories: ["Productivity", "Chat"], badge: "", likes: "1.9K", comments: "104", domain: "superhuman.com" },
  { id: 29, slug: "leonardo-ai", name: "Leonardo AI", tagline: "AI image generation for game art and concept design.", categories: ["Image", "Design"], badge: "", likes: "1.7K", comments: "88", domain: "leonardo.ai" },
  { id: 30, slug: "udio", name: "Udio", tagline: "Create original music tracks in any style with AI.", categories: ["Voice", "Audio"], badge: "", likes: "2.2K", comments: "145", domain: "udio.com" },
];

const categoryPills = [
  { label: "All Products (12,543)", activeLabel: "All" },
  { label: "AI Agents (1,248)", activeLabel: "Agents" },
  { label: "AI Infrastructure (927)", activeLabel: "Infrastructure" },
  { label: "AI Coding (1,102)", activeLabel: "Coding" },
  { label: "AI Search (956)", activeLabel: "Search" },
  { label: "AI Video (732)", activeLabel: "Video" },
];

const collections = [
  {
    title: "Best AI Agent Tools",
    count: 27,
    category: "Agents",
    bg: "linear-gradient(135deg, #FFF5F6 0%, #FFFDFD 100%)",
    border: "border-[#FF385C]/20",
    iconBg: "bg-[#FF385C]/15 text-[#FF385C]",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.467 5.99 5.99 0 0 0-1.925 3.546 5.974 5.974 0 0 1-2.133-1A3.75 3.75 0 0 0 12 18Z"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75a3.75 3.75 0 1 1 6 0M12 2.25v3.375m0 13.5v2.625M2.25 12h3.375m13.5 0H21.75"/>
      </svg>
    )
  },
  {
    title: "Top AI Coding Tools",
    count: 18,
    category: "Coding",
    bg: "linear-gradient(135deg, #FAF8FF 0%, #FFF 100%)",
    border: "border-[#8B4DF6]/20",
    iconBg: "bg-[#8B4DF6]/15 text-[#8B4DF6]",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"/>
      </svg>
    )
  },
  {
    title: "AI Search Engines",
    count: 12,
    category: "Search",
    bg: "linear-gradient(135deg, #F5F9FF 0%, #FFF 100%)",
    border: "border-[#3B82F6]/20",
    iconBg: "bg-[#3B82F6]/15 text-[#3B82F6]",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z"/>
      </svg>
    )
  },
  {
    title: "AI Video Generators",
    count: 15,
    category: "Video",
    bg: "linear-gradient(135deg, #FFFBF5 0%, #FFF 100%)",
    border: "border-[#EF4444]/20",
    iconBg: "bg-[#EF4444]/15 text-[#EF4444]",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l-4.5 3v-6l4.5 3z"/>
      </svg>
    )
  },
  {
    title: "LLM Platforms",
    count: 9,
    category: "Chat",
    bg: "linear-gradient(135deg, #F5FDF9 0%, #FFF 100%)",
    border: "border-[#10B981]/20",
    iconBg: "bg-[#10B981]/15 text-[#10B981]",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.12 2.99 2.68 3.22l.89.13a.75.75 0 01.6.75v3.13a.4.4 0 00.66.3l3.6-3.1a.75.75 0 01.49-.18h6.22c1.56 0 2.68-1.39 2.68-3.04v-6.26c0-1.65-1.12-3.04-2.68-3.04H4.43c-1.56 0-2.68 1.39-2.68 3.04v6.26z"/>
      </svg>
    )
  }
];

const newLaunchesProducts = [
  { id: "nl1", slug: "phind", name: "Phind Code Search", tagline: "Search engine for developers that writes code directly.", categories: ["Code", "Search"], badge: "✨ New Launch", likes: "1.2K", comments: "45", domain: "phind.com", timeAgo: "2h ago" },
  { id: "nl2", slug: "tome", name: "Tome 3.0", tagline: "AI-powered presentation builder to shape ideas into narratives.", categories: ["Productivity", "Design"], badge: "✨ New Launch", likes: "892", comments: "31", domain: "tome.app", timeAgo: "3h ago" },
  { id: "nl3", slug: "luma-dream-machine", name: "Luma Dream Machine", tagline: "High-fidelity AI video generator built on a transformer model.", categories: ["Video", "Image"], badge: "✨ New Launch", likes: "2.4K", comments: "89", domain: "lumalabs.ai", timeAgo: "5h ago" },
  { id: "nl4", slug: "flux-1", name: "Black Forest FLUX.1", tagline: "State-of-the-art open-weights image generation model.", categories: ["Image", "Design"], badge: "✨ New Launch", likes: "3.1K", comments: "112", domain: "blackforestlabs.ai", timeAgo: "6h ago" },
  { id: "nl5", slug: "elevenlabs-reader", name: "ElevenLabs Reader", tagline: "Listen to any article, PDF, or text in premium AI voices.", categories: ["Voice", "Audio"], badge: "✨ New Launch", likes: "1.5K", comments: "54", domain: "elevenlabs.io", timeAgo: "8h ago" }
];

const mostSearched = [
  { name: "Databricks", domain: "databricks.com" },
  { name: "Notion", domain: "notion.so" },
  { name: "Pinecone", domain: "pinecone.io" },
  { name: "Weaviate", domain: "weaviate.io" },
  { name: "LangChain", domain: "langchain.com" },
];

export default function ProductsPage() {
  const { searchTerm, setSearchTerm } = useSignals();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort] = useState<"popular" | "newest">("popular");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Toggles for dynamic sections
  const [showAllFeatured, setShowAllFeatured] = useState(false);
  const [showAllLaunches, setShowAllLaunches] = useState(false);
  const [showMoreTrending, setShowMoreTrending] = useState(false);
  const [showMoreDropdown, setShowMoreDropdown] = useState(false);

  // Real dynamic product records from backend
  const [products, setProducts] = useState<ProductCard[]>(fallbackProducts);

  // Upvote custom state to match Product Hunt feel
  const [upvotedState, setUpvotedState] = useState<Record<string, number>>({});
  const [upvotedProducts, setUpvotedProducts] = useState<Record<string, boolean>>({});

  // Dynamic stats calculated from the current products array
  const { totalProducts, newLaunches, totalUpvotesToday, activeBuilders } = React.useMemo(() => {
    const parseLikes = (likesStr: string): number => {
      if (likesStr.endsWith("K")) return Math.round(parseFloat(likesStr.replace("K", "")) * 1000);
      return parseInt(likesStr) || 0;
    };

    const totalProductsVal = products.length;
    const newLaunchesVal = products.filter(p => p.badge?.toLowerCase().includes("new") || p.badge?.toLowerCase().includes("launch")).length || 3;

    const likesSum = products.reduce((acc, p) => acc + parseLikes(p.likes), 0);
    let upvotesTodayVal = "";
    if (likesSum >= 1000000) upvotesTodayVal = `${(likesSum / 1000000).toFixed(1)}M`;
    else if (likesSum >= 1000) upvotesTodayVal = `${(likesSum / 1000).toFixed(1)}K`;
    else upvotesTodayVal = String(likesSum);

    const makers = new Set();
    products.forEach((p) => {
      makers.add(getProductCreator(p.slug));
    });
    let activeBuildersVal = "";
    const buildersCount = makers.size;
    if (buildersCount >= 1000000) activeBuildersVal = `${(buildersCount / 1000000).toFixed(1)}M`;
    else if (buildersCount >= 1000) activeBuildersVal = `${(buildersCount / 1000).toFixed(1)}K`;
    else activeBuildersVal = String(buildersCount);

    return {
      totalProducts: totalProductsVal,
      newLaunches: newLaunchesVal,
      totalUpvotesToday: upvotesTodayVal,
      activeBuilders: activeBuildersVal,
    };
  }, [products]);

  // Dynamic category count pills mapping
  const categoryCounts = React.useMemo(() => {
    const counts = {
      All: products.length,
      Agents: 0,
      Infrastructure: 0,
      Coding: 0,
      Search: 0,
      Video: 0,
      Image: 0,
      Voice: 0,
      Productivity: 0,
      Chat: 0,
    };
    products.forEach((p) => {
      p.categories.forEach((cat) => {
        const c = cat.toLowerCase();
        if (c.includes("agent")) counts.Agents++;
        if (c.includes("infra")) counts.Infrastructure++;
        if (c.includes("code") || c.includes("coding") || c.includes("developer")) counts.Coding++;
        if (c.includes("search")) counts.Search++;
        if (c.includes("video")) counts.Video++;
        if (c.includes("image") || c.includes("design")) counts.Image++;
        if (c.includes("voice") || c.includes("audio")) counts.Voice++;
        if (c.includes("productivity")) counts.Productivity++;
        if (c.includes("chat")) counts.Chat++;
      });
    });
    return counts;
  }, [products]);

  const dynamicCategoryPills = React.useMemo(() => [
    { label: `All Products (${categoryCounts.All})`, activeLabel: "All" },
    { label: `AI Agents (${categoryCounts.Agents})`, activeLabel: "Agents" },
    { label: `AI Infrastructure (${categoryCounts.Infrastructure})`, activeLabel: "Infrastructure" },
    { label: `AI Coding (${categoryCounts.Coding})`, activeLabel: "Coding" },
    { label: `AI Search (${categoryCounts.Search})`, activeLabel: "Search" },
    { label: `AI Video (${categoryCounts.Video})`, activeLabel: "Video" },
  ], [categoryCounts]);

  useEffect(() => {
    let active = true;
    (async () => {
      const apiProducts = await fetchApiProducts();
      if (!active) return;
      if (apiProducts && apiProducts.length > 0) {
        const dummyBySlug = new Map(fallbackProducts.map((p) => [p.slug, p]));
        const mapped = apiProducts.map((api) => mapApiToCard(api, dummyBySlug.get(api.slug)));
        // Set live API products without mixing placeholder dummy products
        setProducts(mapped);
      } else {
        // Fall back only when API is offline
        setProducts(fallbackProducts);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleUpvote = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (upvotedProducts[slug]) {
      setUpvotedProducts((prev) => ({ ...prev, [slug]: false }));
      setUpvotedState((prev) => ({ ...prev, [slug]: (prev[slug] || 0) - 1 }));
    } else {
      setUpvotedProducts((prev) => ({ ...prev, [slug]: true }));
      setUpvotedState((prev) => ({ ...prev, [slug]: (prev[slug] || 0) + 1 }));
    }
  };

  const getLikesDisplay = (product: { slug: string; likes: string }) => {
    const offset = upvotedState[product.slug] || 0;
    let base = 0;
    if (product.likes.endsWith("K")) {
      base = Math.round(parseFloat(product.likes.replace("K", "")) * 1000);
    } else {
      base = parseInt(product.likes) || 0;
    }
    const total = base + offset;
    if (total >= 1000) {
      return `${(total / 1000).toFixed(1)}K`;
    }
    return String(total);
  };

  // Filter listings based on active search/category tab
  const filteredProducts = (() => {
    let list = products;

    // Filter by active category tab if selected
    if (activeCategory !== "All") {
      const catKey = getCategoryFilterKey(activeCategory).toLowerCase();
      list = list.filter((p) =>
        p.categories.some((c) => c.toLowerCase().includes(catKey))
      );
    }

    // Filter by global search query
    if (searchTerm && searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.categories.some((c) => c.toLowerCase().includes(q))
      );
    }

    // Sort listings
    if (activeSort === "newest") {
      return [...list].sort((a, b) => {
        const idA = typeof a.id === "number" ? a.id : 0;
        const idB = typeof b.id === "number" ? b.id : 0;
        return idB - idA;
      });
    }

    // Default sort by likes popularity
    return [...list].sort((a, b) => {
      const valA = a.likes.endsWith("K") ? parseFloat(a.likes.replace("K", "")) * 1000 : parseInt(a.likes) || 0;
      const valB = b.likes.endsWith("K") ? parseFloat(b.likes.replace("K", "")) * 1000 : parseInt(b.likes) || 0;
      return valB - valA;
    });
  })();

  // Curated lists
  const featuredTodayProducts = (() => {
    const featuredOrder = ["chatgpt", "claude", "perplexity", "github-copilot", "midjourney"];
    const matches = products.filter((p) => featuredOrder.includes(p.slug));
    matches.sort((a, b) => featuredOrder.indexOf(a.slug) - featuredOrder.indexOf(b.slug));
    return showAllFeatured ? matches : matches.slice(0, 3);
  })();

  const trendingRightNowProducts = filteredProducts.filter(
    (p) => !["chatgpt", "claude", "perplexity", "github-copilot", "midjourney"].includes(p.slug)
  );

  const displayedTrending = showMoreTrending ? trendingRightNowProducts : trendingRightNowProducts.slice(0, 10);
  const displayedLaunches = showAllLaunches ? newLaunchesProducts : newLaunchesProducts.slice(0, 3);

  const scrollCollections = (direction: "left" | "right") => {
    const el = document.getElementById("collections-scroll");
    if (el) {
      el.scrollBy({ left: direction === "left" ? -280 : 280, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7] font-sans" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      {/* Layout integrations */}
      <Sidebar />
      <TopBar />

      {/* Main wrapper offset */}
      <div className="lg:pl-[200px] pt-[52px] bg-white min-h-[calc(100vh-56px)]" style={{ maxWidth: "100vw", overflowX: "hidden" }}>

        {/* Classy Hero Section */}
        <section
          className="px-4 py-10 sm:px-6 sm:py-12 lg:px-10 border-b border-[#EAEAEA]"
          style={{ background: "linear-gradient(180deg, #FFF9FA 0%, #FFFFFF 100%)" }}
        >
          <div className="flex flex-col lg:flex-row items-center gap-8 justify-between max-w-[1400px] mx-auto">
            {/* Left Column */}
            <div className="flex-1 max-w-[640px]">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-extrabold tracking-wider uppercase mb-5 bg-[#FFF0F2] text-[#FF385C]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF385C] animate-pulse" />
                LIVE PRODUCTS DISCOVERY
              </div>
              <h1 className="text-[36px] sm:text-[44px] lg:text-[50px] font-black leading-[1.08] text-[#222222] mb-4 tracking-tight">
                Discover the best <span className="text-[#FF385C]">AI</span> products.
              </h1>
              <p className="text-[15.5px] text-[#717171] leading-relaxed mb-6 font-medium">
                Track the fastest-growing AI products, discover launches and monitor adoption.
              </p>

              {/* Classy Tall Search Input with Airbnb shadow */}
              <div className="relative mb-6 rounded-full shadow-[0_2px_12px_rgba(0,0,0,0.04)] bg-white border border-[#DDDDDD] focus-within:border-[#FF385C] focus-within:ring-2 focus-within:ring-[#FF385C]/10 transition-all">
                <svg className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#717171]" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search AI tools, startups, categories..."
                  className="w-full h-14 pl-14 pr-16 rounded-full text-[14.5px] text-[#222222] placeholder:text-[#717171] focus:outline-none bg-transparent"
                />
                <button
                  className="absolute right-1.5 top-1.5 w-11 h-11 rounded-full flex items-center justify-center bg-[#FF385C] hover:bg-[#E31C5F] active:scale-[0.96] transition-all"
                  aria-label="Search"
                >
                  <svg width="16" height="16" fill="none" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>

              {/* Most Searched terms */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[12.5px] text-[#717171] font-semibold mr-1">Most searched:</span>
                {mostSearched.map((term) => (
                  <button
                    key={term.name}
                    onClick={() => setSearchTerm(term.name)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-semibold text-[#222222] bg-white border border-[#DDDDDD] hover:bg-[#F7F7F7] hover:border-[#FF385C]/30 transition-all cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                  >
                    <img src={`https://www.google.com/s2/favicons?sz=32&domain=${term.domain}`} alt="" className="w-3.5 h-3.5 rounded-[4px]" />
                    {term.name}
                  </button>
                ))}
              </div>

              {/* Stats Grid with dynamic logos */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-[#EAEAEA]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FF385C]/10 flex items-center justify-center text-[#FF385C] flex-shrink-0">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25-3v16.5m0-16.5L12 3m0 0l3.75 3.75M12 3L8.25 6.75"/></svg>
                  </div>
                  <div>
                    <div className="text-[19px] font-extrabold text-[#222222]">{totalProducts.toLocaleString()}</div>
                    <div className="text-[11.5px] text-[#717171] font-semibold leading-none">AI Products</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#8B4DF6]/10 flex items-center justify-center text-[#8B4DF6] flex-shrink-0">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 0M12 7.75v3.5m-3.25-2L12 11.5l3.25-2.25M9 20.25h6M3.75 12h16.5M12 3v4.75"/></svg>
                  </div>
                  <div>
                    <div className="text-[19px] font-extrabold text-[#222222]">{newLaunches}</div>
                    <div className="text-[11.5px] text-[#717171] font-semibold leading-none">New Launches</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6] flex-shrink-0">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5v-15m0 0l-3.75 3.75M12 4.5l3.75 3.75M19.5 19.5h-15"/></svg>
                  </div>
                  <div>
                    <div className="text-[19px] font-extrabold text-[#222222]">{totalUpvotesToday}</div>
                    <div className="text-[11.5px] text-[#717171] font-semibold leading-none">Upvotes Today</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#10B981]/10 flex items-center justify-center text-[#10B981] flex-shrink-0">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a6 6 0 00-3.44-5.32c.76-.78 1.19-1.83 1.19-2.9 0-2.48-2.02-4.5-4.5-4.5S6.75 8.02 6.75 10.5c0 1.07.43 2.12 1.19 2.9A6 6 0 004.5 18.72m12 0H4.5M16.5 12h-9"/></svg>
                  </div>
                  <div>
                    <div className="text-[19px] font-extrabold text-[#222222]">{activeBuilders}</div>
                    <div className="text-[11.5px] text-[#717171] font-semibold leading-none">Active Builders</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Node Diagram */}
            <div className="hidden lg:block relative w-[380px] h-[340px] flex-shrink-0 ml-auto select-none">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 420 360" style={{ zIndex: 0 }}>
                <circle cx="210" cy="180" r="70" fill="none" stroke="#FFE2E6" strokeWidth="1" opacity="0.8" />
                <circle cx="210" cy="180" r="110" fill="none" stroke="#FFE2E6" strokeWidth="1" opacity="0.6" />
                <circle cx="210" cy="180" r="150" fill="none" stroke="#FFE2E6" strokeWidth="1" opacity="0.4" />

                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const x2 = (210 + 150 * Math.cos(rad)).toFixed(2);
                  const y2 = (180 + 150 * Math.sin(rad)).toFixed(2);
                  return (
                    <line key={deg} x1="210" y1="180" x2={x2} y2={y2} stroke="#FFE2E6" strokeWidth="0.8" opacity="0.5" />
                  );
                })}

                {/* Dots positioning */}
                {[[280,180],[270.6,145],[245,119.4],[210,110],[175,119.4],[149.4,145],[140,180],[149.4,215],[175,240.6],[210,250],[245,240.6],[270.6,215]].map(([x,y], i) => (
                  <circle key={`in-${i}`} cx={x} cy={y} r="2" fill="#FF8CA3" opacity="0.6" />
                ))}
                {[[320,180],[305.3,125],[265,84.7],[210,70],[155,84.7],[114.7,125],[100,180],[114.7,235],[155,275.3],[210,290],[265,275.3],[305.3,235]].map(([x,y], i) => (
                  <circle key={`mid-${i}`} cx={x} cy={y} r="2.5" fill="#FF385C" opacity="0.75" />
                ))}
                {[[360,180],[339.9,105],[285,50.1],[210,30],[135,50.1],[80.1,105],[60,180],[80.1,255],[135,309.9],[210,330],[285,309.9],[339.9,255]].map(([x,y], i) => (
                  <circle key={`out-${i}`} cx={x} cy={y} r="3" fill="#FF385C" opacity="0.85" />
                ))}
              </svg>

              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] rounded-full"
                style={{ background: "radial-gradient(circle, rgba(255,56,92,0.2) 0%, rgba(255,56,92,0.06) 45%, transparent 70%)", zIndex: 1 }}
              />

              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                style={{ zIndex: 3, filter: "drop-shadow(0 8px 24px rgba(255,56,92,0.28))" }}
              >
                <div
                  className="w-[100px] h-[100px] flex items-center justify-center bg-white"
                  style={{ clipPath: "polygon(50% 3%, 90% 25%, 90% 75%, 50% 97%, 10% 75%, 10% 25%)" }}
                >
                  <div
                    className="w-[72px] h-[72px] flex items-center justify-center"
                    style={{
                      background: "linear-gradient(155deg, #FF6B8B 0%, #FF385C 45%, #E31C5F 100%)",
                      clipPath: "polygon(50% 3%, 90% 25%, 90% 75%, 50% 97%, 10% 75%, 10% 25%)",
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" fill="white" />
                      <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Interactive Node Cards - 100% Uniform & Classy */}
              <div
                className="absolute top-[0px] left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-1.5 w-[85px] h-[75px] bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#EAEAEA] hover:border-[#FF385C]/40 hover:-translate-y-0.5 transition-all cursor-pointer"
                style={{ zIndex: 4 }}
                onClick={() => setSearchTerm("OpenAI")}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#222222" className="flex-shrink-0">
                  <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07Zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79 7.9 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.53-3.01l.14.09 4.78 2.76a.77 7.7 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.84 2.79a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97v5.68a.77 7.7 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L4 14.03A4.5 4.5 0 0 1 2.34 7.87Zm16.6 3.86-5.84-3.37 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1V12.44a.79 7.9 0 0 0-.4-.67Zm2.01-3.02-.14-.09-4.77-2.78a.78 7.8 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79 7.9 0 0 0-.39.68l-.01 6.72Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z"/>
                </svg>
                <span className="text-[10.5px] font-bold text-[#222222]">OpenAI</span>
              </div>

              <div
                className="absolute top-[80px] left-[0px] flex flex-col items-center justify-center gap-1.5 w-[85px] h-[75px] bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#EAEAEA] hover:border-[#FF385C]/40 hover:-translate-y-0.5 transition-all cursor-pointer"
                style={{ zIndex: 4 }}
                onClick={() => setSearchTerm("Anthropic")}
              >
                <span className="font-bold text-[18px] text-[#222222] leading-none">A\</span>
                <span className="text-[10.5px] font-bold text-[#717171]">Anthropic</span>
              </div>

              <div
                className="absolute top-[80px] right-[0px] flex flex-col items-center justify-center gap-1.5 w-[85px] h-[75px] bg-white rounded-xl shadow-[0_2px_8px_rgba(255,56,92,0.1)] border border-[#FFE2E6] hover:border-[#FF385C] hover:-translate-y-0.5 transition-all cursor-pointer"
                style={{ zIndex: 4 }}
                onClick={() => setSearchTerm("Cursor")}
              >
                <svg width="20" height="20" viewBox="0 0 48 52" fill="none" className="flex-shrink-0">
                  <path d="M24 2 44 13.5v25L24 50 4 38.5v-25L24 2Z" fill="#222222" />
                  <path d="M24 9 38 17 24 25 10 17 24 9Z" fill="#F4F4F5" />
                  <path d="M10 17v18l14 8V25L10 17Z" fill="#B9BBC2" />
                  <path d="M38 17v18l-14 8V25l14-8Z" fill="#E3E4E8" />
                </svg>
                <span className="text-[10.5px] font-bold text-[#222222]">Cursor</span>
              </div>

              <div
                className="absolute bottom-[10px] left-[25px] flex flex-col items-center justify-center gap-1.5 w-[85px] h-[75px] bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#EAEAEA] hover:border-[#FF385C]/40 hover:-translate-y-0.5 transition-all cursor-pointer"
                style={{ zIndex: 4 }}
                onClick={() => setSearchTerm("Midjourney")}
              >
                <svg width="18" height="18" viewBox="0 0 24 22" fill="none" stroke="#222222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                  <path d="M12 3v11" /><path d="M12 3 6 14h6V3Z" /><path d="M12 5.5 16.5 14H12V5.5Z" />
                  <path d="M3 17c1.1-1 2.2-1 3.3 0 1.1 1 2.2 1 3.3 0" />
                </svg>
                <span className="text-[10.5px] font-bold text-[#717171]">Midjourney</span>
              </div>

              <div
                className="absolute bottom-[10px] right-[25px] flex flex-col items-center justify-center gap-1.5 w-[85px] h-[75px] bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#EAEAEA] hover:border-[#FF385C]/40 hover:-translate-y-0.5 transition-all cursor-pointer"
                style={{ zIndex: 4 }}
                onClick={() => setSearchTerm("Perplexity")}
              >
                <div className="w-5 h-5 rounded bg-[#222222] flex items-center justify-center text-white text-[10.5px] font-extrabold font-mono flex-shrink-0">P</div>
                <span className="text-[10.5px] font-bold text-[#717171]">Perplexity</span>
              </div>
            </div>
          </div>
        </section>

        {/* Clean, Non-Overflowing Category Filters with working More Dropdown outside scroll area */}
        <section className="px-4 sm:px-6 lg:px-8 border-b border-[#EAEAEA] py-4 bg-[#F8F9FA] relative overflow-visible z-40">
          <div className="max-w-[1400px] mx-auto relative overflow-visible flex items-center justify-between gap-4">

            {/* Scrollable pills container - overflow visible on large screens */}
            <div className="flex items-center gap-2 overflow-x-auto lg:overflow-visible pb-1 scrollbar-hide w-full flex-nowrap">
              {dynamicCategoryPills.map((cat) => {
                const labelText = cat.label;
                const activeText = cat.activeLabel;
                const isSelected = activeCategory === activeText;
                return (
                  <button
                    key={labelText}
                    onClick={() => {
                      setActiveCategory(activeText);
                      setShowMoreDropdown(false);
                    }}
                    className={`flex-shrink-0 flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-bold transition-all whitespace-nowrap active:scale-[0.96] border min-w-max ${
                      isSelected
                        ? "bg-[#FF385C] border-[#FF385C] text-white shadow-sm"
                        : "bg-white border-[#DDDDDD] hover:border-[#FF385C]/40 text-[#717171] hover:text-[#222222]"
                    }`}
                  >
                    {labelText}
                  </button>
                );
              })}

              {/* Working Dropdown "More" trigger */}
              <button
                onClick={() => setShowMoreDropdown(!showMoreDropdown)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-bold transition-all whitespace-nowrap active:scale-[0.96] border min-w-max ${
                  showMoreDropdown || ["Image", "Video", "Voice", "Productivity", "Chat"].includes(activeCategory)
                    ? "bg-[#FF385C] border-[#FF385C] text-white shadow-sm"
                    : "bg-white border-[#DDDDDD] hover:border-[#FF385C]/40 text-[#717171] hover:text-[#222222]"
                }`}
              >
                More
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className={`transform transition-transform ${showMoreDropdown ? "rotate-180" : ""}`}><path d="m6 9 6 6 6-6"/></svg>
              </button>
            </div>

            {/* Dropdown Menu - absolute positioned relative to outer container. Never clips! */}
            {showMoreDropdown && (
              <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-[#EAEAEA] rounded-xl shadow-xl py-1.5 z-50">
                {[
                  { label: "Image", key: "Image" },
                  { label: "Video", key: "Video" },
                  { label: "Voice", key: "Voice" },
                  { label: "Productivity", key: "Productivity" },
                  { label: "Chat", key: "Chat" }
                ].map((sub) => (
                  <button
                    key={sub.key}
                    onClick={() => {
                      setActiveCategory(sub.key);
                      setShowMoreDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-[13px] font-bold transition-all ${
                      activeCategory === sub.key
                        ? "bg-[#FFF0F2] text-[#FF385C]"
                        : "text-[#222222] hover:bg-[#F7F7F7]"
                    }`}
                  >
                    {sub.label} ({categoryCounts[sub.key as keyof typeof categoryCounts]})
                  </button>
                ))}
              </div>
            )}

          </div>
        </section>

        {/* Two-Column Core Layout Grid */}
        <section className="px-4 sm:px-6 lg:px-8 py-8 max-w-[1400px] mx-auto text-[#222222] font-sans">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* Left Column (Lists) */}
            <div className="lg:col-span-8 space-y-10">

              {/* Dynamic search results list or split categories layout */}
              {searchTerm && searchTerm.trim() ? (
                // ── SEARCH RESULTS VIEW ──
                <div>
                  <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3 mb-5">
                    <h2 className="text-[20px] font-bold text-[#222222]">
                      Search Results ({filteredProducts.length})
                    </h2>
                    <button
                      onClick={() => setSearchTerm("")}
                      className="text-[13px] font-bold text-[#FF385C] hover:underline"
                    >
                      Clear search
                    </button>
                  </div>
                  {filteredProducts.length === 0 ? (
                    <div className="text-center py-12 bg-[#F7F7F7] rounded-xl border border-dashed border-[#DDDDDD] px-4">
                      <p className="text-[15px] font-medium text-[#717171]">No products found matching &ldquo;{searchTerm}&rdquo;</p>
                      <button onClick={() => setSearchTerm("")} className="mt-3 px-5 py-2 bg-[#FF385C] text-white text-[13px] font-bold rounded-xl hover:bg-[#E31C5F]">Reset Search</button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredProducts.map((product, idx) => (
                        <div key={product.id || idx} className="flex items-center justify-between p-4 bg-white border border-[#EAEAEA] rounded-xl hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] transition-all group">
                          <Link href={`/products/${product.slug}`} className="flex items-center gap-3.5 flex-1 min-w-0">
                            <span className="w-5 text-[14px] font-bold text-[#DDDDDD] tabular-nums text-center">{idx + 1}</span>
                            <ProductLogo domain={product.domain} name={product.name} logoUrl={product.logoUrl} className="w-12 h-12 rounded-xl" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-baseline gap-2 flex-wrap">
                                <span className="text-[15px] font-bold text-[#222222] group-hover:text-[#FF385C] transition-colors leading-snug">{product.name}</span>
                                <span className="text-[11.5px] text-[#717171] font-semibold">by {getProductCreator(product.slug)}</span>
                              </div>
                              <p className="text-[13px] text-[#717171] truncate w-full mt-0.5">{product.tagline}</p>
                              <div className="flex items-center gap-2 mt-2 flex-wrap">
                                {product.badge && (
                                  <span className="text-[10px] font-bold text-[#FF385C] bg-[#FFF0F2] px-2 py-0.5 rounded-full border border-[#FF385C]/10">{product.badge}</span>
                                )}
                                {product.categories.map((c) => (
                                  <span key={c} className="text-[11.5px] text-[#717171] font-medium bg-[#F7F7F7] px-2 py-0.5 rounded border border-[#EAEAEA]">{c}</span>
                                ))}
                              </div>
                            </div>
                          </Link>

                          {/* Right Controls */}
                          <div className="flex items-center gap-4 ml-3">
                            {/* Fully active Comments navigation Link */}
                            <Link
                              href={`/products/${product.slug}`}
                              className="flex items-center gap-1.5 text-[#717171] hover:text-[#FF385C] transition-colors cursor-pointer text-[13px] font-bold bg-[#F7F7F7] hover:bg-[#FFF5F6] border border-[#EAEAEA] px-3 py-1.5 rounded-lg"
                            >
                              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.12 2.99 2.68 3.22l.89.13a.75.75 0 0 1 .6.75v3.13a.4.4 0 0 0 .66.3l3.6-3.1a.75.75 0 0 1 .49-.18h6.22c1.56 0 2.68-1.39 2.68-3.04V7.5c0-1.65-1.12-3.04-2.68-3.04H4.43C2.87 4.46 1.75 5.85 1.75 7.5v6.26Z"/>
                              </svg>
                              <span>{product.comments}</span>
                            </Link>

                            {/* Slick Upvote Capsule */}
                            <button
                              onClick={(e) => handleUpvote(e, product.slug)}
                              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl border transition-all active:scale-90 hover:scale-[1.03] select-none ${
                                upvotedProducts[product.slug]
                                  ? "bg-[#FF385C] border-[#FF385C] text-white shadow-sm shadow-[#FF385C]/20"
                                  : "border-[#DDDDDD] hover:border-[#FF385C]/40 hover:bg-[#FFF5F6] text-[#222222]"
                              }`}
                            >
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
                              <span className="text-[12.5px] font-bold mt-0.5 tracking-tight">{getLikesDisplay(product)}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                // ── DEFAULT SPLIT PRODUCT HUNT SECTION LAYOUT ──
                <div className="space-y-10">

                  {/* FEATURED TODAY SECTION */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
                      <h2 className="text-[20px] font-bold text-[#222222] flex items-center gap-2">
                        <span>🔥</span> Featured Today
                      </h2>
                      {/* Interactive View all toggle */}
                      <button
                        onClick={() => setShowAllFeatured(!showAllFeatured)}
                        className="text-[13px] font-bold text-[#FF385C] hover:text-[#E31C5F] transition-colors"
                      >
                        {showAllFeatured ? "Show Less" : "View All"}
                      </button>
                    </div>

                    <div className="space-y-3.5">
                      {featuredTodayProducts.map((product, idx) => (
                        <div
                          key={product.id}
                          className="flex items-center justify-between p-4 bg-white border border-[#EAEAEA] rounded-xl hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] transition-all group"
                        >
                          <Link href={`/products/${product.slug}`} className="flex items-center gap-4 flex-1 min-w-0">
                            <span className="text-[15px] font-extrabold text-[#DDDDDD] w-5 text-center tabular-nums">{idx + 1}</span>
                            <ProductLogo domain={product.domain} name={product.name} logoUrl={product.logoUrl} className="w-12 h-12 rounded-xl" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-baseline gap-2 flex-wrap">
                                <span className="text-[15px] font-bold text-[#222222] group-hover:text-[#FF385C] transition-colors leading-snug">{product.name}</span>
                                <span className="text-[11.5px] text-[#717171] font-semibold">by {getProductCreator(product.slug)}</span>
                              </div>
                              <p className="text-[13px] text-[#717171] truncate w-full mt-0.5">{product.tagline}</p>

                              <div className="flex items-center gap-2 mt-2 flex-wrap">
                                {product.badge && (
                                  <span className="text-[10px] font-bold text-[#FF385C] bg-[#FFF0F2] px-2 py-0.5 rounded-full border border-[#FF385C]/10">{product.badge}</span>
                                )}
                                {product.categories.map((c) => (
                                  <span key={c} className="text-[11px] text-[#717171] font-semibold bg-[#F7F7F7] px-2 py-0.5 rounded border border-[#EAEAEA]">{c}</span>
                                ))}
                              </div>
                            </div>
                          </Link>

                          {/* Comments & Upvote Button (No green graphs) */}
                          <div className="flex items-center gap-4 ml-3 flex-shrink-0">
                            {/* Classy Comment bubble - navigates dynamically */}
                            <Link
                              href={`/products/${product.slug}`}
                              className="flex items-center gap-1.5 text-[#717171] hover:text-[#FF385C] transition-colors cursor-pointer text-[13px] font-bold bg-[#F7F7F7] hover:bg-[#FFF5F6] border border-[#EAEAEA] px-3 py-1.5 rounded-lg"
                            >
                              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.12 2.99 2.68 3.22l.89.13a.75.75 0 0 1 .6.75v3.13a.4.4 0 0 0 .66.3l3.6-3.1a.75.75 0 0 1 .49-.18h6.22c1.56 0 2.68-1.39 2.68-3.04V7.5c0-1.65-1.12-3.04-2.68-3.04H4.43C2.87 4.46 1.75 5.85 1.75 7.5v6.26Z"/>
                              </svg>
                              <span>{product.comments}</span>
                            </Link>

                            {/* Slick Upward Arrow Box */}
                            <button
                              onClick={(e) => handleUpvote(e, product.slug)}
                              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl border transition-all active:scale-90 hover:scale-[1.03] select-none ${
                                upvotedProducts[product.slug]
                                  ? "bg-[#FF385C] border-[#FF385C] text-white shadow-sm shadow-[#FF385C]/20"
                                  : "border-[#DDDDDD] hover:border-[#FF385C]/40 hover:bg-[#FFF5F6] text-[#222222]"
                              }`}
                            >
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
                              <span className="text-[12.5px] font-bold mt-0.5 tracking-tight">{getLikesDisplay(product)}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* NEW LAUNCHES SECTION */}
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
                      <h2 className="text-[20px] font-bold text-[#222222] flex items-center gap-2">
                        <span>✨</span> New Launches
                      </h2>
                      {/* View all toggle launches */}
                      <button
                        onClick={() => setShowAllLaunches(!showAllLaunches)}
                        className="text-[13px] font-bold text-[#FF385C] hover:text-[#E31C5F] transition-colors"
                      >
                        {showAllLaunches ? "Show Less" : "View All"}
                      </button>
                    </div>

                    <div className="space-y-3.5">
                      {displayedLaunches.map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center justify-between p-4 bg-white border border-[#EAEAEA] rounded-xl hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] transition-all group"
                        >
                          <div className="flex items-center gap-4 flex-1 min-w-0">
                            <ProductLogo domain={product.domain} name={product.name} className="w-11 h-11 rounded-xl" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-[14.5px] font-bold text-[#222222] group-hover:text-[#FF385C] transition-colors leading-snug">{product.name}</span>
                                <span className="text-[11px] text-[#717171] font-semibold">by {getProductCreator(product.slug)}</span>
                                <span className="text-[10.5px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">{product.timeAgo}</span>
                              </div>
                              <p className="text-[12.5px] text-[#717171] truncate w-full mt-0.5">{product.tagline}</p>

                              <div className="flex items-center gap-2 mt-2 flex-wrap">
                                {product.categories.map((c) => (
                                  <span key={c} className="text-[11px] text-[#717171] font-semibold bg-[#F7F7F7] px-2 py-0.5 rounded border border-[#EAEAEA]">{c}</span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 ml-3 flex-shrink-0">
                            {/* Classy Comment Link */}
                            <Link
                              href={`/products/${product.slug}`}
                              className="flex items-center gap-1.5 text-[#717171] hover:text-[#FF385C] transition-colors cursor-pointer text-[13px] font-bold bg-[#F7F7F7] hover:bg-[#FFF5F6] border border-[#EAEAEA] px-3 py-1.5 rounded-lg"
                            >
                              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.12 2.99 2.68 3.22l.89.13a.75.75 0 0 1 .6.75v3.13a.4.4 0 0 0 .66.3l3.6-3.1a.75.75 0 0 1 .49-.18h6.22c1.56 0 2.68-1.39 2.68-3.04V7.5c0-1.65-1.12-3.04-2.68-3.04H4.43C2.87 4.46 1.75 5.85 1.75 7.5v6.26Z"/>
                              </svg>
                              <span>{product.comments}</span>
                            </Link>

                            {/* Slick Upvote arrow box */}
                            <button
                              onClick={(e) => handleUpvote(e, product.slug)}
                              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl border transition-all active:scale-90 hover:scale-[1.03] select-none ${
                                upvotedProducts[product.slug]
                                  ? "bg-[#FF385C] border-[#FF385C] text-white shadow-sm shadow-[#FF385C]/20"
                                  : "border-[#DDDDDD] hover:border-[#FF385C]/40 hover:bg-[#FFF5F6] text-[#222222]"
                              }`}
                            >
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
                              <span className="text-[12.5px] font-bold mt-0.5 tracking-tight">{getLikesDisplay(product)}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* COLLECTIONS SLIDER RAIL WITH DYNAMIC ACCENT THEMES */}
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
                      <h2 className="text-[20px] font-bold text-[#222222] flex items-center gap-2">
                        <span>📚</span> Curated Collections
                      </h2>
                      {/* Nav Controls */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => scrollCollections("left")}
                          className="w-8 h-8 rounded-full border border-[#DDDDDD] bg-white hover:border-[#FF385C] text-[#717171] hover:text-[#FF385C] flex items-center justify-center shadow-sm transition-all"
                        >
                          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>
                        </button>
                        <button
                          onClick={() => scrollCollections("right")}
                          className="w-8 h-8 rounded-full border border-[#DDDDDD] bg-white hover:border-[#FF385C] text-[#717171] hover:text-[#FF385C] flex items-center justify-center shadow-sm transition-all"
                        >
                          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>
                        </button>
                      </div>
                    </div>

                    <div
                      id="collections-scroll"
                      className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide"
                    >
                      {collections.map((col) => (
                        <button
                          key={col.title}
                          onClick={() => {
                            setActiveCategory(col.category);
                            setShowMoreDropdown(false);
                          }}
                          className={`flex-shrink-0 w-[250px] p-5 rounded-2xl border ${col.border} text-left hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all group`}
                          style={{ background: col.bg }}
                        >
                          {/* Distinct Accent Icons */}
                          <div className={`w-10 h-10 rounded-xl ${col.iconBg} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-sm`}>
                            {col.icon}
                          </div>
                          <h4 className="text-[15px] font-bold text-[#222222] group-hover:text-[#FF385C] transition-colors leading-snug line-clamp-1">{col.title}</h4>
                          <p className="text-[12px] text-[#717171] font-semibold mt-1">{col.count} curated tools</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* TRENDING RIGHT NOW SECTION */}
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
                      <h2 className="text-[20px] font-bold text-[#222222] flex items-center gap-2">
                        <span>📈</span> Trending Right Now
                      </h2>
                      {/* View all trending toggle */}
                      <button
                        onClick={() => setShowMoreTrending(!showMoreTrending)}
                        className="text-[13px] font-bold text-[#FF385C] hover:text-[#E31C5F] transition-colors"
                      >
                        {showMoreTrending ? "Show Less" : "View All"}
                      </button>
                    </div>

                    <div className="space-y-3.5">
                      {displayedTrending.map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center justify-between p-4 bg-white border border-[#EAEAEA] rounded-xl hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] transition-all group"
                        >
                          <Link href={`/products/${product.slug}`} className="flex items-center gap-4 flex-1 min-w-0">
                            <ProductLogo domain={product.domain} name={product.name} logoUrl={product.logoUrl} className="w-11 h-11 rounded-xl" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-baseline gap-2 flex-wrap">
                                <span className="text-[14.5px] font-bold text-[#222222] group-hover:text-[#FF385C] transition-colors leading-snug">{product.name}</span>
                                <span className="text-[11.5px] text-[#717171] font-semibold">by {getProductCreator(product.slug)}</span>
                              </div>
                              <p className="text-[13px] text-[#717171] truncate w-full mt-0.5">{product.tagline}</p>

                              <div className="flex items-center gap-2 mt-2 flex-wrap">
                                {product.badge && (
                                  <span className="text-[10px] font-bold text-[#FF385C] bg-[#FFF0F2] px-2 py-0.5 rounded-full border border-[#FF385C]/10">{product.badge}</span>
                                )}
                                {product.categories.map((c) => (
                                  <span key={c} className="text-[11.5px] text-[#717171] font-medium bg-[#F7F7F7] px-2 py-0.5 rounded border border-[#EAEAEA]">{c}</span>
                                ))}
                              </div>
                            </div>
                          </Link>

                          <div className="flex items-center gap-4 ml-3 flex-shrink-0">
                            {/* Classy Comment bubble */}
                            <Link
                              href={`/products/${product.slug}`}
                              className="flex items-center gap-1.5 text-[#717171] hover:text-[#FF385C] transition-colors cursor-pointer text-[13px] font-bold bg-[#F7F7F7] hover:bg-[#FFF5F6] border border-[#EAEAEA] px-3 py-1.5 rounded-lg"
                            >
                              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.12 2.99 2.68 3.22l.89.13a.75.75 0 0 1 .6.75v3.13a.4.4 0 0 0 .66.3l3.6-3.1a.75.75 0 0 1 .49-.18h6.22c1.56 0 2.68-1.39 2.68-3.04V7.5c0-1.65-1.12-3.04-2.68-3.04H4.43C2.87 4.46 1.75 5.85 1.75 7.5v6.26Z"/>
                              </svg>
                              <span>{product.comments}</span>
                            </Link>

                            {/* Slick Upvote arrow box */}
                            <button
                              onClick={(e) => handleUpvote(e, product.slug)}
                              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl border transition-all active:scale-90 hover:scale-[1.03] select-none ${
                                upvotedProducts[product.slug]
                                  ? "bg-[#FF385C] border-[#FF385C] text-white shadow-sm shadow-[#FF385C]/20"
                                  : "border-[#DDDDDD] hover:border-[#FF385C]/40 hover:bg-[#FFF5F6] text-[#222222]"
                              }`}
                            >
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
                              <span className="text-[12.5px] font-bold mt-0.5 tracking-tight">{getLikesDisplay(product)}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column (Classy Sidebar Widgets) */}
            <aside className="lg:col-span-4 space-y-6">

              {/* TOP CATEGORIES PROGRESS LIST */}
              <div className="bg-white border border-[#EAEAEA] p-6 rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.02)]">
                <h3 className="text-[15.5px] font-extrabold text-[#222222] mb-5 flex items-center gap-2">
                  <span>📊</span> Top Categories
                </h3>
                <div className="space-y-4.5">
                  {[
                    { label: "AI Agents", count: 1248, max: 1500, color: "#FF385C" },
                    { label: "AI Coding", count: 1102, max: 1500, color: "#8B4DF6" },
                    { label: "AI Search", count: 956, max: 1500, color: "#3B82F6" },
                    { label: "AI Infrastructure", count: 927, max: 1500, color: "#10B981" },
                    { label: "AI Video", count: 732, max: 1500, color: "#F59E0B" }
                  ].map((cat) => {
                    const pct = (cat.count / cat.max) * 100;
                    return (
                      <div key={cat.label} className="space-y-1.5">
                        <div className="flex justify-between text-[13px] font-bold">
                          <span className="text-[#222222]">{cat.label}</span>
                          <span className="text-[#717171]">{cat.count.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-2 bg-[#F7F7F7] rounded-full overflow-hidden border border-[#F0F0F0] p-[1px]">
                          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: cat.color }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* TOP PRODUCTS THIS WEEK (GROWTH LEADERS) - Standardised Logo Sizes */}
              <div className="bg-white border border-[#EAEAEA] p-6 rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.02)]">
                <h3 className="text-[15.5px] font-extrabold text-[#222222] mb-5 flex items-center gap-2">
                  <span>📈</span> Growth Leaders
                </h3>
                <div className="space-y-4">
                  {[
                    { name: "Grok 2.0", creator: "xAI", growth: "+236%", domain: "x.ai" },
                    { name: "Replit Agent", creator: "Replit", growth: "+189%", domain: "replit.com" },
                    { name: "Windsurf", creator: "Codeium", growth: "+145%", domain: "codeium.com" },
                    { name: "Midjourney V6", creator: "Midjourney", growth: "+112%", domain: "midjourney.com" },
                    { name: "Suno v4", creator: "Suno", growth: "+98%", domain: "suno.com" }
                  ].map((item) => (
                    <div key={item.name} className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-3">
                        {/* Standardised logo sizes: w-8 h-8 flex-shrink-0 */}
                        <img
                          src={`https://www.google.com/s2/favicons?sz=64&domain=${item.domain}`}
                          alt=""
                          className="w-8 h-8 flex-shrink-0 object-contain rounded-md border border-[#EAEAEA] bg-white p-0.5"
                        />
                        <div>
                          <div className="text-[13px] font-bold text-[#222222] group-hover:text-[#FF385C] transition-colors leading-tight">{item.name}</div>
                          <div className="text-[11px] text-[#717171] font-semibold mt-0.5">by {item.creator}</div>
                        </div>
                      </div>
                      <span className="text-[11px] font-extrabold text-[#008A4B] bg-[#E6F7ED] px-2.5 py-1 rounded-full border border-[#00A862]/10 select-none">
                        {item.growth}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* STAY AHEAD NEWSLETTER BOX */}
              <div className="bg-white border border-[#EAEAEA] p-6 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.02)] relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF385C] to-[#8B4DF6]" />
                <h3 className="text-[15.5px] font-extrabold text-[#222222] mb-2 flex items-center gap-2">
                  <span>✉️</span> Stay ahead in AI
                </h3>
                <p className="text-[13px] text-[#717171] leading-relaxed mb-4 font-medium">
                  Get weekly updates on the fastest-growing tools, secret launches, and adoption trends.
                </p>
                <div className="space-y-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e: any) => setEmail(e.target.value)}
                    placeholder="name@email.com"
                    className="w-full h-10 px-3.5 rounded-xl border border-[#DDDDDD] text-[13px] text-[#222222] placeholder:text-[#717171] focus:outline-none focus:border-[#FF385C] focus:ring-1 focus:ring-[#FF385C]/10 bg-[#F7F7F7] font-semibold"
                  />
                  <button
                    onClick={() => { if (email.includes("@")) setSubscribed(true); }}
                    disabled={subscribed}
                    className={`w-full py-2.5 rounded-xl text-[13.5px] font-bold text-white transition-all active:scale-[0.98] ${
                      subscribed ? "bg-[#00A862]" : "bg-[#FF385C] hover:bg-[#E31C5F]"
                    }`}
                  >
                    {subscribed ? "✓ Subscribed" : "Subscribe to Newsletter"}
                  </button>
                </div>
              </div>

            </aside>

          </div>
        </section>

      </div>

      {/* Global standard Footer */}
      <Footer />
    </div>
  );
}
