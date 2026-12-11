import clsx from "clsx";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./VerticalList.sass";

export default function VerticalList(props: DeepGuard<DomAttributes['ul']>) {
	return (
		<ul { ...props } className={ clsx('vertical_list', props.className) }>
			{ props.children }
		</ul>
	)
}
