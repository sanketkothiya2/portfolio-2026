export interface Project {
  name: string;
  desc: string;
  image: string;
  category: string;
  tech: string[];
  links: {
    view?: string;
    code?: string;
  };
}

export const projects: Project[] = [
  {
    name: "CrediWise Line of Credit System",
    desc: "AI-driven auto-approval system for lines of credit using machine learning and business rules for real-time loan decisioning.",
    image: "/projects/loan.jpg",
    category: "AI / Data",
    tech: ["Python", "Machine Learning", "REST APIs"],
    links: {
      view: "https://github.com/Parth-Parakhiya/loan-eligibility-app",
      code: "https://github.com/Parth-Parakhiya/loan-eligibility-app",
    },
  },
  {
    name: "Distributed File Storage System",
    desc: "Django-based distributed file storage system using Docker and MinIO for scalable, redundant, and secure file management.",
    image: "/projects/distributed.jpg",
    category: "AI / Data",
    tech: ["Django", "Docker", "MinIO", "Python"],
    links: {
      view: "https://github.com/Parth-Parakhiya/DataCascade",
      code: "https://github.com/Parth-Parakhiya/DataCascade",
    },
  },
  {
    name: "Cloud E-Commerce Platform",
    desc: "Full stack e-commerce platform with React.js and Spring Boot, featuring secure payments, AWS hosting, and optimized performance.",
    image: "/projects/ecommerce.jpg",
    category: "Full Stack",
    tech: ["React.js", "Spring Boot", "AWS", "Docker"],
    links: {},
  },
  {
    name: "Real-Time Chat Application",
    desc: "Real-time chat app using Node.js, WebSockets, and React.js with instant messaging, secure auth, and responsive design.",
    image: "/projects/chat.jpg",
    category: "Full Stack",
    tech: ["Node.js", "WebSockets", "React.js", "MongoDB"],
    links: {},
  },
  {
    name: "LiveField Construction App",
    desc: "Backend development and data analysis for a construction management application during professional tenure.",
    image: "/projects/livefield.jpg",
    category: "Full Stack",
    tech: ["Node.js", "React.js", "MongoDB", "AWS"],
    links: {
      view: "https://livefield.app/",
    },
  },
  {
    name: "Selenium Web Crawling",
    desc: "Car Rental System leveraging Selenium WebDriver to extract real-time data from live car rental websites.",
    image: "/projects/carrental.jpg",
    category: "AI / Data",
    tech: ["Python", "Selenium", "Web Scraping"],
    links: {
      view: "https://github.com/sanketkothiya2/car-rental",
      code: "https://github.com/sanketkothiya2/car-rental",
    },
  },
];
