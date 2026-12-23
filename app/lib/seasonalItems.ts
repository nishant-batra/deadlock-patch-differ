// app/lib/seasonalItems.ts
//
// Seasonal event items (currently "The Broker" holiday items) arrive in the
// catalog under `images/items/seasonal/...` with raw `upgrade_*` internal
// names, no descriptions, and placeholder 800-6400 soul costs even though they
// are free. These helpers detect, format, and filter them cleanly until
// upstream localizes or removes them.

import type { Item } from "#/types";

/**
 * Derived/transformed sub-items that share their parent item's icon and are
 * not separate Broker offerings (the Dec 22 announcement lists 67 items, not 69).
 */
export const DERIVED_SEASONAL_ITEMS = new Set([
	"upgrade_white_elephant_gift",
	"upgrade_six_geese_a_laying_hatched",
]);

const MINOR_WORDS = new Set(["a", "an", "in", "of", "the", "to"]);

const POSSESSIVES: Record<string, string> = {
	santas: "Santa's",
	scrooges: "Scrooge's",
	years: "Year's",
	winters: "Winter's",
};

/** True when an item comes from a seasonal event image folder. */
export function isSeasonalItem({
	shop_image_webp,
	shop_image,
	image_webp,
	image,
}: Partial<
	Pick<Item, "shop_image_webp" | "shop_image" | "image_webp" | "image">
>): boolean {
	const path = shop_image_webp ?? shop_image ?? image_webp ?? image ?? "";
	return path.includes("/seasonal/");
}

/** True for derived seasonal sub-items that should be excluded from shop views. */
export function isDerivedSeasonalItem({
	class_name,
}: Partial<Pick<Item, "class_name">>): boolean {
	return Boolean(class_name && DERIVED_SEASONAL_ITEMS.has(class_name));
}

function formatWord(word: string, index: number): string {
	const lower = word.toLowerCase();
	if (Object.hasOwn(POSSESSIVES, lower)) return POSSESSIVES[lower];
	if (index > 0 && MINOR_WORDS.has(lower)) return lower;
	return lower[0].toUpperCase() + lower.slice(1);
}

/**
 * Formats raw `upgrade_*` internal names into readable Title Case.
 * Already-localized names pass through unchanged.
 */
export function formatItemName(name: string): string {
	if (!name.startsWith("upgrade_")) return name;
	return name
		.slice("upgrade_".length)
		.split("_")
		.filter(Boolean)
		.map(formatWord)
		.join(" ");
}

/** Display name for any item — formats unlocalized seasonal `upgrade_*` names. */
export function displayItemName(
	item: Partial<
		Pick<
			Item,
			| "name"
			| "class_name"
			| "shop_image_webp"
			| "shop_image"
			| "image_webp"
			| "image"
		>
	>,
): string {
	const raw = item.name ?? item.class_name ?? "";
	return isSeasonalItem(item) ? formatItemName(raw) : raw;
}

/** Sort comparator for seasonal items: tier ascending, then display name. */
export function compareSeasonalItems(a: Item, b: Item): number {
	const tierDiff = (a.item_tier ?? 0) - (b.item_tier ?? 0);
	if (tierDiff !== 0) return tierDiff;
	return displayItemName(a).localeCompare(displayItemName(b));
}
