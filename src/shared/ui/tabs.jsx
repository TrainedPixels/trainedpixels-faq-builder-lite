import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../lib/utils';

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef(({ className, ...props }, ref) => (
	<TabsPrimitive.List
		ref={ref}
		className={cn(
			'efp-inline-flex efp-h-12 efp-items-center efp-justify-center efp-rounded-md efp-bg-muted efp-p-1 efp-text-muted-foreground',
			className
		)}
		{...props}
	/>
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => (
	<TabsPrimitive.Trigger
		ref={ref}
		className={cn(
			'efp-inline-flex efp-items-center efp-justify-center efp-whitespace-nowrap efp-rounded-sm efp-px-3 efp-py-3 efp-text-sm efp-font-medium efp-ring-offset-background efp-transition-all focus-visible:efp-outline-none focus-visible:efp-ring-2 focus-visible:efp-ring-ring focus-visible:efp-ring-offset-2 disabled:efp-pointer-events-none disabled:efp-opacity-50 data-[state=active]:efp-bg-background data-[state=active]:efp-text-foreground data-[state=active]:efp-shadow-sm',
			className
		)}
		{...props}
	/>
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef(({ className, ...props }, ref) => (
	<TabsPrimitive.Content
		ref={ref}
		className={cn(
			'efp-mt-2 efp-ring-offset-background focus-visible:efp-outline-none focus-visible:efp-ring-2 focus-visible:efp-ring-ring focus-visible:efp-ring-offset-2',
			className
		)}
		{...props}
	/>
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
