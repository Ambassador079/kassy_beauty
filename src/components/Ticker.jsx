import { siteConfig } from "../data/siteConfig";

export default function Ticker() {
  const items = [...siteConfig.tickerItems, ...siteConfig.tickerItems];
  return (
    <div className="bg-brown-700 py-4 overflow-hidden relative">
      <div className="flex animate-ticker whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="font-body text-xs tracking-[0.35em] uppercase text-cream/80 px-8 inline-block"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
