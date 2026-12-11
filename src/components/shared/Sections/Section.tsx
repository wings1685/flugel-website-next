import clsx from "clsx";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Section.sass";

export default function Section(props: DeepGuard<DomAttributes['section']>) {
	return (
		<section { ...props } className={ clsx('section', props.className) }>
			{ props.children }
		</section>
	)
}
