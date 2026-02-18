import * as React from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '../lib/utils';

const Select = SelectPrimitive.Root;

const SelectGroup = SelectPrimitive.Group;

const SelectValue = SelectPrimitive.Value;

const SelectTrigger = React.forwardRef(({ className, children, ...props }, ref) => (
	<SelectPrimitive.Trigger
		ref={ref}
		className={cn(
			'efp-flex efp-h-10 efp-w-full efp-items-center efp-justify-between efp-rounded-md efp-border efp-border-input efp-bg-background efp-px-3 efp-py-2 efp-text-sm efp-ring-offset-background placeholder:efp-text-muted-foreground focus:efp-outline-none focus:efp-ring-2 focus:efp-ring-ring focus:efp-ring-offset-2 disabled:efp-cursor-not-allowed disabled:efp-opacity-50 [&>span]:efp-line-clamp-1',
			className
		)}
		{...props}
	>
		{children}
		<SelectPrimitive.Icon asChild>
			<ChevronDown className="efp-h-4 efp-w-4 efp-opacity-50" />
		</SelectPrimitive.Icon>
	</SelectPrimitive.Trigger>
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

const SelectScrollUpButton = React.forwardRef(({ className, ...props }, ref) => (
	<SelectPrimitive.ScrollUpButton
		ref={ref}
		className={cn(
			'efp-flex efp-cursor-default efp-items-center efp-justify-center efp-py-1',
			className
		)}
		{...props}
	>
		<ChevronUp className="efp-h-4 efp-w-4" />
	</SelectPrimitive.ScrollUpButton>
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

const SelectScrollDownButton = React.forwardRef(({ className, ...props }, ref) => (
	<SelectPrimitive.ScrollDownButton
		ref={ref}
		className={cn(
			'efp-flex efp-cursor-default efp-items-center efp-justify-center efp-py-1',
			className
		)}
		{...props}
	>
		<ChevronDown className="efp-h-4 efp-w-4" />
	</SelectPrimitive.ScrollDownButton>
));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;

const SelectContent = React.forwardRef(
	({ className, children, position = 'popper', ...props }, ref) => (
		<SelectPrimitive.Portal container={document.querySelector('.efp-app-root')}>
			<SelectPrimitive.Content
			ref={ref}
			className={cn(
				'efp-relative efp-z-[100050] efp-max-h-96 efp-min-w-[8rem] efp-overflow-hidden efp-rounded-md efp-border efp-bg-popover efp-text-popover-foreground efp-shadow-md data-[state=open]:efp-animate-in data-[state=closed]:efp-animate-out data-[state=closed]:efp-fade-out-0 data-[state=open]:efp-fade-in-0 data-[state=closed]:efp-zoom-out-95 data-[state=open]:efp-zoom-in-95 data-[side=bottom]:efp-slide-in-from-top-2 data-[side=left]:efp-slide-in-from-right-2 data-[side=right]:efp-slide-in-from-left-2 data-[side=top]:efp-slide-in-from-bottom-2',
				position === 'popper' &&
					'data-[side=bottom]:efp-translate-y-1 data-[side=left]:efp--translate-x-1 data-[side=right]:efp-translate-x-1 data-[side=top]:efp--translate-y-1',
				className
			)}
				position={position}
				{...props}
			>
				<SelectScrollUpButton />
				<SelectPrimitive.Viewport
					className={cn(
						'efp-p-1',
						position === 'popper' &&
							'efp-h-[var(--radix-select-trigger-height)] efp-w-full efp-min-w-[var(--radix-select-trigger-width)]'
					)}
				>
					{children}
				</SelectPrimitive.Viewport>
				<SelectScrollDownButton />
			</SelectPrimitive.Content>
		</SelectPrimitive.Portal>
	)
);
SelectContent.displayName = SelectPrimitive.Content.displayName;

const SelectLabel = React.forwardRef(({ className, ...props }, ref) => (
	<SelectPrimitive.Label
		ref={ref}
		className={cn('efp-py-1.5 efp-pl-8 efp-pr-2 efp-text-sm efp-font-semibold', className)}
		{...props}
	/>
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

const SelectItem = React.forwardRef(({ className, children, ...props }, ref) => (
	<SelectPrimitive.Item
		ref={ref}
		className={cn(
			'efp-relative efp-flex efp-w-full efp-cursor-default efp-select-none efp-items-center efp-rounded-sm efp-py-1.5 efp-pl-8 efp-pr-2 efp-text-sm efp-outline-none focus:efp-bg-accent focus:efp-text-accent-foreground data-[disabled]:efp-pointer-events-none data-[disabled]:efp-opacity-50',
			className
		)}
		{...props}
	>
		<span className="efp-absolute efp-left-2 efp-flex efp-h-3.5 efp-w-3.5 efp-items-center efp-justify-center">
			<SelectPrimitive.ItemIndicator>
				<Check className="efp-h-4 efp-w-4" />
			</SelectPrimitive.ItemIndicator>
		</span>

		<SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
	</SelectPrimitive.Item>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

const SelectSeparator = React.forwardRef(({ className, ...props }, ref) => (
	<SelectPrimitive.Separator
		ref={ref}
		className={cn('efp--mx-1 efp-my-1 efp-h-px efp-bg-muted', className)}
		{...props}
	/>
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

export {
	Select,
	SelectGroup,
	SelectValue,
	SelectTrigger,
	SelectContent,
	SelectLabel,
	SelectItem,
	SelectSeparator,
	SelectScrollUpButton,
	SelectScrollDownButton,
};
