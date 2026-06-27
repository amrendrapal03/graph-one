// src/app/startups/category/[id]/loading.tsx
export default function Loading() {
  return (
    <div className="min-h-screen" style={{ background: "#F4F4F4", maxWidth: "100vw", overflowX: "hidden" }}>
      <div style={{ height: 56, background: "#fff", borderBottom: "1px solid #F0F0F0" }} />
      <div className="lg:pl-[200px] pt-[56px]">
        <div style={{ minHeight: 220, background: "linear-gradient(135deg, #0f0f0f, #1a1a2e)" }} />
        <div style={{ height: 70, background: "#fff", borderBottom: "1px solid #E8E8E8" }} />
        <div style={{ height: 62, background: "#fff", borderBottom: "1px solid #E8E8E8" }} />
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 32px 64px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} style={{
                height: 260, borderRadius: 16,
                background: "linear-gradient(90deg, #EBEBEB 25%, #E0E0E0 50%, #EBEBEB 75%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.4s infinite",
              }} />
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }`}</style>
    </div>
  );
}