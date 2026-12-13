/* BIBT — Centralized Program Catalog & Institutional Contact Data */
(function (global) {
    'use strict';

    const CONTACT = {
        instituteShort: 'BIBT',
        instituteFull: 'Bangladesh Institute of Business & Technology',
        addressLines: [
            '2/4 Allama Iqbal Road',
            '(Tolaram College Road)',
            'Chasara, Narayanganj 1400'
        ],
        addressOneLine: '2/4 Allama Iqbal Road (Tolaram College Road), Chasara, Narayanganj 1400',
        officeHours: 'Sunday – Thursday, 8:00 AM – 8:00 PM',
        facebookUrl: 'https://www.facebook.com/bibtbd',
        facebookLabel: 'facebook.com/bibtbd',
        whatsappRaw: '01712242441',
        whatsappDisplay: '01712-242441',
        whatsappHref: 'https://wa.me/8801712242441',
        phones: [
            { raw: '01611110166', display: '01611-110166', intl: '+880 1611-110166', href: 'tel:+8801611110166' },
            { raw: '01611047998', display: '01611-047998', intl: '+880 1611-047998', href: 'tel:+8801611047998' }
        ],
        mapUrl: 'https://maps.app.goo.gl/MQNNgu46sVHxozzDA',
        feeNote: 'Note: National University Registration fee & form fill-up fee are not included here.'
    };

    const PROGRAMS = [
        {
            slug: 'professional-bba',
            category: 'honours',
            categoryLabel: 'Honours',
            degreeBadge: 'Honours · 4 Years',
            school: 'School of Business',
            shortTitle: 'Professional BBA',
            title: 'Bachelor of Business Administration (Professional BBA)',
            subtitle: 'A career-focused four-year Honours degree building strategic, financial, and managerial leaders for modern enterprises.',
            duration: '4 Years',
            semesters: '8 Semesters',
            credits: '120 Credits',
            creditsShort: '120 Cr',
            totalCost: 'BDT 1,70,000/-',
            costShort: '৳ 1,70,000/-',
            affiliation: 'National University',
            schedule: 'Day & Evening',
            cardDesc: 'Core training in management, finance, marketing, and corporate strategy with applied casework and business projects.',
            heroImage: 'assets/showreel/03-academic-seminar.jpg',
            cardImage: 'assets/showreel/03-academic-seminar.jpg',
            gallery: [
                {
                    src: 'assets/showreel/03-academic-seminar.jpg',
                    caption: 'Collaborative business case analysis and seminar study sessions'
                },
                {
                    src: 'assets/showreel/03-academic-seminar.jpg',
                    caption: 'Academic orientation and leadership seminars at the BIBT auditorium'
                },
                {
                    src: 'assets/collab.jpg',
                    caption: 'Team-based strategic research and financial project work'
                },
                {
                    src: 'assets/showreel/11-enterprise-partnership-bwcci.jpg',
                    caption: 'Enterprise-based training partnerships connecting students to industry'
                }
            ],
            overview: [
                'The Professional BBA at BIBT is a rigorous, eight-semester Honours program affiliated with National University. Designed for ambitious students who want more than textbook theory, it blends core business fundamentals—accounting, finance, marketing, operations, and organizational leadership—with real-world corporate problem solving.',
                'Taught in focused cohorts by faculty who bring active industry and management experience, students graduate with sharp analytical judgment, persuasive communication skills, and a practical portfolio built through presentations, enterprise simulations, and a final-year internship project.'
            ],
            highlights: [
                {
                    num: '01',
                    title: '120-Credit Honours Curriculum',
                    desc: 'Structured across 8 progressive semesters covering core business foundations and specialized majors in Finance, Marketing, HRM, or Accounting.'
                },
                {
                    num: '02',
                    title: 'Case-Driven Learning',
                    desc: 'Every semester integrates Bangladeshi and global business case analyses, corporate presentations, and live market research.'
                },
                {
                    num: '03',
                    title: 'Industry Mentorship',
                    desc: 'Learn directly from practitioners, bankers, and entrepreneurs alongside guest sessions hosted with national enterprise partners.'
                },
                {
                    num: '04',
                    title: 'Internship & Career Launch',
                    desc: 'Dedicated final-semester corporate internship and dissertation defense preparing graduates for immediate management-trainee roles.'
                }
            ],
            curriculum: [
                {
                    stage: 'Year 1 · Semesters 1–2',
                    title: 'Business Foundations',
                    courses: ['Introduction to Business', 'Principles of Accounting', 'Micro & Macro Economics', 'Business Communication & English', 'Business Mathematics & Computing']
                },
                {
                    stage: 'Year 2 · Semesters 3–4',
                    title: 'Core Management & Analytics',
                    courses: ['Principles of Management', 'Principles of Marketing', 'Principles of Finance', 'Business Statistics', 'Organizational Behavior', 'Business Law']
                },
                {
                    stage: 'Year 3 · Semesters 5–6',
                    title: 'Enterprise Operations & Strategy',
                    courses: ['Human Resource Management', 'Cost & Management Accounting', 'Operations & Supply Chain Management', 'Financial Management', 'Entrepreneurship Development', 'E-Commerce & MIS']
                },
                {
                    stage: 'Year 4 · Semesters 7–8',
                    title: 'Specialization & Corporate Internship',
                    courses: ['Strategic Management', 'Major Concentration Courses (Finance / Marketing / HRM / Accounting)', 'Research Methodology', 'Corporate Internship & Defense']
                }
            ],
            careers: [
                'Management Trainee Officer (MTO)',
                'Corporate Banking & Finance Analyst',
                'Brand & Digital Marketing Executive',
                'Human Resource Specialist',
                'Supply Chain & Operations Coordinator',
                'Business Development Manager',
                'Entrepreneur & Venture Founder'
            ],
            eligibility: [
                'Passed HSC / Alim / Equivalent examination from any recognized board in Science, Business Studies, or Humanities.',
                'Minimum GPA as per National University Professional BBA admission circular.',
                'Submission of SSC & HSC transcripts, certificates, passport-sized photographs, and NID/Birth Certificate.'
            ]
        },
        {
            slug: 'bsc-textile-amt',
            category: 'honours',
            categoryLabel: 'Honours',
            degreeBadge: 'Honours · 4 Years',
            school: 'School of Textile & Apparel Technology',
            shortTitle: 'BSc in Textile – AMT',
            title: 'BSc in Textile – Apparel Manufacture & Technology (AMT)',
            subtitle: 'Master garment engineering, textile science, wet processing, and global export production in Bangladesh’s industrial heartland.',
            duration: '4 Years',
            semesters: '8 Semesters',
            credits: '148 Credits',
            creditsShort: '148 Cr',
            totalCost: 'BDT 2,40,000/-',
            costShort: '৳ 2,40,000/-',
            affiliation: 'National University',
            schedule: 'Day',
            cardDesc: 'Apparel engineering, fabric testing, dyeing chemistry and factory floor management — built for Bangladesh’s export powerhouse.',
            heroImage: 'assets/showreel/05-fabric-inspection-lab.jpg',
            cardImage: 'assets/showreel/05-fabric-inspection-lab.jpg',
            gallery: [
                {
                    src: 'assets/showreel/05-fabric-inspection-lab.jpg',
                    caption: 'Calibrated light-box fabric inspection and weave quality grading'
                },
                {
                    src: 'assets/showreel/06-wet-processing-lab.jpg',
                    caption: 'Wet-processing chemistry and shade formulation laboratory'
                },
                {
                    src: 'assets/showreel/08-industrial-dyeing-plant.jpg',
                    caption: 'Industrial field study alongside high-capacity jet dyeing machinery'
                },
                {
                    src: 'assets/showreel/09-knitting-engineering.jpg',
                    caption: 'Hands-on circular knitting engineering and overhead yarn creel systems'
                }
            ],
            overview: [
                'Located in Narayanganj—the historic hub of Bangladesh’s knitwear and export apparel industry—BIBT’s BSc in Textile – Apparel Manufacture & Technology (AMT) is a comprehensive 148-credit Honours engineering and technology program.',
                'Students gain deep mastery over the entire apparel value chain: fiber and yarn technology, fabric construction, pattern engineering, CAD marker making, wet processing, quality assurance, and industrial production management. Dedicated on-campus laboratories and regular live factory immersions ensure graduates walk onto the production floor ready to lead.'
            ],
            highlights: [
                {
                    num: '01',
                    title: '148-Credit Applied Degree',
                    desc: 'Intensive eight-semester curriculum balancing textile engineering fundamentals, apparel manufacturing, and export compliance.'
                },
                {
                    num: '02',
                    title: 'Dedicated Textile Laboratories',
                    desc: 'Hands-on training in calibrated light-box inspection, wet-processing dyeing chemistry, fabric testing, and pattern studios.'
                },
                {
                    num: '03',
                    title: 'Direct Factory Immersions',
                    desc: 'Regular guided visits to Narayanganj’s leading export dyeing plants, circular knitting floors, and garment finishing lines.'
                },
                {
                    num: '04',
                    title: 'High-Demand Export Careers',
                    desc: 'Graduates are recruited by top RMG groups, international buying houses, testing labs, and global apparel brands.'
                }
            ],
            curriculum: [
                {
                    stage: 'Year 1 · Semesters 1–2',
                    title: 'Textile & Engineering Fundamentals',
                    courses: ['Introduction to Textile Fibers', 'Yarn Manufacturing Technology', 'Engineering Drawing & Applied Physics', 'Textile Chemistry', 'English & Computer Fundamentals']
                },
                {
                    stage: 'Year 2 · Semesters 3–4',
                    title: 'Fabric Structure & Garment Engineering',
                    courses: ['Weaving & Knitting Technology', 'Apparel Manufacturing Processes I & II', 'Pattern Making & Grading', 'Textile Testing & Quality Control I', 'Fabric Structure & Analysis']
                },
                {
                    stage: 'Year 3 · Semesters 5–6',
                    title: 'Wet Processing, CAD & Compliance',
                    courses: ['Wet Processing & Dyeing Technology', 'CAD for Apparel & Marker Planning', 'Garment Washing & Finishing', 'Industrial Engineering & Line Balancing', 'Apparel Merchandising & Costing']
                },
                {
                    stage: 'Year 4 · Semesters 7–8',
                    title: 'Production Leadership & Industrial Attachment',
                    courses: ['Compliance, Sustainability & Green Manufacturing', 'Export-Import & Supply Chain Management', 'Technical Textiles & Quality Assurance', 'Industrial Attachment & Project Thesis']
                }
            ],
            careers: [
                'Apparel Production Manager',
                'Quality Assurance & Compliance Lead',
                'Industrial Engineer (IE) in RMG',
                'Senior Merchandiser & Product Developer',
                'Textile Testing & Lab Technologist',
                'Wet Processing & Dyeing Executive',
                'Sourcing Manager at Global Buying Houses'
            ],
            eligibility: [
                'Passed HSC / Equivalent examination (Science / Diploma in Textile or related technical stream) as per National University guidelines.',
                'Minimum GPA required by National University Honours (AMT) admission policy.',
                'Submission of academic transcripts, certificates, photographs, and valid identification.'
            ]
        },
        {
            slug: 'bsc-cse',
            category: 'honours',
            categoryLabel: 'Honours',
            degreeBadge: 'Honours · 4 Years',
            school: 'School of Computer Science & Engineering',
            shortTitle: 'BSc in CSE',
            title: 'BSc in Computer Science & Engineering (CSE)',
            subtitle: 'Build software systems, intelligent algorithms, and scalable digital infrastructure through a 129-credit Honours degree.',
            duration: '4 Years',
            semesters: '8 Semesters',
            credits: '129 Credits',
            creditsShort: '129 Cr',
            totalCost: 'BDT 2,26,000/-',
            costShort: '৳ 2,26,000/-',
            affiliation: 'National University',
            schedule: 'Day',
            cardDesc: 'Software engineering, algorithms, data structures, databases, and computer networks taught alongside practical lab work.',
            heroImage: 'assets/digital.jpg',
            cardImage: 'assets/digital.jpg',
            gallery: [
                {
                    src: 'assets/digital.jpg',
                    caption: 'Modern software engineering laboratory and collaborative coding studio'
                },
                {
                    src: 'assets/showreel/07-testing-instrumentation.jpg',
                    caption: 'Microcontroller, embedded systems, and computer networking hardware lab'
                },
                {
                    src: 'assets/digital.jpg',
                    caption: 'Applied software development, web systems, and digital innovation'
                },
                {
                    src: 'assets/showreel/03-academic-seminar.jpg',
                    caption: 'Tech talks, project showcases, and academic seminars on campus'
                }
            ],
            overview: [
                'The BSc in Computer Science & Engineering (CSE) at BIBT is a 4-year, 8-semester, 129-credit Honours program affiliated with National University. It equips students with deep foundations in mathematics, algorithms, computer architecture, and modern software engineering.',
                'From writing clean, efficient code in the very first semester to architecting full-stack web applications, databases, networked systems, and machine learning models, students spend substantial hours in dedicated computing labs building real engineering projects that stand out to top tech employers.'
            ],
            highlights: [
                {
                    num: '01',
                    title: '129-Credit Engineering Rigour',
                    desc: 'Comprehensive eight-semester syllabus spanning discrete mathematics, algorithms, OS, databases, networks, and AI.'
                },
                {
                    num: '02',
                    title: 'Lab-First Programming Culture',
                    desc: 'Dedicated software and hardware lab sessions every week to turn theoretical concepts into working code and systems.'
                },
                {
                    num: '03',
                    title: 'Modern Software Stack',
                    desc: 'Practical exposure to C/C++, Java, Python, web technologies, relational databases, cloud fundamentals, and cybersecurity.'
                },
                {
                    num: '04',
                    title: 'Capstone Software Thesis',
                    desc: 'Final-year software engineering project and thesis defense supervised by experienced computing faculty.'
                }
            ],
            curriculum: [
                {
                    stage: 'Year 1 · Semesters 1–2',
                    title: 'Programming & Computing Foundations',
                    courses: ['Structured Programming (C)', 'Discrete Mathematics', 'Digital Logic Design', 'Calculus & Linear Algebra', 'Electrical Circuits & Electronics']
                },
                {
                    stage: 'Year 2 · Semesters 3–4',
                    title: 'Data Structures & Systems',
                    courses: ['Data Structures & Algorithms', 'Object-Oriented Programming (C++ / Java)', 'Computer Organization & Architecture', 'Database Management Systems', 'Probability & Statistics']
                },
                {
                    stage: 'Year 3 · Semesters 5–6',
                    title: 'Software Engineering & Networks',
                    courses: ['Operating Systems', 'Computer Networks & Data Communication', 'Software Engineering & System Design', 'Web Engineering & Applications', 'Microprocessors & Assembly Language']
                },
                {
                    stage: 'Year 4 · Semesters 7–8',
                    title: 'Intelligent Systems & Capstone',
                    courses: ['Artificial Intelligence & Machine Learning', 'Compiler Design & Theory of Computation', 'Cybersecurity & Cloud Computing', 'Final-Year Software Project & Thesis']
                }
            ],
            careers: [
                'Software Engineer / Full-Stack Developer',
                'Backend & Cloud Systems Engineer',
                'Data Analyst & Machine Learning Engineer',
                'Network & Cybersecurity Specialist',
                'Mobile Application Developer',
                'QA Automation & DevOps Engineer',
                'IT Systems Architect & Tech Consultant'
            ],
            eligibility: [
                'Passed HSC / Equivalent examination in Science group with Mathematics and Physics.',
                'Minimum GPA as per National University BSc in CSE admission circular.',
                'Submission of SSC & HSC academic transcripts, certificates, photographs, and NID/Birth Certificate.'
            ]
        },
        {
            slug: 'bsc-biochemistry',
            category: 'honours',
            categoryLabel: 'Honours',
            degreeBadge: 'Honours · 4 Years',
            school: 'School of Life Sciences',
            shortTitle: 'BSc in Biochemistry',
            title: 'BSc in Biochemistry & Molecular Biology',
            subtitle: 'Explore the chemical foundations of life, molecular genetics, and biomedical research through rigorous laboratory science.',
            duration: '4 Years',
            semesters: '8 Semesters',
            credits: 'TBA',
            creditsShort: 'Credit TBA',
            creditsNote: 'Detailed credit distribution will be published shortly.',
            totalCost: 'BDT 2,92,000/-',
            costShort: '৳ 2,92,000/-',
            affiliation: 'National University',
            schedule: 'Day',
            cardDesc: 'Cellular biochemistry, molecular genetics, immunology, and clinical diagnostics with regular laboratory practicals.',
            heroImage: 'assets/showreel/06-wet-processing-lab.jpg',
            cardImage: 'assets/showreel/06-wet-processing-lab.jpg',
            gallery: [
                {
                    src: 'assets/showreel/06-wet-processing-lab.jpg',
                    caption: 'Dedicated biochemistry and molecular biology wet-laboratory training'
                },
                {
                    src: 'assets/showreel/04-classroom-session.jpg',
                    caption: 'Precision analytical instrumentation, spectrophotometry, and sample analysis'
                },
                {
                    src: 'assets/showreel/04-classroom-session.jpg',
                    caption: 'Focused laboratory-coat seminars and scientific methodology sessions'
                },
                {
                    src: 'assets/showreel/07-testing-instrumentation.jpg',
                    caption: 'Hands-on mastery of modern scientific laboratory equipment'
                }
            ],
            overview: [
                'The BSc in Biochemistry & Molecular Biology at BIBT is a four-year, eight-semester Honours science degree affiliated with National University. It bridges chemistry and modern biology to examine how biomolecules, enzymes, genes, and cellular pathways govern health, medicine, agriculture, and biotechnology.',
                'Through structured lectures paired with extensive wet-laboratory practicals, students develop disciplined experimental skills in clinical biochemistry, microbiology, molecular genetics, and analytical instrumentation—preparing them for pharmaceutical R&D, diagnostic laboratories, food & biotech industries, and international graduate research.'
            ],
            highlights: [
                {
                    num: '01',
                    title: 'Modern Life-Sciences Focus',
                    desc: 'Eight-semester curriculum integrating organic & physical chemistry with molecular biology, enzymology, and human physiology.'
                },
                {
                    num: '02',
                    title: 'Hands-On Wet Laboratory Training',
                    desc: 'Regular practical modules in microscopy, titration, chromatography, spectrophotometry, and biochemical assay techniques.'
                },
                {
                    num: '03',
                    title: 'Clinical & Pharma Readiness',
                    desc: 'Aligned with the needs of Bangladesh’s rapidly growing pharmaceutical, healthcare diagnostics, and biotech sectors.'
                },
                {
                    num: '04',
                    title: 'Research & Graduate Pathways',
                    desc: 'Strong foundation in experimental design and scientific writing for MSc, PhD, and international biomedical fellowships.'
                }
            ],
            curriculum: [
                {
                    stage: 'Year 1 · Semesters 1–2',
                    title: 'Chemical & Biological Foundations',
                    courses: ['Introductory Biochemistry', 'Organic & Physical Chemistry', 'Cell Biology', 'Human Anatomy & Physiology', 'Biostatistics & Lab Safety']
                },
                {
                    stage: 'Year 2 · Semesters 3–4',
                    title: 'Metabolism & Microbiology',
                    courses: ['Enzymology & Bioenergetics', 'Carbohydrate, Lipid & Protein Metabolism', 'General Microbiology', 'Analytical Biochemistry & Instrumentation', 'Nutritional Biochemistry']
                },
                {
                    stage: 'Year 3 · Semesters 5–6',
                    title: 'Molecular Biology & Immunology',
                    courses: ['Molecular Biology & DNA Replication', 'Gene Expression & Regulation', 'Immunology & Serology', 'Clinical & Diagnostic Biochemistry', 'Endocrinology']
                },
                {
                    stage: 'Year 4 · Semesters 7–8',
                    title: 'Biotechnology & Research Thesis',
                    courses: ['Genetic Engineering & Biotechnology', 'Pharmacology & Toxicology', 'Bioinformatics & Molecular Diagnostics', 'Research Methodology & Lab Project Thesis']
                }
            ],
            careers: [
                'Pharmaceutical R&D & QC Officer',
                'Clinical Biochemist & Diagnostic Lab Specialist',
                'Molecular Biology Research Associate',
                'Biotechnology & Food Safety Analyst',
                'Public Health & Biomedical Scientist',
                'Academic & Higher Research (MSc / PhD)'
            ],
            eligibility: [
                'Passed HSC / Equivalent examination in Science group with Biology and Chemistry.',
                'Minimum GPA as required by National University Honours admission guidelines.',
                'Submission of SSC & HSC transcripts, certificates, photographs, and valid identification.'
            ]
        },
        {
            slug: 'mba-professional',
            category: 'postgraduate',
            categoryLabel: 'Postgraduate · MBA',
            degreeBadge: 'Postgraduate · 1 Year',
            school: 'School of Business',
            shortTitle: 'MBA (Professional)',
            title: 'Master of Business Administration (Professional MBA)',
            subtitle: 'An accelerated 1-year, 33-credit postgraduate management degree crafted for graduates and working professionals.',
            duration: '1 Year',
            semesters: '2 Semesters',
            credits: '33 Credits',
            creditsShort: '33 Cr',
            totalCost: 'BDT 47,000/-',
            costShort: '৳ 47,000/-',
            affiliation: 'National University',
            schedule: 'Evening / Flexible',
            cardDesc: 'One-year graduate program in corporate strategy, financial management, and leadership over two semesters.',
            heroImage: 'assets/lecture.jpg',
            cardImage: 'assets/lecture.jpg',
            gallery: [
                {
                    src: 'assets/lecture.jpg',
                    caption: 'Executive-style lecture theatre for postgraduate strategy discussions'
                },
                {
                    src: 'assets/showreel/03-academic-seminar.jpg',
                    caption: 'Postgraduate management seminars and peer leadership forums'
                },
                {
                    src: 'assets/showreel/13-excellence-award-ceremony.jpg',
                    caption: 'Celebrating academic distinction and postgraduate leadership'
                },
                {
                    src: 'assets/collab.jpg',
                    caption: 'Applied group strategy projects with working professionals'
                }
            ],
            overview: [
                'BIBT’s Professional MBA is a streamlined, high-impact 1-year (2-semester, 33-credit) postgraduate degree affiliated with National University. Built specifically for business graduates and ambitious professionals seeking rapid career acceleration, it focuses directly on strategic leadership, corporate finance, marketing management, and executive decision-making.',
                'With accessible tuition and a schedule engineered for working adults, students immediately apply classroom frameworks to their workplace challenges—graduating with a respected postgraduate credential in just twelve months.'
            ],
            highlights: [
                {
                    num: '01',
                    title: 'Fast-Track 1-Year Completion',
                    desc: 'Complete 33 credits across 2 well-paced semesters without pausing your professional momentum.'
                },
                {
                    num: '02',
                    title: 'Executive-Relevant Curriculum',
                    desc: 'Concentrated on high-leverage management disciplines: corporate strategy, financial analysis, leadership, and market growth.'
                },
                {
                    num: '03',
                    title: 'Accessible Total Tuition',
                    desc: 'Transparent BDT 47,000/- program fee delivering exceptional value for a National University postgraduate degree.'
                },
                {
                    num: '04',
                    title: 'Peer & Industry Network',
                    desc: 'Collaborate alongside managers, bankers, and entrepreneurs from across Narayanganj and Greater Dhaka.'
                }
            ],
            curriculum: [
                {
                    stage: 'Semester 1',
                    title: 'Strategic & Analytical Core',
                    courses: ['Strategic Management', 'Managerial Economics', 'Corporate Financial Management', 'Marketing Management & Strategy', 'Quantitative Methods for Business']
                },
                {
                    stage: 'Semester 2',
                    title: 'Leadership, Specialization & Capstone',
                    courses: ['Human Resource Strategy & Leadership', 'Operations & Project Management', 'Major Elective Specialization', 'Applied Business Research / Internship Project']
                }
            ],
            careers: [
                'Senior Executive & Department Manager',
                'Corporate Finance & Banking Officer',
                'Marketing & Brand Strategy Manager',
                'Human Resource Business Partner',
                'Operations & Supply Chain Lead',
                'Management Consultant & Business Owner'
            ],
            eligibility: [
                'Completed a 4-year BBA or equivalent Honours degree in Business Administration from a recognized university.',
                'Meets National University Professional MBA admission criteria.',
                'Submission of Bachelor’s transcripts, certificates, SSC/HSC documents, and passport photographs.'
            ]
        },
        {
            slug: 'mba-apparel-merchandising',
            category: 'postgraduate',
            categoryLabel: 'Postgraduate · MBA',
            degreeBadge: 'Postgraduate · 2 Years',
            school: 'School of Business & Apparel',
            shortTitle: 'MBA in Apparel Merchandising',
            title: 'MBA in Apparel Merchandising',
            subtitle: 'A specialized 2-year, 60-credit postgraduate degree uniting executive business management with global fashion sourcing and RMG merchandising.',
            duration: '2 Years',
            semesters: '4 Semesters',
            credits: '60 Credits',
            creditsShort: '60 Cr',
            totalCost: 'BDT 1,10,000/-',
            costShort: '৳ 1,10,000/-',
            affiliation: 'National University',
            schedule: 'Evening / Weekend',
            cardDesc: 'Global apparel sourcing, costing, buyer negotiation, compliance and RMG supply chain strategy across 4 semesters.',
            heroImage: 'assets/showreel/04-apparel-studio.jpg',
            cardImage: 'assets/showreel/04-apparel-studio.jpg',
            gallery: [
                {
                    src: 'assets/showreel/04-apparel-studio.jpg',
                    caption: 'Apparel studio product analysis, garment construction, and sample evaluation'
                },
                {
                    src: 'assets/showreel/10-production-line-walkthrough.jpg',
                    caption: 'Live export garment production and finishing floor walkthroughs'
                },
                {
                    src: 'assets/showreel/05-fabric-inspection-lab.jpg',
                    caption: 'Fabric quality grading and technical specification inspection'
                },
                {
                    src: 'assets/apparel.jpg',
                    caption: 'Apparel product development, costing, and international merchandising'
                }
            ],
            overview: [
                'Bangladesh’s multibillion-dollar export apparel industry demands leaders who understand both the factory floor and the global boardroom. BIBT’s MBA in Apparel Merchandising is a specialized 2-year, 4-semester, 60-credit postgraduate program designed to build exactly those leaders.',
                'Combining core MBA business disciplines with deep specialization in textile sourcing, garment costing, T&A calendar management, international trade & L/C banking, buyer negotiation, and sustainable compliance, this degree empowers graduates from any discipline to thrive in top buying houses and export RMG conglomerates.'
            ],
            highlights: [
                {
                    num: '01',
                    title: '60-Credit Specialized MBA',
                    desc: 'Four comprehensive semesters blending core executive management with specialized RMG merchandising and global sourcing.'
                },
                {
                    num: '02',
                    title: 'Costing, Sourcing & Buyer Strategy',
                    desc: 'Master garment consumption calculation, CM costing, tech-pack interpretation, vendor negotiation, and export banking.'
                },
                {
                    num: '03',
                    title: 'Factory & Industry Immersion',
                    desc: 'Direct access to Narayanganj’s export apparel ecosystem, compliance audits, and senior industry merchandisers.'
                },
                {
                    num: '04',
                    title: 'Open to Diverse Graduates',
                    desc: 'Ideal for both textile/apparel graduates advancing to leadership and general graduates entering the high-growth RMG sector.'
                }
            ],
            curriculum: [
                {
                    stage: 'Year 1 · Semesters 1–2',
                    title: 'Business Core & Textile Foundations',
                    courses: ['Management & Organizational Leadership', 'Accounting & Managerial Finance', 'Marketing & Consumer Behavior', 'Fundamentals of Textiles & Apparel Production', 'Business Communication & Negotiation']
                },
                {
                    stage: 'Year 2 · Semesters 3–4',
                    title: 'Global Merchandising & Export Strategy',
                    courses: ['Apparel Merchandising & Order Execution', 'Garment Costing, Consumption & Pricing', 'Global Fashion Supply Chain & Sourcing', 'Export-Import, Commercial & L/C Management', 'Social Compliance, Sustainability & Capstone Project']
                }
            ],
            careers: [
                'Senior Apparel Merchandiser',
                'Merchandising Manager / Head of Merchandising',
                'Global Sourcing & Country Manager (Buying House)',
                'Export-Import & Commercial Manager',
                'Apparel Supply Chain & Planning Lead',
                'Fashion Product Development Specialist'
            ],
            eligibility: [
                'Bachelor’s degree (Honours or Pass/Degree) in any discipline from a recognized university.',
                'Meets National University MBA in Apparel Merchandising admission standards.',
                'Submission of graduation transcripts, certificates, SSC/HSC documents, and passport photographs.'
            ]
        },
        {
            slug: 'diploma-library-science',
            category: 'diploma',
            categoryLabel: 'Diploma',
            degreeBadge: 'Diploma · 1 Year',
            school: 'School of Information Studies',
            shortTitle: 'Diploma in Library & Info Science',
            title: 'Postgraduate Diploma in Library & Information Science',
            subtitle: 'A practical 1-year, 42-credit diploma preparing information professionals for academic, public, and digital libraries.',
            duration: '1 Year',
            semesters: '2 Semesters',
            credits: '42 Credits',
            creditsShort: '42 Cr',
            totalCost: 'BDT 40,500/-',
            costShort: '৳ 40,500/-',
            affiliation: 'National University',
            schedule: 'Flexible / Weekend',
            cardDesc: 'Cataloguing, classification, digital archiving, and library administration completed over two semesters.',
            heroImage: 'assets/library.jpg',
            cardImage: 'assets/library.jpg',
            gallery: [
                {
                    src: 'assets/library.jpg',
                    caption: 'Modern cataloging, reference services, and digital library information systems'
                },
                {
                    src: 'assets/library.jpg',
                    caption: 'Campus reference library and organized bibliographic collections'
                },
                {
                    src: 'assets/showreel/03-academic-seminar.jpg',
                    caption: 'Academic workshops on information literacy and archival standards'
                }
            ],
            overview: [
                'The Diploma in Library & Information Science at BIBT is a 1-year, 2-semester, 42-credit National University affiliated program designed for graduates seeking respected careers in school, college, university, corporate, and government libraries.',
                'Combining classical bibliographic principles—Dewey Decimal & Universal Decimal Classification, MARC cataloging, and reference management—with contemporary library automation and digital repository systems, graduates are qualified for Assistant Librarian and Information Officer roles across Bangladesh.'
            ],
            highlights: [
                {
                    num: '01',
                    title: '42-Credit Professional Diploma',
                    desc: 'Two focused semesters covering library organization, classification theory, cataloging practice, and information technology.'
                },
                {
                    num: '02',
                    title: 'Government & Academic Recognition',
                    desc: 'Affiliated with National University—widely recognized for librarian appointments across schools, colleges, and institutions.'
                },
                {
                    num: '03',
                    title: 'Digital Library & Automation',
                    desc: 'Hands-on orientation to integrated library management systems (ILMS), digital archives, and electronic indexing.'
                },
                {
                    num: '04',
                    title: 'High-Value, Affordable Tuition',
                    desc: 'Complete the entire 1-year diploma for BDT 40,500/- with practical mentorship and guided viva preparation.'
                }
            ],
            curriculum: [
                {
                    stage: 'Semester 1',
                    title: 'Foundations & Knowledge Organization',
                    courses: ['Foundations of Library & Information Science', 'Knowledge Organization: Classification (Theory & Practice)', 'Cataloguing Theory & Bibliographic Description', 'Information Sources & Reference Services']
                },
                {
                    stage: 'Semester 2',
                    title: 'Management, IT & Practical Archiving',
                    courses: ['Library & Information Center Management', 'Information Technology & Library Automation', 'Digital Libraries, Indexing & Abstracting', 'Practical Cataloguing, Classification & Viva Voce']
                }
            ],
            careers: [
                'School & College Librarian / Assistant Librarian',
                'University Library Officer',
                'Digital Archivist & Documentation Officer',
                'Corporate Knowledge & Information Manager',
                'Public & Government Library Specialist',
                'Research Center Information Coordinator'
            ],
            eligibility: [
                'Bachelor’s degree (Pass or Honours) in any discipline from a recognized university.',
                'Meets National University Diploma in Library & Information Science admission requirements.',
                'Submission of Bachelor’s & prior academic transcripts, certificates, photographs, and NID.'
            ]
        }
    ];

    function getProgramBySlug(slug) {
        return PROGRAMS.find(function (p) { return p.slug === slug; }) || PROGRAMS[0];
    }

    function getWhatsAppUrl(programTitle) {
        var text = programTitle
            ? 'Hello BIBT Admissions, I would like to know more about the ' + programTitle + ' program.'
            : 'Hello BIBT Admissions, I would like to inquire about admissions and programs.';
        return CONTACT.whatsappHref + '?text=' + encodeURIComponent(text);
    }

    global.BIBT_DATA = {
        contact: CONTACT,
        programs: PROGRAMS,
        getProgramBySlug: getProgramBySlug,
        getWhatsAppUrl: getWhatsAppUrl
    };
})(window);
