import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../lib/utils';

const badgeVariants = cva(
	'efp-inline-flex efp-items-center efp-rounded-full efp-border efp-px-2.5 efp-py-0.5 efp-text-xs efp-font-semibold efp-transition-colors focus:efp-outline-none focus:efp-ring-2 focus:efp-ring-ring focus:efp-ring-offset-2',
	{
		variants: {
			variant: {
				default:
					'efp-border-transparent efp-bg-primary efp-text-primary-foreground hover:efp-bg-primary/80',
				secondary:
					'efp-border-transparent efp-bg-secondary efp-text-secondary-foreground hover:efp-bg-secondary/80',
				destructive:
					'efp-border-transparent efp-bg-destructive efp-text-destructive-foreground hover:efp-bg-destructive/80',
				outline: 'efp-text-foreground',
			},
		},
		defaultVariants: {
			variant: 'default',
		},
	}
);

function Badge({ className, variant, ...props }) {
	return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
