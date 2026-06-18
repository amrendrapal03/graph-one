const regions: {
  name: string;
  value: number;
  color: string;
}[] = [
  { name: "North America", value: 48, color: "#FF5A5F" },
  { name: "Europe", value: 22, color: "#60A5FA" },
  { name: "Asia", value: 18, color: "#34D399" },
  { name: "Middle East", value: 7, color: "#F59E0B" },
  { name: "Other", value: 5, color: "#D1D5DB" },
];

export function StartupRegionChart() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#EBEBEB] bg-white p-4">
      <div>
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
          Global Ecosystem
        </p>

        <h3 className="mt-1 font-semibold text-[#222]">
          Startup Distribution
        </h3>

        <p className="mt-1 text-sm text-[#717171]">
          AI startup activity remains concentrated in North America while Asia
          continues to gain momentum.
        </p>
      </div>

      <div className="mt-5 flex justify-center">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(#FF5A5F 0% 48%, #60A5FA 48% 70%, #34D399 70% 88%, #F59E0B 88% 95%, #D1D5DB 95% 100%)",
            }}
          />

          <div className="absolute inset-[16px] rounded-full bg-white" />

          <div className="relative z-10 text-center">
            <p className="text-2xl font-bold text-[#222]">
              48%
            </p>

            <p className="text-[11px] text-[#717171]">
              North America
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-2">
        {regions.map((region) => (
          <div
            key={region.name}
            className="flex items-center justify-between text-sm"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: region.color }}
              />

              <span className="text-[#222]">
                {region.name}
              </span>
            </div>

            <span className="font-semibold text-[#222]">
              {region.value}%
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t border-[#EBEBEB] pt-3">
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
          Key Insight
        </p>

        <p className="mt-2 text-xs leading-relaxed text-[#717171]">
          Paris, Singapore and Bangalore are emerging as the fastest-growing AI
          ecosystems outside North America.
        </p>
      </div>
    </div>
  );
}