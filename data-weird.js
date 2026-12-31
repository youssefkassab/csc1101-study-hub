window.WEIRD_WORDS = [
  // === CHAPTER 1 ===
  {
    id: "soho", ch: "ch1", cat: "acronym", tag: "QB",
    word: "SOHO", expand: "Small Office / Home Office",
    meaning: "A business with fewer than 50 employees, or a self-employed user working from home.",
    hook: "Exam number to remember: < 50 employees.",
    ar: "مكتب صغير أو شغل من البيت: أقل من 50 موظف أو عمل حر."
  },
  {
    id: "telecommuting", ch: "ch1", cat: "weird", tag: "QB",
    word: "Telecommuting", expand: "",
    meaning: "Working away from a company's standard workplace and communicating with the office via computer.",
    hook: "Basically 'remote work' — textbook uses the word telecommuting.",
    ar: "الشغل عن بُعد من بره مقر الشركة والتواصل عبر الكمبيوتر."
  },
  {
    id: "telemedicine", ch: "ch1", cat: "weird", tag: "QB",
    word: "Telemedicine", expand: "",
    meaning: "Health-care professionals in separate locations holding live conferences on the computer.",
    hook: "Tele = far/remote + medicine = live medical conferencing.",
    ar: "الطب عن بُعد: أطباء في أماكن مختلفة بيعملوا مؤتمرات طبية حية على الكمبيوتر."
  },
  {
    id: "telematics", ch: "ch1", cat: "weird", tag: "Summary",
    word: "Telematics & Drive-by-wire", expand: "",
    meaning: "Examples of embedded computers inside modern cars (along with airbags, adaptive cruise control, and tire-pressure monitoring).",
    hook: "If you see 'telematics' in a question, the answer is Embedded Computer (cars).",
    ar: "أمثلة على الكمبيوتر المدمج (Embedded) جوه العربيات الحديثة."
  },
  {
    id: "cam-cad", ch: "ch1", cat: "swap", tag: "QB",
    word: "CAM vs. CAD", expand: "Computer-Aided Manufacturing vs. Design",
    meaning: "CAD is for engineering/architectural drawings (Ch 3). CAM uses computers to assist with fabrication and assembly in factories (Ch 1).",
    hook: "D = Design (drawing). M = Manufacturing (building/assembly).",
    ar: "CAD للتصميم والرسم الهندسي؛ CAM للتصنيع والتجميع في المصانع."
  },
  {
    id: "pda", ch: "ch1", cat: "acronym", tag: "QB",
    word: "PDA", expand: "Personal Digital Assistant",
    meaning: "Hand-sized mobile device providing calendar, address book, calculator, and notepad — usually WITHOUT phone capability.",
    hook: "PDA vs. Smartphone: Smartphone has phone + Internet; PDA usually has NO phone.",
    ar: "مساعد رقمي شخصي في الإيد (تقويم وعناوين ومفكرة) وغالباً من غير مكالمات."
  },
  {
    id: "quadrillion", ch: "ch1", cat: "number", tag: "QB",
    word: "1 Quadrillion IPS", expand: "Supercomputer speed",
    meaning: "The fastest supercomputers process more than one quadrillion instructions per second.",
    hook: "Only Supercomputers hit 1 quadrillion IPS (not mainframes!).",
    ar: "السوبر كمبيوتر بس هو اللي بيعدي كوادريليون عملية في الثانية."
  },

  // === CHAPTER 2 ===
  {
    id: "arpanet", ch: "ch2", cat: "acronym", tag: "QB",
    word: "ARPANET (1969)", expand: "Advanced Research Projects Agency Network",
    meaning: "The origin of the Internet (September 1969). Two goals: let scientists share info, and keep working even if part of the network is destroyed.",
    hook: "1969 = ARPANET; 1986 = NSFnet connects → becomes 'the Internet'.",
    ar: "بداية الإنترنت في سبتمبر 1969 لمشاركة العلماء واستمرار الشبكة لو جزء اتدمر."
  },
  {
    id: "fttp", ch: "ch2", cat: "acronym", tag: "QB",
    word: "FTTP", expand: "Fiber to the Premises",
    meaning: "High-speed broadband Internet using fiber-optic cables directly to a home or business.",
    hook: "Always part of the Broadband list (along with Cable, DSL, Wi-Fi, Satellite).",
    ar: "إنترنت فائق السرعة بألياف ضوئية لحد المبنى (نوع من الـ Broadband)."
  },
  {
    id: "isp-osp-wisp", ch: "ch2", cat: "swap", tag: "QB",
    word: "ISP vs. OSP vs. WISP", expand: "Internet / Online / Wireless Service Provider",
    meaning: "ISP gives regular access (regional or national). OSP adds members-only features (AOL, MSN). WISP gives wireless Internet access.",
    hook: "Look for the keyword 'members-only features' → OSP!",
    ar: "ISP إنترنت عادي | OSP فيه مزايا للأعضاء بس | WISP إنترنت لاسلكي."
  },
  {
    id: "tld", ch: "ch2", cat: "acronym", tag: "QB",
    word: "TLD", expand: "Top-Level Domain",
    meaning: "The last section of a domain name identifying the organization type (e.g., .com, .edu, .gov, .org).",
    hook: "Domain name = text version of an IP address; its ending is the TLD.",
    ar: "آخر جزء في اسم الدومين زي .com و .edu."
  },
  {
    id: "wiki", ch: "ch2", cat: "weird", tag: "QB",
    word: "Wiki", expand: "",
    meaning: "A collaborative Web site that lets users create, add to, modify, or delete content via a browser (e.g., Wikipedia).",
    hook: "Keyword: 'collaborative site the public can modify'.",
    ar: "موقع تعاوني أي مستخدم يقدر يضيف ويعدل ويمسح فيه من المتصفح."
  },
  {
    id: "content-aggregator", ch: "ch2", cat: "weird", tag: "Summary",
    word: "Content Aggregator", expand: "",
    meaning: "A business/Web site that gathers and organizes Web content and distributes (feeds) it to subscribers (often via RSS).",
    hook: "One of the 13 types of Web sites — 'gathers and distributes content'.",
    ar: "موقع بيجمع محتوى من مواقع كتير وينظمه ويوزعه للمشتركين."
  },
  {
    id: "thumbnail", ch: "ch2", cat: "weird", tag: "QB",
    word: "Thumbnail", expand: "",
    meaning: "A small version of a larger graphic on a Web page (click to see the full image).",
    hook: "Small preview graphic = thumbnail.",
    ar: "نسخة مصغرة من صورة كبيرة على صفحة الويب."
  },
  {
    id: "plugin", ch: "ch2", cat: "weird", tag: "QB",
    word: "Plug-in", expand: "",
    meaning: "A program that extends the capability of a Web browser (e.g., to play multimedia).",
    hook: "Keyword: 'extends a browser's capability' → Plug-in (not applet!).",
    ar: "برنامج إضافي يوسّع إمكانيات المتصفح."
  },
  {
    id: "voip", ch: "ch2", cat: "acronym", tag: "Final 2024",
    word: "VoIP", expand: "Voice over IP (Internet Telephony)",
    meaning: "Enables users to speak to other users over the Internet.",
    hook: "Came in Final 2024! Also called 'Internet telephony'.",
    ar: "التحدث صوتياً عبر الإنترنت (جاء في فاينال 2024)."
  },
  {
    id: "newsgroup-board", ch: "ch2", cat: "swap", tag: "QB",
    word: "Newsgroup vs. Message Board", expand: "",
    meaning: "A newsgroup is an online written discussion area that usually requires a 'newsreader'. A message board is a Web-based discussion group that runs directly in a browser.",
    hook: "Easier + Web-based + no newsreader = Message board.",
    ar: "Newsgroup محتاج برنامج newsreader؛ Message board أسهل وبيشتغل من المتصفح."
  },
  {
    id: "netiquette-flames", ch: "ch2", cat: "weird", tag: "QB",
    word: "Netiquette & Flames", expand: "Internet Etiquette",
    meaning: "Netiquette is the code of acceptable Internet behavior. Flames are abusive or insulting online messages. ALL CAPS reads as shouting.",
    hook: "Insulting/aggressive online messages = Flames!",
    ar: "Netiquette أدب التعامل على النت؛ Flames رسائل مهينة أو عدوانية."
  },

  // === CHAPTER 3 ===
  {
    id: "share-free-public", ch: "ch3", cat: "swap", tag: "QB Essay",
    word: "Shareware vs. Freeware vs. Public-Domain", expand: "",
    meaning: "Shareware = copyrighted, free for a TRIAL period only. Freeware = copyrighted, FREE forever. Public-domain = FREE with NO copyright restrictions.",
    hook: "Official QB Modified T/F loves swapping Freeware and Public-domain!",
    ar: "Shareware تجربة وبعدين دفع | Freeware مجاني وعليه حقوق | Public-domain مجاني بدون حقوق."
  },
  {
    id: "pim", ch: "ch3", cat: "acronym", tag: "QB",
    word: "PIM", expand: "Personal Information Manager",
    meaning: "Application software that includes an appointment calendar, address book, and notepad.",
    hook: "Calendar + address book + notepad = PIM.",
    ar: "برنامج إدارة معلومات شخصية: تقويم مواعيد + دفتر عناوين + مفكرة."
  },
  {
    id: "dtp", ch: "ch3", cat: "acronym", tag: "Summary",
    word: "DTP", expand: "Desktop Publishing Software",
    meaning: "Graphics software enabling professional designers to create sophisticated documents containing text, graphics, and many colors (brochures, magazines).",
    hook: "Don't confuse with CAD (engineering drawings) or Word Processing (mostly text).",
    ar: "برامج النشر المكتبي لتصميم المجلات والكتيبات الاحترافية."
  },
  {
    id: "wbt-cbt-dl", ch: "ch3", cat: "acronym", tag: "Summary",
    word: "WBT / CBT / DL", expand: "Web-Based / Computer-Based Training / Distance Learning",
    meaning: "WBT is Computer-Based Training (CBT) delivered using Internet technology. DL (Distance Learning) delivers education at one location while learning happens at others.",
    hook: "Online Help = electronic user manual; DL = teacher in one place, learners elsewhere.",
    ar: "WBT تدريب بالكمبيوتر عبر الإنترنت؛ DL التعليم عن بُعد."
  },
  {
    id: "edit-format", ch: "ch3", cat: "swap", tag: "QB",
    word: "Edit vs. Format", expand: "Word Processing",
    meaning: "Editing changes EXISTING CONTENT (insert, delete, cut, copy, paste). Formatting changes APPEARANCE (font, size, colors).",
    hook: "Change text = Edit. Change font/look = Format.",
    ar: "Edit بيغير المحتوى نفسه؛ Format بيغير الشكل والخط بس."
  },

  // === CHAPTER 4 ===
  {
    id: "scan-code", ch: "ch4", cat: "weird", tag: "Summary",
    word: "Scan Code", expand: "",
    meaning: "The electronic signal generated when you press a key on the keyboard, which is then converted to binary/ASCII.",
    hook: "Key pressed → electronic scan code → binary/ASCII.",
    ar: "الإشارة الإلكترونية اللي بتطلع لما تضغط على زرار في الكيبورد عشان تتحول لـ binary."
  },
  {
    id: "ascii", ch: "ch4", cat: "acronym", tag: "QB",
    word: "ASCII", expand: "American Standard Code for Information Interchange",
    meaning: "The most widely used coding scheme to represent characters as bytes (8 bits) on PCs and servers (e.g., 'A' = 01000001).",
    hook: "1 ASCII character = 1 byte = 8 bits.",
    ar: "أشهر نظام ترميز لتمثيل الحروف في الكمبيوتر (كل حرف = بايت = 8 بت)."
  },
  {
    id: "sram-dram-mram", ch: "ch4", cat: "swap", tag: "QB Essay",
    word: "SRAM vs. DRAM vs. MRAM", expand: "Static / Dynamic / Magnetoresistive RAM",
    meaning: "DRAM = capacitors+transistors, cheap, volatile, main RAM. SRAM = transistors, very fast, expensive, volatile, CPU cache. MRAM = magnetic states, NON-VOLATILE!",
    hook: "Weird fact: MRAM is the ONE type of RAM that is NON-VOLATILE!",
    ar: "DRAM للرام الرئيسية | SRAM سريعة للـ Cache | MRAM مغناطيسية وغير متطايرة (Non-volatile)!"
  },
  {
    id: "firmware", ch: "ch4", cat: "weird", tag: "Final 2024",
    word: "Firmware", expand: "",
    meaning: "ROM chips that contain permanently written data, instructions, or information.",
    hook: "Came in Final 2024! Permanently written ROM = Firmware (not hardware/stoneware/courseware).",
    ar: "رقائق ROM عليها بيانات وتعليمات مكتوبة بشكل دائم (جاء في فاينال 2024)."
  },
  {
    id: "cmos", ch: "ch4", cat: "acronym", tag: "QB",
    word: "CMOS", expand: "Complementary Metal-Oxide Semiconductor",
    meaning: "Nonvolatile memory technology with high speed and very little power consumption (keeps startup settings & clock via battery).",
    hook: "Keywords: 'high speed + little power + nonvolatile'.",
    ar: "ذاكرة غير متطايرة سريعة وبتستهلك طاقة قليلة جداً (بتحفظ إعدادات التشغيل)."
  },
  {
    id: "nanosecond", ch: "ch4", cat: "number", tag: "Final 2024 + 2025",
    word: "Nanosecond (ns)", expand: "One billionth of a second",
    meaning: "Unit used to measure memory access time. Because RAM operates in nanoseconds, memory is MUCH FASTER than storage devices.",
    hook: "Clock speed = GHz. Memory access time = Nanoseconds (ns).",
    ar: "نانو ثانية (جزء من مليار من الثانية): وحدة قياس زمن وصول الذاكرة."
  },
  {
    id: "irda-midi-esata", ch: "ch4", cat: "acronym", tag: "QB",
    word: "IrDA / MIDI / eSATA / FireWire / SCSI", expand: "Special Ports",
    meaning: "MIDI = electronic music synthesizer. IrDA = infrared light waves. Bluetooth = radio waves (wireless headset). eSATA = fast external hard drive. Serial = WIRED (NOT radio waves!).",
    hook: "Official QB asks: Synthesizer → MIDI; Wireless headset → Bluetooth. Final 2024 trap: Serial is NOT radio waves!",
    ar: "MIDI للآلات الموسيقية | IrDA أشعة تحت حمراء | Bluetooth موجات راديو | Serial سلكي مش راديو."
  },
  {
    id: "usb-127", ch: "ch4", cat: "number", tag: "QB",
    word: "USB = 127 Peripherals", expand: "Universal Serial Bus",
    meaning: "A single USB port can connect up to 127 different peripherals together (using a USB hub).",
    hook: "Exam number to memorize: 127 peripherals.",
    ar: "منفذ USB واحد يقدر يوصل لحد 127 جهاز طرفي."
  },
  {
    id: "port-replicator-dock", ch: "ch4", cat: "swap", tag: "Summary",
    word: "Port Replicator vs. Docking Station", expand: "",
    meaning: "Both add ports to mobile computers; a docking station attaches to a mobile computer to turn it into a desktop-like workstation (often with power/drives).",
    hook: "Port = jack on PC; Connector = end of cable.",
    ar: "الاتنين بيزودوا منافذ للابتوب، بس الـ Docking station بيخليه يشتغل زي الديسكتوب."
  },

  // === CHAPTER 5 ===
  {
    id: "ergonomics", ch: "ch5", cat: "weird", tag: "Summary",
    word: "Ergonomics", expand: "",
    meaning: "Applied science devoted to incorporating comfort, efficiency, and safety into the design of items in the workplace (e.g., ergonomic keyboard prevents wrist injury).",
    hook: "3 keywords: comfort, efficiency, safety.",
    ar: "علم تصميم مكان العمل والأجهزة (زي الكيبورد) للراحة والكفاءة والأمان ومنع إصابات الإيد."
  },
  {
    id: "graphics-tablet-stylus", ch: "ch5", cat: "swap", tag: "Final 2025",
    word: "Graphics Tablet vs. Stylus", expand: "",
    meaning: "A graphics tablet (digitizer) is a flat, rectangular, electronic, plastic board used by architects, mapmakers, designers, and artists. A stylus is the pen-like device.",
    hook: "FINAL 2025 Q1 #8 TRAP! They described a graphics tablet and called it a stylus → FALSE!",
    ar: "فخ فاينال 2025! اللوحة البلاستيكية المسطحة للمهندسين والرسامين اسمها Graphics tablet مش Stylus."
  },
  {
    id: "pointing-stick-trackball", ch: "ch5", cat: "swap", tag: "Summary",
    word: "Pointing Stick vs. Trackball", expand: "",
    meaning: "Pointing stick = pressure-sensitive device shaped like a pencil eraser between keyboard keys. Trackball = stationary device with a ball on its top or side.",
    hook: "'Pencil eraser between keys' = Pointing stick; 'stationary ball' = Trackball.",
    ar: "Pointing stick زي أستيكة القلم بين المفاتيح | Trackball ثابت وعليه كرة بتحركها."
  },
  {
    id: "ccd-pixel", ch: "ch5", cat: "acronym", tag: "Summary",
    word: "CCD Chip & Pixel", expand: "Charge-Coupled Device",
    meaning: "Digital cameras use a CCD chip to convert light into digital signals. A pixel (picture element) is the smallest element in an electronic display.",
    hook: "Smallest element in an electronic display = Pixel.",
    ar: "CCD شريحة جوه الكاميرا الرقمية؛ Pixel أصغر نقطة في الشاشة."
  },
  {
    id: "ocr-turnaround", ch: "ch5", cat: "acronym", tag: "Summary",
    word: "OCR & Turnaround Document", expand: "Optical Character Recognition",
    meaning: "OCR reads printed/handwritten characters from documents. A turnaround document is a document you return (turn around) to the company that created and sent it (like a bill stub).",
    hook: "Turnaround document is ALWAYS paired with OCR.",
    ar: "OCR بيقرا الحروف؛ Turnaround document مستند بترجعه للشركة اللي بعتته (زي وصل فاتورة)."
  },
  {
    id: "omr", ch: "ch5", cat: "acronym", tag: "Summary",
    word: "OMR", expand: "Optical Mark Recognition",
    meaning: "Reads hand-drawn marks such as small circles or rectangles (like bubble-sheet multiple-choice exams).",
    hook: "Hand-drawn marks / filled circles = OMR (M = Mark!).",
    ar: "بيقرا العلامات المرسومة بالإيد زي دواير البابل شيت (M = Mark)."
  },
  {
    id: "micr", ch: "ch5", cat: "acronym", tag: "Summary",
    word: "MICR", expand: "Magnetic Ink Character Recognition",
    meaning: "Reads text printed with magnetized ink. Used almost exclusively by the BANKING industry for check processing.",
    hook: "Banks + checks = MICR.",
    ar: "حبر ممغنط بتستخدمه البنوك بشكل أساسي في قراءة الشيكات."
  },
  {
    id: "rfid", ch: "ch5", cat: "acronym", tag: "Mock Exam",
    word: "RFID", expand: "Radio Frequency Identification",
    meaning: "Uses RADIO SIGNALS (NOT lasers!) to communicate with a tag placed in or attached to an object (inventory, baggage, tolls, library books, marathon runners).",
    hook: "Exam trap: Bar code uses LASERS; RFID uses RADIO SIGNALS!",
    ar: "موجات راديو (مش ليزر!) لقراءة تاج على منتج أو شنطة أو كتاب."
  },
  {
    id: "pos-kiosk", ch: "ch5", cat: "acronym", tag: "Summary",
    word: "POS Terminal & DVD Kiosk", expand: "Point of Sale",
    meaning: "POS terminal records purchases, processes payment, and updates inventory at retail stores. ATM accesses bank accounts. DVD kiosk is a self-service DVD rental machine.",
    hook: "All three (POS, ATM, DVD kiosk) are examples of Terminals.",
    ar: "POS جهاز الكاشير في المحلات؛ الاتنين مع ATM أمثلة على الـ Terminals."
  },
  {
    id: "dot-pitch", ch: "ch5", cat: "weird", tag: "Summary",
    word: "Dot Pitch & Contrast Ratio", expand: "LCD Quality Factors",
    meaning: "Two of the 5 LCD display quality factors (along with resolution, response time, and brightness). Dot pitch is the distance between pixels.",
    hook: "5 LCD quality factors: resolution, response time, brightness, dot pitch, contrast ratio.",
    ar: "من عوامل جودة شاشة LCD (المسافة بين البيكسلات ونسبة التباين)."
  },
  {
    id: "crt", ch: "ch5", cat: "acronym", tag: "Summary",
    word: "CRT", expand: "Cathode-Ray Tube",
    meaning: "Older, bulky desktop monitor containing a cathode-ray tube (unlike flat LCD and Plasma monitors).",
    hook: "Old bulky monitor = CRT.",
    ar: "الشاشة القديمة الكبيرة (أنبوبة أشعة الكاثود)."
  },
  {
    id: "pictbridge", ch: "ch5", cat: "weird", tag: "Summary",
    word: "PictBridge", expand: "",
    meaning: "Standard technology that allows photo printers to print photos DIRECTLY from a digital camera without needing a computer.",
    hook: "Print directly from camera to photo printer = PictBridge!",
    ar: "تقنية تخليك تطبع الصور مباشرة من الكاميرا الرقمية للطابعة من غير كمبيوتر."
  },
  {
    id: "mfp", ch: "ch5", cat: "acronym", tag: "Summary",
    word: "MFP", expand: "Multifunction Peripheral (All-in-One)",
    meaning: "A single device that prints, scans, copies, and sometimes faxes.",
    hook: "All-in-one device = MFP.",
    ar: "جهاز متعدد الوظائف (طباعة + سكانر + تصوير + أحياناً فاكس)."
  },
  {
    id: "dye-sublimation", ch: "ch5", cat: "weird", tag: "Summary",
    word: "Dye-Sublimation Printer", expand: "Thermal Printer Type",
    meaning: "A high-quality thermal printer that uses heat to transfer colored dye to specially coated paper for photo-quality prints.",
    hook: "Dye-sublimation = a type of THERMAL (nonimpact) printer.",
    ar: "نوع من الطابعات الحرارية (Thermal) بيطلع صور عالية الجودة."
  },
  {
    id: "plotter-dotmatrix", ch: "ch5", cat: "swap", tag: "Mock Exam",
    word: "Plotter vs. Dot-Matrix vs. Line Printer", expand: "",
    meaning: "Plotter = nonimpact printer for high-quality architectural/engineering drawings. Dot-matrix (pins) & Line printer (entire line at once) = IMPACT printers striking an inked ribbon.",
    hook: "ONLY Dot-matrix and Line printers are IMPACT! Everything else (including Plotter) is nonimpact.",
    ar: "Plotter للرسومات الهندسية (Nonimpact). بس Dot-matrix و Line printer هما اللي Impact."
  },
  {
    id: "braille-headpointer", ch: "ch5", cat: "weird", tag: "Summary",
    word: "Head-Mounted Pointer & Braille Printer", expand: "Assistive I/O",
    meaning: "Devices for physically challenged users: Head-mounted pointer is an INPUT device; Braille printer is an OUTPUT device.",
    hook: "Head-mounted pointer = Input. Braille printer = Output.",
    ar: "أجهزة لذوي الاحتياجات الخاصة: Head-mounted pointer (إدخال) و Braille printer (إخراج)."
  },

  // === CHAPTER 6 ===
  {
    id: "long-perp", ch: "ch6", cat: "swap", tag: "Summary",
    word: "Longitudinal vs. Perpendicular Recording", expand: "Hard Disk Recording",
    meaning: "Longitudinal aligns magnetic particles HORIZONTALLY. Perpendicular aligns magnetic particles VERTICALLY (fits much more data).",
    hook: "Longitudinal = horizontal (flat). Perpendicular = vertical (standing up).",
    ar: "Longitudinal الجسيمات المغناطيسية أفقية؛ Perpendicular رأسية (بتخزن أكتر)."
  },
  {
    id: "platter-cylinder", ch: "ch6", cat: "weird", tag: "Summary",
    word: "Platter & Cylinder", expand: "Hard Disk Parts",
    meaning: "Platters are the rigid circular magnetic disks inside a hard disk. A cylinder is the vertical section of a track passing through all stacked platters.",
    hook: "Read/write head location across all stacked platters = Cylinder.",
    ar: "Platters الأطباق الدائرية جوه الهارد؛ Cylinder نفس المسار الرأسي عبر كل الأطباق."
  },
  {
    id: "head-crash-3m", ch: "ch6", cat: "number", tag: "Final 2024",
    word: "Head Crash & 3 Millionths of an Inch", expand: "",
    meaning: "A head crash happens when a read/write head touches the platter surface. Normally it floats ~3 millionths of an inch above the platter (NOT 1/10 inch!).",
    hook: "FINAL 2024 TRAP! 1/10 of an inch is FALSE — it's ~3 millionths of an inch!",
    ar: "Head crash لما الرأس تلمس الطبق. المسافة الطبيعية 3 أجزاء من المليون من البوصة (مش عُشر بوصة!)."
  },
  {
    id: "raid-nas", ch: "ch6", cat: "acronym", tag: "Final 2024",
    word: "RAID vs. NAS", expand: "Redundant Array of Independent Disks vs. Network Attached Storage",
    meaning: "RAID = group of 2 or more integrated hard disks. NAS = a network server whose SOLE purpose is providing storage.",
    hook: "2+ integrated disks = RAID. Server solely for storage = NAS.",
    ar: "RAID هاردين أو أكتر مع بعض | NAS سيرفر شبكي مهمته الوحيدة التخزين."
  },
  {
    id: "disk-controllers-umd", ch: "ch6", cat: "acronym", tag: "Final 2024",
    word: "SATA / EIDE / SCSI / SAS (and NOT UMD!)", expand: "Disk Controllers",
    meaning: "A disk controller is a chip & circuits controlling transfer between disk and system bus. The 4 course types are SATA, EIDE, SCSI, and SAS.",
    hook: "FINAL 2024 MCQ #44: 'Which is NOT a disk controller?' → UMD!",
    ar: "أنواع الـ disk controller: SATA, EIDE, SCSI, SAS — واحفظ إن UMD مش واحد منهم (فاينال 2024)!"
  },
  {
    id: "expresscard", ch: "ch6", cat: "weird", tag: "Summary",
    word: "ExpressCard Module", expand: "",
    meaning: "A removable flash memory device about 75 mm long that fits in an ExpressCard slot on notebooks.",
    hook: "Flash memory (solid state) — NOT a magnetic medium (Final 2024 distractor!).",
    ar: "وحدة ذاكرة فلاش قابلة للإزالة بتركب في اللابتوب (مش وسط مغناطيسي)."
  },
  {
    id: "ec2-s3", ch: "ch6", cat: "acronym", tag: "Final 2024",
    word: "Amazon EC2 & Amazon S3", expand: "Enterprise Cloud Storage",
    meaning: "Listed directly on the Chapter 6 slides as examples of enterprise-level cloud storage providers.",
    hook: "Final 2024 Q1 #7: 'Amazon EC2 and Amazon S3 are enterprise cloud storage providers' → TRUE!",
    ar: "مذكورين بالنص في شابتر 6 كأمثلة تخزين سحابي للمؤسسات (صح في فاينال 2024)."
  },
  {
    id: "picture-archive-bd", ch: "ch6", cat: "number", tag: "Summary",
    word: "Picture CD (1024×1536) & BD-ROM (100 GB)", expand: "Optical Discs",
    meaning: "Picture CD = single-session CD-ROM storing digital film photos (1024×1536). Archive disc = stores photos from an online photo center. BD-ROM (Blu-ray) = 100 GB on course slides.",
    hook: "Weird exam numbers: Picture CD = 1024×1536; Blu-ray BD-ROM = 100 GB.",
    ar: "أرقام غريبة من السلايدز: Picture CD دقتها 1024×1536، و Blu-ray سعته 100 GB."
  },
  {
    id: "microfilm-microfiche", ch: "ch6", cat: "weird", tag: "Final 2024",
    word: "Microfilm & Microfiche", expand: "",
    meaning: "Store microscopic images of documents on roll film (microfilm) or sheet film (microfiche). Used by libraries and archives.",
    hook: "FINAL 2024 MCQ #55: Which has the LONGEST life expectancy? → MICROFILM!",
    ar: "أفلام بتخزن صور ميكروسكوبية للمستندات، ولها أطول عمر افتراضي (فاينال 2024)."
  },

  // === CHAPTER 7 ===
  {
    id: "preemptive", ch: "ch7", cat: "weird", tag: "Summary",
    word: "Preemptive Multitasking", expand: "",
    meaning: "The operating system interrupts a program that is executing and passes control to another program waiting to be executed.",
    hook: "OS 'interrupts' a running program to share CPU time = Preemptive multitasking.",
    ar: "نظام التشغيل بيوقف برنامج شغال لحظياً ويدي الدور لبرنامج تاني مستني."
  },
  {
    id: "readyboost", ch: "ch7", cat: "weird", tag: "Summary",
    word: "Windows ReadyBoost", expand: "",
    meaning: "A Windows feature that allocates available storage space on removable flash memory devices as additional memory cache.",
    hook: "Flash memory used as extra cache in Windows = ReadyBoost.",
    ar: "ميزة في ويندوز بتستخدم الفلاشة كذاكرة كاش إضافية."
  },
  {
    id: "virtual-memory", ch: "ch7", cat: "weird", tag: "Final 2024",
    word: "Virtual Memory", expand: "",
    meaning: "A portion of a storage medium (like a hard disk) functioning as additional RAM. It is SLOWER than real RAM.",
    hook: "FINAL 2024 Q1 #28: 'Virtual memory is faster than RAM' → FALSE!",
    ar: "جزء من الهارد بيشتغل كـ RAM زيادة، وبيكون أبطأ من الـ RAM الحقيقية (فاينال 2024)."
  },
  {
    id: "plug-and-play", ch: "ch7", cat: "weird", tag: "Final 2024 + Mock",
    word: "Plug and Play", expand: "",
    meaning: "Means the operating system automatically configures new devices as you install them.",
    hook: "Came in Final 2024 AND Final Mock Exam!",
    ar: "النظام يتعرف على الجهاز الجديد ويضبطه تلقائياً أول ما توصله."
  },
  {
    id: "solaris-symbian", ch: "ch7", cat: "weird", tag: "Summary",
    word: "Solaris & Symbian OS", expand: "OS Examples",
    meaning: "Solaris is a SERVER operating system (UNIX-based). Symbian OS (and Palm OS, Windows Embedded CE) is an EMBEDDED operating system residing on a ROM chip.",
    hook: "Solaris → Server OS. Symbian / Palm / Android / iPhone OS → Embedded OS (on ROM).",
    ar: "Solaris نظام تشغيل سيرفر؛ Symbian نظام تشغيل مدمج (Embedded على ROM)."
  },
  {
    id: "windows-1980s", ch: "ch7", cat: "number", tag: "Final 2024",
    word: "Windows (Mid-1980s) & UNIX (Early 1970s)", expand: "OS Dates",
    meaning: "First version of Windows was developed in the mid-1980s (1985). UNIX was developed in the early 1970s. Linux is an open-source UNIX-type OS.",
    hook: "FINAL 2024 MCQ #39 asked the exact decade for first Windows → mid-1980s!",
    ar: "أول ويندوز في منتصف الثمانينات (سؤال فاينال 2024!)، و UNIX أوائل السبعينات."
  },
  {
    id: "defragmenter", ch: "ch7", cat: "weird", tag: "Final 2024 + 2025",
    word: "Disk Defragmenter & Fragmentation", expand: "",
    meaning: "Fragmentation scatters file pieces on a disk, slowing down disk access and the entire computer (Final 2025 True). Defragmenting REORGANIZES files and unused space (Final 2024).",
    hook: "Defragment = REORGANIZE (NOT diagnose!).",
    ar: "التجزئة بتبطّأ الجهاز، و Defragmenter بيعيد ترتيب الملفات (reorganize)."
  },
  {
    id: "worm-trojan", ch: "ch7", cat: "swap", tag: "Final 2024 + Mock",
    word: "Virus vs. Worm vs. Trojan Horse", expand: "Malware",
    meaning: "Virus = damaging program. Worm = copies itself REPEATEDLY in memory or over a network. Trojan horse = HIDES within or looks like a legitimate program.",
    hook: "Hides as legitimate = Trojan (NOT worm!). Copies itself repeatedly = Worm!",
    ar: "Virus يضر | Worm ينسخ نفسه باستمرار | Trojan horse يستخبى جوه برنامج شكله سليم."
  },
  {
    id: "spyware-adware-phishing", ch: "ch7", cat: "swap", tag: "Final 2024",
    word: "Spyware / Adware / Phishing Filter / Pop-up Blocker", expand: "Security Utilities",
    meaning: "Spyware secretly collects user info. Adware shows banner/pop-up ads. Pop-up blocker stops pop-up ads (Final 2024). Phishing filter warns about fraudulent sites.",
    hook: "Secretly collects info = Spyware. Stops pop-up ads = Pop-up blocker.",
    ar: "Spyware يتجسس في السر | Adware إعلانات | Pop-up blocker يمنع النوافذ المنبثقة."
  },

  // === CHAPTER 9 ===
  {
    id: "gigo", ch: "ch9", cat: "acronym", tag: "Summary",
    word: "GIGO", expand: "Garbage In, Garbage Out",
    meaning: "Computing phrase meaning you cannot create accurate information from inaccurate data (output quality depends on input quality).",
    hook: "Always linked to Data Integrity in Chapter 9.",
    ar: "دخل بيانات غلط تطلع معلومات غلط — دقة الناتج تعتمد على دقة المدخل."
  },
  {
    id: "redundancy", ch: "ch9", cat: "weird", tag: "Final 2024",
    word: "Data Redundancy", expand: "",
    meaning: "Storing the same data in multiple separate files (a major weakness of File Processing systems). It INCREASES errors and wastes storage.",
    hook: "FINAL 2024 TRAP: Redundancy INCREASES (never decreases!) the chance of errors.",
    ar: "تكرار نفس البيانات في ملفات كتير — بيزوّد الأخطاء ومشاكل التعارض."
  },
  {
    id: "data-dictionary", ch: "ch9", cat: "weird", tag: "Final 2024",
    word: "Data Dictionary (Metadata)", expand: "",
    meaning: "Contains data ABOUT each file in the database and each field within those files (field names, sizes, types, validation rules). Maintained by the DBA.",
    hook: "Data about files and fields = Data dictionary (Final 2024 MCQ #35).",
    ar: "قاموس البيانات: بيحتوي بيانات عن كل ملف وكل حقل في القاعدة (مسؤولية الـ DBA)."
  },
  {
    id: "check-digit", ch: "ch9", cat: "weird", tag: "Summary",
    word: "Check Digit", expand: "Validation Check",
    meaning: "A number(s) or character(s) appended to or inserted into a primary key value to confirm the accuracy of the key.",
    hook: "One of the 5 validation checks: alphabetic/numeric, range, consistency, completeness, check digit.",
    ar: "رقم/حرف إضافي يتحط في الـ primary key للتأكد من صحته (نوع من الـ Validation)."
  },
  {
    id: "qbe-oql", ch: "ch9", cat: "acronym", tag: "Summary",
    word: "QBE & OQL", expand: "Query by Example & Object Query Language",
    meaning: "QBE provides a GUI (graphical interface) to retrieve database data. OQL is the query language often used with Object-Oriented Databases (OODB). SQL is for Relational DBs.",
    hook: "GUI query tool = QBE. Relational = SQL. Object-Oriented = OQL.",
    ar: "QBE واجهة رسومية للاستعلام | SQL للجداول العلائقية | OQL لقواعد الكائنات OODB."
  },
  {
    id: "least-privilege", ch: "ch9", cat: "weird", tag: "Final 2025",
    word: "Principle of Least Privilege & Access Privileges", expand: "",
    meaning: "Users are granted only the minimum access needed to do their job. Most DBMSs allow different access privilege levels for EACH FIELD (Final 2025 True).",
    hook: "Final 2025 Q1 #2: Different access levels per FIELD → TRUE!",
    ar: "كل مستخدم ياخد أقل صلاحية محتاجها لشغله بس، وبتتحدد لكل حقل (صح في 2025)."
  },
  {
    id: "log-continuous", ch: "ch9", cat: "weird", tag: "Final 2025 Essay",
    word: "Log & Continuous Backup", expand: "Database Recovery",
    meaning: "Log = listing of activities that change database contents. Continuous backup = backs up all data whenever any change is made. (With Backup & Recovery utility = the 4 restore techniques!)",
    hook: "FINAL 2025 ESSAY #1! Asked for primary key + 3 techniques to restore a damaged DB!",
    ar: "من طرق استرجاع قاعدة البيانات (مقالي فاينال 2025): Backup و Log و Recovery utility و Continuous backup."
  },
  {
    id: "da-dba", ch: "ch9", cat: "swap", tag: "Summary",
    word: "DA vs. DBA", expand: "Database Analyst vs. Database Administrator",
    meaning: "DA (Analyst) decides field placement, defines relationships, identifies access privileges. DBA (Administrator) maintains data dictionary, manages security, monitors performance, checks backup/recovery.",
    hook: "Design/structure = DA. Daily operations/dictionary/security/backups = DBA.",
    ar: "DA بيصمم الحقول والعلاقات والصلاحيات | DBA بيدير القاموس والأمن والأداء والنسخ الاحتياطي."
  },

  // === CHAPTER 11 ===
  {
    id: "steering-committee", ch: "ch11", cat: "weird", tag: "Final 2024",
    word: "Steering Committee", expand: "SDLC Phase 1 (Planning)",
    meaning: "Decision-making body in an organization that receives project requests, reviews/approves them, prioritizes them, allocates resources, and forms the project team.",
    hook: "Always belongs to Phase 1: PLANNING.",
    ar: "اللجنة التوجيهية في مرحلة التخطيط اللي بتراجع الطلبات وتوافق وتكوّن فريق المشروع."
  },
  {
    id: "gantt-pert", ch: "ch11", cat: "swap", tag: "Summary",
    word: "Gantt Chart vs. PERT Chart", expand: "Project Management Tools",
    meaning: "Both plan and schedule project time. Gantt chart is a bar chart showing time relationships. PERT chart is a network diagram showing dependencies and critical paths.",
    hook: "Bar chart for schedule = Gantt. Network diagram with dependencies = PERT.",
    ar: "الاتنين لجدولة وقت المشروع: Gantt أعمدة أفقية، PERT مخطط شبكي بالاعتماديات."
  },
  {
    id: "jad", ch: "ch11", cat: "acronym", tag: "Summary",
    word: "JAD Sessions", expand: "Joint Application Design",
    meaning: "Lengthy, structured group meetings with users and IT professionals to gather data and design requirements together.",
    hook: "One of the 6 data gathering techniques; JAD = Joint Application Design.",
    ar: "جلسات تصميم مشترك بين المستخدمين وفريق الـ IT لجمع المتطلبات."
  },
  {
    id: "rfq-rfp-rfi-var", ch: "ch11", cat: "acronym", tag: "Summary",
    word: "RFQ / RFP / RFI & VAR", expand: "Request for Quotation / Proposal / Information & Value-Added Reseller",
    meaning: "Used in SDLC Design phase to solicit vendor proposals when acquiring hardware/software. A VAR purchases products from manufacturers and resells them with added services/customization.",
    hook: "Q = Quotation (exact product known), P = Proposal (vendor proposes solution), I = Information (less formal).",
    ar: "طلبات عروض من الموردين في مرحلة التصميم: عرض سعر (RFQ) / مقترح (RFP) / معلومات (RFI)، و VAR مورد بيضيف خدمات."
  },
  {
    id: "mockup-layout-proto", ch: "ch11", cat: "swap", tag: "Final 2024",
    word: "Mockup vs. Layout Chart vs. Prototype", expand: "SDLC Design",
    meaning: "Mockup = sample of input/output WITH actual data. Layout chart = similar but more technical (programmers). Prototype = working model (proof of concept) users can test before completion.",
    hook: "FINAL 2024: Main advantage of Prototype = users work with the system BEFORE it is completed.",
    ar: "Mockup نموذج ببيانات تجريبية | Layout chart تقني أكتر | Prototype نموذج شغال يجربه المستخدم قبل الاكتمال."
  },
  {
    id: "case-tools", ch: "ch11", cat: "acronym", tag: "Final 2024",
    word: "CASE Tools", expand: "Computer-Aided Software Engineering",
    meaning: "Software tools designed to support one or more activities of the System Development Life Cycle (SDLC).",
    hook: "FINAL 2024 MCQ #51 verbatim! Support SDLC activities → CASE.",
    ar: "أدوات برمجية بتدعم أنشطة تطوير النظام SDLC (فاينال 2024)."
  },
  {
    id: "conversion-4", ch: "ch11", cat: "swap", tag: "Final 2025 + Mock",
    word: "Direct / Parallel / Phased / Pilot Conversion", expand: "SDLC Implementation",
    meaning: "Direct = stop old & start new on one date. Parallel = run both together for a period. Phased = convert part-by-part. Pilot = only ONE location/department tries it first.",
    hook: "FINAL 2025 Q1 #1 swapped Parallel with Direct! Memorize all 4.",
    ar: "Direct تاريخ محدد | Parallel الاتنين مع بعض | Phased على أجزاء | Pilot فرع واحد الأول."
  },
  {
    id: "tests-4", ch: "ch11", cat: "swap", tag: "Final 2024 + Mock",
    word: "Unit / Systems / Integration / Acceptance Test", expand: "SDLC Testing",
    meaning: "Unit = 1 program alone. Systems = all programs in 1 app together. Integration = app works with OTHER apps. Acceptance = new system works with ACTUAL data.",
    hook: "FINAL 2024 Q1 #26: Integration = works with OTHER applications!",
    ar: "Unit برنامج واحد | Systems برامج التطبيق مع بعض | Integration مع تطبيقات تانية | Acceptance بيانات حقيقية."
  },
  {
    id: "cobol", ch: "ch11", cat: "acronym", tag: "Summary",
    word: "COBOL", expand: "COmmon Business-Oriented Language",
    meaning: "A classic 3GL procedural programming language designed for business applications using English-like statements.",
    hook: "English-like + business apps + 3GL = COBOL.",
    ar: "لغة برمجة جيل ثالث (3GL) لتطبيقات الأعمال وجملها شبه الإنجليزي."
  },
  {
    id: "rad-ide-jit", ch: "ch11", cat: "acronym", tag: "Summary",
    word: "RAD / IDE / JIT Compiler", expand: "Rapid App Dev / Integrated Dev Environment / Just-In-Time",
    meaning: "RAD = building apps fast using OOP/visual tools (Delphi, PowerBuilder). IDE = tools for writing/testing code. JIT compiler (Java) converts bytecode into machine code as it runs.",
    hook: "Java + Bytecode → JIT compiler (developed by Sun Microsystems).",
    ar: "RAD تطوير سريع | IDE بيئة تطوير | JIT مترجم في Java بيحول الـ bytecode لكود آلة."
  },
  {
    id: "macro-appgen", ch: "ch11", cat: "swap", tag: "Summary",
    word: "Macro vs. Application Generator", expand: "",
    meaning: "Macro = series of recorded or written statements that automate a repetitive task inside an application. Application generator = creates source/machine code from a specification (often inside a DBMS).",
    hook: "Automates a task by recording keystrokes/steps = Macro.",
    ar: "Macro أتمتة مهمة متكررة بتسجيل الخطوات؛ Application generator بيولّد كود من المواصفات."
  },
  {
    id: "cgi-scripting", ch: "ch11", cat: "acronym", tag: "Final 2024",
    word: "CGI & Weird Scripting Names (Perl, Rexx, Tcl)", expand: "Common Gateway Interface",
    meaning: "CGI is the standard for sending/receiving info between a Web browser and Web server. Scripting languages: JavaScript, Perl, PHP, Rexx, Tcl, VBScript. HTML is NOT scripting!",
    hook: "FINAL 2024 MCQ #49: 'Which is NOT a scripting language? HTML, Rexx, Tcl, Perl' → HTML! (Rexx and Tcl ARE scripting!)",
    ar: "CGI للربط بين المتصفح والسيرفر. واحفظ إن Rexx و Tcl و Perl لغات scripting لكن HTML مش scripting (فاينال 2024)!"
  },
  {
    id: "xml-wml-rss", ch: "ch11", cat: "acronym", tag: "Summary",
    word: "XHTML / XML / WML / DHTML / RSS / ATOM", expand: "Web Markup & Feeds",
    meaning: "XHTML = mobile-friendly HTML. XML = custom tags (WML = XML subset for microbrowsers; RSS 2.0 & ATOM = XML news feeds). DHTML = dynamic graphical interactivity.",
    hook: "Custom tags = XML. Microbrowsers = WML. Mobile HTML = XHTML.",
    ar: "XHTML للموبايل | XML وسوم مخصصة | WML لمتصفحات الموبايل الصغيرة | RSS/ATOM تطبيقات XML."
  }
];
