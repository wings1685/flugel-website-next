"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import clsx from "clsx";
import { useStore } from "@/_global/piquo";
import type { ReactNode } from "react";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "@/components/shared/Sections/Glass.sass";

type Props = {
	children: ReactNode;
} & ((DomAttributes['a'] & {
	as?: 'a';
	href: string;
	target?: '_blank';
	testid?: string;
}) | (DomAttributes['div'] & {
	as: 'div';
	href?: never;
	target?: never;
	testid?: never;
}));

export default function GlassButton({
	as = 'a',
	children,
	testid,
	...rest
}: DeepGuard<Props>) {
	const { navOpened$ } = useStore('navOpened');
	const pathname = usePathname();

	const isActive = useMemo(() => {
		if (!rest.href) return false;

		return rest.href === pathname;
	}, [ pathname, rest.href ]);

	const handleClick = () => {
		navOpened$.set(false);
	};
	const handleTouchEnd = () => {
		navOpened$.set(!navOpened$.get());
	};

	if (as === 'a') {
		return (
			<Link href={ rest.href ?? '' } target={ rest.target } onClick={ handleClick } className={ clsx('glass mini is_dark', { active: isActive }, rest.className) } data-testid={ testid ?? undefined}>
				{ children }
			</Link>
		)
	}

	return (
		<div id={ rest.id ?? undefined } onTouchEnd={ handleTouchEnd } className={ clsx('glass mini is_dark', rest.className) }>
			{ children }
		</div>
	)
}
