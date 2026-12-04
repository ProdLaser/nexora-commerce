import assert from "node:assert/strict";

const BASE_URL =
  process.env.TEST_BASE_URL ||
  "http://127.0.0.1:3002";

let passed = 0;
let failed = 0;

async function test(name, callback) {
  try {
    await callback();

    passed++;

    console.log(`PASS: ${name}`);
  } catch (error) {
    failed++;

    console.error(`FAIL: ${name}`);
    console.error(error.message);
  }
}

async function request(path) {
  const response = await fetch(
    `${BASE_URL}${path}`,
    {
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    }
  );

  return response;
}

async function getJSON(path, status = 200) {
  const response = await request(path);

  assert.equal(response.status, status);

  assert.ok(
    response.headers
      .get("content-type")
      ?.includes("application/json")
  );

  assert.ok(
    response.headers
      .get("cache-control")
      ?.includes("no-store")
  );

  const result = await response.json();

  return result;
}

async function expectError(
  path,
  status,
  code
) {
  const result = await getJSON(path, status);

  assert.equal(result.success, false);
  assert.equal(result.error.code, code);

  assert.ok(
    !/postgresql:\/\/|DATABASE_URL|PrismaClient|ECONNREFUSED/i.test(
      JSON.stringify(result)
    )
  );
}

console.log("\nNEXORA Commerce");
console.log("Catalog Integration Tests");
console.log(`Target: ${BASE_URL}\n`);

await test("Product list API", async () => {
  const result = await getJSON("/api/products");

  assert.equal(result.success, true);
  assert.ok(Array.isArray(result.data));
  assert.ok(result.data.length > 0);
});

await test("Product detail API", async () => {
  const result = await getJSON("/api/products/1");

  assert.equal(result.success, true);
  assert.equal(result.data.id, 1);
  assert.equal(
    result.data.name,
    "Studio Pro Wireless"
  );
});

await test("Category API", async () => {
  const result = await getJSON("/api/categories");

  assert.equal(result.success, true);
  assert.ok(result.data.length > 0);
});

await test("Keyword search", async () => {
  const result = await getJSON(
    "/api/products?q=Studio"
  );

  assert.equal(result.success, true);

  assert.ok(
    result.data.some(
      (product) => product.id === 1
    )
  );
});

await test("Category filter", async () => {
  const result = await getJSON(
    "/api/products?category=audio"
  );

  assert.ok(result.data.length > 0);

  assert.ok(
    result.data.every(
      (product) =>
        product.category === "オーディオ"
    )
  );
});

await test("Price filter", async () => {
  const result = await getJSON(
    "/api/products?minPrice=10000&maxPrice=20000"
  );

  assert.ok(result.data.length > 0);

  assert.ok(
    result.data.every(
      (product) =>
        product.price >= 10000 &&
        product.price <= 20000
    )
  );
});

await test("Stock filter", async () => {
  const result = await getJSON(
    "/api/products?inStock=true"
  );

  assert.ok(result.data.length > 0);

  assert.ok(
    result.data.every(
      (product) => product.stock > 0
    )
  );
});

await test("Sold out filter", async () => {
  const result = await getJSON(
    "/api/products?inStock=false"
  );

  assert.ok(result.data.length > 0);

  assert.ok(
    result.data.every(
      (product) => product.stock === 0
    )
  );
});

await test("Price ascending", async () => {
  const result = await getJSON(
    "/api/products?sort=price-low"
  );

  const prices = result.data.map(
    (product) => product.price
  );

  assert.deepEqual(
    prices,
    [...prices].sort((a, b) => a - b)
  );
});

await test("Price descending", async () => {
  const result = await getJSON(
    "/api/products?sort=price-high"
  );

  const prices = result.data.map(
    (product) => product.price
  );

  assert.deepEqual(
    prices,
    [...prices].sort((a, b) => b - a)
  );
});

await test("Pagination", async () => {
  const result = await getJSON(
    "/api/products?page=1&limit=2"
  );

  assert.equal(result.data.length, 2);
  assert.equal(result.meta.page, 1);
  assert.equal(result.meta.limit, 2);
  assert.equal(result.meta.hasNextPage, true);
});

await test("Missing product", async () => {
  await expectError(
    "/api/products/999",
    404,
    "PRODUCT_NOT_FOUND"
  );
});

await test("Invalid product ID", async () => {
  await expectError(
    "/api/products/abc",
    400,
    "INVALID_PRODUCT_ID"
  );
});

await test("Negative product ID", async () => {
  await expectError(
    "/api/products/-1",
    400,
    "INVALID_PRODUCT_ID"
  );
});

await test("Invalid page number", async () => {
  await expectError(
    "/api/products?page=0",
    400,
    "INVALID_QUERY_PARAMETERS"
  );
});

await test("Invalid price range", async () => {
  await expectError(
    "/api/products?minPrice=20000&maxPrice=10000",
    400,
    "INVALID_QUERY_PARAMETERS"
  );
});

await test("Invalid sort parameter", async () => {
  await expectError(
    "/api/products?sort=invalid",
    400,
    "INVALID_QUERY_PARAMETERS"
  );
});

await test("Unknown query parameter", async () => {
  await expectError(
    "/api/products?unknown=true",
    400,
    "INVALID_QUERY_PARAMETERS"
  );
});

await test("Duplicate query parameter", async () => {
  await expectError(
    "/api/products?page=1&page=2",
    400,
    "INVALID_QUERY_PARAMETERS"
  );
});

await test("Product detail page", async () => {
  const response = await request("/products/1");

  assert.equal(response.status, 200);

  const html = await response.text();

  assert.ok(
    html.includes("Studio Pro Wireless")
  );

  assert.ok(html.includes("¥29,800"));
});

await test("Custom Not Found page", async () => {
  const response = await request("/products/999");

  const html = await response.text();

  assert.ok(
    html.includes(
      "お探しのページが見つかりません"
    )
  );

  assert.ok(html.includes("noindex"));
});

const total = passed + failed;

console.log("\n============================");
console.log(`TOTAL:  ${total}`);
console.log(`PASSED: ${passed}`);
console.log(`FAILED: ${failed}`);
console.log("============================");

if (failed > 0) {
  process.exitCode = 1;
} else {
  console.log("ALL CATALOG TESTS PASSED");
}