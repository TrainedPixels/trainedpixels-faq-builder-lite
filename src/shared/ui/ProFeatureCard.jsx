import { __ } from '@wordpress/i18n';
import { Lock } from 'lucide-react';

const PRO_URL = 'https://trainedpixels.com/trainedpixels-faq-builder';

/**
 * Compact upgrade card shown in place of PRO-only features in the Lite plugin.
 * Use `compact` for inline/grid contexts (e.g., Q-A gap cell).
 */
const ProFeatureCard = ({ title, description, compact = false }) => {
	if (compact) {
		return (
			<div className="efp-space-y-1.5">
				<div className="efp-flex efp-items-center efp-gap-1.5 efp-text-sm efp-font-medium efp-text-muted-foreground">
					<Lock className="efp-h-3.5 efp-w-3.5 efp-shrink-0 efp-text-primary" />
					{title}
					<span className="efp-text-[10px] efp-font-bold efp-bg-primary efp-text-primary-foreground efp-px-1.5 efp-py-0.5 efp-rounded efp-uppercase">
						PRO
					</span>
				</div>
				{description && (
					<p className="efp-text-xs efp-text-muted-foreground">{description}</p>
				)}
				<a
					href={PRO_URL}
					target="_blank"
					rel="noopener noreferrer"
					className="efp-inline-flex efp-items-center efp-text-xs efp-font-semibold efp-text-primary hover:efp-underline"
				>
					{__('Get Pro', 'trainedpixels-faq-builder-pro')} →
				</a>
			</div>
		);
	}

	return (
		<div className="efp-rounded-lg efp-border efp-border-border efp-bg-muted/30 efp-p-4 efp-text-center efp-space-y-2">
			<div className="efp-flex efp-items-center efp-justify-center efp-w-9 efp-h-9 efp-rounded-full efp-bg-primary/10 efp-mx-auto">
				<Lock className="efp-h-4 efp-w-4 efp-text-primary" />
			</div>
			<div>
				<p className="efp-text-sm efp-font-semibold efp-text-foreground">{title}</p>
				{description && (
					<p className="efp-text-xs efp-text-muted-foreground efp-mt-1">{description}</p>
				)}
			</div>
			<a
				href={PRO_URL}
				target="_blank"
				rel="noopener noreferrer"
				className="efp-inline-flex efp-items-center efp-justify-center efp-px-4 efp-py-1.5 efp-rounded-md efp-bg-primary efp-text-primary-foreground efp-text-xs efp-font-semibold hover:efp-opacity-90 efp-transition-opacity"
			>
				{__('Upgrade to Pro', 'trainedpixels-faq-builder-pro')}
			</a>
		</div>
	);
};

export default ProFeatureCard;
