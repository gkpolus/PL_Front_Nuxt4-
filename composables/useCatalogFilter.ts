import axios from 'axios';
import { apiConfig } from '@/api/api';
import type { Ref } from 'vue';

export type CatalogFilterLevel = 'category' | 'subcategory' | 'subsubcategory';

type CatalogRef = Ref<{ name?: string; slug?: string } | null | unknown>;

export interface UseCatalogFilterOptions {
  level: CatalogFilterLevel;
  slug: string | Ref<string> | (() => string);
  catalog: CatalogRef;
  pending?: Ref<boolean>;
  debounceMs?: number;
  minPriceDefault?: number;
  maxPriceDefault?: number;
  maxRangeDefault?: number;
  priceGap?: number;
  minPriceFloor?: number;
  minPriceInputFloor?: number;
}

const LEVEL_CONFIG = {
  category: {
    scopeKey: 'category' as const,
    filterOptionsParam: 'category' as const,
  },
  subcategory: {
    scopeKey: 'subcategory' as const,
    filterOptionsParam: 'subcategory' as const,
  },
  subsubcategory: {
    scopeKey: 'sub_subcategory' as const,
    filterOptionsParam: 'subsubcategory' as const,
  },
};

export function useCatalogFilter(options: UseCatalogFilterOptions) {
  const {
    level,
    catalog,
    pending: externalPending,
    debounceMs = 800,
    minPriceDefault = 990,
    maxPriceDefault = 75000,
    maxRangeDefault = 250000,
    priceGap = 100,
    minPriceFloor = 1,
    minPriceInputFloor = 0,
  } = options;

  const config = LEVEL_CONFIG[level];
  const pending = externalPending ?? ref(false);

  const resolveSlug = () => toValue(options.slug);

  const resolveScopeValue = () => {
    const slug = resolveSlug();
    if (level === 'category') {
      const catalogValue = catalog.value as { slug?: string } | null;
      return catalogValue?.slug ?? slug;
    }
    return slug;
  };

  const selectedFilters = ref<Record<string, string[]>>({});
  const filters = ref<Record<string, unknown>>({});
  const products_items = ref<unknown[]>([]);
  const products_items_errors = ref<unknown>(null);
  const products_items_pending = ref(true);
  const loading_products = ref(true);
  const nextPageUrl = ref<string | null>(null);

  const active_asc = ref(false);
  const active_desc = ref(false);
  const filter_sort = ref('');
  const filter_order = ref<'asc' | 'desc'>('asc');

  const priceFilterTouched = ref(false);
  const onSaleOnly = ref(false);
  const minPrice = ref(minPriceDefault);
  const maxPrice = ref(maxPriceDefault);
  const maxRange = ref(maxRangeDefault);

  let filterTimeout: ReturnType<typeof setTimeout> | null = null;

  const getFilterPayload = (page: string | null = null) => {
    const parameters: Record<string, string[]> = {};
    for (const [param, values] of Object.entries(selectedFilters.value)) {
      if (param !== 'brand' && param !== 'manufacturer' && values?.length > 0) {
        parameters[param] = values;
      }
    }

    const orderValue =
      filter_order.value === 'asc'
        ? 'prices__price'
        : filter_order.value === 'desc'
          ? '-prices__price'
          : null;

    const payload: Record<string, unknown> = {
      parameters:
        Object.keys(parameters).length > 0 ? JSON.stringify(parameters) : null,
      brands: selectedFilters.value.brand || [],
      manufacturers: selectedFilters.value.manufacturer || [],
      [config.scopeKey]: resolveScopeValue(),
      order: orderValue,
    };

    if (priceFilterTouched.value) {
      payload.price_min = minPrice.value;
      payload.price_max = maxPrice.value;
    }

    if (onSaleOnly.value) {
      payload.on_sale = 'true';
    }

    if (page) payload.page = page;
    return payload;
  };

  const fetchFilters = async () => {
    try {
      const response = await axios.get(apiConfig.filter_options, {
        params: { [config.filterOptionsParam]: resolveSlug() },
      });
      filters.value = response.data.filters;
    } catch (err) {
      console.error('Ошибка при загрузке фильтров:', err);
    }
  };

  const fetchProducts = async () => {
    try {
      const catalogValue = catalog.value as { name?: string } | null;
      if (!catalogValue?.name) return;

      loading_products.value = true;
      const response = await axios.post(apiConfig.get_products, {
        [config.scopeKey]: resolveScopeValue(),
      });

      products_items.value = response.data.results;
      nextPageUrl.value = response.data.next ?? null;
      await fetchFilters();
    } catch (err) {
      products_items_errors.value = err;
    } finally {
      pending.value = false;
      products_items_pending.value = false;
      loading_products.value = false;
    }
  };

  const GoFilter = async () => {
    products_items.value = [];
    pending.value = true;

    try {
      const response = await axios.post(
        apiConfig.get_products,
        getFilterPayload(),
        { headers: { 'Content-Type': 'application/json' } },
      );

      products_items.value = response.data.results || [];
      nextPageUrl.value = response.data.next ?? null;
    } catch (err) {
      console.error('Ошибка при фильтрации:', err);
      products_items_errors.value = err;
      products_items.value = [];
      nextPageUrl.value = null;
    } finally {
      pending.value = false;
    }
  };

  const startFiltering = () => {
    if (filterTimeout) clearTimeout(filterTimeout);
    filterTimeout = setTimeout(() => GoFilter(), debounceMs);
  };

  const handleCheckboxChange = (param: string, value: string) => {
    if (!selectedFilters.value[param]) selectedFilters.value[param] = [];

    const idx = selectedFilters.value[param].indexOf(value);
    if (idx > -1) {
      selectedFilters.value[param].splice(idx, 1);
      if (selectedFilters.value[param].length === 0) {
        delete selectedFilters.value[param];
      }
    } else {
      selectedFilters.value[param].push(value);
    }

    startFiltering();
  };

  const toggleOnSale = (value?: boolean) => {
    onSaleOnly.value = typeof value === 'boolean' ? value : !onSaleOnly.value;
    startFiltering();
  };

  const loadProducts = async () => {
    if (!nextPageUrl.value) return;

    loading_products.value = true;
    try {
      const page = new URL(nextPageUrl.value).searchParams.get('page');
      const response = await axios.post(
        apiConfig.get_products,
        getFilterPayload(page),
        { headers: { 'Content-Type': 'application/json' } },
      );
      products_items.value.push(...(response.data.results || []));
      nextPageUrl.value = response.data.next ?? null;
    } finally {
      loading_products.value = false;
    }
  };

  const sortProducts = (order: 'asc' | 'desc') => {
    filter_sort.value = 'order';
    filter_order.value = order;
    GoFilter();
    active_asc.value = order === 'asc';
    active_desc.value = order === 'desc';
  };

  const clampPriceRange = (inputFloor: number) => {
    if (minPrice.value < inputFloor) {
      minPrice.value = inputFloor;
    }
    if (maxPrice.value < minPrice.value + priceGap) {
      maxPrice.value = minPrice.value + priceGap;
    }
    if (minPrice.value >= maxPrice.value) {
      minPrice.value = maxPrice.value - priceGap;
    }
  };

  const updateRange = () => {
    priceFilterTouched.value = true;
    clampPriceRange(minPriceFloor);
    startFiltering();
  };

  const updatePriceInputs = () => {
    priceFilterTouched.value = true;
    clampPriceRange(minPriceInputFloor);
    startFiltering();
  };

  const applyCatalogResult = (result: { category?: unknown, products?: unknown[], next?: string | null } | null | undefined) => {
    if (!result?.category) return
    catalog.value = result.category
    products_items.value = result.products || []
    nextPageUrl.value = result.next ?? null
    pending.value = false
    products_items_pending.value = false
    loading_products.value = false
  }

  const progressStyle = computed(() => {
    const left = (minPrice.value / maxRange.value) * 100;
    const right = 100 - (maxPrice.value / maxRange.value) * 100;
    return {
      left: `${left}%`,
      right: `${right}%`,
    };
  });

  return {
    selectedFilters,
    filters,
    products_items,
    products_items_errors,
    products_items_pending,
    loading_products,
    nextPageUrl,
    active_asc,
    active_desc,
    filter_sort,
    filter_order,
    onSaleOnly,
    minPrice,
    maxPrice,
    maxRange,
    fetchProducts,
    fetchFilters,
    applyCatalogResult,
    GoFilter,
    startFiltering,
    handleCheckboxChange,
    toggleOnSale,
    loadProducts,
    sortProducts,
    updateRange,
    updatePriceInputs,
    progressStyle,
  };
}
