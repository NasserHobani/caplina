import { Link } from '@salla.sa/twilight-theme-engine/common';
import { blockLinkUrl } from '../../../lib/blockLink';

export interface SaHeroProps {
  data: {
    badge?: string;
    title?: string;
    description?: string;
    image?: string;
    primary_text?: string;
    primary_url?: string;
    primary_url__type?: string;
    secondary_text?: string;
    secondary_url?: string;
    secondary_url__type?: string;
    [key: string]: unknown;
  };
}

/** Story Aliaa hero: dark band, text on one side, an arched picture on the other. */
export function SaHero({ data }: SaHeroProps) {
  const primary = blockLinkUrl({ url: data.primary_url, url__type: data.primary_url__type });
  const secondary = blockLinkUrl({ url: data.secondary_url, url__type: data.secondary_url__type });
  const lines = (data.title || '').split('\n');

  return (
    <div className="sa-hero">
      <div className="container sa-hero__inner">
        <div className="sa-hero__text">
          {data.badge && <span className="sa-eyebrow sa-eyebrow--light">{data.badge}</span>}
          {data.title && (
            <h2 className="sa-hero__title">
              {lines.map((line, i) => (
                // Lines of one text field, no ids.
                // react-doctor-disable-next-line react-doctor/no-array-index-as-key
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
          )}
          {data.description && <p className="sa-hero__desc">{data.description}</p>}
          <div className="sa-hero__actions">
            {data.primary_text && (
              <Link to={primary || '#'} className="sa-btn sa-btn--gold">
                {data.primary_text}
              </Link>
            )}
            {data.secondary_text && (
              <Link to={secondary || '#'} className="sa-btn sa-btn--ghost-light">
                {data.secondary_text}
              </Link>
            )}
          </div>
        </div>
        <div className="sa-hero__media">
          {data.image ? (
            <img
              src={data.image}
              alt={data.title?.replace(/\n/g, ' ') || ''}
              className="sa-hero__img"
              fetchPriority="high"
            />
          ) : (
            <div className="sa-hero__img" aria-hidden="true" />
          )}
        </div>
      </div>
    </div>
  );
}
