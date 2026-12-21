import CyberDevItkPress from '@/assets/CyberDevItkPress.png'
import ShoeSenseAI from '@/assets/ShoeSenseAI.jpeg'
import web_margasari from '@/assets/web_margasari.png'
import KasHub from '@/assets/KasHub.png'
import Portofolio from '@/assets/Portofolio.png'
import ComplianceManagement from '@/assets/ComplianceManagement.png'
import CarMonitor from '@/assets/CarMonitor.png'

export const portfolioData = {
  personal: {
    name: 'Anugrah Alian',
    fullName: 'Anugrah Alian Putratama',
    title: ['Informatics Student', 'Network Engineer', 'Full-Stack Web Developer'],
    email: 'alianputratama@gmail.com',
    location: 'Balikpapan, Indonesia',
    cvUrl: 'https://drive.google.com/file/d/16Kn6LBaNH3Mkg3KTCFDo48Y0zv1liZYe/view?usp=drive_link',
    bio: 'Informatics student at Institut Teknologi Kalimantan with a background in Computer and Network Engineering. I build internal web applications and configure network infrastructure for operational reliability and security.',
  },
  social: {
    github: 'https://github.com/Alian13',
    linkedin: 'https://linkedin.com/in/anugrahalianputratama',
    instagram: 'https://instagram.com/anugrah_alian',
  },
  about: {
    university: 'Institut Teknologi Kalimantan',
    degree: 'Bachelor of Informatics',
    focus: 'Network Engineering, Cybersecurity, and Full-Stack Web',
    description:
      'I study Informatics while working across network operations, web security testing, and full-stack development. My recent work covers compliance tracking systems, fleet booking platforms, and MikroTik routing labs.',
  },
  coreSkills: [
    'Vue.js',
    'Laravel',
    'Tailwind CSS',
    'PostgreSQL',
    'Supabase',
    'Python',
    'MikroTik',
    'Cisco IOS',
    'Wireshark',
    'Burp Suite',
    'Kali Linux',
    'OSPF / BGP',
  ],
  skills: {
    networking: ['OSPF', 'BGP', 'MPLS', 'VPN', 'Firewall Configuration', 'Load Balancing'],
    security: [
      'Penetration Testing',
      'Network Security',
      'Vulnerability Assessment',
      'Incident Response',
      'Security Policies',
    ],
    programming: ['Python', 'JavaScript', 'Go', 'Bash', 'C++', 'SQL'],
    tools: ['Wireshark', 'Nmap', 'Burp Suite', 'Metasploit', 'Kali Linux', 'MikroTik', 'Cisco IOS'],
  },
  certifications: [
    {
      id: 1,
      title:
        'Skema Sertifikasi KKNI Level II pada Kompetensi Keahlian Teknik Komputer dan Jaringan',
      issuer: 'BNSP',
      date: '2023',
      credentialUrl: '',
    },
    {
      id: 2,
      title: 'MTCNA (MikroTik Certified Network Associate)',
      issuer: 'ID-Network',
      date: '2023',
      credentialUrl: '',
    },
    {
      id: 3,
      title: 'Smart Light: From Lasers to Quantum Communication',
      issuer: 'MOOC 2026 - Institut Teknologi Bandung',
      date: '2026',
      credentialUrl: '',
    },
    {
      id: 4,
      title: 'Machine Learning',
      issuer: 'MOOC 2026 - Institut Teknologi Bandung',
      date: '2026',
      credentialUrl: '',
    },
  ],
  projects: [
    {
      id: 7,
      title: 'Car Monitor',
      category: 'Full-Stack',
      description:
        "A vehicle monitoring and booking system for PLN UID Kaltimra's operational fleet. Staff book and track vehicle usage with scheduling conflicts blocked at the database level, live status updates, and admin-only driver account management via Vercel Serverless Functions.",
      image: CarMonitor,
      technologies: ['Vue.js', 'Vite', 'Pinia', 'Vue Router', 'Tailwind CSS', 'PostgreSQL', 'Supabase'],
      requirements: [
        'Vehicle booking and scheduling with automatic conflict detection',
        'Role-based access for SPV, Manager, and Driver',
        'Real-time booking status updates via Supabase Realtime',
        'Row Level Security (RLS) policies for role-scoped data access',
        'In-app notification bell and toast alerts',
        'Driver account management restricted to SPV role via serverless functions',
        'Automated booking status synchronization via scheduled cron job',
        'Mobile-ready responsive layout',
      ],
    },
    {
      id: 6,
      title: 'Compliance Management Office',
      category: 'Full-Stack',
      description:
        'A compliance tracking system built for PLN UID Kaltimra to support ISO 37001:2025 certification, replacing manual Google Drive evidence folders. It models a three-tier organizational hierarchy (Induk, Unit, ULP), routes evidence through role-based approvals, and tracks clauses, audit findings, and reference manuals per period.',
      image: ComplianceManagement,
      technologies: ['Vue.js', 'Laravel 11', 'MySQL', 'Sanctum', 'Tailwind CSS', 'Chart.js'],
      requirements: [
        'Multi-level organizational structure management (Induk / Unit / ULP)',
        'Role-based access control',
        'Two-path evidence submission and approval workflow',
        'Compliance clause and sub-clause management scoped per reporting period',
        'Audit findings tracking with PDF document upload',
        'Reference manual document repository',
        'In-app notifications and ZIP export for compliance reports',
        'Dashboard charts with Chart.js',
      ],
    },
    {
      id: 5,
      title: 'Personal Portfolio Website',
      category: 'Full-Stack',
      description:
        'My personal portfolio site built with Vue 3, Vite, Tailwind CSS, and Pinia, paired with a hidden Supabase-backed content manager for updating projects, experience, and certifications directly from the browser.',
      image: Portofolio,
      technologies: ['Vue 3', 'Vite', 'Tailwind CSS', 'Pinia', 'Supabase', 'Vue Router'],
      github: 'https://github.com/Alian13/Web_Portofolio',
      demo: 'https://alian13.github.io/Web_Portofolio/',
      requirements: [
        'Responsive single-page layout across phone, tablet, and desktop',
        'Category filtering and native dialog project inspection',
        'Hidden browser-based CMS backed by Supabase Auth and RLS',
        'Keyboard navigation and WCAG AA contrast checks',
      ],
    },
    {
      id: 4,
      title: 'KasHub: UMKM Financial Management System',
      category: 'Full-Stack',
      description:
        'A web-based financial management application for micro, small, and medium enterprises (MSMEs) covering inventory tracking, transaction logging, financial summaries, and PDF report exports.',
      image: KasHub,
      technologies: ['Vue 3', 'Vite', 'Pinia', 'Vue Router', 'Tailwind CSS', 'Axios', 'jsPDF'],
      github: 'https://github.com/Alian13/KasHub',
      requirements: [
        'Role-based authentication and authorization (RBAC)',
        'Financial dashboard and transaction summaries',
        'Inventory and stock tracking',
        'Transaction recording and monitoring',
        'Financial reporting with PDF export',
        'Notification center and alert management',
        'Session timeout and inactivity protection',
        'Responsive interface across screen sizes',
      ],
    },
    {
      id: 3,
      title: 'Web Application Penetration Testing',
      category: 'Cybersecurity',
      description:
        'Authorized penetration testing engagement to identify, validate, and document web application security vulnerabilities, followed by risk severity classification and remediation steps.',
      image: CyberDevItkPress,
      technologies: ['Burp Suite', 'Linux', 'Nikto', 'Dorking'],
      requirements: [
        'Reconnaissance and attack surface mapping',
        'Vulnerability discovery and validation',
        'OWASP Top 10 security assessment',
        'Authentication and session testing',
        'Security misconfiguration analysis',
        'Technical reporting and remediation guidance',
      ],
    },
    {
      id: 2,
      title: 'Website of Marga Sari Subdistrict, Balikpapan City',
      category: 'Full-Stack',
      description:
        'A digital archiving and public complaint tracking platform built for Margasari Village, Balikpapan under the Student Social Innovation Program, serving residents, RT leaders, and subdistrict staff.',
      image: web_margasari,
      technologies: ['Laravel 10', 'Blade', 'PHP 8', 'JavaScript', 'MySQL', 'Bootstrap 5'],
      github: 'https://github.com/Miftahul-Fauzi-Rifai/Website-Kelurahan-Margasari',
      demo: 'https://margasari-balikpapan.id/',
      requirements: [
        'Complaint submission and status tracking',
        'Digital document and archive management',
        'Role-based authentication and authorization',
        'Live complaint status monitoring',
        'File upload and storage validation',
        'Administrative reporting dashboard',
        'Google Maps API integration',
        'Responsive public service interface',
      ],
    },
    {
      id: 1,
      title: 'ShoeSense AI',
      category: 'AI / ML',
      description:
        'Web application that classifies shoe cleanliness levels and detects shoe materials using a Convolutional Neural Network (CNN) model. Users upload images or capture photos from a camera for classification.',
      image: ShoeSenseAI,
      technologies: ['Vue 3', 'Vite', 'Flask', 'TensorFlow', 'Keras', 'CNN Multilabel Model'],
      github: 'https://github.com/Alian13/ShoeSense-AI',
      requirements: [
        'Shoe image upload and camera capture',
        'Cleanliness level classification',
        'Shoe material detection and classification',
        'CNN-based multi-label prediction',
        'Flask API integration for model inference',
        'Computer vision preprocessing pipeline',
        'Responsive web interface',
      ],
    },
  ],
  experience: [
    {
      id: 6,
      title: 'Informatics Intern',
      company: 'PT PLN (Persero) Unit Induk Distribusi Kalimantan Timur dan Utara',
      date: 'Jul - Aug 2026',
      description:
        'Built two internal web applications for PLN UID Kaltimra supporting ISO compliance tracking and operational fleet booking across database schema design, backend APIs, and Vue.js interfaces.',
      highlights: [
        'Built the Compliance Excellent Program (CEP) system with Laravel middleware, migrations, API controllers, and a Vue.js submission frontend',
        'Implemented a two-path evidence submission and approval workflow across Induk, Unit, and ULP roles',
        'Built Car Monitor for vehicle booking and tracking with database-level conflict detection and live status updates',
        'Configured Row Level Security (RLS) policies and serverless functions for role-scoped access control',
        'Fixed authentication, file handling, and reactive loading defects while restructuring user permissions',
        'Delivered reporting charts and in-app notifications with Chart.js',
      ],
    },
    {
      id: 5,
      title: 'Algorithm and Programming Practicum Assistant Coordinator',
      company: 'Institut Teknologi Kalimantan',
      date: 'Feb 2026 - Jun 2026',
      description:
        'Led teaching assistants across programming practicum classes while guiding students through algorithm and debugging exercises.',
      highlights: [
        'Guided students in algorithm and programming concepts',
        'Assisted with debugging and code troubleshooting',
        'Managed and coordinated practicum assistants',
        'Organized practicum schedules and lab sessions',
        'Collaborated with lecturers in planning and monitoring practicum progress',
      ],
    },
    {
      id: 4,
      title: 'Computer Network Practicum Assistant',
      company: 'Institut Teknologi Kalimantan',
      date: 'Apr 2026 - Jun 2026',
      description:
        'Guided students during computer network laboratory sessions covering MikroTik RouterOS configuration based on MTCNA and MTCRE curricula.',
      highlights: [
        'Guided students in MikroTik RouterOS configuration and management',
        'Assisted with network troubleshooting and connectivity checks',
        'Explained static and dynamic routing topics',
        'Supported lab exercises aligned with MTCNA and MTCRE material',
        'Reviewed and graded student laboratory assignments',
      ],
    },
    {
      id: 3,
      title: 'Algorithm and Programming Practicum Assistant',
      company: 'Institut Teknologi Kalimantan',
      date: 'Sep 2025 - Now',
      description:
        'Assisted undergraduate students during Python programming laboratory sessions and assignment reviews.',
      highlights: [
        'Guided students in Python programming exercises',
        'Assisted with debugging and code troubleshooting',
        'Supported laboratory setup in Visual Studio Code',
        'Reviewed and evaluated practical assignments',
        'Explained core programming constructs and code structure',
      ],
    },
    {
      id: 2,
      title: 'Network Engineering Intern',
      company: 'PT PLN Icon Plus',
      date: '2023',
      description:
        'Supported network infrastructure operations, wireless deployment, and daily connectivity maintenance.',
      highlights: [
        'Assisted in troubleshooting network connectivity issues',
        'Monitored network performance and service quality',
        'Supported wireless network deployment and maintenance',
        'Collaborated with engineering teams on operational tasks',
        'Documented technical findings and maintenance activities',
      ],
    },
    {
      id: 1,
      title: 'Network Engineer Intern',
      company: 'PT Karunia Armada Indonesia',
      date: '2022',
      description: 'Handled local network troubleshooting, hardware diagnostics, and workstation maintenance.',
      highlights: [
        'Troubleshot computer hardware and software issues',
        'Performed computer maintenance and system checks',
        'Assisted staff with network and workstation troubleshooting',
      ],
    },
  ],
}
