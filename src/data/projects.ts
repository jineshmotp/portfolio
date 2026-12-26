import { at } from './site.ts'
import type { Kind, Shot } from '../types.ts'

interface Entry {
  slug: string
  name: string
  label?: string // shorter name under the icon
  icon?: string // file in img/icons, when it differs from the slug
  shot?: string
  kind: Kind
  group: string
  color: string
  tint: string
  featured?: boolean
  hidden?: boolean
  phone?: boolean // a website whose screens are phone screens
  line: string
  about: string
  client?: string
  status?: string
  stack: string[]
  did: string[]
  shots: Shot[]
}
export interface Project extends Entry { icon: string; phone: boolean }

// Facts come from the resume first (public/Jinesh-M-Resume.pdf). The old HTML
// site fills in what the resume does not say: clients, dates, extra features.
// To hide a project everywhere (lists, counts, pages), add `hidden: true` to it.
// s(file, [w, h], [w, h]) lists screens name-1, name-2 with their real sizes.
const s = (name: string, ...sizes: [w: number, h: number][]): Shot[] => sizes.map(([w, h], i) => ({ src: at(`img/screens/${name}-${i + 1}.webp`), w, h }))

const all: Entry[] = [
  {
    slug: 'fitzpa', name: 'Fitzpa', kind: 'app', group: 'Fitness', color: '#3a2fa0', tint: '#e4e1fb', featured: true,
    line: 'Find a gym near you and book it your way.',
    about: 'A fitness booking app. People search gyms by location, choose a daily, weekly, monthly or yearly plan, and get a digital pass at once.',
    stack: ['React Native CLI', 'TypeScript', 'Python'],
    did: [
      'Developed the Android and iOS apps with a responsive UI.',
      'Implemented the API flows and contributed ideas for new features.',
      'Found places where AI could help the platform.',
      'Guided the team on app flow and corrected problems in it.',
      'Managed the production and development branches, deployments and UX refinements.'
    ],
    shots: []
  },
  {
    slug: 'hrty', name: 'Hrty', icon: 'hrty.svg', kind: 'app', group: 'Booking', color: '#101828', tint: '#e2e8f3', featured: true,
    line: 'Book restaurants, hotels, leisure and fitness in Dubai and London.',
    about: 'People discover and reserve services, post video reviews as reels, and share their experiences with others.',
    stack: ['React Native CLI', 'TypeScript', 'Django', 'PostgreSQL', 'AWS', 'React'],
    did: [
      'Built the UI and flows of the Android and iOS apps.',
      'Connected the back-end APIs.',
      'Ran the AWS servers, including EC2, RDS and S3: deployments and fixing server problems.',
      'Added push notifications, and messaging through Msg91.',
      'Built the admin panel for managing services and users.',
      'Managed code merging, branches and app store releases.'
    ],
    shots: []
  },
  {
    slug: 'nearluk', name: 'NearLuk', kind: 'app', group: 'Property', color: '#0b6e63', tint: '#d5f1ec', featured: true,
    line: 'A property portal for buyers, sellers and renters.',
    about: 'People search for homes, manage their own listings, and talk to agents and builders inside the app.',
    client: 'Unic Sol India Pvt Ltd', status: 'Phase 1 completed in August 2024',
    stack: ['React Native CLI', 'TypeScript', 'Redux', 'Firebase'],
    did: [
      'Built property listing, the main module: adding and editing properties with location, images, videos and documents, from design to API calls.',
      'Built the property details screen with gallery, slider, Google Maps and price worked out per square foot.',
      'Set up real-time Firebase chat between users, agents and builders.',
      'Integrated Google Maps with automatic location detection and markers.',
      'Improved and corrected the UX from user feedback.',
      'Looked after the development and production branches, merged the team’s work and prepared test builds.',
      'Published and updated the app on the Play Store and App Store.'
    ],
    shots: s('nearluk', [286, 600], [286, 600], [285, 600], [285, 600], [286, 600])
  },
  {
    slug: 'quezone', name: 'Quezone', kind: 'app', group: 'Everyday', color: '#a3131c', tint: '#fff0c9', featured: true,
    line: 'Join the queue from home and turn up when it is your turn.',
    about: 'People join a queue or book an appointment from their phone, even outside business hours. They can take a place the night before, or join from work and go at lunch break.',
    client: 'Quezone, at Bagmo Pvt Ltd', status: 'Worked on from June to December 2020',
    stack: ['React Native Expo', 'JavaScript', 'Redux'],
    did: [
      'Led the design and development of the app.',
      'Documented each module and handed it to the QA team through Jira.',
      'Tracked the progress of each module for the sprint meetings.',
      'Released to Android and iOS every week with the testing team.',
      'Published and updated the app on the Play Store and App Store.'
    ],
    shots: s('quezone', [358, 800], [380, 800])
  },
  {
    slug: 'jems-opticals-app', label: 'Jems', name: 'JemsOptical', icon: 'jems-app', kind: 'app', group: 'Optical', color: '#123f8c', tint: '#dbe6fa', featured: true,
    line: 'Suggests spectacle frames that suit your face.',
    about: 'An AI app for optical shops. It reads the shape of the face and the distance between the pupils, then recommends frames in real time.',
    client: 'JemsOptical, Palakkad', status: 'AI models trained and built into the app',
    stack: ['React Native CLI', 'TypeScript', 'Python', 'TensorFlow', 'Machine learning'],
    did: [
      'Trained the AI models in Python on a Kaggle dataset.',
      'Converted the model to TensorFlow so the app could use it.',
      'Led the design and development of the app.',
      'Put frame recommendation and pupillary distance measurement inside the app.'
    ],
    shots: s('jems-app', [358, 800], [358, 800])
  },
  {
    slug: 'shasonline', name: 'ShashOnline', shot: 'shas', kind: 'app', group: 'Property', color: '#b3121a', tint: '#ffe0e0', featured: true,
    line: 'Buying and selling property through local dealers.',
    about: 'An Android app for the ShashOnline property business in Palakkad, with listings, a wishlist and chat with agents and owners.',
    client: 'ShashOnline, Palakkad', status: 'Completed in February 2024',
    stack: ['React Native CLI', 'TypeScript', 'WebView'],
    did: [
      'Turned the existing mobile website into a working app.',
      'Used a WebView to bring the web content into the app.',
      'Handled updates and releases on the Google Play Store.'
    ],
    shots: s('shas', [466, 800], [470, 800], [470, 800], [442, 800], [441, 800])
  },
  {
    slug: 'payrup', name: 'Payrup', kind: 'app', group: 'Everyday', color: '#26217f', tint: '#e2e0fb', featured: true,
    line: 'Recharges, bills and tickets in one place.',
    about: 'A prototype for prepaid and postpaid recharges, and for DTH, landline, gas, insurance, electricity and water bills. It also books theme park and bus tickets.',
    client: 'BBPS Pvt', status: 'Prototype completed',
    stack: ['Ionic 1', 'AngularJS', 'JavaScript', 'PHP', 'MongoDB'],
    did: [
      'Designed and built the app prototype.',
      'Connected bill payments through BBPS.',
      'Connected the Cyberplat API for theme park tickets and the RedBus API for bus tickets.',
      'Wrote the back end in PHP and MongoDB.'
    ],
    shots: s('payrup', [441, 800], [444, 800], [444, 800], [444, 800], [443, 800])
  },
  {
    slug: 'jems-opticals-web', name: 'JemsOptical website', label: 'Jems website', icon: 'jems-web', kind: 'web', group: 'Optical', color: '#123f8c', tint: '#dbe6fa',
    line: 'An optical shop’s website with a virtual frame picker.',
    about: 'A responsive site that shows the shop’s services, frames, location and contact details. A picker detects the face shape and suggests frames.',
    client: 'JemsOptical, Palakkad', status: 'Completed in September 2023',
    stack: ['React', 'JavaScript', 'HTML and CSS', 'Python', 'TensorFlow'],
    did: [
      'Led the design and development of the website.',
      'Added the AI frame picker based on face shape.',
      'Added a map that shows the shop’s location.',
      'Set up the Google Business account and ran the social media promotion and digital marketing.'
    ],
    shots: s('jems-web', [1100, 505], [1100, 380], [1100, 518], [1100, 453])
  },
  {
    slug: 'team-motivation-app', label: 'Motivation', name: 'Teammotivation', icon: 'team-app', kind: 'app', group: 'Exams', color: '#a5122a', tint: '#ffe1e4',
    line: 'Online tests for the JEE, NEET and KEAM exams.',
    about: 'Students practise with topic tests, subject tests and grand tests on Android and iPhone.',
    client: 'Neo Teammotivation', status: 'Completed in September 2018',
    stack: ['Ionic 1', 'AngularJS', 'JavaScript', 'PHP', 'MySQL'],
    did: ['Designed and built the hybrid app.', 'Published it on the Play Store and App Store.', 'Handled the back-end data, fixed errors and released regular updates.'],
    shots: s('team-app', [213, 428], [213, 428], [211, 426], [213, 426])
  },
  {
    slug: 'team-motivation-web', label: 'Motiv. web', name: 'Teammotivation web', icon: 'team-web', kind: 'web', group: 'Exams', color: '#0a2a5e', tint: '#dfe7f7',
    line: 'The website for the same JEE, NEET and KEAM tests.',
    about: 'Students in four locations take topic tests, subject tests and grand tests in the browser. An admin panel holds the question bank.',
    client: 'Neo Teammotivation', status: 'Completed in June 2018',
    stack: ['PHP 5', 'MySQL', 'JavaScript', 'HTML and CSS'],
    did: ['Built the test website and its back end in PHP and MySQL.', 'Built the admin panel, where questions are filed by subject and chapter and reused across tests.'],
    shots: s('team-web', [1100, 520])
  },
  {
    slug: 'new-cristal-app', name: 'New Cristal', icon: 'cristal-app', kind: 'app', group: 'Exams', color: '#2b3480', tint: '#dfe3fb',
    line: 'JEE, NEET and KEAM practice on the phone.',
    about: 'Published as AQMEN. Students get a bank of 10,000 multiple choice questions with solutions, arranged in over 3,000 topic, subject and grand tests.',
    client: 'New Cristal Academy, Palakkad', status: 'Completed in August 2019',
    stack: ['Ionic 1', 'AngularJS', 'PHP 5'],
    did: ['Built the hybrid app for Android and iOS.', 'Connected it to the academy’s question bank.'],
    shots: s('cristal-app', [235, 424], [235, 424], [235, 424])
  },
  {
    slug: 'new-cristal-web', label: 'Cristal web', name: 'New Cristal web', icon: 'cristal-web', kind: 'web', group: 'Exams', color: '#12645a', tint: '#d6f3ec',
    line: 'JEE, NEET and KEAM practice in the browser.',
    about: 'The web version of the tests, with the same 10,000 questions and solutions. The academy adds questions by subject and chapter and uses them again in different tests.',
    client: 'New Cristal Academy, Palakkad', status: 'Completed in August 2018',
    stack: ['PHP 5', 'JavaScript', 'HTML and CSS'],
    did: ['Built the test website.', 'Built the admin panel for the question bank.'],
    shots: s('cristal-web', [954, 658], [1100, 467])
  },
  {
    slug: 'victors-ias-app', name: 'Victor’s IAS', icon: 'victors-app', kind: 'app', group: 'Exams', color: '#5a2170', tint: '#f0e2f6',
    line: 'Mock tests for the civil service exam.',
    about: 'Published as Aspirometer. Students take timed mock tests, mark questions for review and see their result at the end.',
    client: 'Victors IAS Academy, Palakkad', status: 'Completed in June 2019',
    stack: ['Ionic 1', 'AngularJS', 'PHP 5'],
    did: ['Built the Android app with topic, subject and grand tests.'],
    shots: s('victors-app', [229, 409], [229, 409], [229, 409], [225, 404])
  },
  {
    slug: 'victors-ias-web', label: 'Victor’s web', name: 'Victor’s IAS web', icon: 'victors-web', kind: 'web', group: 'Exams', color: '#1d2b54', tint: '#dfe5f5',
    line: 'Civil service practice tests in the browser.',
    about: 'Multiple choice questions with solutions, as topic, subject and grand tests. The academy adds questions by chapter and uses them again in different tests.',
    client: 'Victors IAS Academy, Palakkad', status: 'Completed in June 2019',
    stack: ['PHP 5', 'JavaScript', 'HTML and CSS'],
    did: ['Built the test website.', 'Built the admin panel for the question bank.'],
    shots: s('victors-web', [916, 628], [1100, 473])
  },
  {
    slug: 'pravega', name: 'Pravega', kind: 'web', group: 'Exams', color: '#0b5a80', tint: '#d9eefa',
    line: 'Practice for Delhi Police, railway and SSC exams.',
    about: 'A test website made for phone screens, for the Delhi Police, RRB Group D, IB, SSC JE, SSC CGL and CHSL exams. New students can try one test from a shared link before they join.',
    client: 'Pravega Education, Palakkad', status: 'Completed in July 2019',
    stack: ['PHP 5', 'JavaScript', 'HTML and CSS'],
    did: ['Built online quizzes, mock tests and course tests.', 'Built the admin panel for the question bank.'],
    phone: true, shots: s('pravega', [458, 800], [418, 800], [352, 800])
  },
  {
    slug: 'trueline', label: 'Trueline', name: 'Trueline School', icon: 'trueline', kind: 'web', group: 'Exams', color: '#2a3f78', tint: '#e0e7fa',
    line: 'Online tests for primary school children.',
    about: 'Pupils sign in with their admission number and take tests set by the school.',
    client: 'Trueline Public School, Palakkad', status: 'Completed in April 2019',
    stack: ['PHP 5', 'JavaScript', 'HTML and CSS'],
    did: ['Built the test website.', 'Built the admin panel for the question bank.'],
    shots: s('trueline', [916, 627])
  },
  {
    slug: 'job-prober', name: 'Job Prober', icon: 'jobprober', shot: 'jobprober', kind: 'app', group: 'Everyday', color: '#075f86', tint: '#d6f0fb',
    line: 'Search for a job and apply from the phone.',
    about: 'Job seekers make a profile with their qualifications, search for openings and apply in the app.',
    client: 'Job Prob', status: 'Completed in June 2017',
    stack: ['Ionic 1', 'AngularJS', 'PHP 5'],
    did: ['Built the Android app.'],
    shots: s('jobprober', [380, 800], [379, 800], [380, 800])
  },
  {
    slug: 'radio-rain', name: 'Radio Rain', shot: 'radio', kind: 'app', group: 'Everyday', color: '#4b12a8', tint: '#eadffc',
    line: 'Songs, talk shows and news, by country.',
    about: 'Listeners choose their country and hear its songs, chat shows, debates and news.',
    client: 'Radio Rain, UAE', status: 'Completed in June 2019',
    stack: ['Ionic 1', 'AngularJS', 'PHP 5'],
    did: ['Built the app.'],
    shots: s('radio', [384, 800], [383, 800], [383, 800])
  }
]

export const projects: Project[] = all.filter(p => !p.hidden).map(p => ({ ...p, icon: at(`img/icons/${p.icon && /\./.test(p.icon) ? p.icon : `${p.icon || p.slug}.webp`}`), phone: p.phone || p.kind === 'app' }))

export const bySlug: Partial<Record<string, Project>> = Object.fromEntries(projects.map(p => [p.slug, p]))
export const featured = projects.filter(p => p.featured)
