import { useState, useEffect } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Save, AlertCircle, Check, Loader2 } from 'lucide-react';
import { getSettings, updateSettings } from './utils/api';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../shared/ui/tabs';
import { Button } from '../shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../shared/ui/card';
import { Label } from '../shared/ui/label';
import { Input } from '../shared/ui/input';
import { RadioGroup, RadioGroupItem } from '../shared/ui/radio-group';
import { Switch } from '../shared/ui/switch';
import { Slider } from '../shared/ui/slider';
import { Separator } from '../shared/ui/separator';
import StylePanel from './components/StylePanel';
import AnimationPicker from './components/AnimationPicker';
import ModePicker from './components/ModePicker';
import Preview from './components/Preview';
import WooCommerceSettings from './components/WooCommerceSettings';
import BoxModelControl from './components/BoxModelControl';
import ComingSoonProPanel from './components/ComingSoonProPanel';

const App = () => {
	const [settings, setSettings] = useState(null);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [saved, setSaved] = useState(false);
	const [error, setError] = useState(null);
	const [hasChanges, setHasChanges] = useState(false);
	const proActive = true;
	
	const allowGoogleFonts = settings?.general?.enable_google_fonts === '1' || settings?.general?.enable_google_fonts === 1;

	// Load settings on mount
	useEffect(() => {
		loadSettings();
	}, []);

	const loadSettings = async () => {
		try {
			setLoading(true);
			const data = await getSettings();
			setSettings(data);
			setLoading(false);
		} catch (err) {
			setError(__('Failed to load settings', 'trainedpixels-faq-builder-pro'));
			setLoading(false);
		}
	};

	const handleSave = async () => {
		try {
			setSaving(true);
			setError(null);
			await updateSettings(settings);
			setSaved(true);
			setHasChanges(false);
			setTimeout(() => setSaved(false), 3000);
			setSaving(false);
		} catch (err) {
			setError(__('Failed to save settings', 'trainedpixels-faq-builder-pro'));
			setSaving(false);
		}
	};

	// Enhanced updateSetting that can handle both single and batch updates
	const updateSetting = (section, keyOrObject, value) => {
		// If keyOrObject is an object, apply all changes at once (batch update)
		if (typeof keyOrObject === 'object' && keyOrObject !== null && value === undefined) {
			setSettings((prev) => ({
				...prev,
				[section]: {
					...prev[section],
					...keyOrObject,
				},
			}));
		} else {
			// Single key update (legacy)
			setSettings((prev) => ({
				...prev,
				[section]: {
					...prev[section],
					[keyOrObject]: value,
				},
			}));
		}
		setHasChanges(true);
		setSaved(false);
	};

	if (loading) {
		return (
			<div className="efp-flex efp-items-center efp-justify-center efp-min-h-screen">
				<div className="efp-flex efp-flex-col efp-items-center efp-gap-4">
					<Loader2 className="efp-h-8 efp-w-8 efp-animate-spin efp-text-primary" />
					<p className="efp-text-muted-foreground">{__('Loading settings...', 'trainedpixels-faq-builder-pro')}</p>
				</div>
			</div>
		);
	}

	if (!settings) {
		return null;
	}

	return (
		<div className="efp-min-h-screen">
			<div className="efp-max-w-[1600px] efp-mx-auto efp-px-6 efp-py-6">
				{/* Header */}
				<div className="efp-bg-white efp-rounded-[24px] efp-px-6 efp-py-4 efp-mb-6">
					<div className="efp-flex efp-items-center efp-justify-between">
						<div className="efp-flex efp-items-center efp-gap-4">
							<h1 className="efp-text-2xl efp-font-bold efp-text-foreground">
								{__('Trained FAQ Builder Settings', 'trainedpixels-faq-builder-pro')}
							</h1>
							{hasChanges && !saved && (
								<span className="efp-flex efp-items-center efp-gap-2 efp-text-sm efp-text-muted-foreground">
									<AlertCircle className="efp-h-5 efp-w-5" />
									{__('Unsaved changes', 'trainedpixels-faq-builder-pro')}
								</span>
							)}
							{saved && (
								<span className="efp-flex efp-items-center efp-gap-2 efp-text-sm efp-text-primary">
									<Check className="efp-h-5 efp-w-5" />
									{__('Settings saved!', 'trainedpixels-faq-builder-pro')}
								</span>
							)}
						</div>
						<Button
							onClick={handleSave}
							disabled={!hasChanges || saving}
							className="efp-gap-2"
						>
							<Save className="efp-h-5 efp-w-5" />
							{saving ? __('Saving...', 'trainedpixels-faq-builder-pro') : __('Save Changes', 'trainedpixels-faq-builder-pro')}
						</Button>
					</div>
					{error && (
						<div className="efp-mt-4 efp-flex efp-items-center efp-gap-2 efp-p-3 efp-bg-destructive/10 efp-text-destructive efp-rounded-md efp-text-sm">
							<AlertCircle className="efp-h-5 efp-w-5" />
							{error}
						</div>
					)}
				</div>

				{/* Two-Column Layout */}
				<div>
				<div className="efp-grid efp-grid-cols-1 lg:efp-grid-cols-[1fr_500px] efp-gap-8">
					{/* Left Column - Settings */}
					<div className="efp-space-y-6">
						<Tabs defaultValue="question" className="efp-w-full">
						<TabsList className={`efp-grid efp-w-full ${wooActive ? 'efp-grid-cols-6' : 'efp-grid-cols-5'}`}>
								<TabsTrigger value="question">{__('Question', 'trainedpixels-faq-builder-pro')}</TabsTrigger>
								<TabsTrigger value="answer">{__('Answer', 'trainedpixels-faq-builder-pro')}</TabsTrigger>
								<TabsTrigger value="layout">{__('Layout', 'trainedpixels-faq-builder-pro')}</TabsTrigger>
								<TabsTrigger value="animation">{__('Animation', 'trainedpixels-faq-builder-pro')}</TabsTrigger>
								<TabsTrigger value="presets">{__('Presets', 'trainedpixels-faq-builder-pro')}</TabsTrigger>
							{wooActive && (
								<TabsTrigger value="woocommerce">{__('WooCommerce', 'trainedpixels-faq-builder-pro')}</TabsTrigger>
							)}
							</TabsList>

							<TabsContent value="question" className="efp-mt-6">
								<StylePanel
									type="question"
									settings={settings.question}
									onChange={(keyOrObject, value) => updateSetting('question', keyOrObject, value)}
									allowGoogleFonts={allowGoogleFonts}
									isPro={proActive}
								/>
							</TabsContent>

							<TabsContent value="answer" className="efp-mt-6">
								<StylePanel
									type="answer"
									settings={settings.answer}
									onChange={(keyOrObject, value) => updateSetting('answer', keyOrObject, value)}
									allowGoogleFonts={allowGoogleFonts}
									isPro={proActive}
								/>
							</TabsContent>

							<TabsContent value="layout" className="efp-mt-6">
								<div className="efp-space-y-6">
									{/* Card 1: Behavior (merged Display Mode + Initial State) */}
									<Card>
										<CardHeader>
											<CardTitle className="efp-text-lg">{__('Behavior', 'trainedpixels-faq-builder-pro')}</CardTitle>
										</CardHeader>
										<CardContent className="efp-space-y-5">
											<ModePicker
												value={settings.layout.default_mode}
												onChange={(value) => updateSetting('layout', 'default_mode', value)}
												embedded={true}
												proActive={proActive}
											/>

											{/* Initial State -- inline radio group */}
											<div className="efp-space-y-2">
												<Label>{__('Initial State', 'trainedpixels-faq-builder-pro')}</Label>
												<RadioGroup
													value={settings.layout.initial_state || 'all_closed'}
													onValueChange={(value) => updateSetting('layout', 'initial_state', value)}
													className="efp-flex efp-gap-4"
												>
													<div className="efp-flex efp-items-center efp-space-x-2">
														<RadioGroupItem value="all_closed" id="all_closed" />
														<Label htmlFor="all_closed" className="efp-cursor-pointer">
															{__('All Closed', 'trainedpixels-faq-builder-pro')}
														</Label>
													</div>
													<div className="efp-flex efp-items-center efp-space-x-2">
														<RadioGroupItem value="first_open" id="first_open" />
														<Label htmlFor="first_open" className="efp-cursor-pointer">
															{__('First Open', 'trainedpixels-faq-builder-pro')}
														</Label>
													</div>
													<div className="efp-flex efp-items-center efp-space-x-2">
														<RadioGroupItem value="all_open" id="all_open" />
														<Label htmlFor="all_open" className="efp-cursor-pointer">
															{__('All Open', 'trainedpixels-faq-builder-pro')}
														</Label>
													</div>
												</RadioGroup>
											</div>
										</CardContent>
									</Card>

									{/* Card 2: Container */}
									<Card>
										<CardHeader>
											<CardTitle className="efp-text-lg">{__('Container', 'trainedpixels-faq-builder-pro')}</CardTitle>
										</CardHeader>
										<CardContent className="efp-space-y-5">
											<div className="efp-grid efp-grid-cols-2 efp-gap-4">
												<div className="efp-space-y-2">
													<Label>{__('Gap Between Items', 'trainedpixels-faq-builder-pro')}</Label>
													<div className="efp-relative">
														<Input
															type="number"
															value={settings.layout.gap}
															onChange={(e) => updateSetting('layout', 'gap', e.target.value)}
															min={0}
															max={100}
															className="efp-pr-10"
														/>
														<span className="efp-absolute efp-right-3 efp-top-1/2 efp--translate-y-1/2 efp-text-xs efp-text-muted-foreground efp-pointer-events-none">
															px
														</span>
													</div>
												</div>

												<div className="efp-space-y-2">
													<div className="efp-flex efp-items-center efp-gap-2">
														<Label>{__('Question-Answer Gap', 'trainedpixels-faq-builder-pro')}</Label>
														{!proActive && (
															<span className="efp-text-[10px] efp-font-bold efp-bg-primary efp-text-primary-foreground efp-px-1.5 efp-py-0.5 efp-rounded efp-uppercase">
																PRO
															</span>
														)}
													</div>
													<div className="efp-relative">
														<Input
															type="number"
															value={settings.layout.qa_gap || '0'}
															onChange={(e) => updateSetting('layout', 'qa_gap', e.target.value)}
															min={0}
															max={100}
															className="efp-pr-10"
															disabled={!proActive}
														/>
														<span className="efp-absolute efp-right-3 efp-top-1/2 efp--translate-y-1/2 efp-text-xs efp-text-muted-foreground efp-pointer-events-none">
															px
														</span>
														{!proActive && (
															<div className="efp-absolute efp-inset-0 efp-rounded-md efp-bg-background/60 efp-flex efp-items-center efp-justify-center efp-pointer-events-none">
																<span className="efp-text-xs efp-font-medium efp-text-muted-foreground">
																	{__('Unlock with Pro', 'trainedpixels-faq-builder-pro')}
																</span>
															</div>
														)}
													</div>
												</div>
											</div>

											<Separator />
											<p className="efp-text-xs efp-font-medium efp-text-muted-foreground efp-uppercase efp-tracking-wider">
												{__('Shortcode Only', 'trainedpixels-faq-builder-pro')}
											</p>

											<div className="efp-space-y-2">
												<Label>{__('Max Width', 'trainedpixels-faq-builder-pro')}</Label>
												<div className="efp-relative">
													<Input
														type="number"
														value={settings.layout.container_max_width}
														onChange={(e) => updateSetting('layout', 'container_max_width', e.target.value)}
														min={0}
														max={2000}
														className="efp-pr-10"
													/>
													<span className="efp-absolute efp-right-3 efp-top-1/2 efp--translate-y-1/2 efp-text-xs efp-text-muted-foreground efp-pointer-events-none">
														px
													</span>
												</div>
											</div>

										{/* Container Padding - Visual Box Model */}
										<BoxModelControl
											label={__('Container Padding', 'trainedpixels-faq-builder-pro')}
											value={{
												top: settings.layout.container_padding_top,
												right: settings.layout.container_padding_right,
												bottom: settings.layout.container_padding_bottom,
												left: settings.layout.container_padding_left
											}}
											onChange={(values) => {
												updateSetting('layout', {
													container_padding_top: values.top,
													container_padding_right: values.right,
													container_padding_bottom: values.bottom,
													container_padding_left: values.left,
												});
											}}
											showLinkToggle={true}
										/>
										</CardContent>
									</Card>

									{/* Card 3: External Fonts */}
									<Card>
										<CardHeader>
											<CardTitle className="efp-text-lg">{__('External Fonts', 'trainedpixels-faq-builder-pro')}</CardTitle>
										</CardHeader>
										<CardContent>
											<div className="efp-flex efp-items-center efp-justify-between">
												<div className="efp-space-y-0.5">
													<Label>{__('Enable Google Fonts', 'trainedpixels-faq-builder-pro')}</Label>
													<p className="efp-text-xs efp-text-muted-foreground">
														{__('Loads selected fonts from Google servers.', 'trainedpixels-faq-builder-pro')}
													</p>
												</div>
												<Switch
													checked={allowGoogleFonts}
													onCheckedChange={(checked) => updateSetting('general', 'enable_google_fonts', checked ? '1' : '0')}
												/>
											</div>
										</CardContent>
									</Card>

									{/* Card 4: Responsive */}
									<Card>
										<CardHeader>
											<CardTitle className="efp-text-lg">{__('Responsive', 'trainedpixels-faq-builder-pro')}</CardTitle>
										</CardHeader>
										<CardContent className="efp-space-y-4">
											<div className="efp-flex efp-items-center efp-justify-between">
												<div className="efp-space-y-0.5">
													<Label>{__('Enable Responsive Font Scaling', 'trainedpixels-faq-builder-pro')}</Label>
													<p className="efp-text-xs efp-text-muted-foreground">
														{__('Scale font sizes on mobile devices', 'trainedpixels-faq-builder-pro')}
													</p>
												</div>
												<Switch
													checked={settings.responsive?.enable_responsive_fonts === '1' || settings.responsive?.enable_responsive_fonts === 1}
													onCheckedChange={(checked) => updateSetting('responsive', 'enable_responsive_fonts', checked ? '1' : '0')}
												/>
											</div>

											<div className="efp-grid efp-grid-cols-2 efp-gap-4">
												<div className="efp-space-y-2">
													<Label>{__('Mobile Breakpoint', 'trainedpixels-faq-builder-pro')}</Label>
													<div className="efp-relative">
														<Input
															type="number"
															value={settings.responsive?.mobile_breakpoint || '768'}
															onChange={(e) => updateSetting('responsive', 'mobile_breakpoint', e.target.value)}
															min="320"
															max="1200"
															className="efp-pr-10"
														/>
														<span className="efp-absolute efp-right-3 efp-top-1/2 efp--translate-y-1/2 efp-text-xs efp-text-muted-foreground efp-pointer-events-none">
															px
														</span>
													</div>
												</div>

												<div className="efp-space-y-2">
													<div className="efp-flex efp-items-center efp-justify-between">
														<Label>{__('Mobile Font Scale', 'trainedpixels-faq-builder-pro')}</Label>
														<span className="efp-text-sm efp-text-muted-foreground">
															{settings.responsive?.mobile_font_scale || '0.9'}
														</span>
													</div>
													<Slider
														value={[parseFloat(settings.responsive?.mobile_font_scale || '0.9')]}
														onValueChange={(value) => updateSetting('responsive', 'mobile_font_scale', value[0].toFixed(2))}
														min={0.7}
														max={1.0}
														step={0.05}
													/>
												</div>
											</div>
										</CardContent>
									</Card>

									{/* Card 5: Data Management (visually distinct) */}
									<Card className="efp-border-destructive/20">
										<CardHeader>
											<CardTitle className="efp-text-lg">{__('Data Management', 'trainedpixels-faq-builder-pro')}</CardTitle>
										</CardHeader>
										<CardContent>
											<div className="efp-flex efp-items-center efp-justify-between">
												<div className="efp-space-y-0.5">
													<Label>{__('Delete all data on uninstall', 'trainedpixels-faq-builder-pro')}</Label>
													<p className="efp-text-xs efp-text-muted-foreground">
														{__('When enabled, all FAQs, categories, and settings will be permanently deleted when the plugin is deleted. Leave disabled to preserve your data during plugin updates.', 'trainedpixels-faq-builder-pro')}
													</p>
												</div>
												<Switch
													checked={settings.delete_data_on_uninstall || false}
													onCheckedChange={(checked) => {
														setSettings({
															...settings,
															delete_data_on_uninstall: checked,
														});
														setHasChanges(true);
														setSaved(false);
													}}
												/>
											</div>
										</CardContent>
									</Card>
								</div>
							</TabsContent>

							<TabsContent value="animation" className="efp-mt-6">
								<AnimationPicker
									settings={settings.animation}
									onChange={(key, value) => updateSetting('animation', key, value)}
									proActive={proActive}
								/>
							</TabsContent>

							<TabsContent value="presets" className="efp-mt-6">
								<ComingSoonProPanel
									title={__('Preset Library', 'trainedpixels-faq-builder-pro')}
									description={__('Save reusable design presets and apply them across FAQ collections in one click.', 'trainedpixels-faq-builder-pro')}
									proActive={proActive}
								/>
							</TabsContent>

							{wooActive && (
								<TabsContent value="woocommerce" className="efp-mt-6">
									<WooCommerceSettings
										settings={settings.woocommerce || {}}
										onChange={(keyOrObject, value) => updateSetting('woocommerce', keyOrObject, value)}
										allowGoogleFonts={allowGoogleFonts}
									/>
								</TabsContent>
							)}
						</Tabs>
					</div>

					{/* Right Column - Live Preview (Sticky) */}
					<div className="efp-sticky efp-top-24 efp-h-fit">
						<Preview settings={settings} />
					</div>
				</div>
			</div>
			</div>
		</div>
	);
};

export default App;
