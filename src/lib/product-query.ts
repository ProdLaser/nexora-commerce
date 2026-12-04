import type {
  ProductQuery,
  ProductSort,
} from "@/lib/product-repository";

const ALLOWED_PARAMS = new Set([
  "q",
  "category",
  "minPrice",
  "maxPrice",
  "inStock",
  "sort",
  "page",
  "limit",
]);

const ALLOWED_SORTS: readonly ProductSort[] = [
  "recommended",
  "price-low",
  "price-high",
  "rating",
  "newest",
];

export class ProductQueryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ProductQueryError";
  }
}

function parseInteger(
  value: string | null,
  field: string,
  min: number,
  max: number
): number | undefined {
  if (value === null) {
    return undefined;
  }

  if (!/^\d+$/.test(value)) {
    throw new ProductQueryError(
      `${field} must be an integer.`
    );
  }

  const number = Number(value);

  if (
    !Number.isSafeInteger(number) ||
    number < min ||
    number > max
  ) {
    throw new ProductQueryError(
      `${field} must be between ${min} and ${max}.`
    );
  }

  return number;
}

function parseBoolean(
  value: string | null
): boolean | undefined {
  if (value === null) {
    return undefined;
  }

  if (value === "true") {
    return true;
  }

  if (value === "false") {
    return false;
  }

  throw new ProductQueryError(
    "inStock must be true or false."
  );
}

function parseSort(
  value: string | null
): ProductSort {
  if (value === null) {
    return "recommended";
  }

  if (!ALLOWED_SORTS.includes(value as ProductSort)) {
    throw new ProductQueryError(
      "Invalid sort parameter."
    );
  }

  return value as ProductSort;
}

export function parseProductQuery(
  params: URLSearchParams
): ProductQuery {
  for (const key of params.keys()) {
    if (!ALLOWED_PARAMS.has(key)) {
      throw new ProductQueryError(
        "Unknown query parameter."
      );
    }

    if (params.getAll(key).length > 1) {
      throw new ProductQueryError(
        `Duplicate parameter: ${key}.`
      );
    }
  }

  const q = params.get("q")?.trim();

  if (
    q !== undefined &&
    (q.length > 100 || q.includes("\u0000"))
  ) {
    throw new ProductQueryError(
      "Invalid search keyword."
    );
  }

  const category = params.get("category");

  if (
    category !== null &&
    (
      category.length > 64 ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(category)
    )
  ) {
    throw new ProductQueryError(
      "Invalid category parameter."
    );
  }

  const minPrice = parseInteger(
    params.get("minPrice"),
    "minPrice",
    0,
    2147483647
  );

  const maxPrice = parseInteger(
    params.get("maxPrice"),
    "maxPrice",
    0,
    2147483647
  );

  if (
    minPrice !== undefined &&
    maxPrice !== undefined &&
    minPrice > maxPrice
  ) {
    throw new ProductQueryError(
      "minPrice must not exceed maxPrice."
    );
  }

  const page =
    parseInteger(
      params.get("page"),
      "page",
      1,
      1000
    ) ?? 1;

  const limit =
    parseInteger(
      params.get("limit"),
      "limit",
      1,
      100
    ) ?? 20;

  return {
    q: q || undefined,
    category: category ?? undefined,
    minPrice,
    maxPrice,
    inStock: parseBoolean(params.get("inStock")),
    sort: parseSort(params.get("sort")),
    page,
    limit,
  };
}