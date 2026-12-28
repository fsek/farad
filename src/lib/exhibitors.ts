import { m } from './paraglide/messages';

export interface Exhibitor {
	name: string;
	about?: () => string;
	logo: string;
	logo_dark?: string;
	slug: string;
	href: string;
	priority?: boolean;
	has_contacttalks?: boolean;
}

export const exhibitors: Exhibitor[] = [
	{
		name: 'Axis',
		logo: '/exhibitors/axis.png',
		logo_dark: '/exhibitors/axis_dark.svg',
		slug: 'axis',
		href: 'https://www.axis.com',
		priority: true
	},
	{
		name: 'Ericsson',
		logo: '/exhibitors/ericssonLightmode.svg',
		logo_dark: '/exhibitors/ericssonDarkmode.svg',
		slug: 'ericsson',
		href: 'https://www.ericsson.com',
		priority: true,
		has_contacttalks: true,
		about: m.ericsson_desc
	},
	{
		name: 'D-fine',
		logo: '/exhibitors/dfine.png',
		slug: 'dfine',
		href: 'https://www.d-fine.com',
		priority: false,
		has_contacttalks: false
	},
	{
		name: 'Weir',
		logo: '/exhibitors/weir.svg',
		slug: 'weir',
		href: 'https://www.global.weir',
		priority: false
	},
	{
		name: 'Acconeer',
		logo: '/exhibitors/acconeer.png',
		logo_dark: '/exhibitors/acconeer_dark.png',
		slug: 'acconeer',
		href: 'https://www.acconeer.com',
		priority: false,
		has_contacttalks: true
	},
	{
		name: 'Triathlon Group',
		logo: '/exhibitors/triathlon.svg',
		slug: 'triathlon',
		href: 'https://www.triathlon.se',
		priority: true,
		has_contacttalks: true
	},
	{
		name: 'Sveriges Ingenjörer',
		logo: '/exhibitors/SI.png',
		slug: 'sveriges-ingenjorer',
		href: 'https://www.sverigesingenjorer.se'
	},
	{
		name: 'If',
		logo: '/exhibitors/if.svg',
		slug: 'if',
		href: 'https://www.if.se',
		priority: true,
		about: m.if_desc
	},
	{
		name: 'Sustainalink',
		logo: '/exhibitors/sustainalink.png',
		slug: 'sustainalink',
		href: 'https://www.sustainalink.se'
	},
	{
		name: 'Institutionen för reglerteknik',
		logo: '/exhibitors/regler.png',
		slug: 'reglerteknik',
		href: 'https://www.control.lth.se'
	},
	{
		name: 'LINC STEM',
		logo: '/exhibitors/linc.png',
		slug: 'linc-stem',
		href: 'https://www.linclund.com'
	},
	{
		name: 'Lund Formula Student',
		logo: '/exhibitors/fs.png',
		slug: 'lund-formula-student',
		href: 'https://www.lundformulastudent.se'
	},
	{
		name: 'Coherent',
		logo: '/exhibitors/coherent.svg',
		slug: 'coherent',
		href: 'https://www.coherent.com'
	}
];
