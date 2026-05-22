import {
  facebook, linkedin, instagram, twitter, github, facebook1, linkedin1, instagram1, twitter1, github1, guesstheword, notemanager, newswirehub, guesstheword1, guesstheword2, guesstheword3, notemanager1, notemanager2, newsblog1, newsblog2, newsblog3, responsive, react, fullstack,
} from '../assets';

const social = [
  {
    id: 1,
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/rdivyansh2211/',
    icon: linkedin,
    icon1: linkedin1,
  },
  {
    id: 2,
    name: 'Facebook',
    url: 'https://www.facebook.com/',
    icon: facebook,
    icon1: facebook1,
  },
  {
    id: 3,
    name: 'Instagram',
    url: 'https://www.instagram.com/',
    icon: instagram,
    icon1: instagram1,
  },
  {
    id: 4,
    name: 'Twitter',
    url: 'https://twitter.com/',
    icon: twitter,
    icon1: twitter1,
  },
  {
    id: 5,
    name: 'Github',
    url: 'https://github.com/Rathore-Divyansh',
    icon: github,
    icon1: github1,
  },
];

const technologies = [
  {
    stack: ['languages', 'all'],
    name: 'HTML 5',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'CSS 3',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'C++',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-plain.svg',
  },
  {
    stack: ['languages', 'all'],
    name: 'Python',
    icon: 'https://img.icons8.com/?size=100&id=13441&format=png&color=000000',
  },
  {
    stack: ['languages', 'all'],
    name: 'Java',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-plain.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'React JS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Node JS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Express JS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Bootstrap',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-plain.svg',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Tailwind CSS',
    icon: 'https://img.icons8.com/?size=100&id=CIAZz2CYc6Kc&format=png&color=000000',
  },
  {
    stack: ['frameworks', 'all'],
    name: 'Electron JS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'MySQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'MongoDB',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'Git',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'GitHub',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'Postman',
    icon: 'https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg',
  },
];

const projects = [
  {
    id: 1,
    name: 'News Wire Hub',
    desc: 'A full-stack News Blog Platform built with Node.js, Express, MongoDB, and EJS, where users can explore different categories of news and read detailed articles.',
    tech: ['Nodejs', 'Ejs', 'Express', 'MongoDB'],
    img: newswirehub,
    carousel: [newsblog1, newsblog2, newsblog3],
    source_link: 'https://github.com/Rathore-Divyansh/News-Blog',
    live_link: 'https://news-blog-coral.vercel.app/',
  },
  {
    id: 2,
    name: 'Note Manager App',
    desc: 'A cross-platform desktop note-taking app built with Electron.js and MongoDB. It lets you create, organize, and manage your notes with ease while offering powerful features like autosave, pinning, search, themes, and shortcuts.',
    tech: ['Electronjs', 'MongoDB', 'CSS'],
    img: notemanager,
    carousel: [notemanager1, notemanager2],
    source_link: 'https://github.com/Rathore-Divyansh/Note-Manager-Desktop-App',
  },
  {
    id: 3,
    name: 'Guess the word',
    desc: 'Guess The Word is a fun letter puzzle game where the player have to guess the hidden word using the clues that the game gives. The game ends if the player guesses the correct word or if he chooses the wrong letter 8 times. Mainly built with Javascript.',
    tech: ['React', 'CSS3', 'JavaScript'],
    img: guesstheword,
    carousel: [guesstheword1, guesstheword2, guesstheword3],
    source_link: 'https://github.com/Rathore-Divyansh/guess-the-word-game',
    live_link: 'https://guesstheword-brown.vercel.app/',
  },
];

const testimonials = [
  // {
  //   id: 1,
  //   name: 'Hello World',
  //   image: 'https://avatanewsblogercontent.com/u/77187003?v=4',
  //   text: ''
  //   country: 'India',
  //   linkedIn: 'https://www.linkedin.com/',
  // },
];

const services = [
  {
    id: 1,
    icon: responsive,
    title: 'Frontend Development',
    text: 'I design and build responsive, user-friendly interfaces using modern frontend technologies. My focus is on creating visually appealing, accessible, and performance-optimized web experiences that work seamlessly across all devices.',
  },
  {
    id: 2,
    icon: react,
    title: 'Backend Development',
    text: 'I develop secure, scalable, and efficient backend systems that power modern web applications. From APIs to databases, I ensure smooth data flow, performance optimization, and reliable server-side functionality.',
  },
  {
    id: 3,
    icon: fullstack,
    title: 'Machine Learning & AI',
    text: 'I work with machine learning and AI concepts to build intelligent solutions such as prediction models, data-driven applications, and automation systems that transform raw data into meaningful insights.',
  },
];

const navLinks = [
  {
    id: 1,
    name: 'About',
    url: '/#about',
  },
  {
    id: 2,
    name: 'Service',
    url: '/#service',
  },
  {
    id: 3,
    name: 'Work',
    url: '/#work',
  },
  // {
  //   id: ,
  //   name: 'Testimonial',
  //   url: '/#testimonial',
  // },
  {
    id: 4,
    name: 'Contact',
    url: '/#contact',
  },
];

export {
  technologies, projects, testimonials, social, services, navLinks,
};
