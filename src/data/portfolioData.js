export const personalInfo = {
  name: "Bhoomi Shivalkar",
  role: "Aspiring Cloud & DevOps Engineer",
  badge: "Open to Cloud, DevOps & Infrastructure Roles",
  location: "India",
  email: "bhoomihacksit@gmail.com",
  github: "https://github.com/Bhoomi-codesIt/",
  linkedin: "https://www.linkedin.com/in/bhoomi-shivalkar-a51837347/",
  bio: "Building cloud-native applications, exploring DevOps automation, and deploying scalable web solutions while continuously expanding my expertise in cloud infrastructure and modern software engineering.",
  metrics: [
    { label: "Cloud Certifications", value: "4+" },
    { label: "Hands-on Projects", value: "12+" },
    { label: "Cloud Platforms & Technologies", value: "5+" }
  ]
};

export const techMatrix = [
  {
    category: "Cloud Platforms",
    description: "Hands-on experience with cloud networking, compute services, identity management, and secure infrastructure deployment.",
    skills: [
      { name: "AWS (Amazon Web Services)", desc: "EC2, S3, IAM, VPC, Route 53, CloudWatch" },
      { name: "Oracle Cloud Infrastructure (OCI)", desc: "Virtual Cloud Networks (VCN), Compute, Security Lists" },
      { name: "Cloud Networking & Security", desc: "Subnetting, Gateways, DNS, Firewalls, Routing Tables" }
    ]
  },
  {
    category: "DevOps & Infrastructure",
    description: "Containerization, CI/CD automation, orchestration, and infrastructure management.",
    skills: [
      { name: "Docker", desc: "Multi-stage builds, Docker Compose, image optimization" },
      { name: "Kubernetes (K8s)", desc: "Deployments, Services, Ingress, Helm Charts, HPA" },
      { name: "Jenkins CI/CD", desc: "Pipeline as Code, automated triggers, webhooks, build testing" },
      { name: "Terraform", desc: "IaC state management, provider configuration, reusable modules" }
    ]
  },
  {
    category: "Development & Systems",
    description: "Frontend, backend, and scripting technologies used to build scalable applications.",
    skills: [
      { name: "React.js & Modern JS", desc: "Clean component architecture, state management, responsive UI" },
      { name: "PHP & Node.js", desc: "RESTful API engineering, backend application logic" },
      { name: "Python & Shell Scripting", desc: "Automation scripts, Linux system task scheduling" }
    ]
  },
  {
    category: "Databases & Core Tools",
    description: "Databases, version control, Linux, and development tools used in everyday workflows.",
    skills: [
      { name: "MySQL & MongoDB", desc: "Relational schema optimization and document databases" },
      { name: "Linux Administration", desc: "Ubuntu/Debian server management, SSH, systemd services" },
      { name: "Git & GitHub", desc: "GitOps workflows, branch management, GitHub Actions" }
    ]
  }
];

export const journeySteps = [
  {
    stage: "01",
    title: "Digital Marketing",
    subtitle: "Strategy & User Growth",
    description: "Built strong foundations in audience analytics, search optimization, and user journey metrics. Developed a data-driven approach to system design early on.",
    highlights: ["SEO & Analytics", "User Experience Strategy"]
  },
  {
    stage: "02",
    title: "Web Development",
    subtitle: "Frontend Architecture & Systems",
    description: "Transitioned into software engineering using HTML, CSS, JavaScript, and React. Focused on performance, accessibility, and intuitive interface design.",
    highlights: ["React.js", "Responsive Layouts", "Client Architecture"]
  },
  {
    stage: "03",
    title: "Backend Development",
    subtitle: "Server Logic & Data Persistence",
    description: "Mastered backend application development with PHP, Node.js, and relational database systems (MySQL). Engineered secure REST APIs and data models.",
    highlights: ["PHP & Node REST APIs", "MySQL Relational Schemas"]
  },
  {
    stage: "04",
    title: "Cloud Computing",
    subtitle: "AWS & OCI Cloud Architecture",
    description: "Expanded focus into enterprise cloud infrastructure on AWS and Oracle Cloud (OCI). Specialized in Virtual Private Cloud (VPC) networking, compute, and IAM security models.",
    highlights: ["AWS & OCI Networking", "Virtual Private Clouds", "IAM Security"]
  },
  {
    stage: "05",
    title: "DevOps Engineering",
    subtitle: "CI/CD & Infrastructure Automation",
    description: "Engineering containerized build environments (Docker), orchestration (Kubernetes), automated pipelines (Jenkins), and Infrastructure as Code (Terraform).",
    highlights: ["Docker Containerization", "Jenkins CI/CD", "Kubernetes"]
  }
];

export const deployments = [
  {
    id: "devops-command-center",
    name: "DevOps Command Center",
    category: "Cloud Operations Platform",
    status: "Active Deployment",
    description: "Automated cloud monitoring and CI/CD operations platform designed to manage containerized application deployments, track build metrics, and execute server commands.",
    tags: ["Docker", "Jenkins", "PHP", "AWS EC2", "MySQL"],
    githubUrl: "https://github.com/Bhoomi-codesIt/devops-command-center",
    architecture: [
      "Jenkins CI/CD automatically triggers on git commits to the main repository branch.",
      "Docker compiles lightweight multi-stage application container images.",
      "AWS EC2 compute instance hosts workloads behind Nginx reverse proxy.",
      "Health monitoring and webhook integration log system events."
    ]
  },
  {
    id: "Serverless Personal To-Do List",
    name: "Serverless Personal To-Do List",
    category: "SERVERLESS CLOUD APPLICATION",
    status: "Deployed",
    description: "Built a cloud-native task management application using AWS serverless services. Implemented secure user authentication, RESTful APIs, and scalable cloud storage while following serverless architecture best practices.",
    tags: ["AWS Lambda", "API Gateway", "DynamoDB", "Amazon Cognito", "Amazon S3", "React"],
    githubUrl: "https://github.com/Bhoomi-codesIt/serverless-personal-todo-app",
    architecture: [
      "Amazon Cognito manages secure user authentication and authorization.",
      "AWS Lambda executes backend business logic without server management.",
      "API Gateway exposes secure REST APIs for frontend communication.",
      "DynamoDB stores user tasks with fully managed NoSQL scalability."
    ]
  },
  {
    id: "sanjeevni-system",
    name: "Sanjeevni Healthcare Platform",
    category: "Full Stack System",
    status: "Active Deployment",
    description: "Healthcare operations system built for structured patient records management, appointment workflows, and secure medical data handling.",
    tags: ["PHP", "MySQL", "Linux", "Docker", "Apache"],
    githubUrl: "https://github.com/Bhoomi-codesIt/sanjeevani-medtech",
    architecture: [
      "Structured MySQL database with relational data integrity.",
      "Modular PHP backend handling domain logic and access controls.",
      "Deployed on Linux server environments with systemd monitoring."
    ]
  },
  {
    id: "Nirbhay – Community SOS Reporting Tool",
    name: "Nirbhay – Community SOS Reporting Tool",
    category: "REAL-TIME SAFETY PLATFORM",
    status: "Active Application",
    description: "Developed a real-time community safety application for reporting emergencies with live location tracking, secure authentication, and cloud-based data synchronization for rapid incident reporting.",
    tags: ["Kubernetes", "Terraform", "AWS EKS", "Helm"],
    githubUrl: "https://github.com/Bhoomi-codesIt/NirBhay",
    architecture: [
      "Firebase Authentication secures user registration and login.",
      "Google Maps API enables live location tracking and incident visualization.",
      "Android application allows users to submit and monitor nearby incidents.",
      "Cloud-based architecture supports scalable community reporting workflows."
    ]
  }
];

export const certifications = [
  {
    title: "Hackathon Engineering Winner",
    issuer: "Tech Competition",
    badge: "1st Place",
    description: "Built and demonstrated a functional AI-powered application during a four-hour development sprint and secured 1st place for innovation, execution speed, and live demonstration.",
    skills: ["Rapid Prototyping", "Full Stack Development", "Team Collaboration", "Innovation"]
  },
  {
    title: "Oracle Cloud Infrastructure (OCI) Networking Professional",
    issuer: "Oracle Cloud",
    badge: "OCI Certified",
    description: "Advanced professional certification covering Virtual Cloud Networks (VCN), Routing, Security Lists, Gateways, and Hybrid Cloud connectivity.",
    skills: ["OCI VCN", "Subnets & Routing", "Cloud Gateways", "Security Rules"]
  },
  {
    title: "CLOUD TRAINING",
    issuer: "Academic & Professional Program",
    badge: "Completed",
    description: "Completed cloud computing training covering cloud fundamentals, virtualization, deployment models, networking concepts, and infrastructure management.",
    skills: ["Cloud Basics", "Virtualization", "Networking", "Infrastructure"]
  },
  {
    title: "AWS Cloud Practitioner Track",
    issuer: "Amazon Web Services",
    badge: "AWS Track",
    description: "Specialized implementation track covering AWS Core Architecture, S3, EC2, IAM, Lambda, and CloudAutomation with Terraform.",
    skills: ["AWS Core", "Solutions Architecture", "Infrastructure Automation"]
  }
];

export const experienceList = [
  {
    role: "Web Development & Digital Marketing Intern",
    company: "TechDecodes",
    period: "Sep 2024 – May 2025",
    location: "Remote ",
    summary: "Contributed to website development, SEO optimization, and digital marketing initiatives while building responsive web solutions and improving overall website performance.",
    points: [
      "Developed 2+ responsive websites using WordPress and modern web technologies.",
      "Improved SEO performance and optimized backend workflows.",
      "Managed e-commerce platforms and digital marketing campaigns.",
      "Assisted in client presentations, content strategy, and website maintenance."
    ]
  },
  {
    role: "Cloud Computing Intern",
    company: "SparkIT",
    period: "Mar 2026 – Jun 2026",
    location: "Remote",
    summary: "Worked with AWS cloud services to build and manage cloud environments while gaining practical experience in cloud security, networking, and scalable application deployment.",
    points: [
      "Built and managed cloud environments using AWS services.",
      "Configured and monitored cloud resources with secure access controls.",
      "Assisted in deploying cloud-based applications following AWS best practices.",
      "Strengthened practical knowledge of cloud networking, infrastructure, and security."
    ]
  },
];

export const githubReposMock = [
  {
    name: "devops-command-center",
    description: "Cloud operations dashboard featuring Docker containerization, Jenkins CI/CD pipelines, deployment automation, and server monitoring.",
    language: "PHP",
    stars: 12,
    forks: 4
  },
  {
    name: "serverless-todo-app",
    description: "AWS serverless task management application built with Lambda, API Gateway, DynamoDB, Cognito, S3, and React.",
    language: "JavaScript",
    stars: 18,
    forks: 6
  },
  {
    name: "nirbhay-sos-app",
    description: "Android application for real-time emergency reporting using Firebase Authentication, Firestore, and Google Maps integration.",
    language: "Java",
    stars: 9,
    forks: 3
  },
  {
    name: "sanjeevni-health-system",
    description: "Healthcare management platform with PHP, MySQL, secure authentication, and patient record management.",
    language: "PHP",
    stars: 7,
    forks: 2
  }
];
