export function FundingCategoryChart() {
  const categories = [
    ["AI Coding", 92],
    ["AI Agents", 81],
    ["AI Search", 65],
    ["AI Video", 54],
    ["AI Voice", 42],
  ];

  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#EBEBEB] bg-white p-4">
      <div>
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
          Capital Allocation
        </p>

        <h3 className="mt-1 font-semibold text-[#222]">
          Funding by Category
        </h3>

        <p className="mt-1 text-sm text-[#717171]">
          Capital concentration across the most active AI sectors.
        </p>
      </div>

      <div className="mt-5 flex-1 space-y-4">
        {categories.map(([label, value]) => (
          <div key={label}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-[#222]">{label}</span>
              <span className="font-medium text-[#717171]">
                {value}%
              </span>
            </div>

            <div className="h-2 rounded-full bg-[#F3F4F6]">
              <div
                className="h-full rounded-full bg-[#FF5A5F]"
                style={{
                  width: `${value}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 border-t border-[#EBEBEB] pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#717171]">
            Leading sector
          </span>

          <span className="font-semibold text-[#FF5A5F]">
            AI Coding
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-[#717171]">
          Developer tooling continues to attract the largest share of
          investment as enterprises prioritize workflow automation,
          code generation, and productivity gains.
        </p>
      </div>
    </div>
  );
}