export interface Skill {
  name: string;
  category: string;
  icon: string; // devicon CDN URL or emoji fallback
  color: string;
}

export const skills: Skill[] = [
  // Languages
  { name: "Java", category: "Languages", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", color: "#f89820" },
  { name: "Python", category: "Languages", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", color: "#3776ab" },
  { name: "JavaScript", category: "Languages", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", color: "#f7df1e" },
  { name: "TypeScript", category: "Languages", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", color: "#3178c6" },
  { name: "SQL", category: "Languages", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", color: "#00758f" },

  // Frontend
  { name: "React.js", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", color: "#61dafb" },
  { name: "Angular", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg", color: "#dd0031" },
  { name: "Next.js", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", color: "#ffffff" },
  { name: "Redux", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg", color: "#764abc" },
  { name: "HTML5", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", color: "#e34f26" },
  { name: "CSS3", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", color: "#1572b6" },
  { name: "Tailwind CSS", category: "Frontend", icon: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg", color: "#06b6d4" },
  { name: "Bootstrap", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", color: "#7952b3" },
  { name: "Material UI", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg", color: "#007fff" },
  { name: "Sass", category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg", color: "#cc6699" },

  // Backend
  { name: "Spring Boot", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg", color: "#6db33f" },
  { name: "Node.js", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", color: "#339933" },
  { name: "Express.js", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", color: "#ffffff" },
  { name: "Nest.js", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg", color: "#e0234e" },
  { name: "REST APIs", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", color: "#009688" },
  { name: "Microservices", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg", color: "#326ce5" },

  // Databases
  { name: "MySQL", category: "Database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", color: "#4479a1" },
  { name: "PostgreSQL", category: "Database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", color: "#336791" },
  { name: "MongoDB", category: "Database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", color: "#47a248" },

  // Cloud & DevOps
  { name: "AWS", category: "Cloud & DevOps", icon: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg", color: "#ff9900" },
  { name: "Docker", category: "Cloud & DevOps", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", color: "#2496ed" },
  { name: "Kubernetes", category: "Cloud & DevOps", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg", color: "#326ce5" },
  { name: "Jenkins", category: "Cloud & DevOps", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg", color: "#d33833" },
  { name: "Git", category: "Cloud & DevOps", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", color: "#f05032" },
  { name: "GitHub", category: "Cloud & DevOps", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", color: "#ffffff" },
  { name: "Linux", category: "Cloud & DevOps", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg", color: "#fcc624" },

  // AI & Automation
  { name: "LangChain", category: "AI & Automation", icon: "https://avatars.githubusercontent.com/u/126733545?s=48&v=4", color: "#1c3c3c" },
  { name: "n8n", category: "AI & Automation", icon: "https://avatars.githubusercontent.com/u/45487711?s=48&v=4", color: "#ea4b71" },
  { name: "AI Agents", category: "AI & Automation", icon: "", color: "#8b5cf6" },
  { name: "MCP", category: "AI & Automation", icon: "", color: "#06b6d4" },
  { name: "Claude API", category: "AI & Automation", icon: "", color: "#d97706" },
  { name: "OpenAI API", category: "AI & Automation", icon: "", color: "#10a37f" },
  { name: "Cursor AI", category: "AI & Automation", icon: "", color: "#6366f1" },
  { name: "RAG / Vector DB", category: "AI & Automation", icon: "", color: "#ec4899" },
  { name: "Prompt Engineering", category: "AI & Automation", icon: "", color: "#f59e0b" },

  // Data Analytics
  { name: "Power BI", category: "Data Analytics", icon: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg", color: "#f2c811" },
  { name: "Tableau", category: "Data Analytics", icon: "https://cdn.worldvectorlogo.com/logos/tableau-software.svg", color: "#e97627" },
  { name: "Pandas", category: "Data Analytics", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg", color: "#150458" },
  { name: "NumPy", category: "Data Analytics", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg", color: "#013243" },
  { name: "Matplotlib", category: "Data Analytics", icon: "https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg", color: "#11557c" },
  { name: "Scikit-learn", category: "Data Analytics", icon: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg", color: "#f89939" },
  { name: "Jupyter", category: "Data Analytics", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg", color: "#f37626" },
];

export const skillCategories = [
  "All",
  "AI & Automation",
  "Data Analytics",
  "Frontend",
  "Backend",
  "Languages",
  "Database",
  "Cloud & DevOps",
];

// AI-specific icons mapping (emoji/text based)
export const aiIconMap: Record<string, { label: string; bg: string; text: string }> = {
  "AI Agents": { label: "🤖", bg: "#8b5cf620", text: "#8b5cf6" },
  "MCP": { label: "⚡", bg: "#06b6d420", text: "#06b6d4" },
  "Claude API": { label: "◆", bg: "#d9770620", text: "#d97706" },
  "OpenAI API": { label: "◎", bg: "#10a37f20", text: "#10a37f" },
  "Cursor AI": { label: "⬡", bg: "#6366f120", text: "#6366f1" },
  "RAG / Vector DB": { label: "⋗", bg: "#ec489920", text: "#ec4899" },
  "Prompt Engineering": { label: "✦", bg: "#f59e0b20", text: "#f59e0b" },
};
