import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const locales = ["en", "fr", "it", "es", "de", "ru", "pl", "cs"];

test("shop item dialog exposes direct buy alongside add to cart", async () => {
  const dialog = await readFile(new URL("../../src/features/shop/components/shop-item-dialog.tsx", import.meta.url), "utf8");

  assert.match(dialog, /onBuyNow/);
  assert.match(dialog, /directPurchaseLoading/);
  assert.match(dialog, /t\("buyNow"\)/);
  assert.match(dialog, /t\("buyingNow"\)/);
});

test("shop item dialog direct buy keeps the original button sizing and skin", async () => {
  const dialog = await readFile(new URL("../../src/features/shop/components/shop-item-dialog.tsx", import.meta.url), "utf8");

  assert.match(dialog, /className="flex flex-col items-center justify-center gap-3 px-5 pb-4 sm:px-6 sm:pb-6"/);
  assert.doesNotMatch(dialog, /sm:flex-row/);
  assert.match(dialog, /onClick=\{handleAddToCart\}[\s\S]*?size="login"[\s\S]*?variant="primary"[\s\S]*?\{t\("addToCart"\)\}/);
  assert.match(dialog, /onClick=\{handleBuyNow\}[\s\S]*?size="login"[\s\S]*?variant="primary"[\s\S]*?\{directPurchaseLoading \? t\("buyingNow"\) : t\("buyNow"\)\}/);
  assert.doesNotMatch(dialog, /variant="accent"/);
});

test("shop item dialog does not ask for terms again after coin checkout consent", async () => {
  const dialog = await readFile(new URL("../../src/features/shop/components/shop-item-dialog.tsx", import.meta.url), "utf8");
  const rail = await readFile(new URL("../../src/features/billing/components/checkout-rail.tsx", import.meta.url), "utf8");

  assert.doesNotMatch(dialog, /termsAgreed/);
  assert.doesNotMatch(dialog, /setTermsAgreed/);
  assert.doesNotMatch(dialog, /termsCheckbox/);
  assert.doesNotMatch(dialog, /termsOfService/);
  assert.doesNotMatch(dialog, /privacyPolicy/);
  assert.match(rail, /<TermsSection[\s\S]*agreed=\{termsAgreed\}[\s\S]*onChange=\{onTermsChange\}/);
});

test("shop page can redirect insufficient direct purchases to the right coin package", async () => {
  const page = await readFile(new URL("../../src/features/shop/shop-page.tsx", import.meta.url), "utf8");

  assert.match(page, /usePackages/);
  assert.match(page, /useCheckout/);
  assert.match(page, /findCoinPackageForBalance/);
  assert.match(page, /writePendingShopDirectPurchase/);
  assert.match(page, /readPendingShopDirectPurchase/);
  assert.match(page, /ShopCoinTopUpDialog/);
  assert.match(page, /handleDirectPurchase/);
  assert.match(page, /handleTopUpCheckout/);
});

test("payment success page offers to finish a pending direct shop purchase", async () => {
  const successPage = await readFile(new URL("../../src/app/shop/success/page.tsx", import.meta.url), "utf8");
  const prompt = await readFile(new URL("../../src/features/shop/components/pending-shop-purchase-prompt.tsx", import.meta.url), "utf8");

  assert.match(successPage, /PendingShopPurchasePrompt/);
  assert.match(prompt, /readPendingShopDirectPurchase/);
  assert.match(prompt, /href="\/shop\?completePurchase=1"/);
  assert.match(prompt, /pendingPurchaseComplete/);
});

test("direct shop purchase labels exist in every locale", async () => {
  const requiredShopKeys = [
    "buyNow",
    "buyingNow",
    "directPurchaseSuccess",
    "topUpTitle",
    "topUpBody",
    "topUpConfirm",
    "topUpCancel",
    "topUpCheckoutError",
    "topUpNoPackage",
    "pendingPurchaseTitle",
    "pendingPurchaseBody",
    "pendingPurchaseWaiting",
    "pendingPurchaseComplete",
    "pendingPurchaseDismiss",
    "pendingPurchaseCompleting",
  ];

  for (const locale of locales) {
    const messages = JSON.parse(await readFile(new URL(`../../src/i18n/messages/${locale}.json`, import.meta.url), "utf8"));

    for (const key of requiredShopKeys) {
      assert.equal(typeof messages.shop[key], "string", `${locale} shop.${key}`);
    }
  }
});
