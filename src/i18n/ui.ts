// All page copy, per language. English is the source of truth; Spanish (es-MX)
// must match its shape (enforced by the `Dict` type).

export const languages = {
	en: { label: 'EN', name: 'English', htmlLang: 'en', ogLocale: 'en_US' },
	es: { label: 'ES', name: 'Español', htmlLang: 'es-MX', ogLocale: 'es_MX' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

const en = {
	meta: {
		title: 'Alfredo Medina · Cloud & DevOps engineer',
		description:
			'Cloud engineer specialized in AWS, with 7+ years in production. I help businesses deploy, maintain, scale and cut the cost of their apps, including AI-built ones.',
	},
	nav: {
		label: 'Primary',
		services: 'Services',
		experience: 'Experience',
		process: 'Process',
		contact: 'Contact',
		theme: 'Dark mode',
		skip: 'Skip to content',
		newTab: '(opens in a new tab)',
		language: 'Language',
	},
	footer: { social: 'Social', top: 'Back to top' },
	cta: {
		whatsapp: 'Message me on WhatsApp',
		orEmail: 'or email',
		note: 'I reply within 24 hours, in English or Spanish. The estimate is free.',
		whatsappText: 'Hi Alfredo, I found your website and I’d like to talk about my project.',
	},
	suggest: { text: 'This site is also available in English.', action: 'View in English', dismiss: 'Dismiss' },
	hero: {
		eyebrow: 'Independent cloud & DevOps engineer, AWS specialist',
		titleA: 'You built the app.',
		titleB: 'I’ll make it run.',
		lede: 'Whether you built an app with AI, run a small business or lead a technical team, I get your systems online, secure and affordable to run. I’m a cloud engineer with over 7 years building and running production systems.',
		status: 'Taking on new projects',
		work: 'Recent work:',
		cert: 'AWS Certified Solutions Architect – Professional',
		certVerify: 'Verify',
	},
	situations: {
		label: 'Who I help',
		title: 'Which one are you?',
		items: [
			{
				who: '“I built an app with AI.”',
				text: 'I put it online, secure it and keep it running.',
				action: 'Talk about your app on WhatsApp',
				message: 'Hi Alfredo, I built an app with AI and I’d like help putting it online.',
			},
			{
				who: '“I run a small business.”',
				text: 'I build your website and set up your email, everyday tools or custom software.',
				action: 'Talk about your business on WhatsApp',
				message: 'Hi Alfredo, I run a small business and I’d like help with my website, digital tools or software.',
			},
			{
				who: '“I lead a technical team.”',
				text: 'I build and improve your AWS infrastructure, and cut its cost.',
				action: 'Talk about your infrastructure on WhatsApp',
				message: 'Hi Alfredo, I lead a technical team and I’d like to talk about our AWS infrastructure.',
			},
		],
	},
	ai: {
		label: 'Built with AI?',
		title: 'AI got you a working app. Keeping it running is a different job.',
		body: 'AI tools make building fast. Putting what you built in front of real customers, reliably, securely and without surprise costs, still takes experience. That’s the part I handle, and I explain it in plain language.',
		pains: [
			'It works on my computer, but I don’t know how to put it online.',
			'It’s live, but it’s slow, it crashes, or I’m afraid to change anything.',
			'I’m not sure my users’ data is safe.',
			'The hosting bill keeps going up and I don’t know why.',
		],
		reply: 'I can help with all of that. Tell me more.',
		examples: 'Example messages',
		me: 'Me:',
	},
	services: {
		label: 'What I do',
		tools: 'For technical teams: the main tools I work with.',
		groups: { infrastructure: 'Infrastructure and delivery', code: 'Code' },
		items: [
			{
				title: 'Deploy and maintain AI-built apps',
				text: 'I take your project from prototype to a stable, monitored production setup, then keep it healthy as it grows.',
			},
			{
				title: 'Websites for local businesses',
				text: 'A simple site or landing page for your products, with a menu your customers can order from through WhatsApp.',
			},
			{
				title: 'Digital tools for your business',
				text: 'Professional email on your own domain, team chat like Slack, shared documents and the everyday tools that keep your team organized online.',
			},
			{
				title: 'Custom software development',
				text: 'Web apps, APIs and internal tools, from front end to back end, built to be easy to maintain.',
			},
			{
				title: 'Cloud infrastructure on AWS',
				text: 'Secure servers and databases, automated updates, and monitoring and backups in case something fails. Everything is documented.',
			},
			{
				title: 'Cost optimization',
				text: 'I find where your cloud money goes and cut what your app doesn’t need.',
			},
		],
	},
	experience: {
		title: 'Who you’ll work with',
		body: 'I’m Alfredo Medina. Before cloud and DevOps I worked mostly as a full-stack developer, so I know both the app and the infrastructure under it. Here is some of my recent work.',
		items: [
			{
				name: 'Mozilla Foundation',
				url: 'https://www.mozillafoundation.org/',
				role: 'DevOps engineer, via STX Next',
				text: 'I run the infrastructure behind mozillafoundation.org and keep it fast during high-traffic campaigns. I also lead DevOps for the full rebuild of the site.',
			},
			{
				name: 'Grupo Ángeles Servicios de Salud',
				url: '',
				role: 'DevOps engineer',
				text: 'I designed the SaaS version of an internal clinical platform on AWS, with a separate AWS account for each organization so its data stays isolated.',
			},
			{
				name: 'STX Next',
				url: '',
				role: 'Cloud engineer and solutions architect at a software development company',
				text: 'I design, deploy and maintain AWS solutions for client teams, balancing security, cost and performance.',
			},
		],
	},
	process: {
		label: 'How it works',
		step: 'Step',
		items: [
			{ title: 'A quick text', text: 'Message me on WhatsApp. Tell me what you have and where you want to go. No jargon required.' },
			{ title: 'A clear plan', text: 'Defined scope and a free, honest estimate, so you know what you’re paying for.' },
			{ title: 'Done and delivered', text: 'I do the work and hand it over with everything written down.' },
		],
	},
	ownership: {
		label: 'What you keep',
		title: 'You own everything.',
		body: 'The accounts, the code and the docs are all yours. Ongoing support is optional.',
	},
	questions: {
		label: 'Questions',
		title: 'Before you write',
		items: [
			{ q: 'How do you charge?', a: 'It depends on the job: a fixed price, by the hour or monthly. The estimate is free, and you’ll know which one applies before we start.' },
			{ q: 'How long does it take?', a: 'A small job usually takes about a week: a landing page for your products, email on your own domain, or a simple website with a menu where customers order through WhatsApp. Larger jobs depend on the scope.' },
			{ q: 'Can you take over an app that’s already live?', a: 'Yes, wherever it’s hosted.' },
		],
	},
	contact: {
		label: 'Contact',
		title: 'Tell me what you need.',
		body: 'Small business or large team, early prototype or app that’s already live.',
	},
};

type Dict = typeof en;

const es: Dict = {
	meta: {
		title: 'Alfredo Medina · Ingeniero cloud y DevOps',
		description:
			'Ingeniero cloud especialista en AWS, con más de 7 años en producción. Despliego, mantengo y escalo apps de negocios a menor costo, incluidas las hechas con IA.',
	},
	nav: {
		label: 'Principal',
		services: 'Servicios',
		experience: 'Experiencia',
		process: 'Proceso',
		contact: 'Contacto',
		theme: 'Modo oscuro',
		skip: 'Ir al contenido',
		newTab: '(se abre en otra pestaña)',
		language: 'Idioma',
	},
	footer: { social: 'Redes sociales', top: 'Volver arriba' },
	cta: {
		whatsapp: 'Escríbeme por WhatsApp',
		orEmail: 'o por correo:',
		note: 'Respondo en menos de 24 horas, en español o inglés. La cotización es gratis.',
		whatsappText: 'Hola Alfredo, vi tu sitio web y me gustaría platicar sobre mi proyecto.',
	},
	suggest: { text: 'Este sitio también está disponible en español.', action: 'Ver en español', dismiss: 'Cerrar' },
	hero: {
		eyebrow: 'Ingeniero cloud y DevOps independiente, especialista en AWS',
		titleA: 'Tú creaste la app.',
		titleB: 'Yo la pongo en línea.',
		lede: 'Si hiciste una app con IA, tienes un negocio o lideras un equipo técnico, me encargo de que tus sistemas estén en línea, seguros y sin costos de más. Soy ingeniero cloud con más de 7 años desarrollando y operando sistemas en producción.',
		status: 'Disponible para nuevos proyectos',
		work: 'Trabajo reciente:',
		cert: 'AWS Certified Solutions Architect – Professional',
		certVerify: 'Verificar',
	},
	situations: {
		label: 'A quién ayudo',
		title: '¿Cuál es tu caso?',
		items: [
			{
				who: '“Hice una app con IA”',
				text: 'La pongo en línea, la protejo y la mantengo funcionando.',
				action: 'Hablemos de tu app por WhatsApp',
				message: 'Hola Alfredo, hice una app con IA y me gustaría que me ayudaras a ponerla en línea.',
			},
			{
				who: '“Tengo un negocio”',
				text: 'Hago tu sitio web, configuro tu correo y tus herramientas del día a día, o desarrollo software a tu medida.',
				action: 'Hablemos de tu negocio por WhatsApp',
				message: 'Hola Alfredo, tengo un negocio y me gustaría que me ayudaras con mi sitio web, herramientas digitales o software.',
			},
			{
				who: '“Lidero un equipo técnico”',
				text: 'Construyo y mejoro tu infraestructura en AWS, y reduzco su costo.',
				action: 'Hablemos de tu infraestructura por WhatsApp',
				message: 'Hola Alfredo, lidero un equipo técnico y me gustaría platicar sobre nuestra infraestructura en AWS.',
			},
		],
	},
	ai: {
		label: '¿Hecho con IA?',
		title: 'La IA te dio una app que funciona. Mantenerla funcionando es otro trabajo.',
		body: 'Con herramientas de IA, construir es rápido. Poner tu app frente a clientes reales, de forma confiable, segura y sin costos sorpresa, sigue requiriendo experiencia. De esa parte me encargo yo, y te la explico sin tecnicismos.',
		pains: [
			'Funciona en mi computadora, pero no sé cómo ponerla en línea.',
			'Ya está en línea, pero es lenta, se cae o me da miedo cambiar algo.',
			'No sé si los datos de mis usuarios están protegidos.',
			'La factura del hosting no deja de subir y no sé por qué.',
		],
		reply: 'Te ayudo con todo eso. Cuéntame más.',
		examples: 'Mensajes de ejemplo',
		me: 'Yo:',
	},
	services: {
		label: 'Qué hago',
		tools: 'Para equipos técnicos: las principales herramientas con las que trabajo.',
		groups: { infrastructure: 'Infraestructura y despliegue', code: 'Código' },
		items: [
			{
				title: 'Publicación y mantenimiento de apps hechas con IA',
				text: 'Llevo tu app de prototipo a un entorno estable y monitoreado, y la mantengo funcionando bien mientras crece.',
			},
			{
				title: 'Sitios web para negocios locales',
				text: 'Un sitio sencillo o una página para mostrar tus productos, con un menú para que tus clientes pidan por WhatsApp.',
			},
			{
				title: 'Herramientas digitales para tu negocio',
				text: 'Correo profesional con tu propio dominio, chat de equipo como Slack, documentos compartidos y las herramientas del día a día que mantienen a tu equipo organizado.',
			},
			{
				title: 'Desarrollo de software a la medida',
				text: 'Aplicaciones web, APIs y herramientas internas, de frontend a backend, fáciles de mantener.',
			},
			{
				title: 'Infraestructura cloud en AWS',
				text: 'Servidores y bases de datos seguros, actualizaciones automatizadas, y monitoreo y respaldos por si algo falla. Todo queda documentado.',
			},
			{
				title: 'Optimización de costos',
				text: 'Reviso a dónde se va tu dinero en la nube y recorto lo que tu app no necesita.',
			},
		],
	},
	experience: {
		title: 'Con quién vas a trabajar',
		body: 'Soy Alfredo Medina. Antes de dedicarme a cloud y DevOps trabajé sobre todo como desarrollador full stack, así que conozco tanto la app como la infraestructura que la sostiene. Estos son algunos de mis trabajos recientes.',
		items: [
			{
				name: 'Mozilla Foundation',
				url: 'https://www.mozillafoundation.org/',
				role: 'Ingeniero DevOps, a través de STX Next',
				text: 'Opero la infraestructura de mozillafoundation.org y la mantengo rápida durante campañas de mucho tráfico. También lidero DevOps en la reconstrucción completa del sitio.',
			},
			{
				name: 'Grupo Ángeles Servicios de Salud',
				url: '',
				role: 'Ingeniero DevOps',
				text: 'Diseñé la versión SaaS de una plataforma clínica interna en AWS, con una cuenta de AWS separada para cada organización, de modo que sus datos estén aislados.',
			},
			{
				name: 'STX Next',
				url: '',
				role: 'Ingeniero cloud y arquitecto de soluciones en una empresa de desarrollo de software',
				text: 'Diseño, despliego y mantengo soluciones en AWS para los equipos de sus clientes, cuidando la seguridad, el costo y el rendimiento.',
			},
		],
	},
	process: {
		label: 'Cómo funciona',
		step: 'Paso',
		items: [
			{ title: 'Un mensaje rápido', text: 'Escríbeme por WhatsApp. Cuéntame qué tienes y a dónde quieres llegar. Sin tecnicismos.' },
			{ title: 'Un plan claro', text: 'Alcance definido y una cotización honesta y gratuita, para que sepas qué estás pagando.' },
			{ title: 'Hecho y entregado', text: 'Hago el trabajo y te lo entrego con todo por escrito.' },
		],
	},
	ownership: {
		label: 'Lo que es tuyo',
		title: 'Todo es tuyo.',
		body: 'Las cuentas, el código y la documentación son tuyos. El soporte posterior es opcional.',
	},
	questions: {
		label: 'Preguntas',
		title: 'Antes de escribirme',
		items: [
			{ q: '¿Cómo cobras?', a: 'Depende del trabajo: precio fijo, por hora o mensual. La cotización es gratis, y sabrás cuál aplica antes de empezar.' },
			{ q: '¿Cuánto tardas?', a: 'Un trabajo pequeño suele tomar alrededor de una semana: una página para mostrar tus productos, correo con tu propio dominio o un sitio sencillo con un menú para que tus clientes pidan por WhatsApp. Los trabajos más grandes dependen del alcance.' },
			{ q: '¿Puedes hacerte cargo de una app que ya está en línea?', a: 'Sí, sin importar dónde esté alojada.' },
		],
	},
	contact: {
		label: 'Contacto',
		title: 'Cuéntame qué necesitas.',
		body: 'Negocio pequeño o equipo grande, prototipo inicial o app que ya está en línea.',
	},
};

const ui: Record<Lang, Dict> = { en, es };

/** Resolve the page language from Astro.currentLocale. */
export const getLang = (locale: string | undefined): Lang => (locale && locale in languages ? (locale as Lang) : defaultLang);

/** Copy in a specific language (e.g. a prompt written in the visitor's language). */
export const getDict = (lang: Lang) => ui[lang];

/** Copy for the current page: `const t = useTranslations(Astro.currentLocale)`. */
export const useTranslations = (locale: string | undefined) => ui[getLang(locale)];
