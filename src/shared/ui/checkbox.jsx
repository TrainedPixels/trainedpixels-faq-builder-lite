import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { cn } from '../lib/utils';

const Checkbox = React.forwardRef(({ className, ...props }, ref) => (
	<CheckboxPrimitive.Root
		ref={ref}
		className={cn(
			'efp-peer efp-h-4 efp-w-4 efp-shrink-0 efp-rounded-sm efp-border efp-border-primary efp-ring-offset-background focus-visible:efp-outline-none focus-visible:efp-ring-2 focus-visible:efp-ring-ring focus-visible:efp-ring-offset-2 disabled:efp-cursor-not-allowed disabled:efp-opacity-50 data-[state=checked]:efp-bg-primary data-[state=checked]:efp-text-primary-foreground',
			className
		)}
		{...props}
	>
		<CheckboxPrimitive.Indicator
			className={cn('efp-flex efp-items-center efp-justify-center efp-text-current')}
		>
			<Check className="efp-h-4 efp-w-4" />
		</CheckboxPrimitive.Indicator>
	</CheckboxPrimitive.Root>
));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };
