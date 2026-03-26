"use client";

const logos = [
  "Google", "Red Bull", "Comcast", "Citibank", "NBA", "Harry's",
  "Yelp", "NesQuik", "NAB", "FNBO", "SF Rec & Park",
];

export default function LogoTicker() {
  return (
    <section className="py-10 border-t border-purple/10 bg-white overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 mb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted text-center">
          Trusted by leading brands
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex animate-ticker">
          {[...logos, ...logos].map((name, i) => (
            <div key={`${name}-${i}`} className="flex-shrink-0 mx-8">
              <span className="block text-[13px] font-semibold tracking-wider text-purple/30 uppercase whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
