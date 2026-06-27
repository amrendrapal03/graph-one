// src/app/startups/loading.tsx
export default function Loading() {
  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <div style={{ height: 56, background: "#fff", borderBottom: "1px solid #F0F0F0" }} />
      <div className="lg:pl-[200px] pt-[56px]">
        <div style={{ height: 320, background: "linear-gradient(180deg, #fff 0%, #fafafa 100%)" }} />
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 32px 64px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} style={{
                height: 200, borderRadius: 16,
                background: "linear-gradient(90deg, #F5F5F5 25%, #EBEBEB 50%, #F5F5F5 75%)",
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