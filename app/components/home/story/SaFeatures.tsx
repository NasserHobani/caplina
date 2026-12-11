export interface SaFeaturesProps {
  data: { items?: { title?: string; subtitle?: string }[]; [key: string]: unknown };
}

/** Story Aliaa features row: up to four short promises (delivery, gift wrap, payment, support). */
export function SaFeatures({ data }: SaFeaturesProps) {
  const items = (data.items || []).filter((item) => item.title);
  if (!items.length) return null;
  return (
    <div className="sa-features">
      <div className="container sa-features__grid">
        {items.map((item, i) => (
          // A static settings list whose items have no id.
          // react-doctor-disable-next-line react-doctor/no-array-index-as-key
          <div key={i} className="sa-features__item">
            <span className="sa-features__title">{item.title}</span>
            {item.subtitle && <span className="sa-features__sub">{item.subtitle}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
