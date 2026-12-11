import { useCallback } from 'react';
import { ProductCardSkeleton, SallaProductsList } from '@salla.sa/twilight-components-react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { product, type ProductsListSource } from '@salla.sa/twilight-theme-engine/api/product';
import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { ProductCard } from '../../product';
import { useProductCardLayout } from '../../../hooks/useProductCardLayout';
import { blockLinkUrl } from '../../../lib/blockLink';

interface ProductsSourceConfig {
  source?: string;
  source_value?: number | number[] | null;
}

export interface SaProductsProps {
  data: {
    eyebrow?: string;
    title?: string;
    products?: ProductsSourceConfig | Product[];
    limit?: number;
    display_all_url?: string;
    display_all_url__type?: string;
    priority?: boolean;
    [key: string]: unknown;
  };
}

/** Story Aliaa products grid: the merchant's picks, or the newest products when none are picked. */
export function SaProducts({ data }: SaProductsProps) {
  const { t } = useTranslation();
  const layout = useProductCardLayout();
  const limit = Math.min(Math.max(Number(data.limit) || 8, 4), 12);

  let source: ProductsListSource = 'latest';
  let sourceValue: string | number | number[] | undefined;
  const field = data.products;
  if (field && !Array.isArray(field) && typeof field === 'object' && 'source' in field) {
    if (field.source) {
      source = field.source as ProductsListSource;
      sourceValue = field.source_value ?? undefined;
    }
  } else if (Array.isArray(field)) {
    const ids = field.map((p) => p.id).filter((id): id is number => typeof id === 'number');
    if (ids.length) {
      source = 'selected';
      sourceValue = ids;
    }
  }
  const key = `${source}:${JSON.stringify(sourceValue ?? '')}`;

  // One page of `limit` products; `key` stands for source + sourceValue.
  const loader = useCallback(
    async () => ({ ...(await product.list({ source, sourceValue, perPage: limit })), next: null }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, limit]
  );

  const displayAll = blockLinkUrl({ url: data.display_all_url, url__type: data.display_all_url__type });

  return (
    <div className="sa-section">
      <div className="sa-section__head">
        <div>
          {data.eyebrow && <span className="sa-eyebrow">{data.eyebrow}</span>}
          {data.title && <h2 className="sa-section__title">{data.title}</h2>}
        </div>
        {displayAll && displayAll !== '#' && (
          <Link to={displayAll} className="sa-link">
            {t('blocks.home.display_all', 'View All')}
          </Link>
        )}
      </div>
      <SallaProductsList<Product>
        key={key}
        loader={loader}
        mode="once"
        itemsClassName={`sa-products s-products-list-${layout}-cards`}
        skeleton={<ProductCardSkeleton />}
        skeletonType="item"
        skeletonCount={4}
        t={(k, fallback) => t(k, fallback || k)}
      >
        {(products) =>
          products.map((item, index) => (
            <ProductCard
              key={item.id}
              product={item}
              layout={layout}
              imagePriority={!!data.priority && index < 2}
            />
          ))
        }
      </SallaProductsList>
    </div>
  );
}
