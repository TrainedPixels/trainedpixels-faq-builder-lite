import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '../lib/utils';

const Slider = React.forwardRef(({ className, ...props }, ref) => (
	<SliderPrimitive.Root
		ref={ref}
		className={cn(
			'efp-relative efp-flex efp-w-full efp-touch-none efp-select-none efp-items-center',
			className
		)}
		{...props}
	>
		<SliderPrimitive.Track className="efp-relative efp-h-2 efp-w-full efp-grow efp-overflow-hidden efp-rounded-full efp-bg-secondary">
			<SliderPrimitive.Range className="efp-absolute efp-h-full efp-bg-primary" />
		</SliderPrimitive.Track>
		<SliderPrimitive.Thumb className="efp-block efp-h-5 efp-w-5 efp-rounded-full efp-border-2 efp-border-primary efp-bg-background efp-shadow efp-ring-offset-background efp-transition-colors focus-visible:efp-outline-none focus-visible:efp-ring-2 focus-visible:efp-ring-ring focus-visible:efp-ring-offset-2 disabled:efp-pointer-events-none disabled:efp-opacity-50" />
	</SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
