import {
  Facebook,
  Github,
  Gmail,
  LinkedIn,
  HTML5,
  CSS3,
  Javascript,
  Typescript,
  JQuery,
  Bootstrap,
  TailwindCSS,
  Sass,
  ReactJS,
  NextJS,
  PHP,
  Laravel,
  ExpressJS,
  NodeJS,
  ViteJS,
  MongoDB,
  MySQL,
  SQLite,
  Firebase,
  Redux,
  AdobeIllustrator,
  AdobePhotoshop,
  AdobeXD,
  Figma,
  Git,
  GithubDesktop,
  VSCode,
} from "@/versions/v2/assets/svg"
import { ProjectProps, SkillsAndTechProps, SocialLinkProps } from "@/versions/v2/types"

export const socialLinks: SocialLinkProps[] = [
  {
    title: "github",
    path: "https://github.com/ezmichaely/",
    icon: Github({ size: 50, radius: 6}),
  },
  {
    title: "linkedin",
    path: "https://www.linkedin.com/in/ezmichaely",
    icon: LinkedIn({ size: 50, radius: 6 }),
  },
  {
    title: "facebook",
    path: "https://www.facebook.com/ezmichaely/",
    icon: Facebook({ height: 50, radius: 6 })
  },
  {
    title: "gmail",
    path: "mailto:ezmichaely@gmail.com",
    icon: Gmail({ height: 50, radius: 6 })
  },
]

export const projectsData: ProjectProps[] = [
  {
    key: "lodong",
    name: "Lodong.co.kr",
    category: "Landing Page",
    img: "/v2/projects/lodongSite.png",
    desc: "A landing page for a tech company.",
    url: "https://lodongsite.vercel.app",
    stack: ["HTML5", "Next.js", "Tailwind CSS"],
    github: "https://github.com/ezmichaely/lodongsite_",
  },
  {
    key: "jungnanum",
    name: "Jungnanum",
    category: "Admin System",
    img: "/v2/projects/jungnanum.png",
    desc: "A landing page with an admin management system for adding products, plus a personality test questionnaire. Delivered to the client in vanilla JavaScript; I'm converting it to Next.js as a practice project (in progress).",
    url: "https://jungnanum-git-main-ezmichaely.vercel.app/register",
    stack: ["HTML5", "CSS3", "Bootstrap", "Sass", "JavaScript"],
    github: "https://github.com/ezmichaely/ld.jungnanum",
  },
  {
    key: "supermandiary",
    name: "Superman Diary",
    category: "Web App",
    img: "/v2/projects/supermanDairy.png",
    desc: "A management system for team communication, constructor and technician coordination, orders and contracts, scheduling and content management, with a raffle system for awarding prizes to tenants.",
    stack: ["React", "Express.js", "Node.js", "Firebase", "Socket.IO"],
    github: "https://github.com/ezmichaely/ld.supermandiary",
  },
  {
    key: "norsuelcms",
    name: "NORSU-eLCMS",
    category: "E-Learning",
    img: "/v2/projects/norsuelcms.png",
    desc: "An e-learning platform for students that combines social and content management with assignments, quizzes and other classroom tools.",
    stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/ezmichaely/norsu_elcms",
  },
]

export const aboutParagraph = [
  `👋 Greetings! I'm <span>EZ Michael Yucor</span>, a passionate <span>web developer</span> hailing from the <span>Philippines</span>. My journey began as a graduate with a <span>Bachelor of Science in Information Technology</span>, marking the inception of my love for crafting remarkable digital experiences.`,

  `🎨 My passion for <span>manhwa, manga, and anime</span> serves as a wellspring for creativity, inspiring my expertise in <span>design and web interactions</span>. Specializing in <span>crafting visually captivating and highly functional websites</span>, I proficiently utilize <span>HTML, CSS, and JavaScript</span> to breathe life into designs and elevate user experiences with frameworks like <span>React</span>. Beyond the front end, I seamlessly navigate back-end technologies such as <span>Node.js and MongoDB</span>, providing <span>end-to-end solutions</span> for a seamless development experience.`,

  `✉️ Feel free to explore my work, and <span>don't</span> hesitate to reach out. I'm always eager to discuss how we might bring your <span>web development visions</span> to reality! Whether it's refining <span>user interactions</span>, implementing <span>cutting-edge design elements</span>, or creating a <span>robust web presence</span>, I'm here to turn your ideas into <span>digital masterpieces</span>.`
];

export const frontEnd: SkillsAndTechProps[] = [
  {
    icon: HTML5({height: 50, radius: 20}),
    title: 'HTML5',
  },
  {
    icon: CSS3({ height: 50, radius: 20 }),
    title: 'CSS3',
  },
  {
    icon: Javascript({ height: 50, radius: 20 }),
    title: 'Javascript',
  },
  {
    icon: Typescript({ height: 50, radius: 20 }),
    title: 'Typescript',
  },
  {
    icon: Bootstrap({ height: 50, radius: 20 }),
    title: 'Bootstrap',
  },
  {
    icon: TailwindCSS({ height: 50, radius: 20 }),
    title: 'TailwindCSS',
  },
  {
    icon: Sass({ height: 50, radius: 20 }),
    title: 'Sass',
  },
  {
    icon: JQuery({ height: 50, radius: 20 }),
    title: 'JQuery',
  },
  {
    icon: ReactJS({ height: 50, radius: 20 }),
    title: 'ReactJS',
  },
  {
    icon: NextJS({ height: 50, radius: 20 }),
    title: 'NextJS',
  },
  {
    icon: Redux({ height: 50, radius: 20 }),
    title: 'Redux',
  },
  {
    icon: ViteJS({ height: 50, radius: 20 }),
    title: 'ViteJS',
  },
]

export const backEnd: SkillsAndTechProps[] = [
  {
    icon: PHP({ height: 50, radius: 20 }),
    title: 'PHP',
  },
  {
    icon: Laravel({ height: 50, radius: 20 }),
    title: 'Laravel',
  },
  {
    icon: NodeJS({ height: 50, radius: 20 }),
    title: 'NodeJS',
  },
  {
    icon: ExpressJS({ height: 50, radius: 20 }),
    title: 'ExpressJS',
  },
  {
    icon: MongoDB({ height: 50, radius: 20 }),
    title: 'MongoDB',
  },
  {
    icon: MySQL({ height: 50, radius: 20 }),
    title: 'MySQL',
  },
  {
    icon: SQLite({ height: 50, radius: 20 }),
    title: 'SQLite',
  },
]

export const graphics: SkillsAndTechProps[] = [
  {
    icon: AdobeIllustrator({ height: 50, radius: 20 }),
    title: 'Illustrator',
  },
  {
    icon: AdobePhotoshop({ height: 50, radius: 20 }),
    title: 'Photoshop',
  },
  {
    icon: AdobeXD({ height: 50, radius: 20 }),
    title: 'Adobe XD',
  },
  {
    icon: Figma({ height: 50, radius: 20 }),
    title: 'Figma',
  },

]

export const toolsTech: SkillsAndTechProps[] = [
  {
    icon: Firebase({ height: 50, radius: 20 }),
    title: 'Firebase',
  },
  {
    icon: Git({ height: 50, radius: 20 }),
    title: 'Git',
  },
  {
    icon: GithubDesktop({ height: 50, radius: 20 }),
    title: 'Github Desktop',
  },
  {
    icon: VSCode({ height: 50, radius: 20 }),
    title: 'VSCode',
  },
]

