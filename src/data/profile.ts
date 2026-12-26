import { bySlug } from './projects.ts'
import { site, at } from './site.ts'
import type { Link } from '../types.ts'

interface Job { title: string; at: string; url?: string; place: string; when: string; now?: boolean; text: string }

const first = 'Jinesh'
const last = 'Maniyanthottil'

const links: Link[] = [
  ['LinkedIn', 'https://www.linkedin.com/in/jinesh-panamanna-5b7911112/'],
  ['Instagram', 'https://www.instagram.com/jineshmotp/'],
  ['Facebook', 'https://www.facebook.com/profile.php?id=100002320965723']
]

export const profile = {
  first, last, name: `${first} ${last}`,
  site, // set in site.js
  role: 'React Native AI Developer',
  city: 'Palakkad, Kerala',
  email: 'jineshmotp@outlook.com',
  phone: '+91 79079 56900',
  tel: 'tel:+917907956900',
  whatsapp: 'https://wa.me/917907956900',
  resume: at('Jinesh-M-Resume.pdf'),
  links
}

// Hero phrases, each tied to the apps it describes.
const allUses: [phrase: string, slugs: string[]][] = [
  ['booking a gym', ['fitzpa']],
  ['finding a home', ['nearluk', 'shasonline']],
  ['skipping the queue', ['quezone']],
  ['paying the bills', ['payrup']],
  ['passing the exam', ['team-motivation-app', 'team-motivation-web', 'new-cristal-app', 'new-cristal-web', 'victors-ias-app', 'victors-ias-web', 'pravega', 'trueline']],
  ['getting a job', ['job-prober']],
  ['choosing glasses', ['jems-opticals-app', 'jems-opticals-web']]
]

// A phrase goes when all of its projects are hidden.
export const uses = allUses.filter(([, slugs]) => slugs.some(s => bySlug[s]))

// Newest first, from the resume. `text` adds a little from the old site.
export const work: Job[] = [
  { title: 'React, React Native and AI developer', at: 'Aimtechmedia, freelance', place: 'Remote', when: 'August 2025 to now', now: true, text: 'I design, develop and release mobile and web apps, advise on mobile app projects, and run the social media marketing for app launches.' },
  { title: 'Full stack developer', at: 'EPOS Guru Pvt Ltd', place: 'Hyderabad, Telangana', when: 'December 2024 to July 2025', text: 'Designed, developed and deployed applications, integrated back-end APIs in Python Django, managed the AWS servers, and coordinated with teams on GitHub.' },
  { title: 'React Native developer', at: 'Unic Sol India Pvt Ltd', url: 'https://unicsol.com/', place: 'Hyderabad, Telangana', when: 'December 2023 to November 2024', text: 'Developed and deployed mobile apps, NearLuk among them, coordinated with teams and managed the GitHub repositories.' },
  { title: 'React, React Native and AI developer', at: 'Aimtechmedia, freelance', place: 'Remote', when: '2021 to 2023', text: 'Mobile and web apps from first design to release, with AI features for the optical trade, app consulting and social media marketing.' },
  { title: 'Mobile app developer, React Native', at: 'Bagmo Pvt Ltd', url: 'https://www.bagmo.in/', place: 'Kochi, Kerala', when: 'June to December 2020', text: 'Designed, developed and deployed the Quezone app, wrote the module documentation and managed tasks in Jira.' },
  { title: 'Hybrid mobile app developer', at: 'Affinity Interactive', url: 'https://www.affinityopus.com/', place: 'Palakkad, Kerala', when: 'September 2016 to December 2019', text: 'Designed, developed and deployed mobile and web apps for online exams, property, job search, radio and recharges, and led web development projects.' }
]

// Shown on Home.
export const about = 'React Native and full stack developer, skilled in AI integration and cloud services. I like building interactive, fast apps, and I have worked in agile teams and mentored developers.'
export const delivered = '10+' // commercial mobile and web apps, as the resume says
export const highlights = [
  '10+ commercial mobile and web apps delivered',
  'AI features that make apps more interactive',
  'AWS deployment pipelines tuned for faster releases',
  'Remote teams coordinated across time zones'
]

export const skills: [group: string, items: string][] = [
  ['Mobile', 'React Native, TypeScript, Redux, GraphQL, REST API, AWS Amplify DataStore, Unit testing, Figma, Expo, Ionic 1'],
  ['Cloud and back end', 'Firebase, FCM, AWS EC2, AWS RDS, AWS S3'],
  ['AI and data', 'NLP, Machine learning algorithms, Python, TensorFlow'],
  ['Web', 'React, Python Django, PHP, HTML, CSS, JavaScript, MySQL, PostgreSQL, MongoDB'],
  ['Tools', 'Git, Jira, Photoshop, Photopea'],
  ['Working with people', 'Observation and problem solving, Decision making, Clear communication, Multi-tasking and time management'],
  ['Languages', 'Malayalam, English, Hindi, Tamil']
]

// [title, place, years, extra from the old site]
export const study: [title: string, place: string, years: string, more?: string][] = [
  ['Master’s in Artificial Intelligence', 'Warsaw University of Technology, Warsaw, Poland', '2021 to 2023', 'Thesis on predicting online shopping purchases with a hybrid model. Also built a sentence emotion model and a fruit quality checker.'],
  ['B.Tech in Computer Science and Engineering', 'Nehru College of Engineering and Research Centre, Thrissur', '2012 to 2015'],
  ['Diploma in Computer Engineering', 'Institute of Printing Technology and Government Polytechnic College, Kerala', 'Completed in 2012', 'Secretary of the computer engineering students’ association, and first prize in C debugging.']
]

// From the old site. The resume does not list these.
export const training: [title: string, place: string, year: string][] = [
  ['AI with Python', 'Spectrum Softech Solutions, Kochi', '2020'],
  ['Machine Learning, Data Science and Deep Learning with Python', 'Udemy', '2020'],
  ['React and Django Full Stack', 'Udemy', '2020'],
  ['Android course', 'ICS, Palakkad', '2016'],
  ['Microsoft internship, with Microsoft Certified Professional, Technology Associate and Office Specialist certificates', 'Nehru College', '2015'],
  ['Infosys foundation program', 'Nehru College', '2015'],
  ['PHP', 'Info Prism Solutions', '2012']
]

export const services = ['Mobile app development', 'Play Store and App Store releases', 'Mobile app consulting', 'Social media marketing']
export const interests: Link[] = [
  ['My pencil drawings', 'https://varaofficial.blogspot.com/'],
  ['My poems in Malayalam', 'https://appoppanthadiofficial.blogspot.com/']
]

// The journey, in order, for the wide page.
export const stops: [place: string, what: string][] = [
  ['Palakkad', 'Started with Ionic'],
  ['Kochi', 'Moved to React Native'],
  ['Warsaw', 'Studied AI'],
  ['Hyderabad', 'Built and deployed apps'],
  ['Remote', 'Building apps as a freelancer now']
]
