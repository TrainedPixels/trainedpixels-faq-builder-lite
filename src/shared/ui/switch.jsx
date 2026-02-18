import * as React from 'react';
import * as SwitchPrimitives from '@radix-ui/react-switch';
import { cn } from '../lib/utils';

const Switch = React.forwardRef(({ className, ...props }, ref) => (
	<SwitchPrimitives.Root
		className={cn(
			'efp-peer efp-inline-flex efp-h-6 efp-w-11 efp-shrink-0 efp-cursor-pointer efp-items-center efp-rounded-full efp-border-2 efp-border-transparent efp-transition-colors focus-visible:efp-outline-none focus-visible:efp-ring-2 focus-visible:efp-ring-ring focus-visible:efp-ring-offset-2 focus-visible:efp-ring-offset-background disabled:efp-cursor-not-allowed disabled:efp-opacity-50 data-[state=checked]:efp-bg-primary data-[state=unchecked]:efp-bg-input',
			className
		)}
		{...props}
		ref={ref}
	>
		<SwitchPrimitives.Thumb
			className={cn(
				'efp-pointer-events-none efp-block efp-h-5 efp-w-5 efp-rounded-full efp-bg-background efp-shadow-lg efp-ring-0 efp-transition-transform data-[state=checked]:efp-translate-x-5 data-[state=unchecked]:efp-translate-x-0'
			)}
		/>
	</SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
