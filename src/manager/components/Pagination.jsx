import { __ } from '@wordpress/i18n';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../../shared/ui/button';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
	const getPageNumbers = () => {
		const pages = [];
		const maxVisible = 5;

		if (totalPages <= maxVisible) {
			for (let i = 1; i <= totalPages; i++) pages.push(i);
		} else {
			pages.push(1);
			if (currentPage > 3) pages.push('...');

			const start = Math.max(2, currentPage - 1);
			const end = Math.min(totalPages - 1, currentPage + 1);

			for (let i = start; i <= end; i++) pages.push(i);

			if (currentPage < totalPages - 2) pages.push('...');
			pages.push(totalPages);
		}

		return pages;
	};

	return (
		<div className="efp-flex efp-items-center efp-justify-center efp-gap-1 efp-pt-4">
		<Button
			variant="outline"
			size="sm"
			onClick={() => onPageChange(currentPage - 1)}
			disabled={currentPage === 1}
			className="efp-h-8 efp-w-8 efp-p-0"
			aria-label={__('Previous page', 'trainedpixels-faq-builder-pro')}
>
	<ChevronLeft className="efp-h-4 efp-w-4" />
</Button>

			{getPageNumbers().map((page, idx) =>
				page === '...' ? (
					<span key={`dots-${idx}`} className="efp-px-2 efp-text-muted-foreground efp-text-sm">
						...
					</span>
				) : (
					<Button
						key={page}
						variant={page === currentPage ? 'default' : 'ghost'}
						size="sm"
						onClick={() => onPageChange(page)}
						className="efp-h-8 efp-w-8 efp-p-0 efp-text-sm"
					>
						{page}
					</Button>
				)
			)}

		<Button
			variant="outline"
			size="sm"
			onClick={() => onPageChange(currentPage + 1)}
			disabled={currentPage === totalPages}
			className="efp-h-8 efp-w-8 efp-p-0"
			aria-label={__('Next page', 'trainedpixels-faq-builder-pro')}
>
	<ChevronRight className="efp-h-4 efp-w-4" />
</Button>
		</div>
	);
};

export default Pagination;
