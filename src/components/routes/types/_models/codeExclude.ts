export const codes = {
	glass: `type Props = {
  mini?: boolean;
  isDark?: boolean;
} & ((DomAttributes['div'] & {
  as?: 'div';
}) | (DomAttributes['section'] & {
  as: 'section';
}));`
} as const;
