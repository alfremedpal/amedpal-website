export const site = {
	name: 'Alfredo Medina',
	brand: 'amedpal',
	email: 'info@amedpal.com',
	// WhatsApp Business number with country code, e.g. '+52 1 55 1234 5678' (non-digits are stripped).
	// Leave empty to hide the WhatsApp button.
	whatsapp: '+52 55 3218 2165',
	// AWS certification: public verification page (AWS's own, or Credly) and an
	// optional local badge image (in public/). Valid until 2028-08-29.
	certification: {
		verifyUrl: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/b6d80c6f33a2471f93f92a361722e4bc',
		badge: '',
	},
	// Portrait for the Experience section: put the file in public/ and its path here, e.g. '/alfredo.jpg'.
	// While empty, the dev server shows a placeholder and the live site shows nothing.
	photo: '/alfredo-portrait.jpg',
	socials: [
		{ label: 'GitHub', href: 'https://github.com/alfremedpal/' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/alfredo-medina-874749121/' },
	],
};

/** WhatsApp chat link with a prefilled message, or null while site.whatsapp is empty. */
export const whatsappUrl = (text: string) =>
	site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}` : null;
