import { describe, expect, it } from "vitest";
import type { Item } from "#/types";
import {
	compareSeasonalItems,
	displayItemName,
	formatItemName,
	isDerivedSeasonalItem,
	isSeasonalItem,
} from "./seasonalItems";

const seasonal = (overrides: Partial<Item> = {}): Item =>
	({
		name: "upgrade_hand_warmers",
		class_name: "upgrade_hand_warmers",
		shop_image_webp:
			"https://assets-bucket.deadlock-api.com/assets-api-res/images/items/seasonal/christmas/hand_warmers.webp",
		item_tier: 1,
		...overrides,
	}) as Item;

describe("isSeasonalItem", () => {
	it("detects items from the seasonal image directory", () => {
		expect(isSeasonalItem(seasonal())).toBe(true);
		expect(
			isSeasonalItem({
				shop_image_webp:
					"https://assets-bucket.deadlock-api.com/assets-api-res/images/items/weapon/rapid_rounds.webp",
			}),
		).toBe(false);
	});
});

describe("isDerivedSeasonalItem", () => {
	it("flags the two derived sub-items only", () => {
		expect(
			isDerivedSeasonalItem({ class_name: "upgrade_white_elephant_gift" }),
		).toBe(true);
		expect(
			isDerivedSeasonalItem({
				class_name: "upgrade_six_geese_a_laying_hatched",
			}),
		).toBe(true);
		expect(
			isDerivedSeasonalItem({ class_name: "upgrade_white_elephant" }),
		).toBe(false);
	});
});

describe("formatItemName", () => {
	it("humanizes raw upgrade_* names with minor words and possessives", () => {
		expect(formatItemName("upgrade_hand_warmers")).toBe("Hand Warmers");
		expect(formatItemName("upgrade_ghost_of_christmas_past")).toBe(
			"Ghost of Christmas Past",
		);
		expect(formatItemName("upgrade_santas_suit")).toBe("Santa's Suit");
		expect(formatItemName("upgrade_new_years_countdown")).toBe(
			"New Year's Countdown",
		);
		expect(formatItemName("upgrade_to_all_a_good_night")).toBe(
			"To All a Good Night",
		);
		expect(formatItemName("upgrade_scrooges_ledger")).toBe("Scrooge's Ledger");
		expect(formatItemName("upgrade_long_winters_nap")).toBe(
			"Long Winter's Nap",
		);
	});

	it("leaves already-localized names unchanged", () => {
		expect(formatItemName("Knockdown")).toBe("Knockdown");
	});
});

describe("displayItemName", () => {
	it("formats seasonal items and preserves regular names", () => {
		expect(displayItemName(seasonal())).toBe("Hand Warmers");
		expect(displayItemName(seasonal({ name: "Hand Warmers" }))).toBe(
			"Hand Warmers",
		);
		expect(
			displayItemName({
				name: "upgrade_some_future_item",
				shop_image_webp: "/items/weapon/future.webp",
			}),
		).toBe("upgrade_some_future_item");
	});
});

describe("compareSeasonalItems", () => {
	it("sorts by tier then display name", () => {
		const list = [
			seasonal({ name: "upgrade_snow_boots", item_tier: 2 }),
			seasonal({ name: "upgrade_hand_warmers", item_tier: 1 }),
			seasonal({ name: "upgrade_charity_kettle", item_tier: 1 }),
		];
		expect(list.sort(compareSeasonalItems).map(displayItemName)).toEqual([
			"Charity Kettle",
			"Hand Warmers",
			"Snow Boots",
		]);
	});
});
