import clsx from "clsx";
import { Section } from "./";
import type { DeepGuard, DomAttributes } from "@/_global/types/types";
import "./Glass.sass";

type Props = {
	mini?: boolean;
	isDark?: boolean;
} & ((DomAttributes['div'] & {
	as?: 'div';
}) | (DomAttributes['section'] & {
	as: 'section';
}));

export default function Glass(props: DeepGuard<Props>) {
	const Component = props.as === 'section' ? Section : props.as || 'div';

	return (
		<Component className={ clsx('glass', { mini: props.mini, is_dark: props.isDark }, props.className) }>
			{ props.children }
		</Component>
	)
}
