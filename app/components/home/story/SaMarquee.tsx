export interface SaMarqueeProps {
  data: { items?: { text?: string }[]; [key: string]: unknown };
}

/** Story Aliaa gold strip: the merchant's short phrases, scrolling slowly. */
export function SaMarquee({ data }: SaMarqueeProps) {
  const items = (data.items || []).map((item) => item.text).filter(Boolean) as string[];
  if (!items.length) return null;
  const rounds = [0, 1, 2];
  return (
    <div className="sa-marquee">
      <div className="sa-marquee__track">
        {rounds.map((round) =>
          items.map((text, i) => (
            <span
              key={`${round}-${i}`}
              className="sa-marquee__group"
              aria-hidden={round > 0 ? true : undefined}
            >
              <span className="sa-marquee__item">{text}</span>
              <span className="sa-marquee__sep" aria-hidden="true">
                ✦
              </span>
            </span>
          ))
        )}
      </div>
    </div>
  );
}
