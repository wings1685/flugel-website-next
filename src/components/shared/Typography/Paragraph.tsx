import clsx from "clsx";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Paragraph.sass";

type Props = (DomAttributes['p'] & {
	as?: 'p';
}) | (DomAttributes['div'] & {
	as: 'div';
});

export default function Paragraph(props: DeepGuard<Props>) {
	const Component = props.as ?? 'p';

	return (
		<Component { ...props } className={ clsx('paragraph', props.className) }>
			{ props.children }
		</Component>
	)
}
