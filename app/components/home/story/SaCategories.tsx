import { Link } from '@salla.sa/twilight-theme-engine/common';
import { blockLinkUrl } from '../../../lib/blockLink';

interface Tile {
  image?: string;
  title?: string;
  subtitle?: string;
  url?: string;
  url__type?: string;
}

export interface SaCategoriesProps {
  data: { eyebrow?: string; title?: string; tiles?: Tile[]; [key: string]: unknown };
}

/** Story Aliaa category tiles: first tile large, second wide, the rest small. */
export function SaCategories({ data }: SaCategoriesProps) {
  const tiles = data.tiles || [];
  if (!tiles.length) return null;
  return (
    <div className="sa-section">
      <div className="sa-section__head">
        <div>
          {data.eyebrow && <span className="sa-eyebrow">{data.eyebrow}</span>}
          {data.title && <h2 className="sa-section__title">{data.title}</h2>}
        </div>
      </div>
      <div className={`sa-bento sa-bento--${tiles.length}`}>
        {tiles.map((tile, i) => (
          // A static settings list whose items have no id.
          // react-doctor-disable-next-line react-doctor/no-array-index-as-key
          <Link
            key={i}
            to={blockLinkUrl(tile) || '#'}
            className={`sa-bento__tile sa-bento__tile--${i + 1}`}
            aria-label={tile.title}
          >
            {tile.image && <img src={tile.image} alt="" loading="lazy" className="sa-bento__img" />}
            {i === 0 ? (
              <span className="sa-bento__card">
                <span>
                  <span className="sa-bento__title">{tile.title}</span>
                  {tile.subtitle && <span className="sa-bento__sub">{tile.subtitle}</span>}
                </span>
                <span className="sa-arrow" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sa-arrow__icon">
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                </span>
              </span>
            ) : (
              <span className="sa-bento__chip">{tile.title}</span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
