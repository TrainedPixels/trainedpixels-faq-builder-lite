import { __ } from '@wordpress/i18n';
import { Trash2 } from 'lucide-react';
import { Button } from '../../shared/ui/button';
import { Badge } from '../../shared/ui/badge';

const BulkActions = ({ count, onDelete, onDeselect }) => {
	return (
		<div className="efp-flex efp-items-center efp-gap-3 efp-px-4 efp-py-3 efp-rounded-md efp-bg-muted/50 efp-border efp-border-border">
			<Badge variant="secondary" className="efp-text-sm">
				{count} {__('selected', 'trainedpixels-faq-builder-pro')}
			</Badge>
	<Button variant="destructive" size="sm" onClick={onDelete} className="efp-gap-1.5">
		<Trash2 className="efp-h-4 efp-w-4" />
		{__('Delete', 'trainedpixels-faq-builder-pro')}
		</Button>
			<Button variant="ghost" size="sm" onClick={onDeselect}>
				{__('Deselect all', 'trainedpixels-faq-builder-pro')}
			</Button>
		</div>
	);
};

export default BulkActions;
