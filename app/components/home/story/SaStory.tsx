import { Link } from '@salla.sa/twilight-theme-engine/common';
import { blockLinkUrl } from '../../../lib/blockLink';

export interface SaStoryProps {
  data: {
    image?: string;
    eyebrow?: string;
    quote?: string;
    text?: string;
    button_text?: string;
    button_url?: string;
    button_url__type?: string;
    [key: string]: unknown;
  };
}

/** Story Aliaa "our story" card: picture beside a quote, a paragraph and a button. */
export function SaStory({ data }: SaStoryProps) {
  if (!data.quote && !data.text && !data.image) return null;
  const url = blockLinkUrl({ url: data.button_url, url__type: data.button_url__type });
  return (
    <div className="sa-section">
      <div className="sa-story">
        <div className="sa-story__media">
          {data.image && <img src={data.image} alt="" loading="lazy" />}
        </div>
        <div className="sa-story__body">
          {data.eyebrow && <span className="sa-eyebrow sa-eyebrow--gold">{data.eyebrow}</span>}
          {data.quote && <p className="sa-story__quote">«{data.quote}»</p>}
          {data.text && <p className="sa-story__text">{data.text}</p>}
          {data.button_text && (
            <Link to={url || '#'} className="sa-btn sa-btn--outline-gold">
              {data.button_text}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
