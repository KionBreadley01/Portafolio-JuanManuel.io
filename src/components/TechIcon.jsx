import {
  SiAngular,
  SiApachenetbeanside,
  SiAndroidstudio,
  SiArduino,
  SiBlender,
  SiCss,
  SiDart,
  SiDjango,
  SiDocker,
  SiEclipseide,
  SiExpo,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiSpringboot,
  SiTailwindcss,
  SiUnity,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { TbBrandCSharp } from "react-icons/tb";
import { DiMsqlServer } from "react-icons/di";
import { Database, Radio, ShieldCheck, Workflow } from "lucide-react";

const ICON_MAP = {
  javascript: { Icon: SiJavascript, color: "text-amber-400" },
  python: { Icon: SiPython, color: "text-sky-400" },
  dart: { Icon: SiDart, color: "text-cyan-400" },
  java: { Icon: FaJava, color: "text-orange-400" },
  csharp: { Icon: TbBrandCSharp, color: "text-violet-400" },
  html5: { Icon: SiHtml5, color: "text-orange-500" },
  css3: { Icon: SiCss, color: "text-blue-500" },
  react: { Icon: SiReact, color: "text-cyan-400" },
  angular: { Icon: SiAngular, color: "text-rose-500" },
  redux: { Icon: SiRedux, color: "text-purple-400" },
  nextjs: { Icon: SiNextdotjs, color: "text-slate-900 dark:text-white" },
  tailwindcss: { Icon: SiTailwindcss, color: "text-cyan-400" },
  django: { Icon: SiDjango, color: "text-emerald-500" },
  springboot: { Icon: SiSpringboot, color: "text-green-500" },
  firebase: { Icon: SiFirebase, color: "text-amber-400" },
  firestore: { Icon: Database, color: "text-amber-400" },
  realtime: { Icon: Radio, color: "text-amber-500" },
  firebaseauth: { Icon: ShieldCheck, color: "text-amber-400" },
  flutter: { Icon: SiFlutter, color: "text-sky-400" },
  reactnative: { Icon: SiReact, color: "text-cyan-400" },
  expo: { Icon: SiExpo, color: "text-slate-800 dark:text-slate-100" },
  mysql: { Icon: SiMysql, color: "text-sky-500" },
  postgresql: { Icon: SiPostgresql, color: "text-blue-400" },
  sqlserver: { Icon: DiMsqlServer, color: "text-rose-500" },
  mongodb: { Icon: SiMongodb, color: "text-emerald-500" },
  git: { Icon: SiGit, color: "text-orange-500" },
  githubactions: { Icon: SiGithubactions, color: "text-blue-400" },
  docker: { Icon: SiDocker, color: "text-sky-400" },
  jenkins: { Icon: SiJenkins, color: "text-rose-400" },
  cicd: { Icon: Workflow, color: "text-cyan-400" },
  figma: { Icon: SiFigma, color: "text-pink-400" },
  unity: { Icon: SiUnity, color: "text-slate-800 dark:text-slate-100" },
  blender: { Icon: SiBlender, color: "text-orange-400" },
  vscode: { Icon: VscVscode, color: "text-sky-500" },
  androidstudio: { Icon: SiAndroidstudio, color: "text-emerald-400" },
  eclipse: { Icon: SiEclipseide, color: "text-indigo-400" },
  netbeans: { Icon: SiApachenetbeanside, color: "text-sky-500" },
  arduino: { Icon: SiArduino, color: "text-teal-400" },
};

export default function TechIcon({ iconKey, className = "h-4 w-4" }) {
  const entry = ICON_MAP[iconKey];
  if (!entry) {
    return <Workflow className={`${className} text-cyan-400`} aria-hidden="true" />;
  }
  const { Icon, color } = entry;
  return <Icon className={`${className} ${color} shrink-0`} aria-hidden="true" />;
}
