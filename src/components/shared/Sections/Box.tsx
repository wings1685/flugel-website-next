import clsx from "clsx";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Box.sass";

export default function Box(props: DeepGuard<DomAttributes['div']>) {
	return (
		<div { ...props } className={ clsx('box', props.className) }>
			{ props.children }
		</div>
	)
}
