import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion';

export function FaqsSection() {
	return (
		<div className="mx-auto w-full max-w-4xl space-y-8 px-4 pt-10">
			<div className="space-y-3 text-center">
				<p className="text-xs font-semibold uppercase tracking-[0.38em] text-rose-400/90">Support clarity</p>
				<h2 className="text-4xl font-bold tracking-[-0.03em] md:text-5xl">Questions shoppers usually ask before they trust a store</h2>
				<p className="mx-auto max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
					These answers keep delivery, payments, returns, and tracking easy to understand without turning the page into a wall of policy text.
				</p>
			</div>
			<Accordion
				type="single"
				collapsible
				className="w-full -space-y-px rounded-[1.75rem] border border-neutral-200/70 bg-card/80 shadow-[0_24px_70px_-50px_rgba(0,0,0,0.35)] backdrop-blur-sm dark:border-neutral-800 dark:bg-card/50"
				defaultValue="item-1"
			>
				{questions.map((item) => (
					<AccordionItem
						value={item.id}
						key={item.id}
						className="relative border-x border-neutral-200/70 first:rounded-t-[1.75rem] first:border-t last:rounded-b-[1.75rem] last:border-b dark:border-neutral-800"
					>
						<AccordionTrigger className="px-6 py-5 text-left text-[15px] font-semibold leading-6 hover:no-underline">
							{item.title}
						</AccordionTrigger>
						<AccordionContent className="px-6 pb-5 text-muted-foreground">
							{item.content}
						</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
			<p className="text-center text-muted-foreground">
				Still need help? Contact our{' '}
				<a href="/contact" className="font-semibold text-rose-500 hover:underline">
					customer support team
				</a>
			</p>
		</div>
	);
}

const questions = [
	{
		id: 'item-1',
		title: 'What is D-Kaido?',
		content:
			'D-Kaido is a premium shopping platform designed around fast discovery, believable pricing, secure checkout, and a cleaner buying experience across electronics, fashion, home, beauty, and everyday essentials.',
	},
	{
		id: 'item-2',
		title: 'How long does shipping take?',
		content:
			'Shipping estimates depend on location and product category, but the storefront is built to show clear delivery windows before payment so shoppers know what to expect.',
	},
	{
		id: 'item-3',
		title: 'What is the return policy?',
		content:
			'We currently position D-Kaido around a 30-day return window on eligible items, with order visibility and support flows designed to make cancellations and follow-ups easier to handle.',
	},
	{
		id: 'item-4',
		title: 'Are my payment details secure?',
		content:
			'Yes. The experience is designed around secure checkout messaging, trusted payment options, and clear order confirmation so customers feel confident before they complete payment.',
	},
	{
		id: 'item-5',
		title: 'Can I track my order after checkout?',
		content:
			'Yes. Orders are surfaced in the My Orders area, where shoppers can review status updates, expected arrival timing, and any cancellation actions available to them.',
	},
	{
		id: 'item-6',
		title: 'What makes D-Kaido different from a basic shopping demo?',
		content:
			'D-Kaido goes beyond a static landing page by connecting storefront browsing, cart, checkout, saved addresses, orders, support capture, and admin-side management in one consistent product flow.',
	},
];
