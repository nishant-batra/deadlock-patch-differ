import {
	compareSeasonalItems,
	displayItemName,
	isSeasonalItem,
} from "#/lib/seasonalItems";
import {
	colorsFor,
	HOLIDAY_COLORS,
	itemTypes,
} from "#/shared/components/item-card/constants";
import SearchInput from "#/shared/components/search-input";
import { useScrollTargets } from "#/shared/components/search-input/useScrollTargets";
import type { ItemsPage } from "#/types";
import ItemSection from "./item-section";
import SlotSwitch, { type SlotTab } from "./slot-switch";

export default function Items({ items }: { items: ItemsPage["items"] }) {
	const { targetRef, scrollTo } = useScrollTargets();
	const regularItems = items.filter(({ item }) => !isSeasonalItem(item));
	const holidayItems = items
		.filter(({ item }) => isSeasonalItem(item))
		.sort((a, b) => compareSeasonalItems(a.item, b.item));
	const entries = items.map(({ item }) => ({
		name: displayItemName(item),
		icon: item.shop_image_webp,
		color: colorsFor(item.item_slot_type).primary,
	}));
	const tabs: SlotTab[] = [
		...itemTypes.map((type) => ({
			id: type,
			label: type,
			color: colorsFor(type).primary,
		})),
		...(holidayItems.length > 0
			? [{ id: "holiday", label: "Holiday", color: HOLIDAY_COLORS.primary }]
			: []),
	];

	return (
		<main className="mx-auto max-w-7xl px-4 py-6 sm:px-8">
			<h1 className="mb-1 font-extrabold text-2xl">All Deadlock Items</h1>
			<p className="mb-6 text-gray-400 text-sm">
				Browse every Deadlock shop item with full item stats — costs, component
				trees, active abilities, and stat scaling across Weapon, Vitality, and
				Spirit tiers.
			</p>
			<SlotSwitch tabs={tabs}>
				<SearchInput
					entries={entries}
					onSelect={scrollTo}
					placeholder="Search items"
					className="ml-auto w-full sm:w-72"
				/>
			</SlotSwitch>
			{itemTypes.map((type) => (
				<ItemSection
					key={type}
					id={type}
					title={type}
					colors={colorsFor(type)}
					items={regularItems
						.filter(({ item }) => item.item_slot_type === type)
						.sort((a, b) => (a.item.cost ?? 0) - (b.item.cost ?? 0))}
					targetRef={targetRef}
				/>
			))}
			{holidayItems.length > 0 && (
				<ItemSection
					id="holiday"
					title="Holiday"
					subtitle="The Broker · Free event items"
					colors={HOLIDAY_COLORS}
					items={holidayItems}
					targetRef={targetRef}
				/>
			)}
		</main>
	);
}
