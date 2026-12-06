export type Role = {
	title: string;
	organization: string;
	period: string;
	location: string;
	points: string[];
};

export type SkillGroup = {
	area: string;
	items: string[];
};

export type Study = {
	subject: string;
	institution: string;
	period: string;
	note?: string;
};

export const name = 'Mayer Starkman';
export const headline = 'Head of Engineering · CTO';
export const location = 'Tel Aviv, Israel';

export const links = [
	{ label: 'github', href: 'https://github.com/mayerstrk' },
	{ label: 'linkedin', href: 'https://www.linkedin.com/in/mayer-starkman' }
];

export const summary = [
	'I use software to solve operational problems. At Masterschool I built an agent harness that staff use to run the business: they change curriculum, training content and CRM records through one agent. The growth platform built on it replaced the previous system in two months and took around $240,000 a year out of tooling cost.',
	'At webeet I built client MVPs that several clients raised pre-seed and seed funding on. Two applications I built in the IDF are still in production. I have started two engineering departments from scratch, and spent a year as CTO at webeet.io. I stay hands-on as an engineer.'
];

export const roles: Role[] = [
	{
		title: 'Head of Labs',
		organization: 'Masterschool',
		period: 'Jan 2026 - Nov 2026',
		location: 'Tel Aviv, Israel',
		points: [
			'Started Labs, a new product engineering department. Hired three engineers and ran the team.',
			'Built an agent harness that staff use to operate the business. Curriculum, training content and CRM records are all changed through one agent, work that previously went through engineering or separate admin tools.',
			'Built the growth platform on it in two months, replacing Retool at $160,000 a year, Segment at around $80,000 a year, and several smaller third party tools.',
			'The platform owns the person to lead to student funnel: CRM ingestion and record enrichment, lead routing the growth team configures itself, first party event telemetry, and analytics, with Mixpanel as the marketing destination.',
			'Worked directly with the CEO and the VP Marketing on reducing tooling cost across the company.',
			'Built an AI tutor, and the document generation service on a hexagonal design with ports as traits and the domain separated from infrastructure.'
		]
	},
	{
		title: 'Chief Technology Officer',
		organization: 'webeet.io',
		period: 'Jan 2025 - Jan 2026',
		location: 'Tel Aviv, Israel · Hybrid',
		points: [
			'Responsible for R&D: software engineering, data science, DevOps and security.',
			'Built MVPs for clients. Several of them raised pre-seed and seed rounds on that work.',
			'Set up the DevOps and QA departments, and grew the data work into a data science function.',
			'Moved the company to DevSecOps practices and built a cyber range on AWS.',
			"Started the company's AI work and shipped RAG workflows in client products.",
			"Introduced Go microservices and ML infrastructure to the platform behind webeet's apprenticeship model."
		]
	},
	{
		title: 'Tech Lead, Backend',
		organization: 'webeet.io',
		period: 'Mar 2024 - Jan 2025',
		location: 'Amsterdam, Netherlands · Remote',
		points: [
			'Made the architecture decisions for new features and owned backend delivery.',
			'Set up CI/CD pipelines and test infrastructure, and introduced business invariants and BDD to the team.'
		]
	},
	{
		title: 'Founder',
		organization: 'Peco',
		period: '2024',
		location: 'Honduras · Remote',
		points: [
			'Started the company with two partners after military service. Grupo Ficohsa, a Honduran financial group, financed it.',
			'Wrote the business model and built the MVP: a marketplace with verified transactions and delivery, instead of meeting in person to pay cash.',
			'Rust (Actix) and Go on the backend. React/Remix, Svelte and HTMX on the front end, server rendered on Cloudflare Workers.'
		]
	},
	{
		title: 'Software Development Team Lead & Project Lead',
		organization: 'Israel Defense Forces',
		period: 'Apr 2021 - Mar 2024',
		location: 'Tel Aviv, Israel',
		points: [
			'Started a new software development department and built the team. Trained soldiers to work as developers.',
			'Built two data driven applications, web and mobile, end to end. Both are still in production.',
			'Moved manual processes to digital and put the resulting data in dashboards.',
			'Before that, led a 20 person IT team. Rebuilt the network across the building and over 400 workstations. The team went from 20 people to seven due to reduced workload.'
		]
	}
];

export const skills: SkillGroup[] = [
	{ area: 'Languages', items: ['TypeScript', 'Go', 'Rust', 'Python', 'SQL'] },
	{
		area: 'AI',
		items: [
			'agent harnesses',
			'RAG pipelines',
			'cloud agents',
			'LLM backed product systems',
			'MCP',
			'Claude Code',
			'pi'
		]
	},
	{
		area: 'Backend',
		items: [
			'NestJS',
			'Express',
			'Actix',
			'microservices',
			'REST',
			'OpenAPI',
			'PostgreSQL',
			'SQLite',
			'MongoDB'
		]
	},
	{
		area: 'Frontend',
		items: [
			'React',
			'Remix',
			'Svelte',
			'HTMX',
			'Tailwind',
			'server side rendering'
		]
	},
	{
		area: 'Data',
		items: [
			'Mixpanel',
			'Segment',
			'CRM integration',
			'telemetry pipelines',
			'analytics'
		]
	},
	{
		area: 'Infrastructure',
		items: [
			'AWS',
			'Docker',
			'Podman',
			'Kubernetes',
			'Terraform',
			'Ansible',
			'Lima',
			'NGINX',
			'Cloudflare Workers'
		]
	},
	{ area: 'Delivery', items: ['GitHub Actions', 'CI/CD', 'Git', 'Jujutsu'] },
	{
		area: 'Networking',
		items: [
			'routing and switching',
			'VLANs',
			'BGP',
			'OSPF',
			'IPsec',
			'network security'
		]
	},
	{
		area: 'Practice',
		items: [
			'hexagonal architecture',
			'DDD',
			'BDD',
			'business invariants',
			'DevSecOps',
			'errors as values'
		]
	}
];

export const education: Study[] = [
	{
		subject: 'Network Engineering',
		institution: 'ITQ, Ministry of Defense affiliated program',
		period: '2024',
		note: '700 hours of practical work: routing, switching, network security, and emulation with GNS3, containers and VMs.'
	},
	{
		subject: 'Full-Stack Software Engineering',
		institution: 'TripleTen (Yandex Practicum)',
		period: '2021 - 2022'
	},
	{
		subject: 'Mathematics and Physics',
		institution: 'Technion',
		period: '2019',
		note: 'Coursework.'
	}
];
