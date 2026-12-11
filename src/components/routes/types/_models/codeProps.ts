export const codes = {
	icon: `
const icons = {
  home: 'house',
  ...
  arrow: 'circle-right',
  code: 'code',
} as const;
export type Icons = keyof typeof icons;

export type Props = {
  type: Icons;
}

export default function Icon(props: DeepGuard<Props>) {
  return (
    &lt;i className={ \`icon fa-solid fa-\${icons[props.type]}\` }&gt;&lt;/i&gt;
  )
}`,
	pageTitle: `
type IconProps = Pick<ComponentProps<typeof Icon>, 'type'>;
type Props = DomAttributes['h'] & {
  icon: IconProps['type'];
};

export default function PageTitle(props: DeepGuard<Props>) {
  return (
    &lt;h1 className="page_title"&gt;
      &lt;Icon type={ props.icon } /&gt;
      &lt;span&lt;{ props.children }&lt;/span&gt;
    &lt;/h1&gt;
  )
}`,
	types: `
export type Directions = 'left' | 'center' | 'right' | 'justify';
export type Sizes = 'small' | 'medium' | 'large' | 'extrasmall' | 'extralarge' | 'none';`,
	group: `
type Props = DomAttributes['div'] & {
  direction?: Directions;
  marginSize?: Extract<Sizes, 'small' | 'medium' | 'large' | 'none'>;
}`
} as const;
