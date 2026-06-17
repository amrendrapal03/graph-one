export function FundingTrendChart() {
  const data = [42, 56, 48, 74, 89, 112];
  const max = Math.max(...data);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#EBEBEB] bg-white p-4">
      <div className="mb-4">
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#717171]">
          Market Momentum
        </p>

        <h3 className="mt-1 text-lg font-semibold text-[#222]">
          Funding Velocity
        </h3>

        <p className="mt-1 text-sm text-[#717171]">
          Capital deployment accelerated after major foundation-model and AI
          coding rounds.
        </p>
      </div>

      <div className="mt-6 flex min-h-[220px] flex-1 items-end gap-3">
        {data.map((v, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-xl bg-[#FF5A5F]"
            style={{
              height: `${(v / max) * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="mt-3 flex justify-between text-xs text-[#717171]">
        <span>Jan</span>
        <span>Feb</span>
        <span>Mar</span>
        <span>Apr</span>
        <span>May</span>
        <span>Jun</span>
      </div>

      <div className="mt-4 border-t border-[#EBEBEB] pt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#717171]">
              6-month growth
            </p>

            <p className="text-lg font-semibold text-[#FF5A5F]">
              +167%
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-[#717171]">
              Capital deployed
            </p>

            <p className="font-semibold text-[#222]">
              $24.8B
            </p>
          </div>
        </div>

        <p className="mt-2 text-xs text-[#717171]">
          Funding activity accelerated sharply during Q2, driven primarily by
          foundation model infrastructure and AI coding platforms.
        </p>
      </div>
    </div>
  );
}