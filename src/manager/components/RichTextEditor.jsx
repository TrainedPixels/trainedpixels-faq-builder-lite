import { useState, useEffect, useRef } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { Bold, Italic, Underline, List, ListOrdered, Link } from 'lucide-react';
import { Button } from '../../shared/ui/button';
import { Separator } from '../../shared/ui/separator';

const RichTextEditor = ({ value, onChange, placeholder }) => {
	const editorRef = useRef(null);
	const [isEmpty, setIsEmpty] = useState(!value);

	useEffect(() => {
		if (editorRef.current && editorRef.current.innerHTML !== value) {
			editorRef.current.innerHTML = value || '';
			setIsEmpty(!value);
		}
	}, []);

	const handleInput = () => {
		if (editorRef.current) {
			const html = editorRef.current.innerHTML;
			const text = editorRef.current.textContent;
			setIsEmpty(!text.trim());
			onChange(html);
		}
	};

	const execCommand = (command, val = null) => {
		document.execCommand(command, false, val);
		editorRef.current?.focus();
		handleInput();
	};

	const handleLink = () => {
		const url = window.prompt(__('Enter URL:', 'trainedpixels-faq-builder-pro'), 'https://');
		if (url) execCommand('createLink', url);
	};

	const tools = [
		{ icon: Bold, command: 'bold', label: __('Bold', 'trainedpixels-faq-builder-pro') },
		{ icon: Italic, command: 'italic', label: __('Italic', 'trainedpixels-faq-builder-pro') },
		{ icon: Underline, command: 'underline', label: __('Underline', 'trainedpixels-faq-builder-pro') },
		'separator',
		{ icon: List, command: 'insertUnorderedList', label: __('Bullet list', 'trainedpixels-faq-builder-pro') },
		{ icon: ListOrdered, command: 'insertOrderedList', label: __('Numbered list', 'trainedpixels-faq-builder-pro') },
		'separator',
		{ icon: Link, command: 'link', label: __('Insert link', 'trainedpixels-faq-builder-pro'), handler: handleLink },
	];

	return (
		<div className="efp-rounded-md efp-border efp-border-input efp-bg-background">
			{/* Toolbar */}
			<div className="efp-flex efp-items-center efp-gap-0.5 efp-px-2 efp-py-1.5 efp-border-b efp-border-border efp-bg-muted/30">
				{tools.map((tool, idx) =>
					tool === 'separator' ? (
						<Separator key={`sep-${idx}`} orientation="vertical" className="efp-mx-1 efp-h-5" />
					) : (
				<Button
					key={tool.command}
					type="button"
					variant="ghost"
					size="sm"
					onClick={() => (tool.handler ? tool.handler() : execCommand(tool.command))}
					className="efp-h-7 efp-w-7 efp-p-0"
					title={tool.label}
					aria-label={tool.label}
		>
			<tool.icon className="efp-h-4 efp-w-4" />
		</Button>
					)
				)}
			</div>

			{/* Editor */}
			<div className="efp-relative">
				{isEmpty && placeholder && (
					<div className="efp-absolute efp-inset-0 efp-px-3 efp-py-2 efp-text-sm efp-text-muted-foreground efp-pointer-events-none">
						{placeholder}
					</div>
				)}
				<div
					ref={editorRef}
					contentEditable
					onInput={handleInput}
					className="efp-min-h-[120px] efp-px-3 efp-py-2 efp-text-sm efp-text-foreground focus:efp-outline-none"
					style={{ lineHeight: '1.6' }}
				/>
			</div>
		</div>
	);
};

export default RichTextEditor;
