// src/app/startups/all/loading.tsx
// Next.js automatically shows this instantly while the page fetch runs
export default function Loading() {
  return (
    <div className="min-h-screen bg-white" style={{ maxWidth: "100vw", overflowX: "hidden" }}>
      <div style={{ height: 56, background: "#fff", borderBottom: "1px solid #F0F0F0" }} />
      <div className="lg:pl-[200px] pt-[56px]">
        <div style={{ padding: "48px 32px 40px", maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ width: 120, height: 14, background: "#F0F0F0", borderRadius: 6, marginBottom: 20 }} />
          <div style={{ width: 420, height: 36, background: "#F0F0F0", borderRadius: 8, marginBottom: 12 }} />
          <div style={{ width: 280, height: 18, background: "#F5F5F5", borderRadius: 6, marginBottom: 32 }} />
          <div style={{ width: 640, height: 52, background: "#F5F5F5", borderRadius: 16 }} />
        </div>
        <div style={{ height: 56, background: "#fff", borderTop: "1px solid #F0F0F0", borderBottom: "1px solid #F0F0F0" }} />
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 32px 64px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} style={{
                height: 260, borderRadius: 16,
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