import clsx from "clsx";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./HorizontalList.sass";

export default function HorizontalList(props: DeepGuard<DomAttributes['ul']>) {
	return (
		<ul { ...props } className={ clsx('horizontal_list', props.className) }>
			{ props.children }
		</ul>
	)
}
