// CareerCompass Core Seed Data System

export const STREAMS = [
  {
    id: "mpc",
    name: "MPC",
    fullName: "Mathematics, Physics, Chemistry (Intermediate)",
    description: "The gateway to engineering, physical sciences, and technology. Ideal for students with strong analytical and problem-solving skills.",
    duration: "2 Years",
    difficulty: "High",
    fitIndicators: ["Enjoys solving complex math equations", "Curious about mechanics, physics, and programming", "Aims for engineering or pure research careers"],
    topCareers: ["Software Engineer", "Aerospace Engineer", "Data Scientist", "Research Physicist", "Civil Architect"],
    entryRequirements: "Completed 10th Standard with strong grades in Mathematics and Science."
  },
  {
    id: "bipc",
    name: "BiPC",
    fullName: "Biology, Physics, Chemistry (Intermediate)",
    description: "The medical and biological sciences path. Prepares students for healthcare, medicine, pharmacy, biochemistry, and agriculture sciences.",
    duration: "2 Years",
    difficulty: "High",
    fitIndicators: ["Fascinated by living organisms and human anatomy", "Enjoys biology experiments and lab work", "Compassionate and interested in healthcare/curing illnesses"],
    topCareers: ["Doctor (MBBS)", "Cardiologist", "Pharmacist", "Biotechnologist", "Veterinary Surgeon"],
    entryRequirements: "Completed 10th Standard with strong grades in General Science and Biology."
  },
  {
    id: "mec",
    name: "MEC",
    fullName: "Mathematics, Economics, Commerce (Intermediate)",
    description: "A business-oriented stream with a mathematical base. Excellent for pursuing finance, actuarial science, business analytics, and management.",
    duration: "2 Years",
    difficulty: "Medium-High",
    fitIndicators: ["Interested in business operations and stock markets", "Good at practical math, statistics, and logical reasoning", "Interested in financial management and planning"],
    topCareers: ["Investment Banker", "Data Analyst", "Chartered Accountant (CA)", "Financial Manager", "Product Manager"],
    entryRequirements: "Completed 10th Standard with good marks in Mathematics."
  },
  {
    id: "cec",
    name: "CEC",
    fullName: "Civics, Economics, Commerce (Intermediate)",
    description: "The core commerce and administration stream. Builds a solid foundation in accounting, economics, and constitutional studies.",
    duration: "2 Years",
    difficulty: "Medium",
    fitIndicators: ["Interested in how business accounting and taxes work", "Keen to understand national politics, policies, and laws", "Prefers practical business theories over advanced algebra"],
    topCareers: ["Chartered Accountant (CA)", "Corporate Lawyer", "Company Secretary (CS)", "Tax Consultant", "Business Administrator"],
    entryRequirements: "Completed 10th Standard with passing marks."
  },
  {
    id: "hec",
    name: "HEC",
    fullName: "History, Economics, Civics (Intermediate)",
    description: "The humanities and social sciences stream. Excellent for public service, law, journalism, public policy, and creative arts.",
    duration: "2 Years",
    difficulty: "Medium-Low",
    fitIndicators: ["Enjoys reading history, global affairs, and literature", "Passionate about debate, public policy, and human rights", "Aims to write civil services exams (IAS/IPS)"],
    topCareers: ["Civil Servant (IAS/IPS)", "Corporate/Human Rights Lawyer", "Journalist / News Editor", "Historian / Archaeologist", "Public Policy Specialist"],
    entryRequirements: "Completed 10th Standard with passing marks."
  },
  {
    id: "diploma",
    name: "Diploma",
    fullName: "Polytechnic / Diploma in Engineering",
    description: "A direct, practical engineering path that allows students to learn hands-on technical skills immediately after 10th. Includes computer, mechanical, electrical, and civil courses.",
    duration: "3 Years",
    difficulty: "Medium-High",
    fitIndicators: ["Prefers practical workshop learning over theoretical classrooms", "Aims to enter the workforce or join B.Tech directly via lateral entry", "Loves building, coding, or dismantling physical parts"],
    topCareers: ["Junior Engineer (JE)", "Network Administrator", "CAD Designer", "Technical Supervisor", "Embedded Systems Tech"],
    entryRequirements: "Completed 10th Standard; requires qualifying POLYCET/State Entrance."
  },
  {
    id: "iti",
    name: "ITI",
    fullName: "Industrial Training Institutes",
    description: "Short-term vocational training focusing on industry-level craftsmanship, trade skills, and quick employment options.",
    duration: "1 to 2 Years",
    difficulty: "Low-Medium",
    fitIndicators: ["Aims for immediate self-employment or technical helper roles", "Prefers learning manual trades like electrical wiring, plumbing, or tooling", "Wants short duration courses and quick job placement"],
    topCareers: ["Electrical Technician", "HVAC Maintenance Technician", "Machinist", "Automobile Mechanic", "Draftsman"],
    entryRequirements: "Completed 10th Standard; direct state admission based on merit."
  }
];

export const CAREERS = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    stream: "mpc",
    description: "Design, develop, and maintain software applications, websites, and data systems. Highly lucrative and offers global remote opportunities.",
    minSalary: "₹4,00,000",
    maxSalary: "₹25,00,000",
    salaryTrend: "Growing",
    demand: "Extremely High",
    timeline: [
      { step: "Complete 10th standard", description: "Focus on Mathematics and basic Computer science if available." },
      { step: "Opt for MPC (11th & 12th)", description: "Maintain a focus on Mathematics and Physics; start basic coding (Python, JS)." },
      { step: "Clear Entrance Exams", description: "Write JEE Main, Advanced, or state exams (EAMCET, KCET) to qualify for engineering colleges." },
      { step: "Bachelor's Degree (B.Tech / B.E)", description: "Study Computer Science, Information Technology, or Software Engineering for 4 years." },
      { step: "Build Portfolio & Apply", description: "Work on personal projects, solve data structures, secure internships, and apply." }
    ],
    coreSkills: ["Data Structures & Algorithms", "JavaScript / Python / Java", "Web & Cloud Development", "Problem Solving"],
    certifications: ["AWS Certified Cloud Practitioner", "Google Professional Database Engineer", "Oracle Java Programmer"],
    jobProfiles: ["Frontend Engineer", "Backend Developer", "Fullstack Developer", "DevOps Engineer"]
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    stream: "mpc",
    description: "Analyze large volumes of raw data to find patterns and help business leaders make data-driven decisions. High mathematics-focus.",
    minSalary: "₹5,00,000",
    maxSalary: "₹30,00,000",
    salaryTrend: "Growing",
    demand: "High",
    timeline: [
      { step: "Complete 10th standard", description: "Secure top marks in math and algebra." },
      { step: "Opt for MPC or MEC", description: "Take Math, Physics, Chemistry OR Math, Economics, Commerce." },
      { step: "Clear Entrance Exams", description: "Aims for Bachelor's in CS, Statistics, or Math (e.g. ISI, IITs, state colleges)." },
      { step: "Bachelor's Degree (B.Sc / B.Tech / B.Stats)", description: "Focus on data modeling, analytics, probability, and database structures." },
      { step: "Learn Tools & Machine Learning", description: "Learn SQL, Python (Pandas/NumPy), R, and predictive modeling algorithms." }
    ],
    coreSkills: ["Python / R Programming", "SQL Database Querying", "Statistics & Probability", "Machine Learning Algorithms"],
    certifications: ["Google Data Analytics Professional Certificate", "IBM Data Science Certification", "Microsoft Certified: Azure Data Scientist Associate"],
    jobProfiles: ["Data Analyst", "Machine Learning Engineer", "Business Intelligence Developer", "AI Specialist"]
  },
  {
    id: "medical-doctor",
    title: "Medical Doctor (MBBS)",
    stream: "bipc",
    description: "Diagnose, treat, and prevent illnesses in patients. A highly respected, humanitarian profession requiring long-term academic commitment.",
    minSalary: "₹7,00,000",
    maxSalary: "₹35,00,000",
    salaryTrend: "High-Demand",
    demand: "Extremely High",
    timeline: [
      { step: "Complete 10th standard", description: "Acquire strong base in Science (Biology, Chemistry)." },
      { step: "Opt for BiPC (11th & 12th)", description: "Study Biology, Physics, and Chemistry intensively." },
      { step: "Attempt NEET Exam", description: "Write and score high rank in National Eligibility cum Entrance Test (NEET) UG." },
      { step: "Earn MBBS Degree", description: "Complete 4.5 years of classroom study followed by 1 year of compulsory rotatory internship." },
      { step: "Specialize (MD / MS)", description: "Attempt NEET PG to specialize in fields like Pediatrics, Surgery, Cardiology, etc." }
    ],
    coreSkills: ["Clinical Diagnostics", "Patient Empathy & Care", "Surgical/Medical Procedures", "Deep Anatomy Knowledge"],
    certifications: ["Medical Council Registration (MCI)", "Cardiopulmonary Resuscitation (CPR)", "Advanced Cardiac Life Support (ACLS)"],
    jobProfiles: ["General Physician", "Surgeon", "Paediatrician", "Medical Officer", "Clinical Consultant"]
  },
  {
    id: "biotechnologist",
    title: "Biotechnologist",
    stream: "bipc",
    description: "Use cellular and biomolecular processes to develop products and technologies in healthcare, food, agriculture, and environmental research.",
    minSalary: "₹3,50,000",
    maxSalary: "₹15,00,000",
    salaryTrend: "Growing",
    demand: "Medium-High",
    timeline: [
      { step: "Complete 10th standard", description: "Build strong understanding of basic biology and chemistry." },
      { step: "Choose BiPC or MPC", description: "BiPC is highly recommended. Physics, Chemistry, and Biology form the core." },
      { step: "Earn B.Sc / B.Tech in Biotechnology", description: "Apply via state entrance or central exams. Duration is 3-4 years." },
      { step: "Pursue Masters (M.Sc / M.Tech / PhD)", description: "Specializations in genetics, fermentation, microbiology, or cancer research improve prospects." },
      { step: "Join R&D Division", description: "Join pharmaceutical firms, agricultural research agencies, or medical labs." }
    ],
    coreSkills: ["Laboratory Assays & PCR", "Genetic Engineering", "Cell Culture", "Analytical Instrument Handling"],
    certifications: ["Bioinformatics Specialized Certificate", "Lab Quality Control & Safety (ISO)", "Biotech Process Validation Certification"],
    jobProfiles: ["Research Associate", "Quality Control Analyst", "Clinical Data Analyst", "Geneticist"]
  },
  {
    id: "chartered-accountant",
    title: "Chartered Accountant (CA)",
    stream: "cec",
    description: "Manage financial statements, corporate auditing, tax compliance, and business financial planning. Highly respected with option for private practice.",
    minSalary: "₹6,00,000",
    maxSalary: "₹24,00,000",
    salaryTrend: "Stable",
    demand: "High",
    timeline: [
      { step: "Complete 10th standard", description: "No stream barrier, but CEC/MEC is highly recommended." },
      { step: "Choose Commerce (CEC/MEC)", description: "Start learning foundational accounting, auditing, and business economics." },
      { step: "Register for ICAI Foundation", description: "Register with Institute of Chartered Accountants of India and clear the Foundation exam." },
      { step: "ICAI Intermediate Exam & Articleship", description: "Clear Intermediate exams and undergo 2-3 years of practical articleship training." },
      { step: "ICAI Final Exam", description: "Clear the final CA examination and register as a Chartered Accountant." }
    ],
    coreSkills: ["Auditing & Taxation", "Financial Accounting", "Corporate Law", "Analytical Thinking & Strategy"],
    certifications: ["ICAI Membership Certificate", "Certified Information Systems Auditor (CISA)", "Chartered Financial Analyst (CFA)"],
    jobProfiles: ["Statutory Auditor", "Tax Consultant", "Finance Director", "Corporate Analyst", "Tax Auditor"]
  },
  {
    id: "investment-banker",
    title: "Investment Banker",
    stream: "mec",
    description: "Help corporations, governments, and institutional entities raise capital, restructure debt, and execute mergers & acquisitions.",
    minSalary: "₹8,00,000",
    maxSalary: "₹45,00,000",
    salaryTrend: "Growing",
    demand: "High",
    timeline: [
      { step: "Complete 10th standard", description: "Good analytical, logical, and communications skillsets required." },
      { step: "Choose MEC or MPC", description: "MEC is ideal due to combination of Economics, Math, and Commerce." },
      { step: "Earn Bachelor's in Finance/Economics/Math", description: "Aims for tier-1 colleges (DU, IITs, ISI, Christ) for B.Com (Hons), B.Sc Econ, or B.Tech." },
      { step: "Pursue MBA in Finance (highly recommended)", description: "Secure admission in top-tier business schools (IIMs, FMS, ISB)." },
      { step: "Enter Banking Analyst/Associate Role", description: "Join global banking corporations, boutique firms, or venture funds." }
    ],
    coreSkills: ["Financial Modeling & Excel", "Valuation Methodologies", "Mergers & Acquisitions", "Persuasive Communication"],
    certifications: ["CFA (Chartered Financial Analyst) Level 1/2", "Financial Risk Manager (FRM)", "Bloomberg Market Concepts (BMC)"],
    jobProfiles: ["M&A Analyst", "Equity Research Associate", "Venture Analyst", "Investment Associate"]
  },
  {
    id: "civil-servant",
    title: "Civil Servant (IAS/IPS/IFS)",
    stream: "hec",
    description: "Manage civil administration, policy implementation, law enforcement, and diplomatic relations for the Government. High status and public impact.",
    minSalary: "₹6,70,000",
    maxSalary: "₹25,00,000",
    salaryTrend: "Stable",
    demand: "Extremely Competitive",
    timeline: [
      { step: "Complete 10th standard", description: "Build habits of daily newspaper reading and general knowledge." },
      { step: "Choose HEC or CEC", description: "HEC (History, Economics, Civics) provides a direct head start on syllabus." },
      { step: "Earn a Bachelor's Degree", description: "Obtain a degree in any stream (BA, B.Com, B.Sc) from a recognized university." },
      { step: "Prepare for UPSC Civil Services Exam", description: "Undertake exhaustive preparation covering General Studies, Essay, and optional subject." },
      { step: "Clear UPSC Exam Steps", description: "Qualify Prelims, write Mains, and clear the personality interview stage." }
    ],
    coreSkills: ["Policy Formulation & Governance", "Public Administration", "Analytical Writing", "Crisis Management"],
    certifications: ["LBSNAA Training Certification", "Government Service ID"],
    jobProfiles: ["Sub-Divisional Magistrate", "District Collector", "Superintendent of Police", "Consul General / Diplomat"]
  },
  {
    id: "junior-engineer",
    title: "Junior Engineer (Polytechnic)",
    stream: "diploma",
    description: "Execute supervisor and on-site engineering operations in power utilities, telecommunication boards, railways, and municipal projects.",
    minSalary: "₹2,50,000",
    maxSalary: "₹8,00,000",
    salaryTrend: "Stable",
    demand: "Medium-High",
    timeline: [
      { step: "Complete 10th standard", description: "Focus on Science, Math, and basic technical work." },
      { step: "Crack POLYCET Entrance Exam", description: "Apply and clear the state Polytechnic entrance exam." },
      { step: "Opt for Diploma Course (3 Years)", description: "Study Computer Science, Electrical, Mechanical, or Civil Diploma." },
      { step: "Lateral Entry to B.Tech OR Seek Job", description: "Write ECET for direct entry into 2nd year B.Tech, or write SSC JE exams." }
    ],
    coreSkills: ["CAD Drawing & Blueprints", "Site Inspection & Supervision", "Equipment Testing & Maintenance", "Safety Protocols"],
    certifications: ["AutoCAD Professional Certificate", "Electrical Safety Supervisor Permit", "Industrial Automation Training (PLC/SCADA)"],
    jobProfiles: ["Junior Civil Engineer", "Technical Supervisor", "Maintenance Engineer", "Draftsman"]
  }
];

export const COLLEGES = [
  {
    id: "1",
    name: "Indian Institute of Technology (IIT), Madras",
    location: "Chennai, Tamil Nadu",
    type: "Government / Autonomous",
    rating: "4.9",
    feeRange: "₹2,00,000 - ₹2,50,000 per year",
    cutoffRank: "JEE Advanced Rank < 1000",
    popularStreams: ["mpc", "diploma"],
    website: "https://www.iitm.ac.in"
  },
  {
    id: "2",
    name: "All India Institute of Medical Sciences (AIIMS)",
    location: "New Delhi",
    type: "Government / Autonomous",
    rating: "4.9",
    feeRange: "₹1,628 (Complete MBBS Course Fee)",
    cutoffRank: "NEET Rank < 50",
    popularStreams: ["bipc"],
    website: "https://www.aiims.edu"
  },
  {
    id: "3",
    name: "Shri Ram College of Commerce (SRCC)",
    location: "Delhi University, Delhi",
    type: "Government / Affiliated",
    rating: "4.8",
    feeRange: "₹30,000 - ₹45,000 per year",
    cutoffRank: "CUET Score > 98 percentile",
    popularStreams: ["mec", "cec"],
    website: "https://www.srcc.edu"
  },
  {
    id: "4",
    name: "Government Polytechnic College",
    location: "Hyderabad, Telangana",
    type: "Government",
    rating: "4.3",
    feeRange: "₹4,000 - ₹10,000 per year",
    cutoffRank: "POLYCET Rank < 3000",
    popularStreams: ["diploma"],
    website: "http://gptgundla.org"
  },
  {
    id: "5",
    name: "Loyola College",
    location: "Chennai, Tamil Nadu",
    type: "Private / Autonomous",
    rating: "4.6",
    feeRange: "₹40,000 - ₹80,000 per year",
    cutoffRank: "Merit based (Class 12th Board marks > 92%)",
    popularStreams: ["hec", "cec", "mec"],
    website: "https://www.loyolacollege.edu"
  },
  {
    id: "6",
    name: "Government Industrial Training Institute (ITI)",
    location: "Mumbai, Maharashtra",
    type: "Government",
    rating: "4.1",
    feeRange: "₹2,000 - ₹5,000 per course",
    cutoffRank: "Direct Admission (10th Board Merit list)",
    popularStreams: ["iti"],
    website: "https://itimumbai.org"
  }
];

export const EXAMS = [
  {
    id: "jee-main",
    name: "JEE Main",
    description: "Joint Entrance Examination for admission into NITs, IIITs, and other Centrally Funded Technical Institutions. Pre-requisite for JEE Advanced.",
    eligibility: "Completed 12th standard (MPC) with Physics, Chemistry, and Math.",
    format: "Computer Based Test (CBT) - MCQs + Numerical Values",
    difficulty: "High",
    examDate: "January & April annually",
    registrationDeadline: "December / March",
    registrationLink: "https://jeemain.nta.ac.in"
  },
  {
    id: "neet-ug",
    name: "NEET UG",
    description: "National Eligibility cum Entrance Test for undergraduate admission into MBBS, BDS, AYUSH, and veterinary courses across India.",
    eligibility: "Completed 12th standard (BiPC) with Biology, Physics, and Chemistry.",
    format: "Pen and Paper based (OMR Sheet) - 180 MCQs",
    difficulty: "High",
    examDate: "May annually",
    registrationDeadline: "March",
    registrationLink: "https://exams.nta.ac.in/NEET"
  },
  {
    id: "eamcet",
    name: "EAMCET (State Level Exam)",
    description: "State-level Engineering, Agriculture, and Medical Common Entrance Test for engineering and pharmacy colleges in AP and Telangana.",
    eligibility: "Completed 12th standard with MPC or BiPC group from recognized board.",
    format: "Online Computer Based Test",
    difficulty: "Medium",
    examDate: "May annually",
    registrationDeadline: "April",
    registrationLink: "https://eamcet.tsche.ac.in"
  },
  {
    id: "polycet",
    name: "POLYCET",
    description: "State level Polytechnic Entrance Exam for getting admission into 3-year engineering diploma programs immediately after 10th standard.",
    eligibility: "Passed or appearing in 10th standard with Math and Science subjects.",
    format: "Offline OMR - Math, Physics, and Chemistry questions",
    difficulty: "Medium-Low",
    examDate: "June annually",
    registrationDeadline: "May",
    registrationLink: "https://polycet.sbtet.telangana.gov.in"
  },
  {
    id: "cuet",
    name: "CUET (Common University Entrance Test)",
    description: "National entrance exam for admission into undergraduate programs in central, state, and private universities across India.",
    eligibility: "Passed or appearing in 12th standard of any stream.",
    format: "Computer Based Test - Subject domains + Language + General Test",
    difficulty: "Medium",
    examDate: "May annually",
    registrationDeadline: "April",
    registrationLink: "https://cuetug.ntaonline.in"
  }
];

export const SCHOLARSHIPS = [
  {
    id: "nsp-post-matric",
    name: "National Scholarship Portal (NSP) Post Matric Scholarship",
    provider: "Ministry of Minority Affairs, Govt of India",
    awardAmount: "Up to ₹10,000 per year + tuition fee coverage",
    eligibility: "Students from minority groups with annual family income < ₹2.0 Lakhs; scoring > 50% in preceding exam.",
    deadline: "November 30 annually",
    applyLink: "https://scholarships.gov.in"
  },
  {
    id: "inspire-scholarship",
    name: "INSPIRE Scholarship for Higher Education (SHE)",
    provider: "Department of Science and Technology, Govt of India",
    awardAmount: "₹80,000 per year (for B.Sc / M.Sc integrated courses)",
    eligibility: "Top 1% students in 12th Board examinations of MPC/BiPC groups pursuing natural sciences.",
    deadline: "December 31 annually",
    applyLink: "https://online-inspire.gov.in"
  },
  {
    id: "kotak-kanya",
    name: "Kotak Kanya Scholarship",
    provider: "Kotak Mahindra Group & Buddy4Study",
    awardAmount: "₹1,50,000 per year until degree completion",
    eligibility: "Meritorious girl students pursuing professional graduation (Engineering, Medicine, Law) from top colleges.",
    deadline: "September 30 annually",
    applyLink: "https://www.buddy4study.com"
  },
  {
    id: "pragati-polytechnic",
    name: "AICTE Pragati Scholarship for Girls (Diploma)",
    provider: "AICTE, Govt of India",
    awardAmount: "₹50,000 per year towards tuition/living cost",
    eligibility: "Girl students admitted to 1st year of Diploma program via state counseling; Max 2 girls per family.",
    deadline: "December 15 annually",
    applyLink: "https://www.aicte-india.org"
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    text: "Which subject do you look forward to the most during your school days?",
    options: [
      { text: "Solving complex math and geometry problems", scores: { mpc: 4, mec: 3, diploma: 2 } },
      { text: "Learning about biology, plants, human cells, and organs", scores: { bipc: 5 } },
      { text: "Discussing business, trade, shopping dynamics, and money", scores: { cec: 4, mec: 4 } },
      { text: "Studying about constitutions, politics, history, and historical timelines", scores: { hec: 5 } },
      { text: "Working in labs, using software, tools, or fixing electrical items", scores: { diploma: 4, iti: 5 } }
    ]
  },
  {
    id: 2,
    text: "What is your idea of a satisfying weekend project?",
    options: [
      { text: "Coding a simple script or doing mathematical puzzle games", scores: { mpc: 5, diploma: 2 } },
      { text: "Reading a scientific journal about medical breakthroughs or nature", scores: { bipc: 4 } },
      { text: "Managing budget tracking apps or studying market investments", scores: { mec: 4, cec: 3 } },
      { text: "Writing an editorial, reading historical fiction, or discussing community issues", scores: { hec: 4 } },
      { text: "Assembling a computer unit, working on a bike engine, or modeling 3D designs", scores: { diploma: 4, iti: 5 } }
    ]
  },
  {
    id: 3,
    text: "When you look at a successful company (like Apple or Google), what interests you most?",
    options: [
      { text: "The software engineering, coding structure, and technical logic", scores: { mpc: 5, diploma: 3 } },
      { text: "Health tracking tech, biochemical diagnostics, and smart biosensors", scores: { bipc: 4 } },
      { text: "The business strategy, stock valuations, and financial modeling", scores: { mec: 5, cec: 3 } },
      { text: "How they comply with local laws, corporate audits, and employee taxes", scores: { cec: 5, hec: 2 } },
      { text: "The physical design, manufacturing supply chains, and technical repairs", scores: { diploma: 4, iti: 4 } }
    ]
  },
  {
    id: 4,
    text: "Which skill would you like to master in the next few months?",
    options: [
      { text: "Advanced mathematics or computer programming languages", scores: { mpc: 5, diploma: 3 } },
      { text: "First Aid diagnostics, laboratory dissection, or genetics research", scores: { bipc: 5 } },
      { text: "Accounting principles, corporate tax rules, and auditing techniques", scores: { cec: 5, mec: 4 } },
      { text: "Public speaking, legal debating, or writing political essays", scores: { hec: 5 } },
      { text: "Wiring electronic components or operating lathe/welding gear", scores: { iti: 5, diploma: 3 } }
    ]
  },
  {
    id: 5,
    text: "How do you naturally approach problem-solving in a team?",
    options: [
      { text: "I map data points, derive logical equations, and program scripts", scores: { mpc: 5 } },
      { text: "I analyze life patterns, medical history, and natural systems", scores: { bipc: 4 } },
      { text: "I compute the cost, estimate profit margin, and analyze risks", scores: { mec: 4, cec: 4 } },
      { text: "I review historical context, legal ethics, and social effects", scores: { hec: 5 } },
      { text: "I look at the hardware, draw blueprints, and physically fix things", scores: { diploma: 5, iti: 4 } }
    ]
  },
  {
    id: 6,
    text: "If you could visit any place for an educational tour, where would you go?",
    options: [
      { text: "NASA Space Center or a supercomputing center", scores: { mpc: 5, diploma: 2 } },
      { text: "A state-of-the-art virology lab or pharmaceutical plant", scores: { bipc: 5 } },
      { text: "Bombay Stock Exchange or Wall Street", scores: { mec: 5, cec: 4 } },
      { text: "Supreme Court of India or national archaeological site", scores: { hec: 5, cec: 2 } },
      { text: "A massive automobile assembly factory or aviation hangar", scores: { diploma: 4, iti: 5 } }
    ]
  },
  {
    id: 7,
    text: "What type of books or articles do you find most interesting?",
    options: [
      { text: "Technology news, physics theories, or mathematics history", scores: { mpc: 4 } },
      { text: "Human biology, diseases, plant research, or eco-conservation", scores: { bipc: 5 } },
      { text: "Startup success stories, banking systems, or financial metrics", scores: { mec: 4, cec: 4 } },
      { text: "Biographies of political leaders, history, and international policy", scores: { hec: 5 } },
      { text: "How-to manuals, computer network manuals, or mechanics guides", scores: { diploma: 4, iti: 4 } }
    ]
  },
  {
    id: 8,
    text: "Choose the statement that describes you best:",
    options: [
      { text: "I love equations, abstract concepts, and logical rules", scores: { mpc: 5, mec: 2 } },
      { text: "I love studying nature, health, biology, and chemistry", scores: { bipc: 5 } },
      { text: "I love calculations, financial records, commerce, and money", scores: { cec: 5, mec: 4 } },
      { text: "I love studying human behavior, society, policy, and law", scores: { hec: 5 } },
      { text: "I love building objects, working with machines, and repair work", scores: { iti: 5, diploma: 3 } }
    ]
  },
  {
    id: 9,
    text: "What role would you prefer in a group assignment to create a school website?",
    options: [
      { text: "Write the software code and structure the database", scores: { mpc: 5, diploma: 4 } },
      { text: "Gather biomedical data or research eco-friendly content", scores: { bipc: 4 } },
      { text: "Analyze the hosting costs and organize the marketing budget", scores: { mec: 5, cec: 3 } },
      { text: "Draft the legal privacy policies and copywrite article texts", scores: { hec: 5, cec: 2 } },
      { text: "Set up the local server boxes, routers, and wiring hardware", scores: { diploma: 4, iti: 5 } }
    ]
  },
  {
    id: 10,
    text: "Which of these school subjects was your relative favorite in 10th grade?",
    options: [
      { text: "Mathematics (Algebra, Geometry)", scores: { mpc: 5, mec: 4, diploma: 2 } },
      { text: "General Science (specifically Biology)", scores: { bipc: 5 } },
      { text: "Social Studies (specifically Economics/Civics)", scores: { cec: 4, hec: 4 } },
      { text: "English Literature or History", scores: { hec: 5 } },
      { text: "Lab exercises, vocational crafts, or computer lab", scores: { diploma: 3, iti: 5 } }
    ]
  },
  {
    id: 11,
    text: "Which career path sounds most prestigious and appealing to you?",
    options: [
      { text: "Robotics Engineer or Chief Technology Officer (CTO)", scores: { mpc: 5, diploma: 3 } },
      { text: "Neurosurgeon or Medical Superintendent", scores: { bipc: 5 } },
      { text: "Chartered Accountant or Investment Banker", scores: { mec: 5, cec: 4 } },
      { text: "District Magistrate (IAS) or Supreme Court Judge", scores: { hec: 5 } },
      { text: "Automotive Designer or Senior Site Inspector", scores: { diploma: 5, iti: 2 } }
    ]
  },
  {
    id: 12,
    text: "If you had the funds to start any small business, what would it be?",
    options: [
      { text: "A software SaaS product or tech consulting shop", scores: { mpc: 5 } },
      { text: "A pathology testing clinic or organic nursery greenhouse", scores: { bipc: 5 } },
      { text: "A tax consultancy firm, trading desk, or wholesale company", scores: { cec: 5, mec: 4 } },
      { text: "A legal advocacy clinic or public relations agency", scores: { hec: 5 } },
      { text: "A hardware repair workshop or custom machining factory", scores: { diploma: 4, iti: 5 } }
    ]
  },
  {
    id: 13,
    text: "What is your stance on working in an office versus outdoors?",
    options: [
      { text: "I prefer sitting in a room coding/analyzing systems on a computer", scores: { mpc: 5, mec: 4, cec: 3 } },
      { text: "I prefer working in clinical setups, diagnostic labs, or hospital wards", scores: { bipc: 5 } },
      { text: "I am fine with office tasks but want to deal with business metrics", scores: { mec: 4, cec: 4 } },
      { text: "I want to interact with the public, government offices, or courts", scores: { hec: 5 } },
      { text: "I want to be on-site, in factory workshops, wiring rooms, or job plants", scores: { iti: 5, diploma: 4 } }
    ]
  },
  {
    id: 14,
    text: "Which of the following topics would you choose for a presentation?",
    options: [
      { text: "The future of Artificial Intelligence and Quantum Computing", scores: { mpc: 5, diploma: 2 } },
      { text: "How vaccines work to protect human organs", scores: { bipc: 5 } },
      { text: "How central banks manage inflation and interest rates", scores: { mec: 5, cec: 4 } },
      { text: "The Indian Constitution and dynamic human rights laws", scores: { hec: 5, cec: 2 } },
      { text: "How internal combustion engines and solar panels operate", scores: { diploma: 4, iti: 5 } }
    ]
  },
  {
    id: 15,
    text: "When facing a physical gadget that has stopped working, you usually:",
    options: [
      { text: "Look up technical software issues or code errors online", scores: { mpc: 4, diploma: 3 } },
      { text: "Do not touch it; prefer reading books or working on soft tasks", scores: { bipc: 3, hec: 3 } },
      { text: "Assess if it's economically worth repairing or buying a replacement", scores: { mec: 4, cec: 4 } },
      { text: "Dismantle it to inspect the wiring, capacitors, or gear systems", scores: { iti: 5, diploma: 4 } }
    ]
  }
];
