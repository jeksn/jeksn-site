import { socialLinks } from './nav';

export const personSchema = {
	'@context': 'https://schema.org',
	'@type': 'Person',
	name: 'Johan Eriksson',
	url: 'https://jek.sn',
	email: 'johan@jek.sn',
	jobTitle: 'Developer',
	description: 'Independent developer in Stockholm building web services, desktop apps and developer tools.',
	address: {
		'@type': 'PostalAddress',
		addressLocality: 'Stockholm',
		addressCountry: 'Sweden'
	},
	alumniOf: [
		{ '@type': 'CollegeOrUniversity', name: 'Linköping Universitet' },
		{ '@type': 'CollegeOrUniversity', name: 'Örebro Universitet' }
	],
	sameAs: socialLinks.map((social) => social.url)
};

export const websiteSchema = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	name: 'jek.sn',
	url: 'https://jek.sn',
	description: 'Personal site of Johan Eriksson, independent developer in Stockholm.',
	inLanguage: 'en',
	author: { '@type': 'Person', name: 'Johan Eriksson', url: 'https://jek.sn' }
};
