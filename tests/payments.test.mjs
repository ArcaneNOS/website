import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const locales = ["en", "fr", "it", "es", "de", "ru", "pl", "cs"];

test("buy coins exposes only Stripe checkout while PayPal is disabled", async () => {
  const page = await readFile(new URL("../src/app/(protected)/buy-coins/page.tsx", import.meta.url), "utf8");
  const button = await readFile(new URL("../src/components/buy-coins/checkout-button.tsx", import.meta.url), "utf8");
  const service = await readFile(new URL("../src/services/shop.service.ts", import.meta.url), "utf8");
  const route = await readFile(new URL("../src/app/api/shop/checkout/route.ts", import.meta.url), "utf8");

  assert.match(page, /CheckoutProvider/);
  assert.doesNotMatch(page, /PAYPAL_CHECKOUT_ENABLED/);
  assert.match(page, /handleCheckout\("stripe"\)/);
  assert.doesNotMatch(page, /handleCheckout\("paypal"\)/);
  assert.match(page, /payWithStripe/);
  assert.doesNotMatch(page, /payWithPaypal/);
  assert.match(button, /label: string/);
  assert.match(service, /provider: CheckoutProvider/);
  assert.match(service, /JSON\.stringify\(\{ items, provider \}\)/);
  assert.match(route, /provider\?: string/);
  assert.match(route, /stripe/);
  assert.doesNotMatch(route, /paypal/);
});

test("buy coins keeps Stripe button clickable while terms are validated on submit", async () => {
  const page = await readFile(new URL("../src/app/(protected)/buy-coins/page.tsx", import.meta.url), "utf8");
  const checkoutButton = page.match(/<CheckoutButton[\s\S]*?\/>/)?.[0];

  assert.ok(checkoutButton, "buy coins page should render CheckoutButton");
  assert.match(page, /if \(!termsAgreed\) \{\s*setError\(t\("agreeToTerms"\)\);\s*return;\s*\}/);
  assert.match(checkoutButton, /disabled=\{checkoutLoading\}/);
  assert.match(checkoutButton, /loading=\{checkoutLoading && pendingProvider === "stripe"\}/);
  assert.doesNotMatch(checkoutButton, /disabled=\{[^}]*checkoutItems/);
  assert.doesNotMatch(checkoutButton, /disabled=\{[^}]*termsAgreed/);
});

test("buy coins checkout rail groups summary terms and payment action", async () => {
  const page = await readFile(new URL("../src/app/(protected)/buy-coins/page.tsx", import.meta.url), "utf8");

  assert.match(page, /function CheckoutRail/);
  assert.match(page, /xl:sticky/);
  assert.match(page, /const termsError = error === t\("agreeToTerms"\)/);
  assert.match(page, /<TermsSection[\s\S]*invalid=\{termsError\}[\s\S]*errorMessage=\{termsError \? \(error \?\? undefined\) : undefined\}/);
  assert.match(page, /<CheckoutButton[\s\S]*onClick=\{onCheckout\}/);
  assert.match(page, /onCheckout=\{\(\) => handleCheckout\("stripe"\)\}/);
  assert.match(page, /grid w-full max-w-\[1500px\][\s\S]*xl:grid-cols-\[minmax\(0,1fr\)_340px\]/);
});

test("buy coins defaults to the popular package before checkout", async () => {
  const page = await readFile(new URL("../src/app/(protected)/buy-coins/page.tsx", import.meta.url), "utf8");
  const packageGrid = await readFile(new URL("../src/components/buy-coins/package-grid.tsx", import.meta.url), "utf8");

  assert.match(page, /cartInteracted/);
  assert.match(page, /const defaultPackage = useMemo/);
  assert.match(page, /const effectiveCart = useMemo/);
  assert.match(page, /packages\.find\(\(pkg\) => pkg\.priceCents === 2499\) \?\? packages\[0\]/);
  assert.match(packageGrid, /pkg\.priceCents === 2499/);
  assert.doesNotMatch(packageGrid, /pkg\.priceCents === 2500/);
  assert.match(page, /\{ \[defaultPackage\.id\]: 1 \}/);
  assert.match(page, /quantities=\{effectiveCart\}/);
});

test("buy coins package cards merge bonus into the displayed coin amount", async () => {
  const page = await readFile(new URL("../src/app/(protected)/buy-coins/page.tsx", import.meta.url), "utf8");
  const card = await readFile(new URL("../src/components/buy-coins/coin-package-card.tsx", import.meta.url), "utf8");

  assert.match(card, /const amount = pkg\.coins\.toLocaleString\(\)/);
  assert.doesNotMatch(card, /t\("bonus"/);
  assert.doesNotMatch(card, /bonusPercent/);
  assert.match(page, /amount: formatNumber\(pkg\.coins\)/);
  assert.doesNotMatch(page, /getBonusCoins/);
  assert.doesNotMatch(page, /baseCoins/);
  assert.doesNotMatch(page, /bonusCoins/);
});

test("buy coins order summary can edit and clear selected packages", async () => {
  const page = await readFile(new URL("../src/app/(protected)/buy-coins/page.tsx", import.meta.url), "utf8");

  assert.match(page, /onIncrement/);
  assert.match(page, /onDecrement/);
  assert.match(page, /onRemove/);
  assert.match(page, /onClear/);
  assert.match(page, /handleRemovePackage/);
  assert.match(page, /handleClearCart/);
  assert.match(page, /setCart\(\{\}\)/);
  assert.match(page, /Trash2/);
  assert.match(page, /cartClear/);
  assert.match(page, /cartRemovePackage/);
});

test("payment provider labels exist for every supported locale", async () => {
  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    assert.equal(typeof messages.buyCoins.payWithStripe, "string", `${locale} payWithStripe`);
    assert.equal(typeof messages.buyCoins.payWithPaypal, "string", `${locale} payWithPaypal`);
    assert.equal(typeof messages.buyCoins.cartClear, "string", `${locale} cartClear`);
    assert.equal(typeof messages.buyCoins.cartRemovePackage, "string", `${locale} cartRemovePackage`);
  }
});

test("checkout result pages exist with localized success and cancel copy", async () => {
  const successPage = await readFile(new URL("../src/app/shop/success/page.tsx", import.meta.url), "utf8");
  const cancelPage = await readFile(new URL("../src/app/shop/cancel/page.tsx", import.meta.url), "utf8");
  const middleware = await readFile(new URL("../middleware.ts", import.meta.url), "utf8");

  assert.match(successPage, /getTranslations\("paymentResult"\)/);
  assert.match(successPage, /getServerUser/);
  assert.match(successPage, /redirect\(buildLoginHref\("\/shop\/success"\)\)/);
  assert.match(successPage, /successBody/);
  assert.doesNotMatch(successPage, /successTitle/);
  assert.doesNotMatch(successPage, /<Link\b/);
  assert.doesNotMatch(successPage, /href="\/invoices"/);
  assert.doesNotMatch(successPage, /href="\/buy-coins"/);
  assert.doesNotMatch(successPage, /href=\{SUPPORT_URL\}/);

  assert.match(cancelPage, /getTranslations\("paymentResult"\)/);
  assert.match(cancelPage, /getServerUser/);
  assert.match(cancelPage, /redirect\(buildLoginHref\("\/shop\/cancel"\)\)/);
  assert.match(cancelPage, /cancelBody/);
  assert.doesNotMatch(cancelPage, /cancelTitle/);
  // An abandoned checkout must be recoverable: the cancel page links back to the
  // shop, where the persisted cart restores the player's selection.
  assert.match(cancelPage, /href="\/buy-coins"/);
  assert.match(cancelPage, /cancelTryAgain/);
  assert.doesNotMatch(cancelPage, /href=\{SUPPORT_URL\}/);

  assert.match(middleware, /matcher:\s*\[[\s\S]*"\/shop\/success"/);
  assert.match(middleware, /matcher:\s*\[[\s\S]*"\/shop\/cancel"/);
});

test("checkout result copy is short for every supported locale", async () => {
  const keys = ["successBody", "cancelBody", "cancelTryAgain"];

  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

    for (const key of keys) {
      assert.equal(typeof messages.paymentResult?.[key], "string", `${locale} paymentResult.${key}`);
      assert.ok(messages.paymentResult[key].length <= 120, `${locale} paymentResult.${key} should stay concise`);
    }

    assert.equal(messages.paymentResult.successTitle, undefined, `${locale} paymentResult.successTitle should not be used`);
    assert.equal(messages.paymentResult.cancelTitle, undefined, `${locale} paymentResult.cancelTitle should not be used`);
    assert.equal(messages.paymentResult.viewHistory, undefined, `${locale} paymentResult.viewHistory should not be used`);
    assert.equal(messages.paymentResult.buyCoins, undefined, `${locale} paymentResult.buyCoins should not be used`);
    assert.equal(messages.paymentResult.contactSupport, undefined, `${locale} paymentResult.contactSupport should not be used`);
  }
});
