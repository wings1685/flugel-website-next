export type DomAttributes = {
	div: React.HTMLAttributes<HTMLDivElement>;
	section: React.HTMLAttributes<HTMLDivElement>;
	a: React.HTMLAttributes<HTMLAnchorElement>;
	button: React.HTMLAttributes<HTMLButtonElement>;
	h: React.HTMLAttributes<HTMLHeadingElement>;
	p: React.HTMLAttributes<HTMLParagraphElement>;
	ul: React.HTMLAttributes<HTMLUListElement>;
};

export type Sizes = 'small' | 'medium' | 'large' | 'extrasmall' | 'extralarge' | 'none';
export type Directions = 'left' | 'center' | 'right' | 'justify';

export type DeepGuard<T> = {
	readonly [K in keyof T]: T[K] extends object
		? DeepGuard<T[K]>
		: T[K];
};
