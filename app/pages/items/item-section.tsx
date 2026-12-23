import { displayItemName } from "#/lib/seasonalItems";
import CutFrame from "#/shared/components/cut-frame";
import ItemCard from "#/shared/components/item-card";
import type { ItemsPage } from "#/types";

/**
 * One slot type's (or the Holiday event's) block on `/items`. `id` is the
 * section slug, so the sticky switch, `/items#spirit`, `/items#holiday`, and
 * old `?type=spirit` links (redirected) all land here.
 */
export default function ItemSection({
	id,
	title,
	subtitle,
	colors,
	items,
	targetRef,
}: {
	id: string;
	title: string;
	subtitle?: string;
	colors: Record<string, string>;
	items: ItemsPage["items"];
	/** Registers each card with the page search, by display name. */
	targetRef: (name: string) => (element: HTMLElement | null) => void;
}) {
	const { primary, highlight } = colors;

	return (
		// Offset by the navbar plus the sticky slot switch (4rem on one row), so a
		// jump to `#slot` lands the heading just below both.
		<section
			id={id}
			className="mb-8 scroll-mt-[calc(var(--nav-height)+var(--sticky-bar-height,4rem))]"
		>
			<CutFrame color={primary} width={2} className="flex">
				<h2
					className="cut-corner flex flex-1 flex-wrap items-baseline gap-2 px-3 py-2 font-bold text-lg capitalize"
					style={{ background: highlight }}
				>
					{title}
					{subtitle && (
						<span className="font-normal text-gray-300 text-sm normal-case">
							{subtitle}
						</span>
					)}
					<span className="font-normal text-gray-400 text-sm normal-case">
						{items.length} items
					</span>
				</h2>
			</CutFrame>
			{/* Columns drop a card's top margin when it starts a new column, so
			    only the first column kept its gap - the gap comes from padding
			    instead, and the first card's own margin is zeroed to match.
			    Search jumps land a card below the bars, a card-gap clear. */}
			<div className="masonary pt-3 [&>*]:scroll-mt-[calc(var(--nav-height)+var(--sticky-bar-height,4rem)+0.75rem)] [&>:first-child]:mt-0">
				{items.map(({ item, changes }) => (
					<ItemCard
						item={item}
						changes={changes}
						isChanged={Boolean(changes?.length)}
						ref={targetRef(displayItemName(item))}
						key={item.id}
					/>
				))}
			</div>
		</section>
	);
}
