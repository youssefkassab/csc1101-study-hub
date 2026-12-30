window.GLOSSARY = [
  ["ALU", "Arithmetic logic unit — processor component that performs arithmetic, comparison, and logical operations."],
  ["Application software", "Programs designed to make users more productive and/or assist with personal tasks."],
  ["ARPANET", "Network started in September 1969 (origin of the Internet) to share research and survive partial network destruction."],
  ["ASCII", "American Standard Code for Information Interchange — most widely used coding scheme representing characters as bits."],
  ["Backup / Restore", "Backup is a duplicate copy of files/DB kept for recovery; Restore returns backed-up files to original form."],
  ["Biometrics", "Authenticating a person's identity by verifying a personal characteristic (fingerprint, face, iris, voice, retina)."],
  ["Bit / Byte", "Bit is the smallest unit of data (0 or 1). Byte is 8 bits and represents one character."],
  ["Booting", "Starting (cold boot) or restarting (warm boot) a computer; loads the OS from the hard disk into memory."],
  ["Cache memory", "Fast memory (usually SRAM) that speeds processing by storing frequently used instructions and data."],
  ["CASE tools", "Computer-Aided Software Engineering software tools supporting one or more SDLC activities."],
  ["Cloud storage", "Internet service that provides storage to computer users (e.g., Amazon S3)."],
  ["Compiler / Interpreter", "Compiler translates the entire program before execution (runs faster). Interpreter converts and executes one statement at a time."],
  ["Control unit (CU)", "Processor component that directs and coordinates most computer operations."],
  ["DA / DBA", "Database Analyst (DA) designs fields, relationships, and privileges. Database Administrator (DBA) manages data dictionary, security, performance, and backup/recovery."],
  ["Data / Information", "Data = unprocessed items (text, numbers, images, audio, video). Information = processed, organized, meaningful, useful data."],
  ["Data dictionary", "Contains data about each file in the database and each field within those files (metadata)."],
  ["Data warehouse", "Huge database that stores and manages data required to analyze historical and current transactions."],
  ["Database", "Collection of data organized in a manner that allows access, retrieval, and use of that data."],
  ["DBMS", "Database Management System — software to create a database, add/modify/delete, sort/retrieve, and create forms/reports."],
  ["Disk controller", "Special-purpose chip and circuits controlling data transfer between disk and system bus (SATA, EIDE, SCSI, SAS)."],
  ["Disk defragmenter", "Utility that reorganizes files and unused space on a hard disk so data is accessed faster."],
  ["Domain name", "Text version of an IP address, ending with a top-level domain (TLD) such as .com or .edu."],
  ["Driver", "Small program that tells the operating system how to communicate with a specific device."],
  ["Embedded computer", "Special-purpose computer that functions as a component in a larger product (cars, appliances, robotics)."],
  ["Encryption", "Process of encoding data and information into an unreadable form."],
  ["Feasibility", "Measure of how suitable developing a system is for an organization: Operational, Schedule, Technical, Economic."],
  ["Field / Record", "Field = column (one category of data; has name, max field size, data type). Record = row (group of related fields)."],
  ["Firmware", "ROM chips containing permanently written data, instructions, or information."],
  ["Gantt / PERT chart", "Project management tools for planning and scheduling time (Gantt = bar chart; PERT = network diagram)."],
  ["GIGO", "Garbage In, Garbage Out — accuracy of output depends on accuracy of input."],
  ["Graphics tablet", "Flat, rectangular, electronic, plastic board used by architects, mapmakers, designers, and artists (NOT a stylus!)."],
  ["Green computing", "Reducing electricity consumed and environmental waste generated when using computers."],
  ["GUI", "Graphical User Interface — interact with menus, buttons, icons, and visual images."],
  ["Head crash", "Occurs when a hard disk's read/write head touches the surface of a platter."],
  ["HTML / XML", "HTML is a formatting/markup language for Web pages (NOT scripting). XML lets developers define custom tags."],
  ["HTTP", "Hypertext Transfer Protocol — rules defining how Web pages transfer on the Internet."],
  ["Information System (IS)", "Collection of hardware, software, data, people, and procedures working together to produce quality information."],
  ["IP address", "Number that uniquely identifies each computer or device connected to the Internet."],
  ["Machine cycle", "4 CPU steps per instruction: Fetch → Decode → Execute → Store."],
  ["MICR / OCR / OMR", "MICR = magnetic ink (bank checks). OCR = optical characters. OMR = hand-drawn marks (test circles)."],
  ["Motherboard", "Main circuit board of the system unit; computer chips contain integrated circuits."],
  ["NAS / RAID", "NAS = network server solely for storage. RAID = group of 2+ integrated hard disks."],
  ["Operating system (OS)", "System software that coordinates all activities among computer hardware resources."],
  ["Password", "Private combination of characters associated with a user name that allows access to resources."],
  ["Performance monitor", "Program that assesses and reports information about various computer resources and devices."],
  ["Plug and Play", "Operating system automatically configures new devices as you install them."],
  ["Primary key", "Field that uniquely identifies each record in a database file/table."],
  ["Prototype", "Working model (proof of concept) of a proposed system so users can work with it before completion."],
  ["Query / SQL", "Query = request for specific data. SQL = Structured Query Language (4GL) to manage, update, and retrieve relational data."],
  ["RAM / ROM", "RAM = volatile main memory. ROM = nonvolatile permanent memory (firmware)."],
  ["Relationship", "Link (connection) within the data in a database."],
  ["RFID", "Input technology using radio signals (NOT lasers) to communicate with a tag attached to an object."],
  ["SDLC", "System Development Life Cycle — 5 phases: Planning, Analysis, Design, Implementation, Operation/Support/Security."],
  ["Sleep / Hibernate", "Sleep saves open work to RAM (low power). Hibernate saves open work to hard disk and removes power."],
  ["SSD", "Solid-state drive — secondary storage using flash memory chips with no moving parts."],
  ["Streaming", "Transferring data in a continuous flow so users can access and use a file while it is transmitting."],
  ["System software", "Operating systems and utility programs; interface between user, application software, and hardware."],
  ["URL", "Uniform Resource Locator — unique address of a Web page."],
  ["Utility program", "System software that allows a user to perform maintenance-type tasks (NOT application software)."],
  ["Validation", "Comparing data with a set of rules or values to check if it is correct (range, consistency, completeness, check digit)."],
  ["Virtual memory", "Portion of a storage medium used as extra RAM; SLOWER than real RAM."],
  ["VoIP", "Voice over IP (Internet telephony) — speaking to others over the Internet."],
  ["Web server / site / app", "Server = computer delivering pages. Site = related pages. Web app = site letting you interact with software online."]
];

window.EXAM_TRAPS = [
  {
    pair: "Fetch vs. Decode",
    ch: "ch4",
    tag: "Final 2024 + Final 2025",
    truth: "Fetch obtains the instruction/data from memory. Decode TRANSLATES the instruction into signals the computer can execute.",
    trap: "Exam says: 'Fetching is the process of translating an instruction into signals...' → FALSE!",
    ar: "Fetch بيجيب الأمر من الذاكرة، Decode هو اللي بيترجم الأمر لإشارات ينفذها الجهاز."
  },
  {
    pair: "Booting Direction (OS Load)",
    ch: "ch7",
    tag: "Final 2024 + Final 2025",
    truth: "At startup, the OS is loaded (copied) from the HARD DISK → INTO MEMORY (RAM).",
    trap: "Exam says: 'OS is copied from memory to hard disk' → FALSE!",
    ar: "عند التشغيل نظام التشغيل بيتحمل من الهارد ديسك إلى الذاكرة (RAM)، مش العكس."
  },
  {
    pair: "Saving vs. Opening (Write vs. Read)",
    ch: "ch6",
    tag: "Final 2024",
    truth: "Saving (Writing) transfers a document from MEMORY → TO STORAGE. Opening (Reading) transfers from storage → into memory.",
    trap: "Exam says: 'When you save a document, it transfers from hard disk to memory' → FALSE!",
    ar: "الحفظ (Writing) بينقل الملف من الذاكرة للتخزين، والفتح (Reading) من التخزين للذاكرة."
  },
  {
    pair: "Speed: RAM vs. Virtual Memory vs. Storage",
    ch: "ch4",
    tag: "Final 2024 + Final 2025",
    truth: "Memory (RAM) access time (nanoseconds) is MUCH FASTER than storage devices AND faster than virtual memory.",
    trap: "Exam says: 'Access time of memory is slow compared to storage' or 'Virtual memory is faster than RAM' → BOTH FALSE!",
    ar: "الـ RAM أسرع بكتير من الـ Virtual Memory ومن أي وحدة تخزين (نانو ثانية مقابل مللي ثانية)."
  },
  {
    pair: "Control Unit (CU) vs. ALU",
    ch: "ch4",
    tag: "Midterm 2026 + Final 2024",
    truth: "CU directs and coordinates operations. ALU performs arithmetic, comparison, and logical operations.",
    trap: "Exam says: 'Control unit performs arithmetic and comparison operations' → FALSE (that's the ALU)!",
    ar: "الـ CU بيوجه وينسق العمليات، أما الـ ALU هو اللي بيحسب ويقارن."
  },
  {
    pair: "Field Size (Maximum, NOT Minimum)",
    ch: "ch9",
    tag: "Final 2024",
    truth: "Field size defines the MAXIMUM number of characters a field can contain.",
    trap: "Exam says: 'Field size defines the minimum number of characters' → FALSE!",
    ar: "Field size هو أقصى عدد حروف (Maximum) مش أقل عدد."
  },
  {
    pair: "Record = Row · Field = Column",
    ch: "ch9",
    tag: "Final 2024",
    truth: "In a relational database table, a Record is a ROW and a Field is a COLUMN.",
    trap: "Exam says: 'A user of a relational database refers to a record as a column' → FALSE!",
    ar: "في الجداول العلائقية: الـ Record هو الصف (Row)، والـ Field هو العمود (Column)."
  },
  {
    pair: "Utility Programs = System Software",
    ch: "ch7",
    tag: "Final 2025",
    truth: "System software has 2 types: Operating Systems and Utility Programs.",
    trap: "Exam says: 'Utility programs are considered to be application software' → FALSE!",
    ar: "الـ Utility programs تعتبر System software مش Application software."
  },
  {
    pair: "Graphics Tablet vs. Stylus",
    ch: "ch5",
    tag: "Final 2025",
    truth: "A Graphics Tablet is the flat, rectangular, electronic, plastic board for architects/artists. A Stylus is the pen-like pointer.",
    trap: "Exam says: 'A stylus is a flat, rectangular, electronic, plastic board...' → FALSE!",
    ar: "اللوحة البلاستيكية المسطحة للمهندسين والرسامين هي Graphics tablet مش Stylus."
  },
  {
    pair: "Direct vs. Parallel Conversion",
    ch: "ch11",
    tag: "Final 2025 + Mock",
    truth: "Direct = stop old & start new on a certain date. Parallel = run old & new side by side for a period.",
    trap: "Exam says: 'With parallel conversion, user stops old and starts new on a certain date' → FALSE (that's Direct)!",
    ar: "Direct بتوقف القديم وتبدأ الجديد في تاريخ محدد. Parallel الاتنين شغالين مع بعض فترة."
  },
  {
    pair: "Systems Test vs. Integration Test",
    ch: "ch11",
    tag: "Final 2024",
    truth: "Systems test = all programs in ONE application work together. Integration test = application works with OTHER applications.",
    trap: "Don't swap Systems (inside 1 app) with Integration (across multiple apps)!",
    ar: "Systems test بيختبر برامج التطبيق الواحد مع بعض، Integration بيختبره مع تطبيقات تانية."
  },
  {
    pair: "Compiler vs. Interpreter",
    ch: "ch11",
    tag: "Final 2024 + Final 2025",
    truth: "Compiler translates the ENTIRE program before execution and runs FASTER. Interpreter translates & executes ONE statement at a time.",
    trap: "Exam says: 'Compiled programs do not run as fast as interpreted programs' → FALSE!",
    ar: "الـ Compiler بيترجم البرنامج كله مرة واحدة وأسرع في التشغيل؛ الـ Interpreter سطر بسطر."
  },
  {
    pair: "Multitasking Foreground vs. Background",
    ch: "ch7",
    tag: "Final 2024",
    truth: "In multitasking, ONE program runs in the foreground (active) while other programs run in the background.",
    trap: "Exam says: 'Many programs run in the foreground while one stays in background' → FALSE!",
    ar: "في الـ Multitasking برنامج واحد بس في الواجهة (foreground) والباقي في الخلفية (background)."
  },
  {
    pair: "Network Administrator vs. Performance Monitor",
    ch: "ch7",
    tag: "Final 2024 + Final 2025",
    truth: "Network administrator is a PERSON. Performance monitor is a PROGRAM reporting resources and devices.",
    trap: "Exam says: 'A network administrator is a program that monitors network performance' → FALSE!",
    ar: "Network administrator ده شخص، أما Performance monitor فهو برنامج مراقبة الموارد."
  },
  {
    pair: "Assembly → Machine Language (Direction!)",
    ch: "ch11",
    tag: "Final 2024",
    truth: "Computers directly execute Machine language (1GL). Assembly language must be translated INTO Machine language.",
    trap: "Exam says: 'Convert machine language into assembly before executing' → FALSE!",
    ar: "الكمبيوتر بيفهم لغة الآلة (Machine language) مباشرة؛ الـ Assembly هي اللي بتتحول لها."
  },
  {
    pair: "Head-to-Platter Distance & Redundancy",
    ch: "ch6",
    tag: "Final 2024",
    truth: "Head floats ~3 millionths of an inch above the platter (NOT 1/10 inch). Data redundancy INCREASES (not decreases) errors.",
    trap: "Two favorite Final 2024 false statements — memorize both!",
    ar: "المسافة بين الرأس والطبق 3 أجزاء من المليون من البوصة (مش عُشر بوصة)، وتكرار البيانات بيزوّد الأخطاء."
  }
];

window.LIFE_CYCLES = [
  {
    id: "ipc",
    ch: "ch1",
    title: "1. Information Processing Cycle",
    subtitle: "The 4 core operations every computer performs on data (plus communications)",
    steps: [
      { name: "Input", desc: "Data and instructions enter the computer via an input device (keyboard, mouse, scanner)." },
      { name: "Process", desc: "The processor manipulates the data according to stored instructions." },
      { name: "Output", desc: "Processed results are presented as useful information via an output device." },
      { name: "Storage", desc: "Data, instructions, and information are saved on storage media for future use." }
    ],
    tip: "Exam trap: Storage is the 4th step! Do not confuse this computer-wide cycle with the CPU's internal Machine Cycle.",
    ar: "دورة معالجة المعلومات (شابتر 1): إدخال ← معالجة ← إخراج ← تخزين. متخلطهاش بدورة الآلة داخل المعالج."
  },
  {
    id: "mc",
    ch: "ch4",
    title: "2. Machine Cycle (CPU Instruction Cycle)",
    subtitle: "The 4 basic operations the processor repeats for every single instruction",
    steps: [
      { name: "Fetch", desc: "Obtaining a program instruction or data item from memory." },
      { name: "Decode", desc: "Translating the instruction into signals the computer can execute." },
      { name: "Execute", desc: "Carrying out the commands (e.g., ALU performs arithmetic/comparison)." },
      { name: "Store", desc: "Writing the result back to memory." }
    ],
    tip: "Came in Midterm 2026, Final 2024, AND Final 2025! Fetching gets the instruction; Decoding translates it.",
    ar: "دورة الآلة داخل الـ CPU (شابتر 4): Fetch (جلب الأمر) ← Decode (ترجمته لإشارات) ← Execute (تنفيذ في الـ ALU) ← Store (حفظ النتيجة في الذاكرة)."
  },
  {
    id: "webp",
    ch: "ch2",
    title: "3. Web Publishing Steps",
    subtitle: "The 5 steps for developing and maintaining Web pages",
    steps: [
      { name: "Plan", desc: "Decide the purpose, target audience, and content of the Web site." },
      { name: "Analyze & Design", desc: "Work out structure, navigation, layout, and appearance." },
      { name: "Create", desc: "Build the pages and add text, graphics, audio, video, and links." },
      { name: "Deploy", desc: "Upload/publish the Web site to a Web server so users can reach it." },
      { name: "Maintain", desc: "Update content and fix problems after the site goes live." }
    ],
    tip: "Plan always comes before Analyze & Design, and Maintain is always last. You do NOT need to be a programmer to publish a Web page.",
    ar: "خطوات نشر موقع ويب (شابتر 2): تخطيط ← تحليل وتصميم ← إنشاء ← نشر على سيرفر ← صيانة."
  },
  {
    id: "sdlc",
    ch: "ch11",
    title: "4. System Development Life Cycle (SDLC)",
    subtitle: "The 5 phases used to build an Information System",
    steps: [
      { name: "Planning", desc: "Steering committee reviews/approves requests, prioritizes, allocates resources, and forms the project team." },
      { name: "Analysis", desc: "Preliminary investigation + detailed analysis of current system and user requirements → System proposal." },
      { name: "Design", desc: "Acquire HW/SW (RFQ, RFP, RFI) + detailed physical design (database, I/O mockups/layouts, programs); prototypes & CASE." },
      { name: "Implementation", desc: "Develop programs, install & test (unit, systems, integration, acceptance), train users, and convert (direct/parallel/phased/pilot)." },
      { name: "Operation, Support & Security", desc: "Ongoing maintenance, performance monitoring, and security assessment/plan." }
    ],
    tip: "Final 2024 & 2025 favorite: Planning is ALWAYS Phase 1 (NOT Implementation!), and Implementation is a common SDLC phase (NOT Validation).",
    ar: "دورة حياة تطوير النظم SDLC (شابتر 11): 1) تخطيط (أول مرحلة) ← 2) تحليل ← 3) تصميم ← 4) تنفيذ (برمجة واختبار وتدريب وتحويل) ← 5) تشغيل ودعم وأمن."
  },
  {
    id: "pdlc",
    ch: "ch11",
    title: "5. Program Development Cycle",
    subtitle: "The 6 ordered steps programmers follow to build software programs",
    steps: [
      { name: "Analyze Requirements", desc: "Review requirements, meet with users, identify inputs, processing, and outputs." },
      { name: "Design Solution", desc: "Devise the solution algorithm using hierarchy charts, flowcharts, or pseudocode." },
      { name: "Validate Design", desc: "Check the program design for logic errors (desk check / inspection) before coding." },
      { name: "Implement Design", desc: "Write the program code in a programming language (coding)." },
      { name: "Test Solution", desc: "Ensure the program runs without syntax or logic errors." },
      { name: "Document Solution", desc: "Review code, add comments, and create user/program documentation." }
    ],
    tip: "Notice 'Validate design' belongs to the Program Development Cycle — NOT the 5 SDLC phases (a famous Final 2025 MCQ distractor!).",
    ar: "دورة تطوير البرنامج (شابتر 11): تحليل المتطلبات ← تصميم الحل ← التحقق من التصميم (Validate) ← كتابة الكود ← اختبار الحل ← التوثيق."
  }
];

window.COMPARISONS = [
  {
    ch: "ch1", title: "Data vs. Information",
    headers: ["Aspect", "Data", "Information"],
    rows: [
      ["Meaning", "Collection of unprocessed items", "Processed data that is organized, meaningful, and useful"],
      ["Form", "Raw text, numbers, images, audio, video", "Reports, averages, decisions, visual summaries"],
      ["Direction", "Input to the computer", "Output produced by the computer"]
    ]
  },
  {
    ch: "ch1", title: "Hardware vs. Software",
    headers: ["Aspect", "Hardware", "Software (Program)"],
    rows: [
      ["Definition", "Electric, electronic, and mechanical components", "Series of instructions telling the computer what to do and how"],
      ["Tangible?", "Yes (physical equipment)", "No (intangible instructions)"],
      ["Examples", "Keyboard, monitor, CPU, hard disk", "Windows, Linux, Word, Chrome"]
    ]
  },
  {
    ch: "ch1", title: "System Software vs. Application Software",
    headers: ["Aspect", "System Software", "Application Software"],
    rows: [
      ["Purpose", "Controls/maintains computer & acts as interface between user, apps, and hardware", "Makes users more productive and/or assists with personal tasks"],
      ["Types", "Operating Systems & Utility Programs", "Business, Graphics/Multimedia, Home/Personal/Ed, Communications"],
      ["Examples", "Windows, Linux, Disk Defragmenter, Antivirus", "MS Word, Excel, Photoshop, Browser"]
    ]
  },
  {
    ch: "ch1", title: "PC vs. Server vs. Mainframe vs. Supercomputer",
    headers: ["Category", "Scale & Capacity", "Typical Use"],
    rows: [
      ["Personal Computer", "Input, process, output, storage by itself (1 user)", "Home, office, desktop/laptop"],
      ["Server", "Controls network resources & centralized storage", "Business & school networks"],
      ["Mainframe", "Large, powerful — hundreds or thousands of users simultaneously", "Banks, airlines, large enterprises"],
      ["Supercomputer", "Fastest, most powerful, most expensive (>1 quadrillion IPS)", "Aerospace, weather, complex math"]
    ]
  },
  {
    ch: "ch2", title: "Web Server vs. Web Site vs. Web Application (Midterm Essay)",
    headers: ["Term", "Exact Definition"],
    rows: [
      ["Web server", "A COMPUTER that delivers requested Web pages to your computer"],
      ["Web site", "A COLLECTION of related Web pages and associated items stored on a server"],
      ["Web application", "A Web site allowing users to access and interact with SOFTWARE from any Internet-connected device"]
    ]
  },
  {
    ch: "ch2", title: "IP Address vs. Domain Name vs. URL",
    headers: ["Term", "Format & Role"],
    rows: [
      ["IP address", "Unique NUMBER identifying each device on the Internet (4 groups separated by periods)"],
      ["Domain name", "TEXT version of an IP address, ending with a TLD (.com, .edu, .gov)"],
      ["URL", "Unique address of a specific Web page (protocol + domain + path + page)"]
    ]
  },
  {
    ch: "ch2", title: "ISP vs. OSP vs. WISP",
    headers: ["Provider", "What It Provides"],
    rows: [
      ["ISP", "Regional or national Internet access"],
      ["OSP", "Internet access PLUS members-only features (e.g., AOL, MSN)"],
      ["WISP", "Wireless Internet access for computers/mobile devices (may need wireless modem)"]
    ]
  },
  {
    ch: "ch2", title: "Search Engine vs. Subject Directory",
    headers: ["Aspect", "Search Engine", "Subject Directory"],
    rows: [
      ["Method", "Searches for information related to a specific topic/keywords", "Classifies Web pages into organized categories and subcategories"],
      ["Finds", "Pages, images, video, audio, news, maps, people, blogs", "Browsable topic trees"]
    ]
  },
  {
    ch: "ch2", title: "B2C vs. C2C vs. B2B E-Commerce",
    headers: ["Model", "Participants", "Example / Note"],
    rows: [
      ["B2C", "Business to Consumer", "Online retail storefront + shopping cart"],
      ["C2C", "Consumer to Consumer", "Online auctions (one consumer sells to another)"],
      ["B2B", "Business to Business", "Supplier to company — LARGEST e-commerce volume"]
    ]
  },
  {
    ch: "ch2", title: "VoIP vs. FTP vs. Newsgroup vs. Message Board",
    headers: ["Service", "Purpose"],
    rows: [
      ["VoIP", "Speak to other users over the Internet (Internet telephony)"],
      ["FTP", "Upload and download files between computers"],
      ["Newsgroup", "Online written discussion area (usually requires a newsreader)"],
      ["Message board", "Web-based discussion group (easier; runs right in a browser)"]
    ]
  },
  {
    ch: "ch3", title: "7 Forms of Software (Official QB Essay)",
    headers: ["Form", "Cost", "Copyright / Rules"],
    rows: [
      ["Packaged", "Paid retail", "Mass-produced, copyrighted (e.g., MS Office)"],
      ["Custom", "Paid custom", "Built for a specific business or industry"],
      ["Web application", "Free or subscription", "Accessed & interacted with via Internet browser"],
      ["Open source", "Usually free", "Free to use, modify internal code, and redistribute"],
      ["Shareware", "Free for TRIAL only", "Copyrighted; pay to continue after trial"],
      ["Freeware", "Free", "Copyrighted; developer retains rights"],
      ["Public-domain", "Free", "NO copyright restrictions; anyone may copy/distribute"]
    ]
  },
  {
    ch: "ch4", title: "Control Unit (CU) vs. ALU",
    headers: ["Component", "Responsibility"],
    rows: [
      ["Control Unit (CU)", "Directs and coordinates most operations in the computer; fetches & decodes instructions"],
      ["ALU", "Performs arithmetic (+, −, ×, ÷), comparison (>, <, =), and logical operations"]
    ]
  },
  {
    ch: "ch4", title: "Volatile vs. Nonvolatile Memory",
    headers: ["Aspect", "Volatile Memory", "Nonvolatile Memory"],
    rows: [
      ["Power Off?", "LOSES its contents", "KEEPS its contents"],
      ["Examples", "RAM (DRAM, SRAM)", "ROM (firmware), Flash memory, CMOS, MRAM"]
    ]
  },
  {
    ch: "ch4", title: "SRAM vs. DRAM vs. MRAM (Official QB Essay)",
    headers: ["Feature", "SRAM", "DRAM", "MRAM"],
    rows: [
      ["Storage tech", "Transistors", "Capacitors & transistors", "Magnetic states"],
      ["Speed", "Very fast", "Slower than SRAM", "Fast"],
      ["Cost", "Expensive", "Low cost", "Generally expensive"],
      ["Volatility", "Volatile", "Volatile", "Non-volatile"],
      ["Typical Use", "CPU Cache", "Main Memory (RAM)", "Embedded, aerospace, industrial"]
    ]
  },
  {
    ch: "ch4", title: "Port vs. Connector & Expansion Slot vs. Adapter Card",
    headers: ["Pair", "First Item", "Second Item"],
    rows: [
      ["Port vs. Connector", "Port (jack): point where a peripheral attaches to system unit", "Connector: joins a cable to a port"],
      ["Slot vs. Card", "Expansion slot: socket on motherboard", "Adapter card: circuit board inserted into slot (video, sound, network)"]
    ]
  },
  {
    ch: "ch5", title: "OCR vs. OMR vs. MICR vs. Bar Code vs. RFID",
    headers: ["Technology", "How It Reads", "Exam Example"],
    rows: [
      ["OCR", "Reads printed/handwritten characters", "Turnaround documents (utility bills)"],
      ["OMR", "Reads hand-drawn marks (circles/rectangles)", "Multiple-choice exam bubble sheets"],
      ["MICR", "Reads magnetized ink characters", "Banking industry (check processing)"],
      ["Bar code reader", "Uses laser beams to read vertical lines", "Retail products / checkout"],
      ["RFID", "Uses RADIO SIGNALS to read an attached tag", "Inventory, baggage, tolls, library, marathons"]
    ]
  },
  {
    ch: "ch5", title: "Impact vs. Nonimpact Printers (Mock Essay)",
    headers: ["Aspect", "Impact Printers", "Nonimpact Printers"],
    rows: [
      ["Mechanism", "Strikes a mechanism against an inked ribbon onto paper", "Forms characters/graphics WITHOUT striking the paper"],
      ["Examples", "Dot-matrix printer, Line printer", "Ink-jet, Laser, Photo, Thermal, Mobile, Plotter, Large-format"],
      ["Noise / Use", "Noisier; good for multipart forms", "Quieter, faster, higher quality"]
    ]
  },
  {
    ch: "ch5", title: "LCD vs. Plasma vs. CRT Monitors",
    headers: ["Type", "Technology & Notes"],
    rows: [
      ["LCD", "Liquid compound; quality measured by resolution, response time, brightness, dot pitch, contrast ratio"],
      ["Plasma", "Gas plasma technology; large screens up to 150 inches"],
      ["CRT", "Older desktop monitor containing a cathode-ray tube"]
    ]
  },
  {
    ch: "ch6", title: "Hard Disk (HDD) vs. Solid State Drive (SSD) (Mock Essay)",
    headers: ["Aspect", "Magnetic Hard Disk (HDD)", "Solid State Drive (SSD)"],
    rows: [
      ["Technology", "Spinning circular platters with magnetic particles", "Flash memory chips (solid-state, NO moving parts)"],
      ["Speed", "Slower access & transfer", "Faster access times & faster transfer rates"],
      ["Heat / Power / Life", "More heat & power; risk of head crash", "Less heat, less power, lasts longer"]
    ]
  },
  {
    ch: "ch6", title: "CD-ROM vs. CD-R vs. CD-RW",
    headers: ["Disc", "Write?", "Erase?", "Notes"],
    rows: [
      ["CD-ROM", "No", "No", "Read-only"],
      ["CD-R", "Yes (multisession)", "No", "Write once, cannot erase"],
      ["CD-RW", "Yes", "Yes", "Erasable & rewritable (requires CD-RW drive)"]
    ]
  },
  {
    ch: "ch6", title: "Magnetic Stripe Card vs. Smart Card & RAID vs. NAS",
    headers: ["Pair", "Item A", "Item B"],
    rows: [
      ["Cards", "Magnetic stripe card: stores data in a magnetic stripe", "Smart card: stores data on a thin embedded microprocessor"],
      ["Network/Multi-Disk", "RAID: group of 2+ integrated hard disks", "NAS: network server whose SOLE purpose is storage"]
    ]
  },
  {
    ch: "ch7", title: "Cold Boot vs. Warm Boot & Sleep vs. Hibernate (Mock Essay)",
    headers: ["Pair", "Option A", "Option B"],
    rows: [
      ["Booting", "Cold boot: turning on a computer that was completely off", "Warm boot: using the OS to restart"],
      ["Power Saving", "Sleep mode: saves open work to RAM, enters low-power state", "Hibernate: saves open work to HARD DISK, then removes power"]
    ]
  },
  {
    ch: "ch7", title: "Stand-Alone vs. Server vs. Embedded Operating Systems",
    headers: ["OS Type", "Where It Runs", "Examples"],
    rows: [
      ["Stand-alone OS", "Complete OS on desktop, notebook, or mobile computer", "Windows, Mac OS X, UNIX, Linux"],
      ["Server OS", "Designed to support a network & shared resources", "Windows Server 2008, UNIX, Linux, Solaris"],
      ["Embedded OS", "Resides on a ROM chip in mobile/consumer devices", "Android, iPhone OS, Windows Embedded CE, BlackBerry, Symbian"]
    ]
  },
  {
    ch: "ch7", title: "Malware: Virus vs. Worm vs. Trojan Horse vs. Spyware vs. Adware",
    headers: ["Malware", "Exact Behavior"],
    rows: [
      ["Virus", "Potentially damaging program that affects a computer negatively"],
      ["Worm", "Copies itself repeatedly in memory or over a network"],
      ["Trojan horse", "Hides within or looks like a legitimate program"],
      ["Spyware", "Secretly collects information about the user without their knowledge"],
      ["Adware", "Displays online ads in a banner or pop-up window"]
    ]
  },
  {
    ch: "ch9", title: "File Processing System vs. Database Approach (Mock Essay)",
    headers: ["Aspect", "File Processing System", "Database Approach"],
    rows: [
      ["Organization", "Each department has separate files", "Shared central database"],
      ["Redundancy", "High data redundancy & isolated data", "Reduced data redundancy, better data integrity"],
      ["Updating", "Must change multiple files", "Change data in ONE place only"],
      ["Security", "Spread out across departments", "Can be MORE vulnerable because data is centralized"]
    ]
  },
  {
    ch: "ch9", title: "Database Analyst (DA) vs. Database Administrator (DBA)",
    headers: ["Role", "Responsibilities"],
    rows: [
      ["Database Analyst (DA)", "Decides proper placement of fields, defines data relationships, identifies user access privileges"],
      ["Database Administrator (DBA)", "Creates/maintains data dictionary, manages security, monitors performance, checks backup & recovery"]
    ]
  },
  {
    ch: "ch9", title: "Database Models: Relational vs. Object-Oriented vs. Multidimensional",
    headers: ["Model", "Structure & Query Language"],
    rows: [
      ["Relational", "Tables of rows (records) & columns (fields); links via relationships; uses SQL"],
      ["Object-Oriented (OODB)", "Stores data in objects; often uses OQL (Object Query Language)"],
      ["Multidimensional", "More than 2 dimensions; consolidates data much faster than relational (used with data warehouses)"]
    ]
  },
  {
    ch: "ch11", title: "4 System Testing Types (Final 2024 + Mock)",
    headers: ["Test Type", "Scope Checked"],
    rows: [
      ["Unit test", "Each individual program or object works by itself"],
      ["Systems test", "All programs in an application work together properly"],
      ["Integration test", "The application works with OTHER applications"],
      ["Acceptance test", "The new system works with ACTUAL DATA (end users)"]
    ]
  },
  {
    ch: "ch11", title: "4 Conversion Strategies (Final 2025 + Mock)",
    headers: ["Strategy", "How Transition Happens"],
    rows: [
      ["Direct", "Stop old system and begin using new system on a certain date"],
      ["Parallel", "Run old and new systems side by side for a period of time"],
      ["Phased", "Convert in parts / each location at a separate time"],
      ["Pilot", "Only ONE location/department uses the new system first"]
    ]
  },
  {
    ch: "ch11", title: "Compiler vs. Interpreter (Final 2024 + Final 2025 + Mock)",
    headers: ["Aspect", "Compiler", "Interpreter"],
    rows: [
      ["How it translates", "Translates the ENTIRE program before executing it", "Converts and executes ONE statement at a time"],
      ["Execution speed", "Runs FASTER", "Runs slower"],
      ["Error reporting", "Reports errors after compiling the whole program", "Reports error immediately on the failing statement"]
    ]
  },
  {
    ch: "ch11", title: "Programming Generations: 1GL vs. 2GL vs. 3GL vs. 4GL",
    headers: ["Generation", "Name", "Key Fact / Example"],
    rows: [
      ["1GL", "Machine language", "Binary (0s & 1s); ONLY language computer directly recognizes"],
      ["2GL", "Assembly language", "Symbolic instruction codes; must convert to machine language"],
      ["3GL", "Procedural language", "Specifies WHAT and HOW (C, COBOL); uses compiler/interpreter"],
      ["4GL", "Nonprocedural language", "Accesses database data without step-by-step code (SQL)"]
    ]
  },
  {
    ch: "ch11", title: "3 Control Structures",
    headers: ["Structure", "Behavior"],
    rows: [
      ["Sequence", "Actions follow each other in order"],
      ["Selection", "Chooses which action to take based on a condition (if-then-else, case)"],
      ["Repetition", "Repeats one or more actions as long as a condition is met (loops)"]
    ]
  }
];

window.EXAMS = {
  final25: {
    id: "final25",
    badge: "NEWEST OFFICIAL FINAL",
    title: "Final Exam · Fall 2025 (12/1/2026)",
    meta: "40 Marks · 13 T/F + 13 MCQ + 4 Essays · Dr. Hanaa Mortada, Dr. Doaa Mohy, Dr. Mahmoud Eid",
    note: "Verified from the official scanned Fall-2025 Final Exam (12/1/2026). Note: Ignore the student pen markings on the scanned PDF — several of those pen marks are wrong (e.g., Q2 #2 and Q2 #3). Every answer below is verified against the curriculum.",
    tf: [
      ["With parallel conversion, the user stops using the old system and begins using the new system on a certain date.", false, "False — That is DIRECT conversion. Parallel conversion runs old and new systems side by side."],
      ["Most DBMSs allow different levels of access privileges to be identified for each field in the database.", true, "True — DBMSs let administrators assign different access privileges per field."],
      ["Utility programs are considered to be application software.", false, "False — Utility programs are SYSTEM software (along with operating systems)."],
      ["The access time of memory is slow, compared with the access time of storage devices.", false, "False — Memory access time (nanoseconds) is MUCH FASTER than storage devices."],
      ["Students use software to assist with learning or to complete assignments.", true, "True — From Chapter 1 (Computers in Education)."],
      ["RAM can hold multiple programs simultaneously, provided the computer has enough RAM to accommodate all the programs.", true, "True — RAM holds the OS, multiple open apps, and active data when capacity allows."],
      ["Each time you start a computer, the operating system is loaded (copied) from the computer's memory to a hard disk.", false, "False — Reversed! The OS is loaded from the HARD DISK into MEMORY."],
      ["A stylus is a flat, rectangular, electronic, plastic board used by architects, mapmakers, designers, and artists.", false, "False — That describes a GRAPHICS TABLET (digitizer), not a stylus."],
      ["You can read from and write on a hard disk any number of times.", true, "True — Hard disks are magnetic read/write media you can rewrite repeatedly."],
      ["Fragmentation slows down disk access and the performance of the entire computer.", true, "True — Fragmentation scatters file parts across sectors, slowing disk access and performance."],
      ["The maintenance of a database is an ongoing task that companies measure constantly against overall goals.", true, "True — From Chapter 9: database maintenance is ongoing and measured against organizational goals."],
      ["In the machine cycle, fetching is the process of translating an instruction into signals the computer can execute.", false, "False — Fetching obtains the instruction from memory; DECODING translates it into signals."],
      ["System software serves as the interface between the user, the application software, and the computer's hardware.", true, "True — Exact definition of system software from Chapters 3 & 7."]
    ],
    mcq: [
      {q:"System development activities are grouped into phases, and is called the ____.", choices:["system development life cycle (SDLC)","program development life cycle (PDLC)","system","information system"], a:0, why:"SDLC groups system development activities into 5 phases."},
      {q:"____ is a common phase in system development life cycle.", choices:["Testing","Validation","Implementation","Information"], a:2, why:"The 5 SDLC phases are Planning, Analysis, Design, Implementation, and Operation/Support/Security. (Validation is in Program Development Cycle!)"},
      {q:"A ____ is a program that assesses and reports information about various computer resources and devices.", choices:["Manager","Operating system","performance monitor","screening"], a:2, why:"A performance monitor assesses and reports computer resource and device info."},
      {q:"A ____ allows users to create a computerized database, add, modify, and delete data, sort and retrieve data, and create forms and reports from the data.", choices:["database","data","database management system (DBMS)","system"], a:2, why:"That is the exact textbook definition of a DBMS."},
      {q:"____ is an Internet service that provides storage to computer users.", choices:["Server storage","Hard disk storage","Flash memory storage","Cloud storage"], a:3, why:"Cloud storage provides storage over the Internet."},
      {q:"The ____ is the main circuit board of the system unit; a computer chip contains integrated circuits.", choices:["Chips","Circuits","System","Motherboard"], a:3, why:"The motherboard (system board) is the main circuit board of the system unit."},
      {q:"A ____ is a Web site that allows users to access and interact with software from any computer or device that is connected to the Internet.", choices:["Software application","System application","Cloud","Web application"], a:3, why:"Exact definition of a Web application."},
      {q:"____ refers to memory chips storing permanent data and instructions.", choices:["RAM","ROM","REM","RAN"], a:1, why:"ROM (Read-Only Memory) stores permanent data and instructions (firmware)."},
      {q:"____ is application software that assists people while performing business activities, project management, and documentation.", choices:["Business software","Software system","Web system","Web application"], a:0, why:"Business software assists with daily business activities."},
      {q:"A ____ is a type of digital video camera that enables a user to capture video and still images and add live messages.", choices:["Web","Antenna","Webcam","Digits"], a:2, why:"A Webcam captures video/stills and supports live messages and video calls."},
      {q:"An/A ____ is a collection of hardware, software, data, people, and procedures that work together to produce quality information.", choices:["information system (IS)","system","program","phase"], a:0, why:"Exact definition of an Information System (IS)."},
      {q:"____ is a query language that allows users to manage, update, and retrieve data.", choices:["Sequential query language","Sorted query language","Structured Query Language","Summary query language"], a:2, why:"SQL = Structured Query Language."},
      {q:"An ____ is a number that uniquely identifies each computer or device connected to the Internet.", choices:["Domain address","Web domain","IP address","Number web"], a:2, why:"An IP address is the unique number identifying a device on the Internet."}
    ],
    essays: [
      {
        q: "1. Define the primary key and mention three different techniques to restore the database in case of damage.",
        a: "Primary key: A field that uniquely identifies each record in a database table/file.\nThree recovery techniques:\n• Backup: A copy of the database.\n• Log: A listing of activities that change the contents of the database.\n• Recovery utility: Uses the logs and/or backups to restore a damaged database.\n(Also acceptable: Continuous backup — backs up all data whenever a change is made.)"
      },
      {
        q: "2. Define cloud storage and write 3 reasons for using cloud storage.",
        a: "Cloud storage: An Internet service that provides storage to computer users.\nThree reasons (any 3 of the 6):\n• Access files on the Internet from any computer or device with Internet access.\n• Store offsite backups of data.\n• Allow others to access their files.\n(Also: store large audio/video/graphics files instantaneously; view time-critical data immediately; provide data center functions.)"
      },
      {
        q: "3. Define utility program and mention 3 different utility programs.",
        a: "Utility program: A type of system software that allows a user to perform maintenance-type tasks.\nExamples (any 3): File manager, disk defragmenter, antivirus program, backup/restore utility, uninstaller, disk cleanup, personal firewall, file compression utility."
      },
      {
        q: "4. What is the difference between compiler and interpreter in programming language?",
        a: "• Compiler: Translates an ENTIRE source program into machine language BEFORE executing it (compiled programs run faster; errors are reported after compilation).\n• Interpreter: Converts and executes ONE code statement at a time (easier to debug immediately, runs slower)."
      }
    ]
  },

  final24: {
    id: "final24",
    badge: "OFFICIAL PAST FINAL",
    title: "Final Exam · 2023/2024 (Model 2)",
    meta: "40 Marks · 30 T/F + 30 MCQ · Dr. Ahmed Sleem · 18/01/2024",
    note: "Complete 60-question Final 2023/2024 Model 2 paper with verified curriculum explanations.",
    tf: [
      ["One drawback of multiprocessing is that it tends to reduce a computer's processing speed.", false, "False — Multiprocessing uses 2+ processors to INCREASE processing speed."],
      ["In a multitasking environment, many programs run in the foreground, while one program remains in the background.", false, "False — ONE program runs in the foreground while other programs run in the background."],
      ["Data redundancy in a data storage system always decreases the chance of errors.", false, "False — Data redundancy INCREASES the chance of inconsistency and errors."],
      ["A database uses characteristics such as field size and data type to define each field.", true, "True — Every field is defined by field name, field size, and data type."],
      ["The field size defines the minimum number of characters a field can contain.", false, "False — Field size defines the MAXIMUM number of characters."],
      ["Most antivirus programs also protect against worms and Trojan horses.", true, "True — Modern antivirus tools protect against viruses, worms, and Trojan horses."],
      ["Amazon EC2 and Amazon S3 are examples of cloud storage providers at the enterprise level.", true, "True — Listed verbatim on the Chapter 6 slides as enterprise cloud storage examples."],
      ["Users subscribe to a cloud storage service in order to access files on the Internet from any computer or device that has Internet access.", true, "True — Anywhere access is a primary reason for cloud storage."],
      ["In the machine cycle, fetching is the process of translating an instruction into signals the computer can execute.", false, "False — Fetching obtains the instruction; DECODING translates it into signals."],
      ["Streaming allows users to access and use a file while it is transmitting.", true, "True — Streaming transfers media in a continuous flow for immediate playback."],
      ["Serial technology uses radio waves to transmit data between two devices.", false, "False — Serial ports are wired. BLUETOOTH uses radio waves."],
      ["Each time you start a computer, the operating system is loaded (copied) from the computer's hard disk into memory.", true, "True — Booting copies the OS from hard disk into RAM."],
      ["When you save a document, the computer transfers the document from a storage medium, such as a hard disk, to memory.", false, "False — Saving (writing) transfers from MEMORY to a STORAGE medium."],
      ["The control unit is the component of the processor that performs arithmetic, comparison, and other operations.", false, "False — That is the ALU (Arithmetic Logic Unit). The Control Unit directs/coordinates."],
      ["When a computer's power is turned off, volatile memory does not lose its contents.", false, "False — Volatile memory (RAM) LOSES its contents when power is off."],
      ["For each system development project, a company usually forms a project team to work on the project from beginning to end.", true, "True — The steering committee forms a project development team during Planning."],
      ["The first stage of system development is called implementation.", false, "False — The first stage of SDLC is PLANNING."],
      ["The main advantage of a prototype is users can work with the system before it is completed.", true, "True — A prototype is a working model (proof of concept)."],
      ["A Web database usually resides on a database server.", true, "True — Web databases reside on a database server accessed through a Web server."],
      ["A user of a relational database refers to a record as a column.", false, "False — A record is a ROW. A field is a column."],
      ["When users modify data in a database using the database approach, they must make changes to all files instead of just one file.", false, "False — In the database approach, shared data is changed in ONE place only."],
      ["Encryption is the process of encoding data and information into an unreadable form.", true, "True — Exact definition of encryption."],
      ["C++ includes all the elements of the C language plus it has additional features for working with objects.", true, "True — C++ is an object-oriented extension of C."],
      ["The main disadvantage of compiled programs is that they do not run as fast as interpreted programs.", false, "False — Compiled programs run FASTER than interpreted programs."],
      ["A programmer must convert machine language into assembly language before the computer can execute the program.", false, "False — Reversed! The computer directly executes machine language; assembly is converted INTO machine language."],
      ["An integration test verifies that all programs in an application work with other applications.", true, "True — Integration testing verifies interaction with other applications."],
      ["A network administrator is a program that monitors network performance.", false, "False — A network administrator is a PERSON. A performance monitor is the program."],
      ["Virtual memory is faster than RAM.", false, "False — Virtual memory uses slower storage media, so it is SLOWER than RAM."],
      ["The distance between a hard disk's read/write head and the platter is about 1/10 of an inch.", false, "False — The distance is about 3 MILLIONTHS of an inch (far smaller than 1/10 inch)."],
      ["The access time of memory is slow, compared with the access time of storage devices.", false, "False — Memory access time (nanoseconds) is much FASTER than storage devices."]
    ],
    mcq: [
      {q:"A ____ is a connection within the data in a database.", choices:["table","column","row","relationship"], a:3, why:"A relationship is a link/connection within database data."},
      {q:"A(n) ____ database stores data in tables that consist of rows and columns.", choices:["relational","hierarchical","object-oriented","multidimensional"], a:0, why:"Relational databases organize data in tables of rows and columns."},
      {q:"Most of today's computers improve processing times with ____.", choices:["indices","cache","expansion cards","cooling"], a:1, why:"Memory cache speeds processing by storing frequently used data and instructions."},
      {q:"A ____ is a request for specific data from the database.", choices:["capture","report","form","query"], a:3, why:"A query requests specific data from a database."},
      {q:"A data ____ contains data about each file in the database and each field within those files.", choices:["log","warehouse","model","dictionary"], a:3, why:"The data dictionary stores metadata about files and fields."},
      {q:"A ____ is a collection of data organized in a manner that allows access, retrieval, and use of that data.", choices:["database","server","spreadsheet","webbase"], a:0, why:"Exact definition of a database."},
      {q:"A pop-up ____ is a filtering program that stops pop-up ads from displaying on Web pages.", choices:["blocker","driver","stopper","monitor"], a:0, why:"Pop-up blocker."},
      {q:"To defragment a disk means to ____.", choices:["slow it down","diagnose problems","reorganize it","repair it"], a:2, why:"Defragmenting reorganizes files and unused space for faster access."},
      {q:"The first version of Windows was developed in the mid-____.", choices:["1960s","1970s","1980s","1990s"], a:2, why:"Windows 1.0 was developed in the mid-1980s (1985)."},
      {q:"ROM chips called ____ contain permanently written data, instructions, or information.", choices:["hardware","firmware","stoneware","courseware"], a:1, why:"Firmware = permanently written ROM instructions."},
      {q:"Printer resolution is measured in ____.", choices:["pixels","dots per inch","hertz","pages per minute"], a:1, why:"Printer resolution is measured in dpi (dots per inch)."},
      {q:"____ allows users to speak to other users over the Internet.", choices:["WBT","VoIP","E-learning software","DL"], a:1, why:"VoIP = Voice over IP (Internet telephony)."},
      {q:"A ____ control structure tells the program which action to take, based on a certain condition.", choices:["selection","sequence","loop","repetition"], a:0, why:"Selection chooses an action based on a condition (if-then-else, case)."},
      {q:"Which is NOT a type of disk controller?", choices:["SATA","EIDE","SCSI","UMD"], a:3, why:"Disk controllers in this course: SATA, EIDE, SCSI, SAS. UMD is not a disk controller."},
      {q:"A disk ____ consists of a special-purpose chip and electronic circuits that control data transfer between a disk and the system bus.", choices:["controller","router","indexer","tablet"], a:0, why:"Disk controller."},
      {q:"A group of two or more integrated hard disks is called a ____.", choices:["pocket","UFC","RAID","baseline"], a:2, why:"RAID = Redundant Array of Independent Disks."},
      {q:"A ____ is a duplicate of a file, program, or disk that can be used in case the original is lost, damaged, or destroyed.", choices:["cache","backup","home site","baseline"], a:1, why:"Backup."},
      {q:"Which is a magnetic storage medium?", choices:["DVD","hard disk","ExpressCard","flash memory card"], a:1, why:"Hard disks use magnetic particles on circular platters."},
      {q:"Which of the following is NOT a scripting language?", choices:["HTML","Rexx","Tcl","Perl"], a:0, why:"HTML is a formatting/markup language, NOT a scripting language."},
      {q:"A major benefit of OOP is the ability to ____.", choices:["write code that executes very fast","reuse and modify existing objects","write code that uses very little memory","write system software"], a:1, why:"Reusing and modifying existing objects is the headline OOP advantage."},
      {q:"____ products are software tools designed to support one or more activities of the system development cycle.", choices:["Feasibility","Prototyping","Mockup","CASE"], a:3, why:"CASE = Computer-Aided Software Engineering tools."},
      {q:"____ is a query language that allows users to manage, update, and retrieve data.", choices:["SQL","QBE","XML","QBA"], a:0, why:"SQL (Structured Query Language)."},
      {q:"Which of the following is NOT a type of operating system?", choices:["Wireless","stand-alone","server","embedded"], a:0, why:"The 3 OS types are stand-alone, server, and embedded. Wireless is not an OS type."},
      {q:"With a ____, users interact with menus and visual images such as buttons and other graphical objects to issue commands.", choices:["command-line interface","menu-driven interface","performance-monitor interface","graphical user interface (GUI)"], a:3, why:"GUI (Graphical User Interface)."},
      {q:"Which has the longest life expectancy?", choices:["microfilm","hard disks","CDs","DVDs"], a:0, why:"Microfilm is archival and has the longest life expectancy."},
      {q:"A tape ____ reads and writes data and information on a tape.", choices:["reader","drive","port","adapter"], a:1, why:"Tape drive."},
      {q:"____ is a private combination of characters associated with the user name that allows access to certain computer resources.", choices:["folder","Password","user name","cipher"], a:1, why:"Password."},
      {q:"A performance ____ is a program that assesses and reports information about various computer resources and devices.", choices:["monitor","manager","reporter","roster"], a:0, why:"Performance monitor."},
      {q:"____ means the operating system automatically configures new devices as you install them.", choices:["Virtual memory","Operational buffering","Page logging","Plug and Play"], a:3, why:"Plug and Play."},
      {q:"Some users choose ____ storage instead of storing data locally on a hard disk or other media.", choices:["dynamic","router","static","cloud"], a:3, why:"Cloud storage."}
    ],
    essays: []
  },

  midterm: {
    id: "midterm",
    badge: "OFFICIAL MODEL ANSWER",
    title: "Midterm Exam · Fall 2026 Model Answer",
    meta: "20 Marks · 10 MCQ + 5 T/F + 2 Essays · Dr. Hanaa, Dr. Doaa, Dr. Amira, Dr. Mona",
    note: "Official Fall 2026 Midterm Model Answer. Essay 1 includes both the instructors' key mapping and the textbook Machine Cycle wording.",
    mcq: [
      {q:"A computer has 4 bytes of data. How many bits does this represent?", choices:["8 bits","16 bits","32 bits","64 bits"], a:2, why:"1 byte = 8 bits → 4 × 8 = 32 bits."},
      {q:"A Web page may contain a(n) ____, which is a built-in connection to another Web page or part of a Web page.", choices:["Portal","link","Directory","index"], a:1, why:"A link (hyperlink) connects to another page or section."},
      {q:"Which component performs arithmetic and logical operations?", choices:["Control Unit","Power Supply Unit","ALU","Motherboard"], a:2, why:"The ALU performs arithmetic, comparison, and logical operations."},
      {q:"Which memory is typically volatile?", choices:["ROM","Flash memory","RAM","SSD storage"], a:2, why:"RAM is volatile and loses its contents when power is off."},
      {q:"What is the primary purpose of cache memory?", choices:["To provide electrical power to the CPU","To reduce the time needed to access frequently used data and instructions","To permanently store every user file","To connect external devices to the computer"], a:1, why:"Cache stores frequently used instructions and data to speed access."},
      {q:"Which of the following is an operating system?", choices:["Google Chrome","Linux","Microsoft Word","Adobe Photoshop"], a:1, why:"Linux is an open-source operating system; the rest are applications."},
      {q:"Which device is primarily used to digitize paper documents?", choices:["Scanner","Speaker","Projector","Plotter"], a:0, why:"A flatbed scanner digitizes paper documents into digital files."},
      {q:"Which number system uses (0 or 1)?", choices:["Binary","Decimal","Octal","Hexadecimal"], a:0, why:"Binary is base 2 using only 0 and 1."},
      {q:"Which device is used to capture sound as input?", choices:["Speaker","Headphones","Microphone","Projector"], a:2, why:"A microphone is the input device for voice/sound."},
      {q:"Which of the following is NOT a storage device?", choices:["USB flash drive","SSD","RAM","Hard disk"], a:2, why:"RAM is volatile memory, not a storage device (note: the original sheet also had Mouse — both RAM and Mouse are not storage; remember RAM = memory)."}
    ],
    tf: [
      ["Application software helps users perform specific tasks.", true, "True — Application software makes users productive and assists with specific/personal tasks."],
      ["A database query can be used to search for specific information in a database.", true, "True — A query is a request for specific data from a database."],
      ["An SSD is an example of secondary storage.", true, "True — SSDs are nonvolatile flash-based secondary storage."],
      ["The CPU is an output device.", false, "False — The CPU is the processor inside the system unit, not an output device."],
      ["The monitor is an input device.", false, "False — A monitor is an output device."]
    ],
    essays: [
      {
        q: "1. Explain the main stages of the machine cycle in a computer (with a practical example).",
        a: "Instructors' Midterm Key: Stage 1 (Fetch / Input): Entering data into the computer (e.g., typing 1+2 on a keyboard). Stage 2 (Decode / Encode): Control Unit translates 1+2 into binary (0,1). Stage 3 (Execute): ALU calculates 1+2. Stage 4 (Store / Output): Save result (3) and display it on screen.\nAlso memorize the textbook Machine Cycle for Finals: Fetch (obtain instruction from memory) → Decode (translate into signals) → Execute (carry out) → Store (write result to memory)."
      },
      {
        q: "2. Compare between Web server, Web site, and Web application.",
        a: "• Web server: A computer that delivers requested Web pages to your computer.\n• Web site: A collection of related Web pages and associated items.\n• Web application: A Web site that allows users to access and interact with software from any computer or device connected to the Internet."
      }
    ]
  },

  mock: {
    id: "mock",
    badge: "STUDENT MOCK EXAM",
    title: "Final Mock Exam (40 Marks · Post-Midterm Focus)",
    meta: "40 Marks · 10 MCQ + 10 T/F + 5 Discussion Essays (4 marks each)",
    note: "From the student Final Mock Exam targeting Chapters 5, 6, 7, 9, and 11 — includes keyword checklists for all 5 discussion essays.",
    mcq: [
      {q:"Which input technology uses radio waves to communicate with a tag attached to an item?", choices:["RFID","MICR","OMR","CRT"], a:0, why:"RFID uses radio signals to communicate with a tag."},
      {q:"Which printer forms characters by spraying tiny drops of liquid ink?", choices:["Braille printer","Line printer","Dot-matrix printer","Ink-jet printer"], a:3, why:"Ink-jet is a nonimpact printer that sprays tiny ink drops."},
      {q:"What is the process of transferring items from a storage medium into memory?", choices:["Spooling","Writing","Reading","Defragmenting"], a:2, why:"Reading moves data from storage into memory; writing saves memory to storage."},
      {q:"Which event occurs when a read and write head touches the surface of a platter?", choices:["Head crash","Cold boot","Warm boot","Validation"], a:0, why:"A head crash damages the platter surface — always keep a backup."},
      {q:"Which shut down option saves open documents and programs to a hard disk before removing power?", choices:["Log off","Sleep mode","Hibernate","Restart"], a:2, why:"Hibernate saves to the hard disk and removes power (Sleep saves to RAM)."},
      {q:"Which utility reorganizes files and unused space on a hard disk so programs run faster?", choices:["Uninstaller","Disk defragmenter","Media player","File compression utility"], a:1, why:"Disk defragmenter reorganizes fragmented files and free space."},
      {q:"Which field uniquely identifies each record in a database file?", choices:["Data dictionary","Primary key","Form","Report generator"], a:1, why:"A primary key uniquely identifies each record."},
      {q:"Which approach reduces data redundancy and lets users and programs share data?", choices:["Tape storage","File processing system","Database approach","Command-line interface"], a:2, why:"The database approach shares data and reduces redundancy."},
      {q:"Which conversion strategy runs both the old and new systems together for a period?", choices:["Parallel conversion","Direct conversion","Phased conversion","Pilot conversion"], a:0, why:"Parallel conversion runs both old and new side by side."},
      {q:"Which control structure repeats one or more actions as long as a condition is met?", choices:["Sequence control structure","Repetition control structure","Selection control structure","Case control structure"], a:1, why:"Repetition (loop) repeats actions while a condition holds."}
    ],
    tf: [
      ["A mouse can only be wired and never wireless.", false, "False — A mouse can be either wired or wireless."],
      ["Interactive whiteboards are touch-sensitive devices that display the connected computer screen.", true, "True — Exact definition from Chapter 5 Part 2."],
      ["Solid state drives have faster access times and generate less heat than magnetic hard disks.", true, "True — SSDs have no moving parts, so they are faster and cooler."],
      ["A CD-R is a multisession optical disc on which users can write, but not erase.", true, "True — CD-R = write but not erase; CD-RW = erasable."],
      ["Plug and Play automatically configures new devices as you install them.", true, "True — Exact OS feature from Chapter 7."],
      ["A worm hides within or looks like a legitimate program.", false, "False — That describes a TROJAN HORSE. A worm copies itself repeatedly in memory/networks."],
      ["Validation compares data with a set of rules or values to check if it is correct.", true, "True — Exact definition from Chapter 9."],
      ["A data warehouse stores data required to analyze historical and current transactions.", true, "True — Exact definition from Chapter 9."],
      ["Acceptance test checks the new system to ensure it works with actual data.", true, "True — Exact definition from Chapter 11."],
      ["A compiler translates an entire program before executing it.", true, "True — Compiler = whole program first; Interpreter = one statement at a time."]
    ],
    essays: [
      {
        q: "1. Differentiate between impact printers and nonimpact printers with examples.",
        a: "Impact printers strike a mechanism against an inked ribbon onto paper (dot-matrix, line printer). Nonimpact printers form characters without striking the paper (ink-jet, laser, thermal, photo, plotter).\nKeywords: striking, inked ribbon, dot-matrix, line | no striking, ink-jet, laser, thermal."
      },
      {
        q: "2. Mention four advantages of solid state drives (SSDs) over magnetic hard disks.",
        a: "1) Faster access times; 2) Faster transfer rates; 3) Generate less heat and consume less power; 4) Last longer (no moving parts).\nKeywords: faster access time, faster transfer rates, less heat/power, last longer."
      },
      {
        q: "3. Differentiate between sleep mode and hibernate.",
        a: "Sleep mode saves open documents and programs to RAM and enters a low-power state. Hibernate saves open documents and programs to the hard disk and removes power.\nKeywords: sleep → RAM, low-power | hibernate → hard disk, remove power."
      },
      {
        q: "4. Differentiate between the file processing approach and the database approach.",
        a: "File processing: separate files per department, isolated data, high data redundancy. Database approach: programs and users share data, reduced redundancy, improved integrity, easier access (though centralized data can be more vulnerable).\nKeywords: file → isolated, redundant | database → shared, less redundancy."
      },
      {
        q: "5. Differentiate between a compiler and an interpreter.",
        a: "Compiler translates the entire program into machine language before executing it (runs faster). Interpreter converts and executes one statement at a time (easier to debug, slower).\nKeywords: compiler → translates entire program | interpreter → converts & executes one statement."
      }
    ]
  }
};

// Backwards-compatible aliases if anything inspects them directly
window.MIDTERM = window.EXAMS.midterm;
window.FINAL = window.EXAMS.final24;

window.PROJECTS = {
  rules: [
    "Teams of up to 10 students from the same lecture group.",
    "Use modular programming with functions.",
    "Handle invalid input with try/except.",
    "Document the code clearly.",
    "Deliver PPTX, proposal, and exhibition banner."
  ],
  rubric: [
    ["Functionality & Logic", "6", "Runs error-free and meets core requirements"],
    ["Code Quality & Structure", "5", "Functions and separate files, work split across the team"],
    ["Error Handling", "5", "try/except for invalid input"],
    ["Deliverables", "4", "Presentation, proposal, banner"],
    ["Market Bonus", "+5", "Streamlit, Flask, or another interactive interface"]
  ],
  ideas: [
    "Smart Car Rental", "Dress & Event Attire Rental", "Warehouse Inventory", "Public Library Lending",
    "Heavy Equipment Rental", "Real Estate Rental", "Bike & Scooter Rental", "Pharmacy Inventory",
    "Camera Gear Rental", "Event Hall Booking", "Supermarket POS", "Sports Court Reservation",
    "Car Spare Parts Workshop", "Train Lines & Seats", "Tourist Trip Expenses", "Cinema Seat Booking",
    "Theater Performances", "Concession Stand POS", "Film Festival Judging", "Medical Equipment Rental",
    "Graduation Projects Evaluation", "Research Archive", "Resume Builder", "Fitness & Calorie Planner",
    "Workshop Booking", "Pomodoro Study Timer", "Cold Storage Warehouse", "Textbook Rental",
    "Fabric Warehouse", "Hotel Reservation", "Freelancer Invoices", "Rental Yield Calculator",
    "Portfolio & Dividends", "Crypto Simulator", "Airline Booking", "Grocery Price Comparator",
    "Insurance Calculator", "Employee KPI", "Utility Bill Splitter", "Crowdfunding Tracker"
  ]
};
