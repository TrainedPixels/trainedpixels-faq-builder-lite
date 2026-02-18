import { useState, useRef, useEffect } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Pipette } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../../shared/ui/popover';
import { Input } from '../../shared/ui/input';
import { Label } from '../../shared/ui/label';
import { Button } from '../../shared/ui/button';

const ColorPicker = ({ label, value, onChange }) => {
	const [open, setOpen] = useState(false);
	const [hexInput, setHexInput] = useState(value || '#000000');
	const colorInputRef = useRef(null);

	// Keep hex input synced with prop value
	useEffect(() => {
		setHexInput(value || '#000000');
	}, [value]);

	const handleHexChange = (newHex) => {
		setHexInput(newHex);
		// Only propagate valid hex colors
		if (/^#[0-9A-Fa-f]{6}$/.test(newHex)) {
			onChange(newHex);
		}
	};

	const handleHexBlur = () => {
		// On blur, reset to current value if invalid
		if (!/^#[0-9A-Fa-f]{6}$/.test(hexInput)) {
			setHexInput(value || '#000000');
		}
	};

	const handleNativeColorChange = (e) => {
		const newColor = e.target.value;
		setHexInput(newColor);
		onChange(newColor);
	};

	return (
		<div className="efp-space-y-2">
			{label && <Label>{label}</Label>}
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						className="efp-w-full efp-justify-start efp-gap-3 efp-h-10 efp-px-3"
					>
						<span
							className="efp-w-5 efp-h-5 efp-rounded efp-border efp-border-border efp-flex-shrink-0"
							style={{ backgroundColor: value || '#000000' }}
						/>
						<span className="efp-text-sm efp-font-mono efp-text-foreground">
							{value || '#000000'}
						</span>
					</Button>
				</PopoverTrigger>
				<PopoverContent className="efp-w-64 efp-p-4" align="start">
					<div className="efp-space-y-4">
						{/* Hex input with clickable color swatch */}
						<div className="efp-space-y-2">
							<Label className="efp-text-xs">{__('Hex value', 'trainedpixels-faq-builder-pro')}</Label>
							<div className="efp-flex efp-gap-2 efp-items-center efp-relative">
								<button
									type="button"
									onClick={() => colorInputRef.current?.click()}
									className="efp-w-8 efp-h-8 efp-rounded efp-border efp-border-border efp-flex-shrink-0 efp-cursor-pointer hover:efp-opacity-80 efp-transition-opacity"
									style={{ backgroundColor: value || '#000000' }}
									title={__('Pick a color', 'trainedpixels-faq-builder-pro')}
								/>
								{/* Native color picker positioned at the swatch */}
								<input
									ref={colorInputRef}
									type="color"
									value={value || '#000000'}
									onChange={handleNativeColorChange}
									className="efp-absolute efp-left-0 efp-w-8 efp-h-8 efp-opacity-0 efp-cursor-pointer"
									style={{ pointerEvents: 'none' }}
								/>
								<Input
									value={hexInput}
									onChange={(e) => handleHexChange(e.target.value)}
									onBlur={handleHexBlur}
									placeholder="#000000"
									className="efp-font-mono efp-text-sm"
									maxLength={7}
								/>
							</div>
						</div>

						{/* Quick presets */}
						<div className="efp-space-y-2">
							<Label className="efp-text-xs">{__('Presets', 'trainedpixels-faq-builder-pro')}</Label>
							<div className="efp-grid efp-grid-cols-8 efp-gap-1">
							{[
								'#000000', '#333333', '#555555', '#777777',
								'#999999', '#bbbbbb', '#dddddd', '#ffffff',
								'#e74c3c', '#e67e22', '#f1c40f', '#2ecc71',
								'#1abc9c', '#3498db', '#9b59b6', '#34495e',
							].map((color) => (
								<Button
									key={color}
									type="button"
									variant="ghost"
									className="efp-w-6 efp-h-6 efp-p-0 efp-rounded-sm efp-border efp-border-border hover:efp-scale-110 efp-transition-transform"
									style={{ backgroundColor: color }}
									onClick={() => {
										onChange(color);
										setHexInput(color);
									}}
									title={color}
								/>
							))}
							</div>
						</div>
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
};

export default ColorPicker;
