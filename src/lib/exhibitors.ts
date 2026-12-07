import { m } from './paraglide/messages';

export interface Exhibitor {
	name: string;
	about?: () => string;
	logo: string;
	slug: string;
	href: string;
	priority?: boolean;
	has_contacttalks?: boolean;
}

export const exhibitors: Exhibitor[] = [
	{
		name: 'Axis',
		about: m.axis_desc,
		logo: '/exhibitors/axis.png',
		slug: 'axis',
		href: 'https://www.axis.com',
		priority: true
	},
	{
		name: 'Ericsson',
		about: m.ericsson_desc,
		logo: '/exhibitors/ericsson.png',
		slug: 'ericsson',
		href: 'https://www.ericsson.com',
		priority: true,
		has_contacttalks: true
	},
	{
		name: 'D-fine',
		about: m.dfine_desc,
		logo: '/exhibitors/dfine.png',
		slug: 'dfine',
		href: 'https://www.d-fine.com',
		priority: true,
		has_contacttalks: false
	},
	{
		name: 'Weir',
		logo: '/exhibitors/weir.svg',
		slug: 'weir',
		href: 'https://www.global.weir',
		priority: true
	},
	{
		name: 'Acconeer',
		logo: '/exhibitors/acconeer.png',
		slug: 'acconeer',
		href: 'https://www.acconeer.com',
		priority: true,
		has_contacttalks: true
	},
	{
		name: 'Triathlon Group',
		logo: '/exhibitors/triathlon.svg',
		slug: 'triathlon',
		href: 'https://www.triathlon.se',
		priority: true,
		has_contacttalks: true
	}
];
