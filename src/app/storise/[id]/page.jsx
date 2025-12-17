import React from 'react';

const StoryDetails = async ({ params }) => {
    // ... আপনার devStories array এখানে থাকবে ...
  
    const devStories = [
  {
    "id": 1,
    "name": "Ariful Islam",
    "experience": "8 Years",
    "about": "Ariful is a seasoned Full-stack Developer with over 8 years of professional experience in designing, developing, and deploying scalable web applications using the MERN stack.",
    "story": "His journey began in a small village where internet access was a luxury. Despite the challenges, he taught himself programming on an old laptop.",
    "skills": ["JavaScript", "React", "Node.js", "Express", "MongoDB", "AWS", "Docker", "Kubernetes", "GraphQL", "TypeScript"],
    "designation": "Senior Software Architect & Technical Lead\n1. Overseeing software development lifecycle.\n2. Designing scalable microservices.\n3. Mentoring junior developers.\n4. Implementing CI/CD pipelines.\n5. Ensuring code quality reviews.\n6. Optimizing database performance.\n7. Collaborating with product managers.\n8. Managing cloud infrastructure.\n9. Conducting technical feasibility.\n10. Implementing security protocols.\n11. Driving innovation in AI.\n12. Troubleshooting production issues.\n13. Enhancing user experience.\n14. Leading agile sprint planning.\n15. Maintaining documentation.\n16. Integrating third-party APIs.\n17. Developing mobile apps.\n18. Promoting growth culture.\n19. Reporting to stakeholders.\n20. Managing technical debt.",
    "image": "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg"
  },
  {
    "id": 2,
    "name": "Nusrat Jahan",
    "experience": "10 Years",
    "about": "Nusrat is a visionary Frontend Architect and UI/UX Specialist with a decade of experience in creating immersive digital experiences.",
    "story": "Nusrat started her career as a graphic designer but soon realized that she wanted to bring her static designs to life through code.",
    "skills": ["React", "Next.js", "Tailwind CSS", "Figma", "Adobe XD", "Redux", "Sass", "Web Accessibility", "Framer Motion", "Jest"],
    "designation": "Lead Frontend Engineer & UX Director\n1. Defining frontend architecture.\n2. Designing design systems.\n3. Ensuring web accessibility.\n4. Leading framework transitions.\n5. Optimizing web performance.\n6. Pixel-perfect implementation.\n7. State management logic.\n8. Advanced CSS animations.\n9. Conducting usability tests.\n10. Prototyping new features.\n11. Training frontend teams.\n12. Cross-browser compatibility.\n13. Managing frontend security.\n14. Building component libraries.\n15. Implementing SEO practices.\n16. Streamlining build processes.\n17. API contract design.\n18. User-centric advocacy.\n19. Researching UI trends.\n20. Stakeholder communication.",
    "image": "https://images.pexels.com/photos/1181682/pexels-photo-1181682.jpeg"
  },
  {
    "id": 3,
    "name": "Rakib Hossain",
    "experience": "7 Years",
    "about": "Rakib is a Backend specialist focused on Distributed Systems and High-Performance Computing. He is an expert in Go, Python, and Rust.",
    "story": "A mathematics prodigy, Rakib found his calling in backend logic. He loves the challenge of handling millions of requests per second.",
    "skills": ["Go", "Python", "Rust", "PostgreSQL", "Redis", "Kafka", "Microservices", "Elasticsearch", "gRPC", "Linux"],
    "designation": "Backend Systems Architect\n1. Designing core API logic.\n2. Database schema optimization.\n3. Load balancing management.\n4. Real-time data processing.\n5. Implementing gRPC services.\n6. Managing Redis caching.\n7. Server-side security.\n8. Writing unit & integration tests.\n9. Containerization with Docker.\n10. Kubernetes orchestration.\n11. Log analysis & monitoring.\n12. Handling data migration.\n13. Optimizing search queries.\n14. Message queue implementation.\n15. Auth & Permission systems.\n16. Backing up critical data.\n17. Performance benchmarking.\n18. Refactoring legacy code.\n19. Technical documentation.\n20. Incident response lead.",
    "image": "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
  },
  {
    "id": 4,
    "name": "Sumaiya Akter",
    "experience": "5 Years",
    "about": "Sumaiya is an expert Mobile Developer building high-performance iOS and Android applications. She specializes in Flutter and React Native.",
    "story": "She developed her first mobile game in high school. Since then, her passion for mobile user interfaces has driven her to build apps used by millions.",
    "skills": ["Flutter", "Dart", "React Native", "Swift", "Kotlin", "Firebase", "App Store Optimization", "SQLite", "State Management", "Git"],
    "designation": "Senior Mobile App Developer\n1. Cross-platform app development.\n2. UI/UX implementation for mobile.\n3. Native module integration.\n4. App performance optimization.\n5. State management architecture.\n6. Pushing apps to stores.\n7. Handling push notifications.\n8. Integrating local storage.\n9. Offline-first app design.\n10. Code refactoring for mobile.\n11. Unit testing mobile components.\n12. Continuous integration for mobile.\n13. Bug tracking and fixing.\n14. Collaborative design reviews.\n15. Battery usage optimization.\n16. Memory leak prevention.\n17. Deep linking implementation.\n18. Biometric auth integration.\n19. Handling API integrations.\n20. Cross-device testing.",
    "image": "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg"
  },
  {
    "id": 5,
    "name": "Tanvir Rahman",
    "experience": "6 Years",
    "about": "Tanvir is a Data Scientist and AI Researcher with a focus on Deep Learning and Natural Language Processing.",
    "story": "Coming from a background in Physics, Tanvir shifted to AI when he saw the potential of data to transform healthcare.",
    "skills": ["Python", "TensorFlow", "PyTorch", "Scikit-Learn", "Pandas", "SQL", "NLP", "Computer Vision", "Tableau", "Keras"],
    "designation": "Principal Data Scientist\n1. Building machine learning models.\n2. Data cleaning and preprocessing.\n3. Exploratory data analysis.\n4. Deep learning research.\n5. Deploying models to production.\n6. Creating data visualizations.\n7. Automating data pipelines.\n8. Statistical hypothesis testing.\n9. Feature engineering.\n10. Optimizing model accuracy.\n11. Working with Big Data tools.\n12. Natural Language Processing.\n13. Computer Vision applications.\n14. A/B testing management.\n15. Presenting insights to C-suite.\n16. Developing internal AI tools.\n17. Researching new algorithms.\n18. Mentoring data analysts.\n19. Ensuring data privacy compliance.\n20. Managing ETL processes.",
    "image": "https://images.pexels.com/photos/2589653/pexels-photo-2589653.jpeg"
  },
  {
    "id": 6,
    "name": "Farhana Yasmin",
    "experience": "7 Years",
    "about": "Farhana is a DevOps Engineer focused on infrastructure automation and site reliability.",
    "story": "She started as a sysadmin and realized that automation is the key to sanity in modern tech. Now she builds robust pipelines.",
    "skills": ["Terraform", "Ansible", "Jenkins", "AWS", "Azure", "Linux", "Prometheus", "Grafana", "Bash", "CircleCI"],
    "designation": "Senior DevOps & SRE Engineer\n1. Automating infrastructure.\n2. Managing cloud resources.\n3. Setting up CI/CD pipelines.\n4. Monitoring system uptime.\n5. Incident management.\n6. Security hardening.\n7. Backup and recovery.\n8. Scalability planning.\n9. Managing DNS and networking.\n10. Writing automation scripts.\n11. Cost optimization in cloud.\n12. Log aggregation.\n13. Performance auditing.\n14. Container orchestration.\n15. Managing secrets safely.\n16. Implementing disaster recovery.\n17. High availability setup.\n18. Collaborating with developers.\n19. Training teams on DevOps.\n20. Maintaining server health.",
    "image": "https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg"
  },
  {
    "id": 7,
    "name": "Mahmudul Hasan",
    "experience": "9 Years",
    "about": "Mahmudul is a Cybersecurity Analyst dedicated to protecting digital assets from threats.",
    "story": "His interest in security began with ethical hacking competitions. He now protects enterprise-level networks.",
    "skills": ["Penetration Testing", "Network Security", "Ethical Hacking", "Wireshark", "Metasploit", "Python", "Cryptography", "SOC", "Firewall", "SIEM"],
    "designation": "Lead Cybersecurity Specialist\n1. Conducting vulnerability assessments.\n2. Performing penetration tests.\n3. Monitoring network traffic.\n4. Incident response handling.\n5. Implementing firewalls.\n6. Security awareness training.\n7. Cryptographic implementation.\n8. Compliance auditing.\n9. Threat hunting.\n10. Malware analysis.\n11. Securing remote access.\n12. Reviewing security logs.\n13. Developing security policies.\n14. Managing access controls.\n15. Investigating breaches.\n16. Patch management.\n17. Assessing third-party risk.\n18. Cloud security auditing.\n19. Physical security assessment.\n20. Reporting to management.",
    "image": "https://images.pexels.com/photos/3183187/pexels-photo-3183187.jpeg"
  },
  {
    "id": 8,
    "name": "Sabina Yeasmin",
    "experience": "8 Years",
    "about": "Sabina is a QA Lead with a passion for automation testing and quality assurance strategies.",
    "story": "She believes that a product is only as good as its tests. She has built QA teams from scratch in three different companies.",
    "skills": ["Selenium", "Cypress", "Appium", "Postman", "Jira", "Cucumber", "TestRail", "Java", "Python", "Manual Testing"],
    "designation": "Quality Assurance Manager\n1. Defining QA strategy.\n2. Managing automation teams.\n3. Designing test plans.\n4. Bug life cycle management.\n5. API testing automation.\n6. UI testing automation.\n7. Performance testing.\n8. Regression testing.\n9. User acceptance testing.\n10. Tool selection for QA.\n11. Estimating test efforts.\n12. Continuous testing in CI/CD.\n13. Managing test environments.\n14. Training on QA best practices.\n15. Analyzing quality metrics.\n16. Reviewing requirements.\n17. Security testing coordination.\n18. Accessibility testing.\n19. Reporting software health.\n20. Post-release monitoring.",
    "image": "https://images.pexels.com/photos/3184611/pexels-photo-3184611.jpeg"
  },
  {
    "id": 9,
    "name": "Imtiaz Ahmed",
    "experience": "4 Years",
    "about": "Imtiaz is a Blockchain Developer building decentralized applications (DApps).",
    "story": "He entered the crypto world in 2017 and fell in love with the decentralization concept. Now he writes smart contracts.",
    "skills": ["Solidity", "Ethereum", "Web3.js", "Truffle", "Hardhat", "Smart Contracts", "Cryptography", "DeFi", "IPFS", "Rust"],
    "designation": "Blockchain Solutions Architect\n1. Writing smart contracts.\n2. Designing DApp architecture.\n3. Security auditing for contracts.\n4. Integrating Web3 with UI.\n5. Managing private blockchains.\n6. Researching DeFi protocols.\n7. Tokenomics design.\n8. Implementing cross-chain tools.\n9. Optimizing gas fees.\n10. Testing smart contracts.\n11. Deploying to mainnets.\n12. Managing NFT collections.\n13. DAO implementation.\n14. Layer 2 scaling research.\n15. Consensus mechanism research.\n16. Building wallet integrations.\n17. Mentoring junior blockchainers.\n18. Technical paper writing.\n19. Community management for tech.\n20. Governance model design.",
    "image": "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg"
  },
  {
    "id": 10,
    "name": "Lutfun Nahar",
    "experience": "11 Years",
    "about": "Lutfun is a Technical Product Manager who bridges the gap between engineering and business.",
    "story": "With a degree in CS and an MBA, she speaks both languages fluently. She loves bringing complex products to life.",
    "skills": ["Product Strategy", "Agile", "Scrum", "Market Research", "Product Analytics", "Roadmapping", "Jira", "User Feedback", "SQL", "Stakeholder Management"],
    "designation": "Director of Product Management\n1. Defining product vision.\n2. Creating long-term roadmaps.\n3. Prioritizing backlogs.\n4. Market trend analysis.\n5. User persona development.\n6. Competitor research.\n7. Product launch planning.\n8. Managing cross-functional teams.\n9. Measuring KPI success.\n10. Gathering stakeholder input.\n11. Translating requirements.\n12. Running sprint demos.\n13. Budgeting for product dev.\n14. Selecting vendor tools.\n15. Overseeing UX research.\n16. Strategic risk management.\n17. Go-to-market strategy.\n18. Analyzing churn rates.\n19. Product growth hacking.\n20. Reporting to the CEO.",
    "image": "https://images.pexels.com/photos/3184311/pexels-photo-3184311.jpeg"
  },
  {
    "id": 11,
    "name": "Sajid Hasan",
    "experience": "7 Years",
    "about": "Sajid is a Cloud Solutions Architect with a passion for building highly resilient and cost-effective cloud infrastructures.",
    "story": "Starting as a local hardware technician, Sajid was fascinated by how the internet works at scale.",
    "skills": ["AWS", "Azure", "Terraform", "Serverless", "Python", "Cloud Security", "Docker", "Linux", "IAM", "CloudFront"],
    "designation": "Principal Cloud Architect & Infrastructure Lead\n1. Designing multi-region cloud architectures.\n2. Managing enterprise AWS/Azure accounts.\n3. Implementing Infrastructure as Code (IaC).\n4. Optimizing monthly cloud expenditures.\n5. Enforcing cloud security best practices.\n6. Designing disaster recovery strategies.\n7. Leading migration from on-prem to cloud.\n8. Implementing auto-scaling mechanisms.\n9. Managing VPC and network topology.\n10. Auditing system logs for anomalies.\n11. Integrating third-party cloud tools.\n12. Developing custom deployment scripts.\n13. Training staff on cloud governance.\n14. Managing database replication in cloud.\n15. Overseeing CDN and edge computing.\n16. Implementing Zero Trust architecture.\n17. Conducting cost-benefit analysis.\n18. Collaborating with dev teams on scaling.\n19. Providing 24/7 incident support lead.\n20. Researching emerging cloud services.",
    "image": "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg"
  },
  {
    "id": 12,
    "name": "Tania Sultana",
    "experience": "9 Years",
    "about": "Tania is a Lead UX Researcher and Interaction Designer who believes that technology should be invisible and intuitive.",
    "story": "Tania’s background in Psychology gives her a unique edge in understanding human behavior.",
    "skills": ["UX Research", "Wireframing", "Interaction Design", "Figma", "User Testing", "Hotjar", "Information Architecture", "Prototyping", "Design Thinking", "Adobe Suite"],
    "designation": "Director of User Experience & Strategy\n1. Leading the user research department.\n2. Conducting deep-dive user interviews.\n3. Analyzing user behavioral data.\n4. Creating detailed user personas.\n5. Designing low-fidelity wireframes.\n6. Overseeing high-fidelity prototypes.\n7. Running complex A/B testing cycles.\n8. Presenting research findings to execs.\n9. Collaborating with product engineers.\n10. Defining global design standards.\n11. Auditing products for usability issues.\n12. Managing the design sprint process.\n13. Developing information architecture maps.\n14. Mentoring junior UX researchers.\n15. Implementing accessibility standards.\n16. Evaluating competitive user journeys.\n17. Integrating user feedback into dev.\n18. Leading creative brainstorming sessions.\n19. Strategizing product ease-of-use.\n20. Measuring UX success metrics (NPS).",
    "image": "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg"
  },
  {
    "id": 13,
    "name": "Zubayer Ahmed",
    "experience": "6 Years",
    "about": "Zubayer is a Senior Embedded Systems Engineer specializing in IoT and Robotics.",
    "story": "From taking apart toys as a child to building autonomous drones in university, Zubayer has always been a tinkerer.",
    "skills": ["C", "C++", "Embedded Systems", "IoT", "RTOS", "Raspberry Pi", "Arduino", "PCB Design", "Microcontrollers", "Firmware"],
    "designation": "Head of Embedded Systems & IoT\n1. Designing embedded software architecture.\n2. Writing efficient low-level code (C/C++).\n3. Developing real-time OS (RTOS) apps.\n4. Prototyping IoT hardware solutions.\n5. Testing firmware for stability.\n6. Designing PCB layouts and circuits.\n7. Integrating sensors and actuators.\n8. Optimizing power consumption.\n9. Managing wireless protocols (Zigbee/BLE).\n10. Debugging hardware with oscilloscopes.\n11. Collaborating with hardware vendors.\n12. Ensuring EMI/EMC compliance.\n13. Implementing over-the-air (OTA) updates.\n14. Developing custom bootloaders.\n15. Documenting hardware specifications.\n16. Researching new microcontroller tech.\n17. Interfacing with cloud IoT cores.\n18. Troubleshooting field device issues.\n19. Leading hardware-software QA.\n20. Strategizing IoT product roadmaps.",
    "image": "https://images.pexels.com/photos/2102416/pexels-photo-2102416.jpeg"
  },
  {
    "id": 14,
    "name": "Rina Akter",
    "experience": "12 Years",
    "about": "Rina is a specialized Database Administrator (DBA) and Data Architect. She ensures that enterprise data remains secure and optimized.",
    "story": "Rina loves patterns and organization. Her fascination with how massive amounts of data can be retrieved led her to become a DBA.",
    "skills": ["MySQL", "PostgreSQL", "MongoDB", "Database Tuning", "SQL Optimization", "Data Modeling", "ETL", "Oracle", "Cassandra", "Data Security"],
    "designation": "Lead Database Administrator\n1. Designing high-availability DB clusters.\n2. Optimizing complex SQL queries.\n3. Managing database backup and recovery.\n4. Monitoring database performance metrics.\n5. Implementing data encryption at rest.\n6. Controlling user access and permissions.\n7. Planning data migration strategies.\n8. Designing logical and physical schemas.\n9. Scaling databases horizontally/vertically.\n10. Automating routine DB maintenance tasks.\n11. Resolving database deadlocks and errors.\n12. Performing capacity planning for storage.\n13. Ensuring data integrity and consistency.\n14. Implementing ETL pipelines for data.\n15. Auditing database usage for security.\n16. Testing disaster recovery procedures.\n17. Collaborating with backend developers.\n18. Evaluating new database technologies.\n19. Training teams on efficient querying.\n20. Managing NoSQL clusters for big data.",
    "image": "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg"
  },
  {
    "id": 15,
    "name": "Kazi Fahim",
    "experience": "8 Years",
    "about": "Fahim is a Site Reliability Engineer (SRE) who specializes in keeping large-scale systems running 24/7.",
    "story": "Fahim was once a sysadmin who got tired of waking up at 3 AM for server crashes. He decided to automate his own job.",
    "skills": ["Site Reliability", "Python", "Kubernetes", "Prometheus", "Service Mesh", "Go", "Observability", "Automation", "Nginx", "Linux Kernels"],
    "designation": "Staff Site Reliability Engineer\n1. Maintaining 99.99% system availability.\n2. Implementing SLIs, SLOs, and SLAs.\n3. Automating incident response workflows.\n4. Managing container orchestration (K8s).\n5. Designing observability dashboards.\n6. Conducting post-mortem incident reviews.\n7. Implementing chaos engineering tests.\n8. Managing traffic routing and load balancers.\n9. Developing tools to improve reliability.\n10. Scaling infrastructure based on demand.\n11. Optimizing system latency issues.\n12. Managing distributed tracing systems.\n13. Hardening system configurations.\n14. Overseeing software release safety.\n15. Capacity planning and forecasting.\n16. Mentoring engineers on reliability.\n17. Managing secrets and certificates.\n18. Collaborating with DevOps on pipelines.\n19. Refining alerting and on-call rotations.\n20. Evaluating infrastructure health.",
    "image": "https://images.pexels.com/photos/842567/pexels-photo-842567.jpeg"
  },
  {
    "id": 16,
    "name": "Ayesha Siddiqa",
    "experience": "6 Years",
    "about": "Ayesha is a Game Developer with 6 years of experience using Unity and Unreal Engine.",
    "story": "Growing up playing classic RPGs, Ayesha always wanted to build her own worlds.",
    "skills": ["C#", "Unity", "Unreal Engine", "C++", "Shader Lab", "3D Math", "Game Physics", "Blender", "VR/AR", "Multiplayer Logic"],
    "designation": "Senior Game Systems Programmer\n1. Developing core game mechanics.\n2. Optimizing GPU/CPU performance.\n3. Writing custom shaders and VFX code.\n4. Implementing realistic game physics.\n5. Designing AI for NPCs.\n6. Building multiplayer networking code.\n7. Managing memory and asset loading.\n8. Integrating 3D models and animations.\n9. Scripting game events and triggers.\n10. Debugging complex game state issues.\n11. Developing tools for level designers.\n12. Porting games to various platforms.\n13. Implementing UI/UX for games.\n14. Designing save/load systems.\n15. Collaborating with game artists.\n16. Testing for frame rate stability.\n17. Researching VR/AR technologies.\n18. Managing version control for assets.\n19. Documenting technical game designs.\n20. Mentoring junior game programmers.",
    "image": "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg"
  },
  {
    "id": 17,
    "name": "Nabil Murshid",
    "experience": "5 Years",
    "about": "Nabil is an AI Ethics Researcher and NLP Engineer. He focuses on making Large Language Models (LLMs) safer.",
    "story": "Nabil saw the rise of AI and became concerned about the lack of transparency in black-box models.",
    "skills": ["NLP", "PyTorch", "Hugging Face", "LLMs", "AI Ethics", "Data Science", "Python", "BERT", "GPT Architecture", "Prompt Engineering"],
    "designation": "Lead NLP Research Engineer\n1. Training large language models.\n2. Fine-tuning models for specific domains.\n3. Implementing AI safety guardrails.\n4. Conducting bias audits in datasets.\n5. Developing XAI (Explainable AI) tools.\n6. Researching vector databases.\n7. Optimizing model inference speed.\n8. Managing data annotation projects.\n9. Developing semantic search engines.\n10. Building sentiment analysis tools.\n11. Publishing AI research papers.\n12. Collaborating with data ethicists.\n13. Designing RAG (Retrieval-Augmented) systems.\n14. Testing models for hallucinations.\n15. Implementing privacy-preserving ML.\n16. Developing multilingual AI tools.\n17. Consulting on AI integration strategy.\n18. Staying current with AI research.\n19. Building APIs for AI models.\n20. Evangelizing responsible AI practices.",
    "image": "https://images.pexels.com/photos/2269872/pexels-photo-2269872.jpeg"
  },
  {
    "id": 18,
    "name": "Farhan Tanvir",
    "experience": "7 Years",
    "about": "Farhan is a Senior API Engineer and Integration Specialist. He specializes in designing robust RESTful and GraphQL APIs.",
    "story": "Farhan believes that the web is a collection of conversations. He started his career fixing broken integrations.",
    "skills": ["Node.js", "GraphQL", "REST API", "Swagger", "Postman", "Microservices", "OAuth2", "JSON", "gRPC", "API Gateway"],
    "designation": "Senior API Solutions Architect\n1. Designing scalable API architectures.\n2. Writing comprehensive API documentation.\n3. Managing API versioning and lifecycle.\n4. Implementing robust authentication (JWT).\n5. Optimizing API response times.\n6. Developing GraphQL schemas.\n7. Managing API gateway configurations.\n8. Enforcing rate limiting and quotas.\n9. Conducting API security audits.\n10. Building internal SDKs for devs.\n11. Integrating third-party enterprise APIs.\n12. Designing webhook and event systems.\n13. Monitoring API usage and errors.\n14. Refactoring legacy API endpoints.\n15. Coordinating between FE/BE teams.\n16. Testing APIs for edge cases.\n17. Managing developer portals.\n18. Implementing caching strategies.\n19. Troubleshooting integration failures.\n20. Researching new communication protocols.",
    "image": "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg"
  },
  {
    "id": 19,
    "name": "Jesmin Ara",
    "experience": "9 Years",
    "about": "Jesmin is a Business Intelligence (BI) Developer who turns raw data into actionable insights.",
    "story": "With a background in Statistics and Finance, Jesmin realized that data is the new oil. She learned to code to visualize progress.",
    "skills": ["Power BI", "Tableau", "SQL", "Data Warehousing", "ETL", "Python", "Excel VBA", "DAX", "BigQuery", "Data Visualization"],
    "designation": "Head of Data Analytics & BI\n1. Developing interactive BI dashboards.\n2. Designing data warehouse models.\n3. Automating data collection processes.\n4. Analyzing key business performance metrics.\n5. Writing advanced SQL for reporting.\n6. Cleaning and transforming raw data.\n7. Conducting predictive trend analysis.\n8. Presenting data insights to management.\n9. Managing data visualization tools.\n10. Ensuring data accuracy and quality.\n11. Building financial reporting systems.\n12. Collaborating with sales/marketing teams.\n13. Optimizing data refresh schedules.\n14. Designing custom data connectors.\n15. Training staff on data literacy.\n16. Implementing data governance policies.\n17. Managing cloud data platforms.\n18. Evaluating BI tool performance.\n19. Conducting deep-dive churn analysis.\n20. Strategizing data-driven roadmaps.",
    "image": "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg"
  },
  {
    "id": 20,
    "name": "Rashed Karim",
    "experience": "13 Years",
    "about": "Rashed is a Senior Linux System Administrator and Open Source Advocate. He manages complex server environments.",
    "story": "Rashed discovered Linux as a teenager and never looked back. He loves the freedom and power of the command line.",
    "skills": ["Linux", "Bash Scripting", "Nginx", "Apache", "Firewalls", "System Hardening", "Virtualization", "Kernel Tuning", "SSH", "Network Config"],
    "designation": "Chief Linux Systems Administrator\n1. Managing fleet of Linux servers.\n2. Writing complex Bash/Python scripts.\n3. Hardening servers against attacks.\n4. Managing web server performance (Nginx).\n5. Configuring network firewalls (iptables).\n6. Monitoring system resources (Top/Htop).\n7. Managing user accounts and SSH keys.\n8. Automating system updates/patches.\n9. Configuring mail and file servers.\n10. Managing RAID and storage volumes.\n11. Troubleshooting kernel-level issues.\n12. Optimizing server boot times.\n13. Managing virtualized environments.\n14. Implementing system-wide backups.\n15. Auditing system logs regularly.\n16. Developing custom monitoring tools.\n17. Migrating servers between providers.\n18. Managing internal DNS and DHCP.\n19. Participating in security incident response.\n20. Advocating for open-source tools.",
    "image": "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
  }
];

    const { id } = await params;
    const singleStory = devStories.find((story) => story.id == id);

    if (!singleStory) {
        return <h2 className="text-center py-20 text-2xl font-bold">Story not found</h2>;
    }

    const { name, about, story, skills, designation, experience, image } = singleStory;

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
                
                {/* Header Section with Image & Basic Info */}
                <div className="relative h-96 bg-indigo-900">
                    <img 
                        src={image} 
                        alt={name} 
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute bottom-0 left-0 p-8 text-white bg-gradient-to-t from-black/80 to-transparent w-full">
                        <span className="bg-indigo-500 text-xs uppercase tracking-widest font-bold px-3 py-1 rounded-full mb-4 inline-block">
                            Developer Profile
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-2">{name}</h1>
                        <p className="text-lg md:text-xl text-indigo-200 font-medium">
                            {experience} of Professional Experience
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 md:p-12">
                    
                    {/* Left Column: About & Story */}
                    <div className="lg:col-span-2 space-y-10">
                        <section>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="w-8 h-1 bg-indigo-600 rounded-full"></span>
                                Personal About
                            </h3>
                            <p className="text-gray-600 leading-relaxed text-lg italic">
                                {about}
                            </p>
                        </section>

                        <section>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="w-8 h-1 bg-indigo-600 rounded-full"></span>
                                The Journey
                            </h3>
                            <p className="text-gray-700 leading-relaxed text-lg">
                                {story}
                            </p>
                        </section>

                        <section>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="w-8 h-1 bg-indigo-600 rounded-full"></span>
                                Technical Skills
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {skills.map((skill, index) => (
                                    <span 
                                        key={index} 
                                        className="bg-indigo-50 text-indigo-700 border border-indigo-100 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-600 hover:text-white transition-all duration-200"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Key Responsibilities (Designation) */}
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                            Core Responsibilities
                        </h3>
                        <div className="space-y-4">
                            {/* Designation এর টেক্সটকে লাইন বাই লাইন ভাগ করে দেখাচ্ছি */}
                            {designation.split('\n').map((line, index) => (
                                <div key={index} className="flex gap-3">
                                    {index === 0 ? (
                                        <p className="font-bold text-indigo-600 text-lg mb-2">{line}</p>
                                    ) : (
                                        <>
                                            <span className="text-indigo-500 font-bold">•</span>
                                            <p className="text-sm text-gray-600 leading-tight">
                                                {line.replace(/^\d+\.\s*/, '')} {/* নম্বরগুলো সরিয়ে ফেলছি */}
                                            </p>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

               
            </div>
        </div>
    );
};

export default StoryDetails;

