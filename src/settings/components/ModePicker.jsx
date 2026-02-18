import { __ } from '@wordpress/i18n';
import { List, Layers, Lock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../shared/ui/card';
import { Label } from '../../shared/ui/label';
import { RadioGroup, RadioGroupItem } from '../../shared/ui/radio-group';
import { cn } from '../../shared/lib/utils';

const ModePicker = ({ value, onChange, embedded = false, proActive = false }) => {
	const effectiveValue = proActive ? value : 'accordion';
	const handleModeChange = (nextValue) => {
		if ( ! proActive && nextValue !== 'accordion' ) {
			return;
		}
		onChange(nextValue);
	};
	const modes = [
		{
			value: 'accordion',
			label: __('Accordion', 'trainedpixels-faq-builder-pro'),
			description: __('One open at a time - opening one closes others', 'trainedpixels-faq-builder-pro'),
			icon: List,
		},
		{
			value: 'toggle',
			label: __('Toggle', 'trainedpixels-faq-builder-pro'),
			description: __('Multiple can be open - each toggles independently', 'trainedpixels-faq-builder-pro'),
			icon: Layers,
		}
	];

	const content = (
		<RadioGroup
			value={effectiveValue}
			onValueChange={handleModeChange}
			className="efp-grid efp-grid-cols-2 efp-gap-4"
		>
			{modes.map((mode) => {
				const Icon = mode.icon;
				const isLocked = !proActive && mode.value === 'toggle';
				return (
					<label
						key={mode.value}
						className={cn(
							'efp-relative efp-flex efp-flex-col efp-gap-3 efp-rounded-lg efp-border-2 efp-p-4 efp-transition-all',
							isLocked ? 'efp-opacity-60 efp-cursor-not-allowed' : 'efp-cursor-pointer hover:efp-border-primary/50',
							effectiveValue === mode.value
								? 'efp-border-primary efp-bg-primary/5'
								: 'efp-border-border efp-bg-background'
						)}
					>
						{isLocked && (
							<span className="efp-absolute efp-top-2 efp-right-2 efp-flex efp-items-center efp-gap-1 efp-text-[10px] efp-font-bold efp-bg-primary efp-text-primary-foreground efp-px-1.5 efp-py-0.5 efp-rounded efp-uppercase">
								<Lock className="efp-h-3 efp-w-3" />
								PRO
							</span>
						)}
						<RadioGroupItem value={mode.value} className="efp-sr-only" />
						
						<div className="efp-flex efp-items-start efp-gap-3">
							<Icon
								className={cn(
									'efp-h-6 efp-w-6 efp-shrink-0',
									effectiveValue === mode.value ? 'efp-text-primary' : 'efp-text-muted-foreground'
								)}
							/>
							<div className="efp-flex-1">
								<div className="efp-font-semibold efp-text-foreground">{mode.label}</div>
								<div className="efp-text-sm efp-text-muted-foreground efp-mt-1">
									{mode.description}
								</div>
							</div>
						</div>

						{/* Mini Visual Illustration */}
						<div className="efp-space-y-1.5">
							<div
								className={cn(
									'efp-h-6 efp-rounded efp-transition-all',
									effectiveValue === mode.value ? 'efp-bg-primary/20' : 'efp-bg-muted'
								)}
							/>
							<div
								className={cn(
									'efp-h-6 efp-rounded efp-transition-all',
									effectiveValue === mode.value && mode.value === 'toggle'
										? 'efp-bg-primary/20'
										: 'efp-bg-muted'
								)}
							/>
							<div className="efp-h-6 efp-rounded efp-bg-muted" />
						</div>
					</label>
				);
			})}
		</RadioGroup>
	);

	if (embedded) {
		return (
			<div className="efp-space-y-2">
				<Label className="efp-text-sm efp-font-medium">{__('Display Mode', 'trainedpixels-faq-builder-pro')}</Label>
				{content}
				{!proActive && (
					<p className="efp-text-xs efp-text-muted-foreground">
						{__('Toggle mode is available in Pro only.', 'trainedpixels-faq-builder-pro')}
					</p>
				)}
			</div>
		);
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle className="efp-text-lg">{__('Display Mode', 'trainedpixels-faq-builder-pro')}</CardTitle>
			</CardHeader>
			<CardContent>
				{content}
			</CardContent>
		</Card>
	);
};

export default ModePicker;
