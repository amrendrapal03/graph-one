"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BigGraph } from "@/components/charts/BigGraph";
import {entityData} from "@/data/marketMaps";

export function EcosystemMap() {
  const [selectedNode, setSelectedNode] =
  useState("OpenAI");

  const [search, setSearch] =
  useState("");

  const focus =
  entityData[
    selectedNode as keyof typeof entityData
  ] || entityData.OpenAI;

  const filters = [
    "All",
    "Founder → Company",
    "Investor → Startup",
    "Startup → Model",
  ];

  const handleSearch = () => {
  const match = Object.keys(entityData).find(
    (entity) =>
      entity.toLowerCase() ===
      search.toLowerCase().trim()
  );

  if (match) {
    setSelectedNode(match);
    setSearch("");
  }
};

  return (
    <section id="map" className="mx-auto max-w-7xl px-6 pb-14">
  <div className="mb-6 flex items-end justify-between gap-6">
    <div>
      <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
        GraphOne Knowledge Graph
      </p>

      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#222]">
        The AI ecosystem, mapped
      </h2>

      <p className="mt-2 max-w-2xl text-sm text-[#717171]">
        Relationships between startups, founders, investors,
        foundation models and enterprises.
      </p>
    </div>

    <a
      href="#"
      className="inline-flex items-center gap-1 text-sm font-medium text-[#FF5A5F] hover:opacity-80"
    >
      Open full graph
      <ArrowUpRight className="size-4" />
    </a>
  </div>

  {/* Compact Stats */}
  <div className="mb-5 flex flex-wrap items-center gap-3">
    <span className="rounded-full border border-[#EBEBEB] bg-white px-3 py-1.5 text-sm">
      <span className="font-semibold text-[#222]">
        26.4K
      </span>{" "}
      <span className="text-[#717171]">
        Startups
      </span>
    </span>

    <span className="rounded-full border border-[#EBEBEB] bg-white px-3 py-1.5 text-sm">
      <span className="font-semibold text-[#222]">
        3.8K
      </span>{" "}
      <span className="text-[#717171]">
        Investors
      </span>
    </span>

    <span className="rounded-full border border-[#EBEBEB] bg-white px-3 py-1.5 text-sm">
      <span className="font-semibold text-[#222]">
        184K
      </span>{" "}
      <span className="text-[#717171]">
        Relationships
      </span>
    </span>

    <span className="rounded-full border border-[#EBEBEB] bg-white px-3 py-1.5 text-sm">
      <span className="font-semibold text-[#222]">
        $500B+
      </span>{" "}
      <span className="text-[#717171]">
        Funding Tracked
      </span>
    </span>
  </div>

  {/* Filters */}
  <div className="mb-4 flex flex-wrap gap-2">
    {filters.map((f, i) => (
      <button
        key={f}
        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
          i === 0
            ? "bg-[#FF5A5F] text-white"
            : "border border-[#EBEBEB] bg-white text-[#717171] hover:text-[#222]"
        }`}
      >
        {f}
      </button>
    ))}
  </div>

  {/* Search */}
  <div className="mb-5 flex gap-2">
    <input
      type="text"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          handleSearch();
        }
      }}
      placeholder="Search startups, investors, founders, models..."
      className="flex-1 rounded-2xl border border-[#EBEBEB] bg-white px-4 py-2 text-sm outline-none focus:border-[#FF5A5F]"
    />

    <button
      onClick={handleSearch}
      className="rounded-2xl bg-[#FF5A5F] px-5 py-2 text-sm font-medium text-white hover:opacity-90"
    >
      Search
    </button>
  </div>

  <div className="grid gap-4 lg:grid-cols-[7fr_3fr]">
        {/* GRAPH */}
<div className="relative overflow-hidden rounded-3xl border border-[#EBEBEB] bg-white shadow-sm">
  {/* Background */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#FFF5F5] via-white to-[#FFF8F0]" />

  <div className="relative h-full min-h-[540px]">
    <BigGraph
      selectedNode={selectedNode}
      setSelectedNode={setSelectedNode}
    />

    {/* Stats */}
    <div className="absolute left-5 top-5 rounded-full border border-[#EBEBEB] bg-white/95 px-4 py-2 text-[11px] font-medium text-[#717171] backdrop-blur">
      26k nodes · 184k connections
    </div>

    {/* Legend */}
    <div className="absolute bottom-5 left-5 w-[180px] rounded-2xl border border-[#EBEBEB] bg-white/95 p-4 backdrop-blur">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#717171]">
        Graph Legend
      </p>

      <div className="space-y-1">
        <div className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-[#FF5A5F]" />
          <span className="text-sm text-[#222]">
            Foundation Models
          </span>
        </div>

        <div className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-[#FF8A65]" />
          <span className="text-sm text-[#222]">
            AI Startups
          </span>
        </div>

        <div className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-[#60A5FA]" />
          <span className="text-sm text-[#222]">
            Investors
          </span>
        </div>

        <div className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-[#A78BFA]" />
          <span className="text-sm text-[#222]">
            Enterprises
          </span>
        </div>
      </div>
    </div>
  </div>
</div>

        {/* SIDEBAR */}
        <div
  key={selectedNode}
  className="rounded-2xl border border-[#EBEBEB] bg-white p-4 shadow-sm transition-all duration-300"
>
  {/* HEADER */}
  <div className="border-b border-[#EBEBEB] pb-4">
    <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
      Entity Intelligence
    </p>

    <div className="mt-4 flex items-start justify-between">
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-[rgba(255,90,95,0.12)] text-sm font-semibold text-[#FF5A5F]">
          {focus.name
            .split(" ")
            .map((n: string) => n[0])
            .slice(0, 2)
            .join("")}
        </span>

        <div>
          <h3 className="font-semibold tracking-tight text-[#222]">
            {focus.name}
          </h3>

          <p className="text-xs text-[#717171]">
            {focus.type}
          </p>

          <p className="text-xs text-[#717171]">
            {focus.location}
          </p>
        </div>
      </div>
    </div>

    <div className="mt-4 flex flex-wrap gap-2">
      <span className="rounded-full bg-[rgba(255,90,95,0.10)] px-2.5 py-1 text-[11px] font-medium text-[#FF5A5F]">
        {focus.nodeCount}
      </span>

      <span className="rounded-full bg-[#F7F7F7] px-2.5 py-1 text-[11px] text-[#717171]">
        {focus.rank}
      </span>
    </div>
  </div>

  {/* METRICS */}
  <div className="mt-5 grid grid-cols-2 gap-3">
    <div className="rounded-xl border border-[#EBEBEB] p-3">
      <p className="text-[10px] uppercase text-[#717171]">
        Funding
      </p>

      <p className="mt-1 font-semibold text-[#FF5A5F]">
        {focus.funding}
      </p>
    </div>

    <div className="rounded-xl border border-[#EBEBEB] p-3">
      <p className="text-[10px] uppercase text-[#717171]">
        Network Rank
      </p>

      <p className="mt-1 font-semibold text-[#222]">
        {focus.rank}
      </p>
    </div>
  </div>

  {/* INVESTORS */}
  <div className="mt-5">
    <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
      Investors
    </p>

    <div className="mt-2 flex flex-wrap gap-1.5">
      {focus.investors.map((i: string) => (
        <button
          key={i}
          onClick={() => {
            if (entityData[i]) {
              setSelectedNode(i);
            }
          }}
          className="rounded-full bg-[#F7F7F7] px-2.5 py-1 text-[11px] text-[#222] transition hover:bg-[#FF5A5F] hover:text-white"
        >
          {i}
        </button>
      ))}
    </div>
  </div>

  {/* PRODUCTS */}
  <div className="mt-5">
    <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
      Products
    </p>

    <div className="mt-2 flex flex-wrap gap-1.5">
      {focus.products.map((p: string) => (
        <span
          key={p}
          className="rounded-full bg-[rgba(255,90,95,0.10)] px-2.5 py-1 text-[11px] text-[#FF5A5F]"
        >
          {p}
        </span>
      ))}
    </div>
  </div>

  {/* COMPETITORS */}
  <div className="mt-5">
    <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
      Competitors
    </p>

    <div className="mt-2 flex flex-wrap gap-1.5">
      {focus.competitors.map((c: string) => (
        <button
          key={c}
          onClick={() => {
            if (entityData[c]) {
              setSelectedNode(c);
            }
          }}
          className="rounded-full border border-[#EBEBEB] px-2.5 py-1 text-[11px] text-[#222] transition hover:bg-[#FF5A5F] hover:text-white"
        >
          {c}
        </button>
      ))}
    </div>
  </div>

  {/* CONNECTIONS */}
  <div className="mt-5">
    <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
      Network Connections
    </p>

    <div className="mt-2 flex flex-wrap gap-1.5">
      {focus.connections.map((c: string) => (
        <button
          key={c}
          onClick={() => {
            if (entityData[c]) {
              setSelectedNode(c);
            }
          }}
          className="rounded-full bg-[#F7F7F7] px-2.5 py-1 text-[11px] text-[#222] transition hover:bg-[#FF5A5F] hover:text-white"
        >
          {c}
        </button>
      ))}
    </div>
  </div>

  {/* RECENT SIGNALS */}
  <div className="mt-5 border-t border-[#EBEBEB] pt-4">
    <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
      Recent Signals
    </p>

    <div className="mt-3 space-y-3">
      {focus.relationships.map((r) => (
        <div
          key={r.text}
          className="rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] p-3"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[rgba(255,90,95,0.10)] px-2 py-0.5 text-[10px] font-medium text-[#FF5A5F]">
              {r.kind}
            </span>

            <span className="text-[10px] text-[#717171]">
              {r.date}
            </span>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-[#222]">
            {r.text}
          </p>
        </div>
      ))}
    </div>
  </div>
        </div>
      </div>
    </section>
  );
}