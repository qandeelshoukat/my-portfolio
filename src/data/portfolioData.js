export const profile = {
  name: 'Qandeel Shaukat',
  role: 'DevOps Engineer & Full-Stack Developer',
  email: 'qandeelshaukat911@gmail.com',
  phone: '+92 320-7710221',
  location: 'Lahore, Pakistan',
  github: 'https://github.com/qandeelshoukat',
  linkedin: 'https://www.linkedin.com/in/qandeel-shaukat/',
}

export const skillGroups = [
  { title: 'Cloud & DevOps', icon: 'cloud', summary: 'Automate delivery and modernize cloud infrastructure.', primary: ['Microsoft Azure', 'Azure DevOps', 'CI/CD Pipelines'], skills: ['Microsoft Azure', 'Azure DevOps', 'CI/CD Pipelines', 'GitHub Actions', 'Self-hosted Agents', 'YAML', 'Terraform', 'Linux', 'Ubuntu', 'Windows', 'Infrastructure as Code'] },
  { title: 'Containers', icon: 'container', summary: 'Package and deploy applications across environments.', primary: ['Docker', 'Kubernetes', 'Helm'], skills: ['Docker', 'Kubernetes', 'Helm'] },
  { title: 'Development', icon: 'code', summary: 'Build responsive interfaces and reliable backend services.', primary: ['JavaScript', 'React.js', 'Node.js'], skills: ['JavaScript', 'Python', 'C++', 'React.js', 'Node.js', 'Express.js', 'HTML', 'CSS', 'Bootstrap', 'REST APIs'] },
  { title: 'Databases', icon: 'database', summary: 'Model, query, and integrate application data.', primary: ['MongoDB', 'MySQL'], skills: ['MongoDB', 'MySQL'] },
  { title: 'Tools', icon: 'tool', summary: 'Collaborate, test, migrate, and validate software delivery.', primary: ['Git', 'GitHub', 'SonarQube'], skills: ['Git', 'GitHub', 'SonarQube', 'JMeter', 'Git-TFS', 'Azure DevOps Migration Tools'] },
  { title: 'AI / ML', icon: 'sparkles', summary: 'Explore computer vision and applied machine learning.', primary: ['OpenCV', 'dlib', 'TensorFlow'], skills: ['TensorFlow fundamentals', 'OpenCV', 'dlib', 'Machine Learning fundamentals'] },
]

export const experiences = [
  {
    company: 'Unity Developer Intern', role: 'Unity Developer Intern', team: 'Game UI, gameplay features & quality assurance', dates: 'November 2026 — December 2026', kind: 'Internship',
    points: [
      'Designed and implemented game user interfaces in Unity, including menus, HUD elements, and responsive UI layouts.',
      'Wrote C# scripts for UI behavior, gameplay features, and in-game interactions.',
      'Tested multiple game builds, reproduced bugs, and reported issues for fixes.',
      'Worked with Unity scenes, prefabs, assets, animations, and project builds.',
    ],
  },
  {
    company: 'Systems Limited', role: 'CDIS Intern', team: 'Cloud Digital Infrastructure & Security', dates: 'May 2026 — July 2026', kind: 'Internship',
    points: [
      'Contributed to a TFS-to-Azure DevOps migration, including TFVC repository migration to Git with Git-TFS.',
      'Worked with repository history, branches, labels, and changesets, alongside Azure DevOps Migration Tools.',
      'Handled migration of work items, users, teams, iterations, and area paths; worked with XML process templates.',
      'Validated migration results to help ensure data and project structure were preserved.',
    ],
  },
  {
    company: 'Systems Limited', role: 'DevOps Intern', team: 'VSI Cloud Modernization Services', dates: 'August 2025 — October 2025', kind: 'Internship',
    points: [
      'Worked with Azure DevOps pipelines and CI/CD automation in a cloud modernization context.',
      'Practiced Docker containerization and worked with Kubernetes and Helm.',
      'Used Terraform for infrastructure automation and integrated SonarQube into CI/CD workflows.',
      'Performed Linux administration and troubleshooting, using Git and GitHub for version control.',
    ],
  },
]

export const projects = [
  {
    number: '01', name: 'Microservices Application', category: 'FULL-STACK · BACKEND', accent: 'cyan', icon: 'container',
    summary: 'A Dockerized microservices application separating frontend and core business operations into independent services.',
    description: 'A Dockerized microservices application that separates a static frontend from independently running Node.js and Express services. Docker Compose orchestrates the frontend, user, product, order, and payment services for local multi-container deployment.',
    features: ['Separate frontend, user, product, order, and payment services', 'Node.js and Express service implementation', 'Docker containers for each application component', 'Docker Compose orchestration', 'HTML and CSS frontend', 'Independent service ports'],
    stack: ['JavaScript', 'Node.js', 'Express.js', 'Docker', 'Docker Compose', 'HTML', 'CSS'],
    repository: 'https://github.com/qandeelshoukat/micro-services-app', demo: '',
    featured: true, imageSide: 'left', images: ['/projects/microservices-application.svg'],
  },
  {
    number: '02', name: 'Azure DevOps CI/CD Pipeline', category: 'DEVOPS · MICROSERVICES', accent: 'blue', icon: 'cloud',
    summary: 'A change-detected Azure DevOps CI pipeline for a polyglot SmartRetail microservices application.',
    description: 'A production-style Azure DevOps pipeline for the SmartRetail application. The pipeline detects changes to Inventory, Order, and Notification services, reuses a shared build template, caches dependencies, runs service-specific builds and tests, and publishes test results through a self-hosted agent pool.',
    features: ['Inventory, Order, and Notification microservices', 'Change detection for modified services', 'Reusable build and test template', 'Dependency caching', 'Node.js, .NET/C#, and Python builds', 'Unit tests and coverage', 'Test result publishing', 'Self-hosted Azure DevOps agent'],
    stack: ['Azure DevOps', 'CI/CD', 'YAML', 'Node.js', 'C#', '.NET', 'Python', 'pytest', 'Build Pipelines', 'Artifacts', 'Self-hosted Agents'],
    repository: 'https://github.com/qandeelshoukat/SmartRetail-new', demo: 'https://lnkd.in/p/dqdZgmfG',
    featured: true, imageSide: 'right', images: ['/projects/azure-devops-cicd-3d.svg'],
  },
  {
    number: '03', name: 'TFS to Azure DevOps Migration', category: 'CLOUD · ENTERPRISE', accent: 'cyan', icon: 'git-branch',
    summary: 'An enterprise migration from Team Foundation Server to Azure DevOps, preserving source history and project structure.',
    description: 'A migration project covering TFVC repository conversion to Git and transfer of work items, teams, iterations, area paths, and project process templates. The resulting Azure DevOps environment was validated to preserve repository history and enterprise project structure.',
    features: ['TFVC-to-Git migration with Git-TFS', 'Repository history, branches, and changesets', 'Work item and team migration', 'Iteration and area path migration', 'XML process template handling', 'Azure DevOps Migration Tools', 'Post-migration validation'],
    stack: ['Azure DevOps', 'TFS', 'Git-TFS', 'TFVC', 'Git', 'XML', 'Migration Tools'],
    repository: '', demo: '', featured: true, imageSide: 'left',
    images: ['/projects/tfs-to-azure-devops-3d.svg'],
  },
  {
    number: '04', name: 'BrainShield', category: 'HEALTHCARE · AI / ML', accent: 'blue', icon: 'brain',
    summary: 'An AI-assisted stroke risk and prevention experience designed to make health guidance easier to understand and act on.',
    description: 'A MERN-based healthcare decision-support application that helps people explore stroke risk, monitor health information, and find preventive support. The interface brings risk assessment and care resources into one accessible experience.',
    features: ['AI-assisted risk assessment', 'Text and voice interaction', 'Brain image upload interface', 'Low, Medium, and High risk levels', 'Doctor and hospital contacts', 'Patient, doctor, caretaker, and admin roles', 'Health monitoring dashboard'],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'AI / ML'],
    repository: '', demo: '',
  },
  {
    number: '05', name: 'HR & Financial Management System', category: 'BUSINESS · FULL-STACK', accent: 'violet', icon: 'briefcase',
    summary: 'A full-stack business application that brings employee operations and financial workflows together.',
    description: 'A business management system combining HR administration with employee financial operations. Role-based access and practical workflows support everyday workforce management.',
    features: ['Employee management', 'Role-based authentication', 'Employee activation and deactivation', 'Attendance management through Excel imports', 'Employee advances', 'Hourly payroll calculations', 'Employee-specific PDF payslips'],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    repository: '', demo: '',
  },
  {
    number: '06', name: 'Face Attendance System with Voice Alerts', category: 'COMPUTER VISION · PYTHON', accent: 'violet', icon: 'brain',
    summary: 'A real-time face recognition attendance system with guided registration, CSV logging, and instant voice feedback.',
    description: 'A Python computer-vision application that registers multiple guided face poses, detects duplicate registrations, recognizes faces through a webcam, records attendance in CSV format, and announces confirmations using text-to-speech voice feedback.',
    features: ['Real-time face detection and recognition', 'Guided five-pose face registration', 'Duplicate face detection', 'Automatic CSV attendance logging', 'Text-to-speech attendance confirmation', 'OpenCV camera interface', 'DeepFace SFace recognition'],
    stack: ['Python', 'OpenCV', 'DeepFace', 'SFace', 'dlib', 'NumPy', 'Pandas', 'pyttsx3'],
    repository: 'https://github.com/qandeelshoukat/Face-Recognition-Attendance-System-with-Voice-Feedback', demo: '',
  },
  {
    number: '07', name: 'Online Banking System', category: 'FINTECH · MERN STACK', accent: 'blue', icon: 'database',
    summary: 'A full-stack banking application with secure authentication and account, transfer, and administration workflows.',
    description: 'A MERN application built around secure account access and banking operations. JWT authentication and bcrypt password hashing support sign-in flows, while REST APIs handle account management and fund transfers.',
    features: ['JWT authentication', 'Password hashing with bcrypt', 'Account management REST APIs', 'Fund transfer workflows', 'Administrative operations', 'Responsive React interface'],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'bcrypt'],
    repository: '', demo: '',
  },
  {
    number: '08', name: 'Hostel Management System', category: 'FULL-STACK · WEB APP', accent: 'cyan', icon: 'briefcase',
    summary: 'A hostel administration app for student registration, room allocation, fees, and complaints.',
    description: 'A Node.js and MongoDB application for common hostel operations, paired with a responsive admin dashboard and modular backend architecture.',
    features: ['Student registration', 'Room allocation', 'Fee management', 'Complaint handling modules', 'Responsive admin dashboard', 'Modular backend architecture'],
    stack: ['Node.js', 'Express.js', 'MongoDB'],
    repository: '', demo: '',
  },
]

export const education = {
  degree: 'BS Computer Science', school: 'Lahore Garrison University', completed: 'February 2026', cgpa: '3.29',
}

export const certifications = [
  { name: 'Python Programming', issuer: 'Coursera', mark: 'PY', tone: 'blue', image: '/certifications/python-programming.jpg' },
  { name: 'Cloud Computing & AWS VPC', issuer: 'Coursera', mark: 'CL', tone: 'orange', image: '/certifications/cloud-computing-aws-vpc.jpg' },
  { name: 'Agile Project Management', issuer: 'HP LIFE', mark: 'AG', tone: 'green', image: '/certifications/agile-project-management.jpg' },
  { name: 'Microsoft Azure Cognitive Services Project', issuer: 'Microsoft Azure', mark: 'AZ', tone: 'cyan', image: '/certifications/azure-cognitive-services.jpg' },
]
