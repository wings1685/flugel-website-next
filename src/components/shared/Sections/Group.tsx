import clsx from "clsx";
import type { DeepGuard, Directions, Sizes, DomAttributes } from "@/_global/types/types";
import "./Group.sass";

type Props = DomAttributes['div'] & {
	direction?: Directions;
	marginSize?: Extract<Sizes, 'small' | 'medium' | 'large' | 'none'>;
}

export default function Group(props: DeepGuard<Props>) {
	const direction = props.direction ?? 'center';
	const marginSize = props.marginSize ?? 'medium';

	return (
		<div { ...props } className={ clsx(`group direction_${direction} margin_size_${marginSize}`, props.className) }>
			{ props.children }
		</div>
	)
}
