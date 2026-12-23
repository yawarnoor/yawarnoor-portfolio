import { ValidPages } from "./constants";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
    // featuredDescription: string;
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Home",
    description: "Welcome to Yawar Noor's professional portfolio.",
    metadata: {
      title: "Home",
      description: "Yawar Noor - Full-Stack Developer | Java, .NET and React",
    },
  },
  skills: {
    title: "Technical Excellence",
    description: "Cutting-edge technologies and proven expertise that drive innovation.",
    metadata: {
      title: "Technical Skills",
      description:
        "Yawar Noor's technical expertise: Java, Spring Boot, C#, ASP.NET Core, React, Angular, databases and cloud.",
    },
  },
  projects: {
    title: "Project Portfolio",
    description: "Innovative solutions and impactful applications that solve real-world problems.",
    metadata: {
      title: "Projects & Portfolio",
      description: "Yawar Noor's portfolio: AI assistant and e-wallet platforms, IoT campus management, AI and mobile apps.",
    },
  },
  contact: {
    title: "Let's Connect",
    description: "Ready to collaborate on your next innovative project.",
    metadata: {
      title: "Contact",
      description: "Get in touch with Yawar Noor for collaboration opportunities.",
    },
  },
  achievements: {
    title: "Achievements & Certifications",
    description: "Professional certifications, academic excellence, and recognition for technical achievements.",
    metadata: {
      title: "Achievements",
      description:
        "Yawar Noor's certifications, awards, and academic achievements - Computer Science graduate with multiple technical certifications and leadership experience.",
    },
  },
  resume: {
    title: "Professional Resume",
    description: "Comprehensive overview of qualifications and achievements.",
    metadata: {
      title: "Resume",
      description: "Yawar Noor's professional resume - Full-Stack Developer with expertise in Java, .NET and React.",
    },
  },
  career: {
    title: "Professional Journey",
    description: "Academic excellence to professional development milestones.",
    metadata: {
      title: "Career Timeline",
      description: "Yawar Noor's academic and professional journey from Sukkur IBA University to fintech and AI products.",
    },
  },
};
