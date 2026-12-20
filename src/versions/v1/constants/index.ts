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
  desFiesta,
  dwightTarp,
  dwightTshirt,
  infoSteamos,
  logo_ducking,
  logo_farmigs,
  logo_rems,
  tayok_menu,
  tayok_opening,
  tayok_sessionistas,
  tayok_vibes,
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
  content2: string;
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

export interface GalleryDesign {
  src: StaticImageData;
  key: string;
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

export const copyRights = "Copyright ⓒ 2023 | EZY. All Rights Reserved";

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
      "👋 Hello! I'm EZ Michael Yucor, a web developer passionate about creating captivating and functional websites. Proficient in HTML, CSS, JavaScript, React, Node.js, and MongoDB, I offer end-to-end web solutions.",
    content2:
      "👋 Greetings! I'm EZ Michael Yucor, an enthusiastic web developer dedicated to crafting remarkable digital experiences. Proficient in HTML, CSS, and JavaScript, I specialize in designing visually captivating and highly functional websites. Whether it's harnessing the power of front-end frameworks like React or leveraging back-end tools such as Node.js and MongoDB, I possess the skills to provide end-to-end solutions.",
  },
  {
    title: "design",
    content:
      "🎨 With a focus on design, I create projects that function seamlessly and visually captivate users. My diverse portfolio highlights my commitment to collaboration, communication, and delivering exceptional results. Explore my work and let's discuss bringing your web development ideas to life!",
    content2:
      "🎨 Placing a strong emphasis on design, I ensure that each project not only operates seamlessly but also captivates users aesthetically. My portfolio showcases a diverse array of projects, underscoring my commitment to collaborative work, effective communication, and consistently delivering exceptional outcomes. Feel free to explore my work, and don't hesitate to reach out so we can discuss how we might bring your web development visions to reality!",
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
    name: "JAVASCRIPT",
    icon: javascript,
    height: 60,
    width: 60,
  },
  {
    key: "bootstrap",
    name: "BOOTSTRAP",
    icon: bootstrap,
    height: 34,
    width: 40,
  },
  {
    key: "sass",
    name: "SASS",
    icon: sass,
    height: 30,
    width: 35,
  },
  {
    key: "tailwind",
    name: "TAILWIND",
    icon: tailwindcss,
    height: 35,
    width: 38,
  },
  {
    key: "reactjs",
    name: "REACTJS",
    icon: react,
    height: 30,
    width: 30,
  },
  {
    key: "jquery",
    name: "JQUERY",
    icon: jquery,
    height: 30,
    width: 110,
  },
  {
    key: "nextjs",
    name: "NEXTJS",
    icon: nextjs,
    height: 30,
    width: 30,
  },
  {
    key: "typescript",
    name: "TYPESCRIPT",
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
    name: "GIT",
    url: "https://git-scm.com/",
    icon: git,
    height: 30,
    width: 30,
  },
  {
    key: "github_desktop",
    name: "GITHUB DESKTOP",
    icon: githubLogo,
    height: 30,
    width: 30,
  },
  {
    key: "postman",
    name: "POSTMAN",
    icon: postman,
    height: 30,
    width: 30,
  },
  {
    key: "figma",
    name: "FIGMA",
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
    desc: "A landing page for a tech company",
    url: "https://lodongsite.vercel.app",
    stack: ["HTML5", "NEXT.JS", "Tailwind CSS"],
    github: "https://github.com/ezmichaely/lodongsite_",
  },
  {
    key: "jungnanum",
    name: "Jungnanum",
    img: jungnanum,
    desc: "A landing page with complete an admin management system. This facilitated the addition of products and incorporated a personality test questionnaire. (already submitted to client using vanilla js, practice converting it in nextjs (unfinished))",
    url: "https://jungnanum-git-main-ezmichaely.vercel.app/register",
    stack: ["HTML5", "CSS3", "BOOTSTRAP", "SASS", "JAVASCRIPT"],
    github: "https://github.com/ezmichaely/ld.jungnanum",
  },
  {
    key: "supermandiary",
    name: "Superman Diary",
    img: supermanDairy,
    desc: "This system encompassed communication management, constructor and technician team oversight, order and contract management, technician scheduling, and a content management system. It even featured a raffle management system to award prizes to various tenants.",
    stack: ["REACT.JS", "EXPRESS.S", "NODE.JS", "FIREBASE", "SOCKET.IO"],
    github: "https://github.com/ezmichaely/ld.supermandiary",
  },
  {
    key: "norsuelcms",
    name: "NORSU-eLCMS",
    img: norsuelcms,
    desc: "An elearning platform for students with social media / content management. This System also includes student assignment, quizzes and more management.",
    stack: ["HTML5", "CSS3", "BOOTSTRAP", "JAVASCRIPT", "PHP", "MYSQL"],
    github: "https://github.com/ezmichaely/norsu_elcms",
  },
];

export const galleryDesigns: GalleryDesign[] = [
  { src: desFiesta, key: "desFiesta" },
  { src: dwightTarp, key: "dwightTarp" },
  { src: dwightTshirt, key: "dwightTshirt" },
  { src: infoSteamos, key: "infoSteamos" },
  { src: logo_ducking, key: "logo_ducking" },
  { src: logo_farmigs, key: "logo_farmigs" },
  { src: logo_rems, key: "logo_rems" },
  { src: tayok_menu, key: "tayok_menu" },
  { src: tayok_opening, key: "tayok_opening" },
  { src: tayok_sessionistas, key: "tayok_sessionistas" },
  { src: tayok_vibes, key: "tayok_vibes" },
];
