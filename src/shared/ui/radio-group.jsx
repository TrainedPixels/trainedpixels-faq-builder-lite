import * as React from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { Circle } from 'lucide-react';
import { cn } from '../lib/utils';

const RadioGroup = React.forwardRef(({ className, ...props }, ref) => {
	return (
		<RadioGroupPrimitive.Root
			className={cn('efp-grid efp-gap-2', className)}
			{...props}
			ref={ref}
		/>
	);
});
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

const RadioGroupItem = React.forwardRef(({ className, ...props }, ref) => {
	return (
		<RadioGroupPrimitive.Item
			ref={ref}
			className={cn(
				'efp-aspect-square efp-h-4 efp-w-4 efp-rounded-full efp-border efp-border-primary efp-text-primary efp-ring-offset-background focus:efp-outline-none focus-visible:efp-ring-2 focus-visible:efp-ring-ring focus-visible:efp-ring-offset-2 disabled:efp-cursor-not-allowed disabled:efp-opacity-50',
				className
			)}
			{...props}
		>
			<RadioGroupPrimitive.Indicator className="efp-flex efp-items-center efp-justify-center">
				<Circle className="efp-h-2.5 efp-w-2.5 efp-fill-current efp-text-current" />
			</RadioGroupPrimitive.Indicator>
		</RadioGroupPrimitive.Item>
	);
});
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export { RadioGroup, RadioGroupItem };
