import profileImg from '../../assets/Profileimage.jpeg';
import pahalImg from '../../assets/pahal.jpeg';
import bagalkotImg from '../../assets/Bagalkot.jpeg';
import bagalkot2Img from '../../assets/bagalkot2.jpeg';
import hubliImg from '../../assets/hubli.jpeg';
import belagaviImg from '../../assets/belagavi.jpeg';
import convocationImg from '../../assets/convocation.jpeg';
import degreeImg from '../../assets/degree.jpeg';
import ballariImg from '../../assets/ballari.jpeg';
import resumePdf from '../../assets/Akash_Garagad_Resume.pdf';

export const DEFAULT_PROFILE = {
  name: 'Akash Garagad',
  headline: 'Technical Support Engineer L1.',
  bio: 'As a BCA graduate and IT Technical Support Engineer (L1) with 6+ months of hands-on experience, I specialize in hardware and software troubleshooting, Windows administration, network support, and IT infrastructure management. I focus on resolving technical challenges, maintaining system reliability, and providing efficient end-user support. I am passionate about technology, continuous learning, and developing my expertise in networking, Windows Server, and IT infrastructure.',
  location: 'Karnataka, India',
  email: 'akashgaragad2005@gmail.com',
  profile_image: profileImg,
  resume_url: resumePdf,
  is_published: true,
};

export const DEFAULT_SKILLS = [
  { name: 'IT Technical Support', category: 'IT Support', proficiency: 95, display_order: 1, is_published: true },
  { name: 'Hardware Troubleshooting', category: 'IT Support', proficiency: 92, display_order: 2, is_published: true },
  { name: 'Software Troubleshooting', category: 'IT Support', proficiency: 92, display_order: 3, is_published: true },
  { name: 'Windows OS', category: 'Systems', proficiency: 94, display_order: 4, is_published: true },
  { name: 'Windows Server', category: 'Systems', proficiency: 85, display_order: 5, is_published: true },
  { name: 'Networking', category: 'Networking', proficiency: 88, display_order: 6, is_published: true },
  { name: 'LAN & Wi-Fi', category: 'Networking', proficiency: 90, display_order: 7, is_published: true },
  { name: 'TCP/IP', category: 'Networking', proficiency: 86, display_order: 8, is_published: true },
  { name: 'DNS & DHCP', category: 'Networking', proficiency: 85, display_order: 9, is_published: true },
  { name: 'Active Directory', category: 'Systems', proficiency: 84, display_order: 10, is_published: true },
  { name: 'IT Asset Management', category: 'Operations', proficiency: 88, display_order: 11, is_published: true },
  { name: 'Ticket Management', category: 'Operations', proficiency: 92, display_order: 12, is_published: true },
  { name: 'Printer & Scanner Support', category: 'IT Support', proficiency: 90, display_order: 13, is_published: true },
  { name: 'Router & Access Point', category: 'Networking', proficiency: 86, display_order: 14, is_published: true },
  { name: 'CCTV & NVR Support', category: 'Infrastructure', proficiency: 84, display_order: 15, is_published: true },
  { name: 'VMware', category: 'Virtualization', proficiency: 80, display_order: 16, is_published: true },
  { name: 'Remote Desktop Support', category: 'IT Support', proficiency: 94, display_order: 17, is_published: true },
  { name: 'Incident Management', category: 'Operations', proficiency: 90, display_order: 18, is_published: true },
];

export const DEFAULT_EXPERIENCES = [
  {
    company: 'Terait Technologies Pvt Ltd',
    job_title: 'IT Technical Support Engineer (L1)',
    description: 'Hardware & software troubleshooting, Windows administration, LAN/Wi-Fi support, Active Directory, ticket & incident management, and end-user support.',
    start_date: '2026-06-01',
    end_date: null,
    is_current: true,
    display_order: 1,
    is_published: true,
  },
  {
    company: 'Vivaansha Systems Pvt Ltd',
    job_title: 'Python & Machine Learning Intern',
    description: 'Built predictive modeling and NLP data preprocessing solutions using Python, NumPy, Pandas, and Scikit-learn.',
    start_date: '2026-01-01',
    end_date: '2026-04-30',
    is_current: false,
    display_order: 2,
    is_published: true,
  },
  {
    company: 'Self-directed Projects',
    job_title: 'Open Source Developer',
    description: 'Designed and developed full-stack React web apps, Python automation tools, and portfolio systems.',
    start_date: '2024-01-01',
    end_date: null,
    is_current: true,
    display_order: 3,
    is_published: true,
  },
  {
    company: "KLE Society's College of BCA Mahalingapur, Bagalkot University",
    job_title: 'Bachelor of Computer Applications (BCA)',
    description: 'Graduated with 8.9 CGPA. Participated in 6 hackathons across Karnataka & Mumbai.',
    start_date: '2023-06-01',
    end_date: '2026-05-01',
    is_current: false,
    display_order: 4,
    is_published: true,
  },
  {
    company: 'SBH Government PU College Yadahalli',
    job_title: 'XII – Commerce with Computer Science',
    description: 'Higher Secondary Education focused on computer science fundamentals.',
    start_date: '2022-06-01',
    end_date: '2023-04-01',
    is_current: false,
    display_order: 5,
    is_published: true,
  },
  {
    company: 'Government High School Belagali',
    job_title: 'X – SSLC',
    description: 'Secondary School Leaving Certificate.',
    start_date: '2021-06-01',
    end_date: '2022-04-01',
    is_current: false,
    display_order: 6,
    is_published: true,
  },
];

export const DEFAULT_PROJECTS = [
  {
    title: 'Resume Screening & Ranking System',
    description:
      'An automated screening tool that extracts skills, education, and experience from resumes using NLP techniques (NLTK, spaCy) and ranks them based on job descriptions.',
    image_url:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop',
    github_url: 'https://github.com/AkashGaragad',
    live_url: '',
    technologies: ['Python', 'Machine Learning', 'NLTK', 'spaCy'],
    display_order: 1,
    is_published: true,
  },
  {
    title: 'Machine Learning Solutions',
    description:
      'Predictive modeling and data preprocessing solutions developed during internship, utilizing libraries like NumPy, Pandas, and Scikit-learn for real-world datasets.',
    image_url:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    github_url: 'https://github.com/AkashGaragad',
    live_url: '',
    technologies: ['Data Science', 'NLP', 'Pandas', 'Scikit-learn'],
    display_order: 2,
    is_published: true,
  },
  {
    title: 'Interactive Developer Portfolio',
    description:
      'A dynamic, CMS-driven developer portfolio with a private Supabase admin dashboard, cloud media storage, and live content management.',
    image_url:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2070&auto=format&fit=crop',
    github_url: 'https://github.com/AkashGaragad/My-Portfolio',
    live_url: '',
    technologies: ['React', 'Tailwind CSS', 'Supabase'],
    display_order: 3,
    is_published: true,
  },
  {
    title: 'Network Diagnostics Dashboard',
    description:
      'A diagnostic dashboard representing network connectivity, hardware diagnostics, and workstation status reports for IT support departments.',
    image_url:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2070&auto=format&fit=crop',
    github_url: 'https://github.com/AkashGaragad',
    live_url: '',
    technologies: ['IT Support', 'Networking', 'Diagnostics'],
    display_order: 4,
    is_published: true,
  },
];

export const DEFAULT_BLOGS = [
  {
    title: 'Essential L1 IT Troubleshooting Checklist for Faster Incident Resolution',
    slug: 'essential-l1-it-troubleshooting-checklist',
    excerpt:
      'A structured approach to diagnosing Windows OS, DNS/DHCP, and hardware issues before escalating tickets to L2 infrastructure teams.',
    content: `## Why Structured Diagnostics Matter\n\nWhen handling high-volume end-user tickets, jumping straight to reboots or ticket escalation wastes valuable SLA time. A repeatable Layer-by-Layer workflow solves over 70% of L1 incidents cleanly.\n\n### 1. Identify Scope & Recent Changes\n- Is the issue affecting a single workstation, a subnet, or the entire office?\n- Did a recent Windows Update, driver install, or network change occur?\n\n### 2. Verify Network Fundamentals\n- Check physical link / Wi-Fi association.\n- Run \`ipconfig /all\` to validate DHCP lease, default gateway, and DNS server assignment.\n- Test \`ping\` to gateway and \`nslookup\` for internal & external name resolution.\n\n### 3. Check Logs & Resource Utilization\n- Inspect Task Manager and Event Viewer (System & Application logs) for disk, memory, or service crashes.\n- Document every diagnostic step directly in the ticket before escalating.`,
    cover_image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop',
    status: 'published',
    published_at: '2026-06-15T10:00:00Z',
  },
  {
    title: 'Setting Up Active Directory & Group Policy Basics for Small Offices',
    slug: 'active-directory-group-policy-basics',
    excerpt:
      'Key takeaways from managing user provisioning, OU structure, password policies, and mapped network drives in Windows Server environments.',
    content: `## Centralizing Identity with Active Directory\n\nActive Directory Domain Services (AD DS) simplifies workstation administration across growing teams.\n\n### Core Best Practices\n1. **Organize OUs by Department & Role** so Group Policy Objects (GPOs) apply predictably.\n2. **Enforce Least Privilege** by separating standard domain user accounts from administrative credentials.\n3. **Standardize Onboarding** with reusable user templates, security groups, and automated drive mappings.`,
    cover_image:
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1600&auto=format&fit=crop',
    status: 'published',
    published_at: '2026-07-02T10:00:00Z',
  },
];

export const DEFAULT_GALLERY = [
  { title: 'Pahal Hackathon – Sangli', description: 'Secured 1st Prize', category: 'Hackathon', image_url: pahalImg, display_order: 1, is_published: true },
  { title: 'Wave 3.0 Hackathon', description: 'Bagalkot - Participant', category: 'Hackathon', image_url: bagalkotImg, display_order: 2, is_published: true },
  { title: 'IndiaNext Hackathon', description: 'Mumbai - Top 30 teams in India', category: 'Hackathon', image_url: bagalkot2Img, display_order: 3, is_published: true },
  { title: 'Hack Arena Hackathon', description: 'Hubballi - Participant', category: 'Hackathon', image_url: hubliImg, display_order: 4, is_published: true },
  { title: 'TechNova Event', description: 'Belagavi - Secured 3rd Prize', category: 'Hackathon', image_url: belagaviImg, display_order: 5, is_published: true },
  { title: 'Ekathva 3.0 Hackathon', description: 'Ballari - Secured 3rd Prize', category: 'Hackathon', image_url: ballariImg, display_order: 6, is_published: true },
  { title: 'Convocation Day', description: 'Convocation', category: 'Milestone', image_url: convocationImg, display_order: 7, is_published: true },
  { title: 'End Of BCA Degree', description: 'End Of BCA Degree', category: 'Milestone', image_url: degreeImg, display_order: 8, is_published: true },
];

export const DEFAULT_SITE_SETTINGS = {
  brand: {
    brandName: 'AKASH',
    heroBadge: 'Available for new opportunities',
    heroTitleLine1: 'Technical Support',
    heroTitleLine2: 'Engineer L1.',
    heroSummary:
      'BCA Graduate & IT Technical Support Engineer with 6+ months of hands-on experience in IT support, hardware and software troubleshooting, networking, and IT infrastructure management. Passionate about technology, problem-solving, and continuous learning.',
    footerText: 'Akash. Portfolio.',
  },
  about_extras: {
    headlinePrefix: 'I deliver reliable IT solutions and keep technology running smoothly with',
    headlineHighlight: 'efficient systems.',
    secondaryBio:
      'My hackathon achievements and academic performance reflect a standard of quality, analytical thinking, and collaboration. I thrive on creating digital products and IT environments that are optimized for speed, reliability, and accessibility.',
    badgeLabel: 'BCA',
    badgeSublabel: 'Graduate 2026',
    stats: [
      { value: '6', label: 'Hackathons' },
      { value: '8.9', label: 'BCA CGPA' },
      { value: '100%', label: 'Dedicated' },
    ],
  },
  skill_pillars: [
    {
      title: 'Networking & IT Infrastructure',
      desc: 'Supporting LAN, Wi-Fi, routers, access points, printers, scanners, and IT infrastructure while maintaining reliable system connectivity.',
    },
    {
      title: 'IT Asset & Service Management',
      desc: 'Managing IT assets, tracking inventory, handling support tickets, resolving incidents, and ensuring timely technical assistance to end users.',
    },
    {
      title: 'IT Support & Troubleshooting',
      desc: 'Diagnosing hardware and software issues, configuring networks, and supporting desktop systems.',
    },
  ],
  certifications: [
    {
      title: 'Google AI Essentials',
      issuer: 'Google | Coursera',
      desc: 'Covers fundamental concepts of artificial intelligence, practical applications of AI tools, and prompt engineering.',
      link: 'https://www.coursera.org/verify/CHR2QS2IMD6O',
    },
    {
      title: 'The Bits and Bytes of Computer Networking',
      issuer: 'Google | Coursera',
      desc: 'Covers networking technologies, TCP/IP protocols, network services (DNS, DHCP), and routing.',
      link: 'https://www.coursera.org/verify/0EDQWYCEO4YU',
    },
    {
      title: 'Technical Support Fundamentals',
      issuer: 'Google | Coursera',
      desc: 'Covers customer support, hardware diagnostics, operating systems, networking, and security concepts.',
      link: 'https://www.coursera.org/verify/JC77ADN2UFN3',
    },
  ],
  contact: {
    heading: "Let's create something",
    headingItalic: 'extraordinary.',
    subtext: "I'm currently available for full-time roles, freelance projects, and creative collaborations.",
    email: 'akashgaragad2005@gmail.com',
    location: 'Karnataka, India',
    formEnabled: true,
    web3formsAccessKey: '',
  },
  socials: {
    github: 'https://github.com/AkashGaragad',
    linkedin: 'https://www.linkedin.com/in/akash-garagad',
    x: 'https://x.com/AkashGaragad',
  },
  seo: {
    siteTitle: 'Akash Garagad | Portfolio - IT Technical Support & Developer',
    metaDescription:
      'Portfolio of Akash Garagad, a BCA Graduate (2026), IT Technical Support Engineer & Python/Web Developer.',
    metaKeywords: 'Akash Garagad, Portfolio, IT Technical Support, Python Developer, Networking, VMware, React',
  },
};
