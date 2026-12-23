import clsx from "clsx";
import type { ReactNode } from "react";
import CutFrame from "#/shared/components/cut-frame";
import { useActiveSlot } from "./useActiveSlot";

export type SlotTab = { id: string; label: string; color: string };

/**
 * Sticky Weapon / Spirit / Vitality (and Holiday when active) switch - plain
 * `#slot` anchors, so the browser does the jump (offset by each section's
 * `scroll-margin-top`). The section currently in view is filled with its slot
 * colour.
 *
 * Plain anchors, not router `Link`s: `Link` stamps `aria-current="page"` on
 * all of them, since they share the `/items` path.
 *
 * `children` sit at the end of the bar (the item search).
 */
export default function SlotSwitch({
	tabs,
	children,
}: {
	tabs: SlotTab[];
	children?: ReactNode;
}) {
	const { barRef, active, select } = useActiveSlot(tabs.map(({ id }) => id));

	return (
		// Page-coloured so cards scrolling up are hidden behind the bar.
		<div
			ref={barRef}
			className="sticky top-(--nav-height) z-10 mb-2 flex flex-wrap gap-2 bg-[#0e0e13] py-3"
		>
			{tabs.map(({ id, label, color }) => {
				const isActive = id === active;
				return (
					<CutFrame key={id} color={color} width={isActive ? 2 : 1}>
						<a
							href={`#${id}`}
							// The browser still does the jump; this only lights the tab now.
							onClick={() => select(id)}
							aria-current={isActive ? "true" : undefined}
							className={clsx(
								"cut-corner px-3 py-1.5 capitalize",
								isActive && "font-bold",
							)}
							style={isActive ? { background: color } : undefined}
						>
							{label}
						</a>
					</CutFrame>
				);
			})}
			{children}
		</div>
	);
}
