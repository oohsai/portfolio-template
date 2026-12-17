type Job = {
  org: string
  role: string
  when: string
  where: string
  points: string[]
}

type School = {
  school: string
  degree: string
  when: string
  where: string
}

export const me = {
  name: 'Sady Sai Kiran Reddy',
  handle: 'oohsai',
  email: 'sadyskiran@gmail.com',
  github: 'https://github.com/oohsai',
  linkedin: 'https://www.linkedin.com/in/oohsai',
}

export const featured = [
  {
    name: 'Distributed Workflow Engine (Zapier)',
    line: 'Kafka outbox pipeline with a Next.js workflow builder.',
    href: 'https://github.com/oohsai/zapier-demo',
  },
  {
    name: 'Blog-It',
    line: 'Medium-style blog on Cloudflare Workers.',
    href: 'https://github.com/oohsai/Blog-it',
  },
  {
    name: 'Solana Token Launchpad',
    line: 'Create SPL tokens from a browser wallet.',
    href: 'https://github.com/oohsai/tokenLaunchPad',
  },
  {
    name: 'FPGA IEEE-754 FPU & CNN Acceleration',
    line: 'IEEE-754 FPU in VHDL on an Artix-7 FPGA.',
    when: '2023 – 2025',
  },
]

export const career: Job[] = [
  {
    org: 'Deloitte USI',
    role: 'Analyst, Software Systems & Identity Infrastructure',
    when: 'Jan 2026 – Present',
    where: 'Hyderabad, India',
    points: [
      'Operate and support identity platforms on SailPoint ISC (TypeScript) and Oracle Identity Manager (Java).',
      'Provide on-call production support, triage failed jobs and access requests, and run root-cause analysis.',
      'Automate operational and compliance reporting under strict change-approval controls.',
    ],
  },
  {
    org: 'Wavemetrik Technologies',
    role: 'Full Stack Developer – Intern',
    when: 'Nov 2024 – Apr 2025',
    where: 'Remote',
    points: [
      'Built a Wi-Fi analytics platform on Node.js and React, with real-time streams for 50+ concurrent clients.',
      'Designed PostgreSQL logging schemas for RSSI, throughput, packet loss and latency.',
      'Added Prometheus metrics, dashboards and alerts, with centralized ELK logging.',
    ],
  },
]

export const education: School[] = [
  {
    school: 'Army Institute of Technology',
    degree: 'B.E. Electronics & Telecommunication (ENTC), 8.20 CGPA',
    when: '2021 – 2025',
    where: 'Pune, Maharashtra',
  },
  {
    school: 'Army Public School',
    degree: '12th Grade, 88%',
    when: '2019 – 2020',
    where: 'Secunderabad, Telangana',
  },
]

export const certs = [
  { name: 'Learn JAVA Programming – Beginner to Master', href: 'https://www.udemy.com/certificate/UC-7c7bab0f-dce2-4cf3-afe0-868db46bb7f4/' },
  { name: 'Oracle Cloud Infrastructure 2024 GenAI Certified Professional', href: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=A761E46604A011466E45D35847D76A39BFEDC24212D64911F5BE4A0EED9EE531' },
  { name: 'Cisco Introduction to Cybersecurity', href: 'https://www.linkedin.com/in/oohsai/details/certifications/1707743793725/single-media-viewer/?profileId=ACoAADf0afMB9d8uIvKp0eBoc5XuMsOk21Uz4Mc' },
  { name: 'Learn Jenkins (CI/CD)', href: 'https://learn.kodekloud.com/certificate/2D120D57BF41-2DEF1FD52278-2D120724AE99' },
]
