import { BRAND_LABELS } from '@/lib/constants';
import { getBrandProfile } from '@/lib/data/brands';
import { getBrandErrorCodes, getErrorCodeBrands, getErrorCodeEntryHref } from '@/lib/error-codes';
import type { LookupBrand } from '@/lib/error-code-lookup';
import { getEntryActionGuides } from './action-guides';
import { SKMAGIC_E4_FAQ_CHECKED_AT, SKMAGIC_E4_MODEL_GROUPS, SKMAGIC_E4_PATH, skMagicDishwasherFaqUrl } from './skmagic-e4';

const skMagicE4Models = SKMAGIC_E4_MODEL_GROUPS.flatMap((group) => group.models.map((model) => ({
  model,
  href: `${SKMAGIC_E4_PATH}#${group.anchor}`,
  manualUrl: skMagicDishwasherFaqUrl(group.faqId),
  manualLabel: `SK인텔릭스서비스 ${group.models.join('·')} 공식 FAQ`,
  checkedAt: SKMAGIC_E4_FAQ_CHECKED_AT,
  summary: group.summary,
  stopCondition: group.stopCondition,
})));

export function getErrorCodeLookupBrands(): LookupBrand[] {
  return getErrorCodeBrands().map((brand) => ({
    brand,
    label: BRAND_LABELS[brand] ?? brand,
    serviceUrl: getBrandProfile(brand)?.serviceCenter?.sourceUrl,
    entries: getBrandErrorCodes(brand).flatMap(({ category, entries }) => entries.map((entry) => {
      const href = getErrorCodeEntryHref(brand, category, entry);
      const models = getEntryActionGuides(brand, category, entry)
        .filter((guide) => guide.modelKind !== 'product-line')
        .flatMap((guide) => guide.models.map(({ model, manualUrl, manualLabel, checkedAt }) => ({
          model,
          manualUrl,
          manualLabel,
          checkedAt,
          href: guide.anchor ? `${guide.href}#${guide.anchor}` : guide.href,
        })));
      return { category, code: entry.code, href, models: href === SKMAGIC_E4_PATH ? [...models, ...skMagicE4Models] : models };
    })),
  }));
}
