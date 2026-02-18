import * as React from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { cn } from '../lib/utils';

const Popover = PopoverPrimitive.Root;

const PopoverTrigger = PopoverPrimitive.Trigger;

const PopoverContent = React.forwardRef(
	({ className, align = 'center', sideOffset = 4, ...props }, ref) => (
		<PopoverPrimitive.Portal container={document.querySelector('.efp-app-root')}>
			<PopoverPrimitive.Content
				ref={ref}
				align={align}
				sideOffset={sideOffset}
			className={cn(
				'efp-z-[100050] efp-w-72 efp-rounded-md efp-border efp-bg-popover efp-p-4 efp-text-popover-foreground efp-shadow-md efp-outline-none data-[state=open]:efp-animate-in data-[state=closed]:efp-animate-out data-[state=closed]:efp-fade-out-0 data-[state=open]:efp-fade-in-0 data-[state=closed]:efp-zoom-out-95 data-[state=open]:efp-zoom-in-95 data-[side=bottom]:efp-slide-in-from-top-2 data-[side=left]:efp-slide-in-from-right-2 data-[side=right]:efp-slide-in-from-left-2 data-[side=top]:efp-slide-in-from-bottom-2',
				className
			)}
				{...props}
			/>
		</PopoverPrimitive.Portal>
	)
);
PopoverContent.displayName = PopoverPrimitive.Content.displayName;

export { Popover, PopoverTrigger, PopoverContent };
