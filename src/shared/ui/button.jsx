import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../lib/utils';

const buttonVariants = cva(
	'efp-inline-flex efp-items-center efp-justify-center efp-whitespace-nowrap efp-rounded-md efp-text-sm efp-font-medium efp-ring-offset-background efp-transition-colors focus-visible:efp-outline-none focus-visible:efp-ring-2 focus-visible:efp-ring-ring focus-visible:efp-ring-offset-2 disabled:efp-pointer-events-none disabled:efp-opacity-50',
	{
		variants: {
			variant: {
				default: 'efp-bg-primary efp-text-primary-foreground hover:efp-bg-primary/90',
				destructive: 'efp-bg-destructive efp-text-destructive-foreground hover:efp-bg-destructive/90',
				outline: 'efp-border efp-border-input efp-bg-background hover:efp-bg-accent hover:efp-text-accent-foreground',
				secondary: 'efp-bg-secondary efp-text-secondary-foreground hover:efp-bg-secondary/80',
				ghost: 'hover:efp-bg-accent hover:efp-text-accent-foreground',
				link: 'efp-text-primary efp-underline-offset-4 hover:efp-underline',
			},
			size: {
				default: 'efp-h-10 efp-px-4 efp-py-2',
				sm: 'efp-h-9 efp-rounded-md efp-px-3',
				lg: 'efp-h-11 efp-rounded-md efp-px-8',
				icon: 'efp-h-10 efp-w-10',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	}
);

const Button = React.forwardRef(
	({ className, variant, size, asChild = false, ...props }, ref) => {
		return (
			<button
				type="button"
				className={cn(buttonVariants({ variant, size, className }))}
				ref={ref}
				{...props}
			/>
		);
	}
);
Button.displayName = 'Button';

export { Button, buttonVariants };
