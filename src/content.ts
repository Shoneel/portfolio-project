import aboutImage from "./assets/about.jpg";
import profileImage from "./assets/profile.jpg";

export const brandName = "Shoneel Kumar";

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const heroStats = [
  { value: 5, suffix: "+", label: "Years experience" },
  { value: 6, suffix: "+", label: "Enterprise initiatives" },
  { value: 30, suffix: "%", label: "Faster deployments" },
] as const;

export const skillGroups = [
  {
    title: "Software Engineering",
    code: "01 / Applications",
    items: ["Python", "JavaScript", "TypeScript", "PHP", "C++", "SQL", "React.js", "Next.js", "Vue.js", "Laravel", "Flask", "NestJS"],
  },
  {
    title: "Platform & DevOps",
    code: "02 / Delivery",
    items: ["GitHub Actions", "AWS CodePipeline", "Docker", "Kubernetes", "Terraform", "CloudFormation", "Traefik", "Linux", "Bash/Shell", "GHCR"],
  },
  {
    title: "Cloud & Data",
    code: "03 / Infrastructure",
    items: ["AWS", "Azure DevOps", "Oracle IaaS", "PostgreSQL", "MySQL", "SQL Server", "NoSQL", "Redis", "Supabase", "Prisma"],
  },
  {
    title: "Security & AI",
    code: "04 / Intelligence",
    items: ["OAuth/OIDC", "JWT", "RBAC", "OpenAPI", "Prometheus", "Grafana", "Claude Code", "OpenAI Codex", "GitHub Copilot", "Prompt Engineering"],
  },
] as const;

export const services = [
  {
    number: "01",
    title: "Enterprise Software Engineering",
    description: "Secure, maintainable applications and APIs designed from architecture through production for operationally critical workflows.",
    capabilities: ["Full-stack platforms", "RESTful APIs", "System modernization"],
  },
  {
    number: "02",
    title: "Platform & DevOps Engineering",
    description: "Cloud infrastructure, container platforms, and automated delivery pipelines that improve reliability, deployment velocity, and developer experience.",
    capabilities: ["CI/CD automation", "Containers and IaC", "Monitoring and logging"],
  },
  {
    number: "03",
    title: "Digital Transformation",
    description: "Cross-functional systems that unify fragmented business processes, reduce manual work, and give teams better operational visibility.",
    capabilities: ["Process automation", "Management systems", "Executive reporting"],
  },
  {
    number: "04",
    title: "AI-Assisted Engineering",
    description: "Practical developer automation using modern coding agents, prompt engineering, and AI-supported workflows without compromising engineering standards.",
    capabilities: ["Developer automation", "AI coding workflows", "Prompt engineering"],
  },
] as const;

export const credentials = [
  {
    label: "Education",
    value: "Bachelor of Software Engineering",
    detail: "University of the South Pacific",
  },
  {
    label: "Agile Leadership",
    value: "Certified ScrumMaster",
    detail: "CSM certification",
  },
  {
    label: "Cloud & Engineering",
    value: "AWS, OCI, Cybersecurity & DevOps",
    detail: "Cloud, programming, security, and delivery certifications",
  },
] as const;

export const experience = [
  {
    role: "Software Engineer",
    company: "Water Authority of Fiji",
    location: "Fiji",
    period: "Oct 2023 - Present",
    summary: "Leading digital transformation and large-scale software initiatives across customer service, finance, ICT, and water operations while developing secure applications, management systems, and automated processes.",
  },
  {
    role: "Software Engineer",
    company: "Capmation Inc.",
    location: "United States",
    period: "Jan 2022 - May 2023",
    summary: "Modernized client platforms across healthcare, finance, and manufacturing using AWS, Docker, Kubernetes, CloudFormation, and automated delivery pipelines, reducing deployment time by 30% and infrastructure costs by 50%.",
  },
  {
    role: "Project Management Intern",
    company: "KDi Asia / DigitalFiji",
    location: "Singapore",
    period: "Jan 2021 - Aug 2021",
    summary: "Supported the Government of Fiji's DigitalFIJI programme through incident management, operating procedures, business-process mapping, and cross-department process improvement.",
  },
] as const;

export const projects = [
  {
    title: "Biometric Time & Attendance",
    category: "Enterprise workforce system",
    summary: "Implemented fingerprint and facial-recognition attendance with PayGlobal integration, role-based administration, and managed physical devices, reducing payroll discrepancies by 95%.",
    art: "biometric",
    tags: ["Biometrics", "RBAC", "PayGlobal", "Systems Integration"],
    liveUrl: undefined,
    status: "Production system",
  },
  {
    title: "Enterprise ICT Asset Management",
    category: "Operational platform",
    summary: "Built a relational asset platform with secure REST APIs, authentication, granular RBAC, audit logs, inventory workflows, advanced search, and real-time reporting.",
    art: "asset-registry",
    tags: ["REST APIs", "Relational Data", "RBAC", "Audit Logging"],
    liveUrl: undefined,
    status: "Enterprise delivery",
  },
  {
    title: "Real-Time Reporting Dashboard",
    category: "Data & analytics",
    summary: "Designed a modular business-intelligence platform with secure multi-source APIs, customizable live dashboards, permission management, and governance-focused audit trails.",
    art: "dashboard",
    tags: ["Data Visualization", "Secure APIs", "Analytics", "Governance"],
    liveUrl: undefined,
    status: "Enterprise delivery",
  },
  {
    title: "Container Platform & Security",
    category: "Platform engineering",
    summary: "Introduced Docker-based service and database deployments on hardened Linux, automated CI/CD, WAF and SSL protection, reverse proxies, Prometheus, and Uptime Kuma monitoring.",
    art: "containers",
    tags: ["Docker", "Linux", "CI/CD", "Prometheus"],
    liveUrl: undefined,
    status: "Production infrastructure",
  },
  {
    title: "HGR Cloud Modernization",
    category: "AWS microservices",
    summary: "Designed cloud microservices and automated delivery for HGR Industrial Suppliers using ECR, ELB, ECS, RDS, S3, EC2, GitHub Actions, Docker, and CloudWatch.",
    art: "cloud",
    tags: ["AWS", "Microservices", "GitHub Actions", "CloudWatch"],
    liveUrl: undefined,
    status: "Client infrastructure",
  },
  {
    title: "Komplyd API Infrastructure",
    category: "Infrastructure automation",
    summary: "Automated secure API infrastructure with CloudFormation and AWS Lambda, including build, QA, deployment, and monitoring workflows across CodeBuild, CodePipeline, CodeDeploy, and CloudWatch.",
    art: "pipeline",
    tags: ["CloudFormation", "AWS Lambda", "CodePipeline", "CloudWatch"],
    liveUrl: undefined,
    status: "Client infrastructure",
  },
] as const;

export const contactMethods = [
  { label: "Email", value: "shoneelkumar@gmail.com", href: "mailto:shoneelkumar@gmail.com" },
  { label: "Phone", value: "+679 9024790", href: "tel:+6799024790" },
  { label: "Portfolio", value: "shoneel.github.io/dev", href: "https://shoneel.github.io/dev" },
  { label: "Resume", value: "Available on request", href: "#contact" },
] as const;

export const profileAsset = profileImage;
export const aboutAsset = aboutImage;
