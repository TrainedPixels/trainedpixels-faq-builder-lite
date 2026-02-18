import * as React from 'react';
import { cn } from '../lib/utils';

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
	return (
		<input
			type={type}
			className={cn(
				'efp-flex efp-h-10 efp-w-full efp-rounded-md efp-border efp-border-input efp-bg-background efp-px-3 efp-py-2 efp-text-sm efp-ring-offset-background file:efp-border-0 file:efp-bg-transparent file:efp-text-sm file:efp-font-medium placeholder:efp-text-muted-foreground focus-visible:efp-outline-none focus-visible:efp-ring-2 focus-visible:efp-ring-ring focus-visible:efp-ring-offset-2 disabled:efp-cursor-not-allowed disabled:efp-opacity-50',
				className
			)}
			ref={ref}
			{...props}
		/>
	);
});
Input.displayName = 'Input';

export { Input };
