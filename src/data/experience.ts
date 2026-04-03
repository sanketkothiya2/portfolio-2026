export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    company: "Accenture",
    role: "Software Developer",
    period: "May 2024 — Present",
    location: "Canada",
    highlights: [
      "Developed end-to-end full stack applications using React.js and Spring Boot/Node.js for seamless integration across distributed environments",
      "Built dynamic responsive UI components, improving UX and reducing load time through efficient rendering and state management",
      "Designed RESTful APIs and microservices enabling scalable frontend-backend communication",
      "Deployed applications on AWS (EC2, S3, Lambda), optimizing infrastructure costs while maintaining high availability",
      "Automated CI/CD pipelines using Docker and Jenkins, reducing deployment time significantly",
    ],
  },
  {
    company: "Cognizant",
    role: "Software Developer",
    period: "Jan 2021 — Mar 2024",
    location: "India",
    highlights: [
      "Architected scalable full stack applications using Java, Spring Boot, and modern frontend frameworks",
      "Engineered RESTful APIs and integrated third-party services for efficient data exchange",
      "Implemented secure authentication using JWT and OAuth for robust user data protection",
      "Developed reusable frontend components and modular backend services, increasing dev efficiency",
      "Conducted unit and integration testing using JUnit and Mockito, minimizing production defects",
    ],
  },
];

export const education = [
  {
    institution: "University of Windsor",
    degree: "Master of Science, Applied Computing",
    period: "May 2024 — Aug 2025",
    location: "Windsor, Canada",
  },
  {
    institution: "A. D. Patel Institute of Technology",
    degree: "Bachelor of Technology, Computer Engineering",
    period: "May 2018 — May 2022",
    location: "Anand, India",
  },
];
