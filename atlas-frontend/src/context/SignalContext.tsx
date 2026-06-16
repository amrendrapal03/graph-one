"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { newsItems as initialNewsItems, NewsItem, Comment } from "@/data/news";

interface SignalContextType {
  news: NewsItem[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  subCategory: string;
  setSubCategory: (cat: string) => void;
  upvoteSignal: (id: number) => void;
  addSignal: (title: string, url: string, category: string, startupSlug: string) => void;
  addComment: (slug: string, username: string, commentText: string) => void;
}

const SignalContext = createContext<SignalContextType | undefined>(undefined);

export function SignalProvider({ children }: { children: React.ReactNode }) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [subCategory, setSubCategory] = useState("all");

  // Load initial data
  useEffect(() => {
    const getPreseededComments = (item: any): any[] => {
      if (item.comments && item.comments.length > 0) {
        return item.comments;
      }
      
      const users = [
        "ai_pioneer", "ml_researcher", "cuda_ninja", "silicon_valley_dev", "neural_net_fan",
        "gpt_enthusiast", "data_cruncher", "tech_lead", "startup_founder", "agentic_coder",
        "prompt_engineer", "pytorch_guru", "web_architect", "tensor_flow_user", "deep_learner"
      ];
      
      const commentsList: any[] = [];
      const count = item.comments_count || 5;
      const category = item.category || "AI Models";
      
      for (let i = 0; i < count; i++) {
        const user = users[(i + item.id) % users.length];
        const points = Math.max(2, Math.floor(45 - i * 3 + (item.id % 5)));
        
        let commentText = "";
        if (category.toLowerCase().includes("model")) {
          const texts = [
            "This model is showing impressive performance on reasoning benchmarks.",
            "How does the latency compare to the previous version? The token speed is crucial.",
            "I've been testing the API, and the structural formatting is very consistent.",
            "The context window increase makes it much easier to load multiple code files.",
            "Interesting to see the open-weights community catching up so quickly.",
            "Does anyone have benchmarks on agentic tool calling accuracy?",
            "The fine-tuning efficiency on consumer GPUs will determine its adoption.",
            "Amazing release. Can't wait to integrate this into my current workspace.",
            "The alignment seems a bit too strict, but the raw capability is definitely there."
          ];
          commentText = texts[i % texts.length];
        } else if (category.toLowerCase().includes("tool")) {
          const texts = [
            "This tool completely streamlines my local development workflow.",
            "I wonder if they support multi-file context indexing out of the box.",
            "The pricing model seems reasonable for small teams, but scaling costs might be high.",
            "Finally, a tool that does not require heavy configuration.",
            "The user experience is incredibly polished. The team did a great job.",
            "How is the integration with existing enterprise authentication methods?",
            "I tested this on a legacy codebase and it refactored the modules in seconds.",
            "Definitely going to recommend this to my engineering leads."
          ];
          commentText = texts[i % texts.length];
        } else if (category.toLowerCase().includes("funding")) {
          const texts = [
            "A huge round. The valuation is aggressive but reflects the market momentum.",
            "Most of this capital will probably go directly into compute reservations.",
            "Great to see the seed stage showing so much activity.",
            "The infrastructure cost is the real moat for frontier companies right now.",
            "This funding will accelerate their engineering hiring significantly.",
            "Compute access is the primary constraint. Smart move to lock in resources."
          ];
          commentText = texts[i % texts.length];
        } else {
          const texts = [
            "This is a fascinating research paper. The methodology looks solid.",
            "The implications for zero-shot generalization are quite profound.",
            "I'm eager to see if their findings replicate across different dataset sizes.",
            "The mathematical proof in appendix C is worth reading closely.",
            "An elegant solution to a very challenging optimization problem.",
            "The code repository is open source, which makes verification easy."
          ];
          commentText = texts[i % texts.length];
        }
        
        commentsList.push({
          user,
          points,
          time: `${Math.floor(i * 1.5 + 1)} hours ago`,
          text: commentText,
          replies: []
        });
      }
      
      return commentsList;
    };

    const saved = localStorage.getItem("atlas_signals_news");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure comments are seeded for all items matching their comment count
        const synced = parsed.map((item: any) => {
          if (!item.comments || item.comments.length === 0) {
            const initial = initialNewsItems.find(x => x.id === item.id);
            if (initial && initial.comments && initial.comments.length > 0) {
              return { ...item, comments: initial.comments };
            }
            if (item.comments_count > 0) {
              return { ...item, comments: getPreseededComments(item) };
            }
          }
          return item;
        });
        setNews(synced);
        localStorage.setItem("atlas_signals_news", JSON.stringify(synced));
      } catch (e) {
        const seeded = initialNewsItems.map(item => ({
          ...item,
          comments: item.comments.length > 0 ? item.comments : getPreseededComments(item)
        }));
        setNews(seeded);
      }
    } else {
      const seeded = initialNewsItems.map(item => ({
        ...item,
        comments: item.comments.length > 0 ? item.comments : getPreseededComments(item)
      }));
      setNews(seeded);
      localStorage.setItem("atlas_signals_news", JSON.stringify(seeded));
    }
  }, []);

  // Persist data helper
  const saveNews = (updated: NewsItem[]) => {
    setNews(updated);
    localStorage.setItem("atlas_signals_news", JSON.stringify(updated));
  };

  const upvoteSignal = (id: number) => {
    const updated = news.map((item) => {
      if (item.id === id) {
        // Simple client-side toggle or increment
        return { ...item, upvotes: item.upvotes + 1 };
      }
      return item;
    });
    saveNews(updated);
  };

  const addSignal = (title: string, url: string, category: string, startupSlug: string) => {
    let domain = "link";
    try {
      domain = new URL(url).hostname;
    } catch (_) {}

    // Find startup name
    let startupName = "Other";
    if (startupSlug === "openai") startupName = "OpenAI";
    else if (startupSlug === "anthropic") startupName = "Anthropic";
    else if (startupSlug === "cursor") startupName = "Cursor";
    else if (startupSlug === "perplexity") startupName = "Perplexity";
    else if (startupSlug === "elevenlabs") startupName = "ElevenLabs";
    else if (startupSlug === "scale") startupName = "Scale AI";
    else if (startupSlug === "mistral") startupName = "Mistral AI";
    else if (startupSlug === "meta") startupName = "Meta AI";
    else if (startupSlug === "xai") startupName = "xAI";
    else if (startupSlug === "deepseek") startupName = "DeepSeek";

    const newSignal: NewsItem = {
      id: Date.now(),
      title,
      url,
      domain,
      category,
      tags: ["User-Submitted"],
      comments_slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      startup_slug: startupSlug,
      startup_name: startupName,
      upvotes: 1,
      author: "you",
      time: "Just now",
      comments_count: 0,
      comments: [],
      reading_time: "1 min read",
      related_links: [],
      summary: ""
    };

    saveNews([newSignal, ...news]);
  };

  const addComment = (slug: string, username: string, commentText: string) => {
    const newComment: Comment = {
      user: username || "anonymous",
      points: 1,
      time: "Just now",
      text: commentText,
      replies: []
    };

    const updated = news.map((item) => {
      if (item.comments_slug === slug) {
        return {
          ...item,
          comments_count: item.comments_count + 1,
          comments: [...item.comments, newComment]
        };
      }
      return item;
    });
    saveNews(updated);
  };

  return (
    <SignalContext.Provider
      value={{
        news,
        searchTerm,
        setSearchTerm,
        subCategory,
        setSubCategory,
        upvoteSignal,
        addSignal,
        addComment
      }}
    >
      {children}
    </SignalContext.Provider>
  );
}

export function useSignals() {
  const context = useContext(SignalContext);
  if (!context) {
    throw new Error("useSignals must be used within a SignalProvider");
  }
  return context;
}
