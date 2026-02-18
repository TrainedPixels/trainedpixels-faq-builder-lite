import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import { Link, Unlink } from 'lucide-react';
import { cn } from '../../shared/lib/utils';
import { Label } from '../../shared/ui/label';
import { Button } from '../../shared/ui/button';

/**
 * BoxModelControl - Compact visual box model control for padding/margin
 * 
 * Shows a small nested-rectangle diagram with editable inputs on each side.
 */
const BoxModelControl = ({ 
	value, 
	onChange, 
	label = __('Padding', 'trainedpixels-faq-builder-pro'),
	linked = false,
	showLinkToggle = false 
}) => {
	const defaults = {
		top: '0',
		right: '0',
		bottom: '0',
		left: '0',
		...value
	};

	const [isLinked, setIsLinked] = useState(linked);

	const handleChange = (side, newValue) => {
		if (isLinked && side !== 'top') {
			return;
		}

		if (isLinked) {
			onChange({
				top: newValue,
				right: newValue,
				bottom: newValue,
				left: newValue
			});
		} else {
			onChange({
				...defaults,
				[side]: newValue
			});
		}
	};

	const toggleLinked = () => {
		const newLinked = !isLinked;
		setIsLinked(newLinked);
		if (newLinked) {
			const uniformValue = defaults.top;
			onChange({
				top: uniformValue,
				right: uniformValue,
				bottom: uniformValue,
				left: uniformValue
			});
		}
	};

	const inputClass = "efp-w-12 efp-h-6 efp-text-center efp-text-xs efp-bg-transparent efp-border efp-border-border efp-rounded focus:efp-outline-none focus:efp-ring-1 focus:efp-ring-ring disabled:efp-opacity-50 disabled:efp-cursor-not-allowed [appearance:textfield] [&::-webkit-outer-spin-button]:efp-appearance-none [&::-webkit-inner-spin-button]:efp-appearance-none";

	return (
		<div className="efp-space-y-2">
			{/* Header with label and optional link toggle */}
			<div className="efp-flex efp-items-center efp-justify-between">
				<Label>{label}</Label>
				{showLinkToggle && (
					<Button
						variant="ghost"
						size="sm"
						onClick={toggleLinked}
						className={cn(
							'efp-h-6 efp-w-6 efp-p-0',
							isLinked ? 'efp-text-primary' : 'efp-text-muted-foreground'
						)}
						title={isLinked ? __('Unlink sides', 'trainedpixels-faq-builder-pro') : __('Link sides', 'trainedpixels-faq-builder-pro')}
					>
						{isLinked ? (
							<Link className="efp-h-3.5 efp-w-3.5" />
						) : (
							<Unlink className="efp-h-3.5 efp-w-3.5" />
						)}
					</Button>
				)}
			</div>

			{/* Compact box model diagram */}
			<div className="efp-bg-muted/50 efp-rounded-md efp-border efp-border-border efp-px-3 efp-py-2">
				{/* Top row */}
				<div className="efp-flex efp-justify-center efp-mb-1">
					<input
						type="number"
						value={defaults.top}
						onChange={(e) => handleChange('top', e.target.value)}
						min="0"
						max="200"
						className={inputClass}
						title={__('Top', 'trainedpixels-faq-builder-pro')}
					/>
				</div>
				{/* Middle row: Left - Content - Right */}
				<div className="efp-flex efp-items-center efp-justify-center efp-gap-2">
					<input
						type="number"
						value={defaults.left}
						onChange={(e) => handleChange('left', e.target.value)}
						min="0"
						max="200"
						className={inputClass}
						disabled={isLinked}
						title={__('Left', 'trainedpixels-faq-builder-pro')}
					/>
					<div className="efp-flex-1 efp-h-8 efp-max-w-[120px] efp-border efp-border-dashed efp-border-muted-foreground/30 efp-rounded efp-flex efp-items-center efp-justify-center">
						<span className="efp-text-[10px] efp-text-muted-foreground efp-select-none">{__('Content', 'trainedpixels-faq-builder-pro')}</span>
					</div>
					<input
						type="number"
						value={defaults.right}
						onChange={(e) => handleChange('right', e.target.value)}
						min="0"
						max="200"
						className={inputClass}
						disabled={isLinked}
						title={__('Right', 'trainedpixels-faq-builder-pro')}
					/>
				</div>
				{/* Bottom row */}
				<div className="efp-flex efp-justify-center efp-mt-1">
					<input
						type="number"
						value={defaults.bottom}
						onChange={(e) => handleChange('bottom', e.target.value)}
						min="0"
						max="200"
						className={inputClass}
						disabled={isLinked}
						title={__('Bottom', 'trainedpixels-faq-builder-pro')}
					/>
				</div>
			</div>
		</div>
	);
};

export default BoxModelControl;
