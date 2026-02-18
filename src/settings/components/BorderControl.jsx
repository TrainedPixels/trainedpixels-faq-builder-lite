import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import { Link, Unlink } from 'lucide-react';
import { cn } from '../../shared/lib/utils';
import { Input } from '../../shared/ui/input';
import { Label } from '../../shared/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../shared/ui/select';
import { Button } from '../../shared/ui/button';
import ColorPicker from './ColorPicker';

const BorderControl = ({ value, onChange }) => {
	const defaults = {
		top: '0',
		right: '0',
		bottom: '0',
		left: '0',
		style: 'solid',
		color: '#dddddd',
		linked: true,
		...value
	};

	const [isLinked, setIsLinked] = useState(defaults.linked !== false);

	const borderStyles = [
		{ value: 'none', label: __('None', 'trainedpixels-faq-builder-pro') },
		{ value: 'solid', label: __('Solid', 'trainedpixels-faq-builder-pro') },
		{ value: 'dashed', label: __('Dashed', 'trainedpixels-faq-builder-pro') },
		{ value: 'dotted', label: __('Dotted', 'trainedpixels-faq-builder-pro') },
		{ value: 'double', label: __('Double', 'trainedpixels-faq-builder-pro') },
	];

	const handleWidthChange = (side, newValue) => {
		if (isLinked) {
			onChange({
				...defaults,
				top: newValue,
				right: newValue,
				bottom: newValue,
				left: newValue,
				linked: true
			});
		} else {
			onChange({
				...defaults,
				[side]: newValue,
				linked: false
			});
		}
	};

	const toggleLinked = () => {
		const newLinked = !isLinked;
		setIsLinked(newLinked);

		if (newLinked) {
			const uniformValue = defaults.top;
			onChange({
				...defaults,
				top: uniformValue,
				right: uniformValue,
				bottom: uniformValue,
				left: uniformValue,
				linked: true
			});
		} else {
			onChange({
				...defaults,
				linked: false
			});
		}
	};

	const sides = [
		{ key: 'top', label: 'T' },
		{ key: 'right', label: 'R' },
		{ key: 'bottom', label: 'B' },
		{ key: 'left', label: 'L' },
	];

	return (
		<div className="efp-space-y-5">
			{/* Width Controls - Clean horizontal row */}
			<div className="efp-space-y-2">
				<div className="efp-flex efp-items-center efp-justify-between">
					<Label>{__('Width (px)', 'trainedpixels-faq-builder-pro')}</Label>
					<Button
						variant="ghost"
						size="sm"
						onClick={toggleLinked}
						className={cn(
							'efp-h-7 efp-w-7 efp-p-0',
							isLinked ? 'efp-text-primary' : 'efp-text-muted-foreground'
						)}
						title={isLinked ? __('Unlink sides', 'trainedpixels-faq-builder-pro') : __('Link sides', 'trainedpixels-faq-builder-pro')}
					>
						{isLinked ? (
							<Link className="efp-h-5 efp-w-5" />
						) : (
							<Unlink className="efp-h-5 efp-w-5" />
						)}
					</Button>
				</div>

				<div className="efp-grid efp-grid-cols-4 efp-gap-2">
					{sides.map((side) => (
						<div key={side.key} className="efp-space-y-1">
							<span className="efp-text-[10px] efp-font-medium efp-text-muted-foreground efp-uppercase efp-tracking-wider efp-block efp-text-center">
								{side.label}
							</span>
							<Input
								type="number"
								min="0"
								max="50"
								value={defaults[side.key]}
								onChange={(e) => handleWidthChange(side.key, e.target.value)}
								disabled={isLinked && side.key !== 'top'}
								className={cn(
									'efp-text-center efp-text-sm',
									isLinked && side.key !== 'top' && 'efp-opacity-50'
								)}
							/>
						</div>
					))}
				</div>
			</div>

			{/* Style Select */}
			<div className="efp-space-y-2">
				<Label>{__('Style', 'trainedpixels-faq-builder-pro')}</Label>
				<Select
					value={defaults.style}
					onValueChange={(newStyle) => onChange({ ...defaults, style: newStyle })}
				>
					<SelectTrigger>
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{borderStyles.map((style) => (
							<SelectItem key={style.value} value={style.value}>
								<span className="efp-flex efp-items-center efp-gap-3">
									{style.value !== 'none' && (
										<span
											className="efp-w-8 efp-h-0 efp-inline-block"
											style={{
												borderBottom: `2px ${style.value} currentColor`,
											}}
										/>
									)}
									{style.label}
								</span>
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			{/* Color Picker (only if style is not 'none') */}
			{defaults.style !== 'none' && (
				<ColorPicker
					label={__('Color', 'trainedpixels-faq-builder-pro')}
					value={defaults.color}
					onChange={(newColor) => onChange({ ...defaults, color: newColor })}
				/>
			)}

			{/* Preview */}
			{defaults.style !== 'none' && (parseInt(defaults.top) > 0 || parseInt(defaults.right) > 0 || parseInt(defaults.bottom) > 0 || parseInt(defaults.left) > 0) && (
				<div className="efp-space-y-2">
					<Label className="efp-text-xs efp-text-muted-foreground">{__('Preview', 'trainedpixels-faq-builder-pro')}</Label>
					<div
						className="efp-rounded-md efp-p-4 efp-text-center efp-text-sm efp-text-muted-foreground efp-bg-muted/30"
						style={{
							borderTopWidth: `${defaults.top}px`,
							borderRightWidth: `${defaults.right}px`,
							borderBottomWidth: `${defaults.bottom}px`,
							borderLeftWidth: `${defaults.left}px`,
							borderStyle: defaults.style,
							borderColor: defaults.color
						}}
					>
						{__('Border Preview', 'trainedpixels-faq-builder-pro')}
					</div>
				</div>
			)}
		</div>
	);
};

export default BorderControl;
