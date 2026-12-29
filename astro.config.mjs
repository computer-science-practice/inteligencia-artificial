// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'inteligencia-artificial',
	parts: [
		{ label: { es: 'Qué es la IA', en: 'What AI is' }, topics: [1] },
		{ label: { es: 'Buscar soluciones', en: 'Searching for solutions' }, topics: [2, 3, 4, 5, 6, 7, 8, 9, 10] },
		{ label: { es: 'Representar lo que se sabe', en: 'Representing knowledge' }, topics: [11, 12, 13, 14] },
		{ label: { es: 'Razonar con dudas', en: 'Reasoning under uncertainty' }, topics: [15, 16, 17] },
		{ label: { es: 'Aprender de los datos', en: 'Learning from data' }, topics: [18, 19, 20, 21, 22, 23] },
		{ label: { es: 'La IA hoy', en: 'AI today' }, topics: [24, 25] },
	],
	ai: true,
	calculator: true,
	name: { es: 'Inteligencia Artificial', en: 'Artificial Intelligence' },
	starlight: {
		customCss: [
			'./src/styles/inteligencia-artificial.css',
		],
	},
	description: {
		es: 'Buscar soluciones, representar lo que se sabe, razonar con dudas y aprender de los datos, con algoritmos paso a paso, proyectos en Python y ejercicios que se corrigen al momento.',
		en: 'Searching for solutions, representing knowledge, reasoning under uncertainty and learning from data, with step-by-step algorithms, Python projects and exercises that are checked instantly.',
	},
});
