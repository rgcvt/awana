import type { Schedule } from '@/@types/global';

const schedule: Schedule = {
	date: '2026-12-11',
	out: [
		'Ethan Walters',
		'Emma Walters',
		'CJ North',
		'Levi Wetherald',
		'Chris Butler',
		'Chip Crawford',
		'Karly Crawford',
		'Gabrielle Stoughton',
		'Amelia Munger',
		'Heather Fick',
	],
	schedule: [
		{
			time: '5:35 pm',
			events: [
				{
					title: 'Setup',
					location: 'Worship Center',
					inCharge: ['Andrew Hale'],
					roles: {
						'Setup - Before Store': ['Andrew Hale', 'Chelsea Hale'],
						'Cubbies Setup - Before Club': ['David Lugo', 'Naomi Lugo'],
						Nursery: ['Karen Johnson'],
					},
				},
			],
		},
		{
			time: '5:50 pm',
			events: [
				{
					title: 'Check-In',
					location: 'Foyer',
					description: 'Parents check their kids in at a table outside the Worship Center.',
					inCharge: ['Chelsea Hale'],
					roles: {
						'Check-In (Store Night)': ['Chelsea Hale', 'Sara Fox'],
						Director: ['Andrew Hale'],
						'Store Facilitator': ['Niki McClymonds'],
					},
				},
				{
					title: 'Music',
					location: 'Worship Center',
					description:
						'This is a loosely structured time that allows kids to jump in and participate as they arrive from Check-In or Fast Track. ',
					inCharge: ['Andrew Hale'],
					roles: {
						'Music Leader - Sparks + T&T': ['Andrew Hale'],
						AV: ['Josh Larson'],
						'Music Helper': [
							'Baxter Williamson',
							'Jimmy Williamson',
							'Sonia Williamson',
							'Cailey Appenzeller',
							'Rocco Williamson',
							'Tyler Quinn',
							'Hayden Stanislas',
							'Julia Larson',
							'Caleb Munger',
							'Ethan Stoughton',
							'Gavin Stoughton',
							'Brad Parker',
							'Cheryl Zeigler',
						],
					},
				},
				{
					title: 'T&T Fast Track',
					description: 'Fast Track is the time when kids recite scriptures they have memorized.',
					location: 'Foundations Room',
					inCharge: ['Keith McClymonds'],
					roles: {
						'Fast Track': ['Keith McClymonds', 'Nick Smith', 'Josh Porter', 'Simon Parker', 'Grace Boardman', 'Lexi Boardman'],
					},
				},
				{
					title: 'Cubbies - Check-In',
					location: "Children's Sunday School Rooms",
					inCharge: ['David Lugo', 'Naomi Lugo'],
					roles: {
						'Cubbies Game Leader': ['Naomi Lugo'],
						'Cubbies Check-in': ['David Lugo'],
						'Cubbies Helper': ['Jared Fullerton', 'Lydia Johnson', 'Kenzie McClymonds', 'Isaiah Parker'],
					},
				},
				{
					title: 'Nursery',
					location: 'Nursery',
					inCharge: ['Karen Johnson'],
					roles: {
						Nursery: ['Karen Johnson'],
					},
				},
			],
		},
		{
			time: '6:10 pm',
			events: [
				{
					title: 'Game Time',
					location: 'Worship Center',
					description:
						'Game time is purposeful. We teach teamwork, sportsmanship, learning and following rules, and healthy competitiveness.',
					inCharge: ['Andrew Hale'],
					roles: {
						'Game Director': ['Andrew Hale'],
						'Team Helper': [
							'Keith McClymonds',
							'Simon Parker',
							'Rocco Williamson',
							'Tyler Quinn',
							'Ethan Stoughton',
							'Brad Parker',
							'Cailey Appenzeller',
							'Sonia Williamson',
							'Lexi Boardman',
							'Grace Boardman',
							'Julia Larson',
							'Caleb Munger',
							'Gavin Stoughton',
							'Cheryl Zeigler',
						],
						'Team Captain': [
							'Josh Larson',
							'Nick Smith',
							'Jimmy Williamson',
							'Niki McClymonds',
							'Josh Porter',
							'Hayden Stanislas',
						],
						'Game Helper': [],
						'Score Keeper': ['Baxter Williamson'],
					},
				},
				{
					title: 'Admin',
					location: 'Foyer',
					description: 'Track progress for T&T kids who completed sections.',
					inCharge: ['Chelsea Hale'],
					roles: {
						'Progress Tracking': ['Chelsea Hale', 'Sara Fox'],
					},
				},
				{
					title: 'Cubbies - Music',
					location: "Children's Sunday School Rooms",
					inCharge: ['David Lugo', 'Naomi Lugo'],
					roles: {
						'Music Leader - Cubbies': ['Naomi Lugo'],
						'Cubbies Director': ['David Lugo'],
						'Cubbies Music Helper': ['Jared Fullerton', 'Lydia Johnson', 'Kenzie McClymonds', 'Isaiah Parker'],
					},
				},
				{
					title: 'Nursery',
					location: 'Nursery',
					inCharge: ['Karen Johnson'],
					roles: { Nursery: ['Karen Johnson'] },
				},
			],
		},
		{
			time: '6:35 pm',
			events: [
				{
					title: 'Sparks Store',
					location: 'Foundations Room',
					inCharge: ['Keith McClymonds'],
					roles: {
						Director: ['Keith McClymonds'],
						'Store Facilitator': ['Niki McClymonds'],
						'Store Clerk': ['Cailey Appenzeller', 'Julia Larson', 'Lexi Boardman', 'Ethan Stoughton', 'Cheryl Zeigler'],
						'Store Helper': ['Jimmy Williamson', 'Sonia Williamson', 'Simon Parker', 'Rocco Williamson', 'Grace Boardman'],
						'Filler Games Leader': ['Andrew Hale'],
						'Filler Games Helper': ['Baxter Williamson', 'Nick Smith', 'Josh Larson', 'Caleb Munger', 'Gavin Stoughton'],
					},
				},
				{
					title: 'T&T Lesson',
					location: "Cheryl's Office",
					inCharge: ['Brad Parker'],
					roles: {
						Teacher: ['Brad Parker'],
						'Lesson Helper': ['Josh Porter', 'Tyler Quinn', 'Hayden Stanislas'],
					},
				},
				{
					title: 'Admin',
					location: 'Foyer',
					inCharge: ['Chelsea Hale'],
					roles: {
						'Progress Tracking': ['Chelsea Hale', 'Sara Fox'],
					},
				},
				{
					title: 'Cubbies - Lesson',
					location: "Children's Sunday School Rooms",
					inCharge: ['David Lugo', 'Naomi Lugo'],
					roles: {
						'Cubbies Teacher': ['David Lugo'],
						'Cubbies Puppeteer': ['Naomi Lugo', 'Kenzie McClymonds'],
						'Cubbies Lesson Helper': ['Jared Fullerton', 'Lydia Johnson', 'Isaiah Parker'],
					},
				},
				{
					title: 'Nursery',
					location: 'Nursery',
					inCharge: ['Karen Johnson'],
					roles: { Nursery: ['Karen Johnson'] },
				},
			],
		},
		{
			time: '7:00 pm',
			events: [
				{
					title: 'T&T Store',
					location: 'Foundations Room',
					inCharge: ['Keith McClymonds'],
					roles: {
						Director: ['Keith McClymonds'],
						'Store Facilitator': ['Niki McClymonds'],
						'Store Clerk': ['Cailey Appenzeller', 'Julia Larson', 'Lexi Boardman', 'Ethan Stoughton', 'Cheryl Zeigler'],
						'Store Helper': ['Josh Porter', 'Tyler Quinn', 'Hayden Stanislas'],
						'Filler Games Leader': ['Andrew Hale'],
						'Filler Games Helper': ['Baxter Williamson', 'Nick Smith', 'Josh Larson', 'Caleb Munger', 'Gavin Stoughton'],
					},
				},
				{
					title: 'Sparks Lesson',
					location: "Cheryl's Office",
					inCharge: ['Brad Parker'],
					roles: {
						Teacher: ['Brad Parker'],
						'Lesson Helper': [
							'Sonia Williamson',
							'Jimmy Williamson',
							'Simon Parker',
							'Rocco Williamson',
							'Grace Boardman',
						],
					},
				},
				{
					title: 'Admin',
					location: 'Foyer',
					inCharge: ['Chelsea Hale'],
					roles: {
						'Progress Tracking': ['Chelsea Hale', 'Sara Fox'],
					},
				},
				{
					title: 'Cubbies - Craft and Snack',
					location: "Children's Sunday School Rooms",
					inCharge: ['David Lugo', 'Naomi Lugo'],
					roles: {
						'Cubbies Director': ['David Lugo'],
						'Cubbies Snack and Craft Helper': [
							'Naomi Lugo',
							'Jared Fullerton',
							'Lydia Johnson',
							'Kenzie McClymonds',
							'Isaiah Parker',
						],
					},
				},

				{
					title: 'Nursery',
					location: 'Nursery',
					inCharge: ['Karen Johnson'],
					roles: { Nursery: ['Karen Johnson'] },
				},
			],
		},
		{
			time: '7:25 pm',
			events: [
				{
					title: 'Closing Assembly',
					location: 'Worship Center',
					inCharge: ['Andrew Hale'],
					roles: {
						'Check-Out': ['Chelsea Hale', 'Sara Fox'],
						Director: ['Andrew Hale'],
						'Leader - Closing Assembly': [
							'Julia Larson',
							'Niki McClymonds',
							'Keith McClymonds',
							'Sonia Williamson',
							'Jimmy Williamson',
							'Cailey Appenzeller',
							'Simon Parker',
							'Rocco Williamson',
							'Grace Boardman',
							'Brad Parker',
							'Cheryl Zeigler',
						],
					},
				},
				{
					title: 'Setup - During Club',
					location: 'Worship Center',
					inCharge: ['Josh Larson'],
					roles: {
						'Setup - During Club': [
							'Josh Larson',
							'Josh Porter',
							'Tyler Quinn',
							'Hayden Stanislas',
							'Caleb Munger',
							'Ethan Stoughton',
							'Gavin Stoughton',
						],
					},
				},
				{
					title: 'Setup - After Club',
					location: 'Worship Center',
					inCharge: ['Nick Smith'],
					roles: {
						'Setup - After Club': ['Nick Smith', 'Baxter Williamson'],
					},
				},
				{
					title: 'Cubbies - Clean Up',
					location: "Children's Sunday School Rooms",
					inCharge: ['David Lugo', 'Naomi Lugo'],
					roles: {
						'Cubbies Setup - After Club': [
							'David Lugo',
							'Naomi Lugo',
							'Jared Fullerton',
							'Lydia Johnson',
							'Kenzie McClymonds',
							'Isaiah Parker',
						],
					},
				},
				{
					title: 'Nursery',
					location: 'Nursery',
					inCharge: ['Karen Johnson'],
					roles: { Nursery: ['Karen Johnson', 'Lexi Boardman'] },
				},
			],
		},
	],
};
export default schedule;
