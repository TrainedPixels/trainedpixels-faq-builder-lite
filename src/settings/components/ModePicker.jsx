import { __ } from '@wordpress/i18n';
import { List, Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../shared/ui/card';
import { Label } from '../../shared/ui/label';
import { RadioGroup, RadioGroupItem } from '../../shared/ui/radio-group';
import { cn } from '../../shared/lib/utils';
import ProFeatureCard from '../../shared/ui/ProFeatureCard';

const ModePicker = ({ value, onChange, embedded = false, proActive = false }) => {
	const effectiveValue = proActive ? value : 'accordion';
	const handleModeChange = (nextValue) => {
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

	const visibleModes = proActive ? modes : modes.filter((m) => m.value !== 'toggle');

	const content = (
		<div className="efp-space-y-4">
			<RadioGroup
				value={effectiveValue}
				onValueChange={handleModeChange}
				className="efp-grid efp-grid-cols-2 efp-gap-4"
			>
				{visibleModes.map((mode) => {
					const Icon = mode.icon;
					return (
						<label
							key={mode.value}
							className={cn(
								'efp-relative efp-flex efp-flex-col efp-gap-3 efp-rounded-lg efp-border-2 efp-p-4 efp-transition-all efp-cursor-pointer hover:efp-border-primary/50',
								effectiveValue === mode.value
									? 'efp-border-primary efp-bg-primary/5'
									: 'efp-border-border efp-bg-background'
							)}
						>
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

			{!proActive && (
				<ProFeatureCard
					title={__('Toggle Mode', 'trainedpixels-faq-builder-pro')}
					description={__('Let users expand multiple FAQs at once — each one toggles independently.', 'trainedpixels-faq-builder-pro')}
				/>
			)}
		</div>
	);

	if (embedded) {
		return (
			<div className="efp-space-y-2">
				<Label className="efp-text-sm efp-font-medium">{__('Display Mode', 'trainedpixels-faq-builder-pro')}</Label>
				{content}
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
