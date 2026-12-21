import type { StaticImageData } from "next/image";
import {
  facebook,
  gmail,
  github,
  linkedin,
  html5,
  css3,
  javascript,
  bootstrap,
  sass,
  tailwindcss,
  react,
  svelte,
  nextjs,
  node,
  jquery,
  typescript,
  cplusplus,
  java,
  php,
  laravel,
  python,
  xampp,
  mariadb,
  mysql,
  awsDynamodb,
  vscode,
  git,
  postman,
  figma,
  photoshop,
  githubLogo,
  mongodb,
  illustrator,
  lodong,
  jungnanum,
  supermanDairy,
  norsuelcms,
} from "@/versions/v1/assets/images";

export interface FooterDetail {
  title: string;
  content: string;
  href?: string;
}

export interface Social {
  title: string;
  url: string;
  icon: StaticImageData;
}

export interface AboutItem {
  title: string;
  content: string;
}

export interface TechStack {
  key: string;
  name: string;
  url?: string;
  icon: StaticImageData;
  height: number;
  width: number;
}

export interface Project {
  key: string;
  name: string;
  img: StaticImageData;
  desc: string;
  url?: string;
  stack: string[];
  github?: string;
}

export const footerDetails: FooterDetail[] = [
  {
    title: "Name",
    content: "EZ MICHAEL YUCOR",
  },
  {
    title: "Contact",
    content: "+6392 6831 1909",
    href: "tel:+639268311909",
  },
  {
    title: "Email",
    content: "ezmichaely@gmail.com",
    href: "mailto:ezmichaely@gmail.com",
  },
];

export const copyRights = "© 2026 EZY. All rights reserved.";

export const socials: Social[] = [
  {
    title: "linkedin",
    url: "https://www.linkedin.com/in/ezmichaely",
    icon: linkedin,
  },
  {
    title: "github",
    url: "https://github.com/ezmichaely/",
    icon: github,
  },
  {
    title: "facebook",
    url: "https://www.facebook.com/ezmichaely/",
    icon: facebook,
  },
  {
    title: "gmail",
    url: "mailto:ezmichaely@gmail.com",
    icon: gmail,
  },
];

export const about: AboutItem[] = [
  {
    title: "intro",
    content:
      "I'm EZ Michael Yucor, a front-end developer. I build websites and web apps with HTML, CSS and JavaScript, mainly using React, Next.js and Tailwind CSS, and I work with Node.js, PHP and MongoDB when a project needs a back end.",
  },
  {
    title: "approach",
    content:
      "My work ranges from landing pages and admin systems to an e-learning platform. I focus on clear interfaces, readable code and pages that are easy to use on any screen.",
  },
];

export const techStacks: TechStack[] = [
  {
    key: "html5",
    name: "HTML5",
    icon: html5,
    height: 60,
    width: 60,
  },
  {
    key: "css3",
    name: "CSS3",
    icon: css3,
    height: 60,
    width: 60,
  },
  {
    key: "js",
    name: "JavaScript",
    icon: javascript,
    height: 60,
    width: 60,
  },
  {
    key: "bootstrap",
    name: "Bootstrap",
    icon: bootstrap,
    height: 34,
    width: 40,
  },
  {
    key: "sass",
    name: "Sass",
    icon: sass,
    height: 30,
    width: 35,
  },
  {
    key: "tailwind",
    name: "Tailwind CSS",
    icon: tailwindcss,
    height: 35,
    width: 38,
  },
  {
    key: "reactjs",
    name: "React",
    icon: react,
    height: 30,
    width: 30,
  },
  {
    key: "jquery",
    name: "jQuery",
    icon: jquery,
    height: 30,
    width: 110,
  },
  {
    key: "nextjs",
    name: "Next.js",
    icon: nextjs,
    height: 30,
    width: 30,
  },
  {
    key: "typescript",
    name: "TypeScript",
    icon: typescript,
    height: 30,
    width: 30,
  },
  {
    key: "cpp",
    name: "C++",
    icon: cplusplus,
    height: 30,
    width: 30,
  },
  {
    key: "php",
    name: "PHP",
    icon: php,
    height: 30,
    width: 50,
  },
  {
    key: "laravel",
    name: "Laravel",
    icon: laravel,
    height: 30,
    width: 30,
  },
  {
    key: "xampp",
    name: "XAMPP",
    icon: xampp,
    height: 30,
    width: 30,
  },
  {
    key: "mysql",
    name: "MySQL",
    icon: mysql,
    height: 30,
    width: 40,
  },
  {
    key: "mongodb",
    name: "MongoDB",
    url: "https://www.mongodb.com/",
    icon: mongodb,
    height: 35,
    width: 18,
  },
  {
    key: "git",
    name: "Git",
    url: "https://git-scm.com/",
    icon: git,
    height: 30,
    width: 30,
  },
  {
    key: "github_desktop",
    name: "GitHub Desktop",
    icon: githubLogo,
    height: 30,
    width: 30,
  },
  {
    key: "postman",
    name: "Postman",
    icon: postman,
    height: 30,
    width: 30,
  },
  {
    key: "figma",
    name: "Figma",
    icon: figma,
    height: 30,
    width: 30,
  },
  {
    key: "photoshop",
    name: "Photoshop",
    icon: photoshop,
    height: 30,
    width: 30,
  },
  {
    key: "illustrator",
    name: "Illustrator",
    icon: illustrator,
    height: 30,
    width: 30,
  },
];

export const projectsData: Project[] = [
  {
    key: "lodong",
    name: "Lodong.co.kr",
    img: lodong,
    desc: "A landing page for a tech company.",
    url: "https://lodongsite.vercel.app",
    stack: ["HTML5", "Next.js", "Tailwind CSS"],
    github: "https://github.com/ezmichaely/lodongsite_",
  },
  {
    key: "jungnanum",
    name: "Jungnanum",
    img: jungnanum,
    desc: "A landing page with an admin management system for adding products, plus a personality test questionnaire. Delivered to the client in vanilla JavaScript; I'm converting it to Next.js as a practice project (in progress).",
    url: "https://jungnanum-git-main-ezmichaely.vercel.app/register",
    stack: ["HTML5", "CSS3", "Bootstrap", "Sass", "JavaScript"],
    github: "https://github.com/ezmichaely/ld.jungnanum",
  },
  {
    key: "supermandiary",
    name: "Superman Diary",
    img: supermanDairy,
    desc: "A management system for team communication, constructor and technician coordination, orders and contracts, scheduling and content management, with a raffle system for awarding prizes to tenants.",
    stack: ["React", "Express.js", "Node.js", "Firebase", "Socket.IO"],
    github: "https://github.com/ezmichaely/ld.supermandiary",
  },
  {
    key: "norsuelcms",
    name: "NORSU-eLCMS",
    img: norsuelcms,
    desc: "An e-learning platform for students that combines social and content management with assignments, quizzes and other classroom tools.",
    stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/ezmichaely/norsu_elcms",
  },
];
