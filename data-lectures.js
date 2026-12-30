window.LECTURE_UNITS = [
{
  id: "ch1", group: "Lectures", title: "Chapter 1 · Computers", subtitle: "Literacy, hardware, users, society",
  lessons: [{
    id: "ch1-core", title: "The digital world, start to finish",
    html: `
      <p class="kicker">Discovering Computers · Chapter 1</p>
      <h2>Basic introduction to computers</h2>
      <p>Computer literacy means you understand computers and how they are used. In this course, that is the first skill: name the parts, explain what they do, and talk about computers in real life.</p>
      <div class="remember"><b>Definition to memorize.</b> A computer is an electronic device, operating under the control of instructions stored in its own memory, that can accept data, process the data according to specified rules, produce results, and store the results for future use.</div>
      <h3>Data vs information</h3>
      <ul>
        <li><b>Data</b> is a collection of unprocessed items: text, numbers, images, audio, video.</li>
        <li><b>Information</b> is processed data that is organized, meaningful, and useful.</li>
        <li>A computer processes data into information. The reverse statement is a classic true/false trap.</li>
      </ul>
      <h3>Information processing cycle</h3>
      <p>Input → Process → Output → Storage. Communications has become an essential part of this cycle because computers rarely work alone.</p>
      <div class="fun"><b>Tiny story.</b> You type 1+2 on a keyboard (input). The CPU adds the numbers (process). The screen shows 3 (output). The file or memory keeps the result (storage). If you email the answer, that is communications.</div>
      <h3>Five components of a computer</h3>
      <table>
        <tr><th>Component</th><th>Job</th><th>Examples</th></tr>
        <tr><td>Input device</td><td>Enter data and instructions</td><td>Keyboard, mouse, scanner, microphone</td></tr>
        <tr><td>Output device</td><td>Convey information to people</td><td>Monitor, printer, speakers</td></tr>
        <tr><td>System unit</td><td>Case that holds electronic parts used to process data</td><td>Motherboard, CPU, RAM, power supply</td></tr>
        <tr><td>Storage device</td><td>Hold data, instructions, and information for future use</td><td>Hard disk, SSD, USB flash drive, optical disc</td></tr>
        <tr><td>Communications device</td><td>Send and receive data with other computers or devices</td><td>Modem, network card, Wi-Fi adapter</td></tr>
      </table>
      <div class="trap"><b>Exam trap.</b> Memory stores instructions waiting to be executed. Storage media keep data for future use. RAM is memory, not a storage device. A mouse is an input device, not storage.</div>
      <h3>Hardware and software</h3>
      <ul>
        <li><b>Hardware</b> is the electric, electronic, and mechanical components of a computer.</li>
        <li><b>Software</b>, also called a program, is a series of instructions that tells the computer what to do and how to do it.</li>
        <li><b>System software</b> controls the computer: operating system + utility programs.</li>
        <li><b>Application software</b> helps users do tasks: Word, Excel, browsers, games.</li>
        <li>A <b>user</b> is anyone who communicates with a computer or uses the information it generates.</li>
        <li>A <b>programmer</b> writes the instructions that direct the computer.</li>
        <li><b>Installing</b> sets up software to work with the computer, printer, and other hardware.</li>
        <li>When you start a computer, the operating system loads from the hard disk into memory and stays in memory while the computer runs.</li>
      </ul>
      <h3>User interface</h3>
      <p>You interact with a program through its user interface. A <b>GUI</b> uses text, graphics, and visual images. An <b>icon</b> is a miniature image that represents a program, instruction, or object. A <b>command</b> is an instruction that causes a program to perform a specific action. A <b>file</b> is a named collection of stored data, instructions, or information.</p>
      <h3>Advantages and disadvantages</h3>
      <div class="chips">
        <span class="chip">Speed</span><span class="chip">Reliability</span><span class="chip">Consistency</span><span class="chip">Storage</span><span class="chip">Communications</span>
      </div>
      <div class="chips">
        <span class="chip">Privacy violation</span><span class="chip">Public safety</span><span class="chip">Labor force impact</span><span class="chip">Health risks</span><span class="chip">Environment</span>
      </div>
      <p><b>Green computing</b> reduces electricity use and environmental waste. Strategies: recycle, regulate manufacturing, extend computer life, donate or properly dispose of replaced computers.</p>
      <h3>Networks and the Internet</h3>
      <ul>
        <li>A <b>network</b> is computers and devices connected together, often wirelessly, via communications devices and transmission media.</li>
        <li>When a computer is connected, it is <b>online</b>.</li>
        <li>The <b>Internet</b> is a worldwide collection of networks.</li>
        <li>The <b>Web</b> contains billions of documents called Web pages. A page can contain text, graphics, audio, and video.</li>
        <li>A <b>blog</b> is an informal site of time-stamped diary-style articles, usually newest first.</li>
        <li>A <b>podcast</b> is recorded audio stored on a Web site that can be downloaded.</li>
        <li><b>Web 2.0</b> sites let users share personal information, modify content, and/or use software built into the site.</li>
        <li>A <b>social networking site</b> (online social network) lets members share interests, ideas, stories, photos, music, and videos.</li>
      </ul>
      <p>People use the Internet to communicate, research, shop, bank, trade, entertain, share information, download videos, and use Web applications.</p>
      <h3>Categories of computers</h3>
      <p>Size, speed, processing power, and price help decide the category. Distinctions are not always clear-cut because technology changes quickly.</p>
      <table>
        <tr><th>Category</th><th>What it is</th></tr>
        <tr><td>Personal computer</td><td>Can perform input, processing, output, and storage by itself. Popular architectures: PC and Apple. A desktop is designed to fit on or under a desk.</td></tr>
        <tr><td>Mobile computer</td><td>A personal computer you can carry: notebook/laptop, netbook, Tablet PC.</td></tr>
        <tr><td>Mobile device</td><td>Small enough to hold in your hand: smartphone, PDA, e-book reader, handheld computer, portable media player, digital camera.</td></tr>
        <tr><td>Game console</td><td>Mobile computing device for single-player or multiplayer games. Handheld consoles have controls, screen, and speakers built in. Xbox 360 and PlayStation 3 are examples from the slides.</td></tr>
        <tr><td>Server</td><td>Controls access to hardware, software, and other resources on a network and provides centralized storage.</td></tr>
        <tr><td>Mainframe</td><td>Large, expensive, powerful computer that can handle hundreds or thousands of connected users at once. Used for daily business in large organizations.</td></tr>
        <tr><td>Supercomputer</td><td>Fastest, most powerful, most expensive. Fastest ones process more than one quadrillion instructions per second. Used for complex math such as aerospace and automotive design.</td></tr>
        <tr><td>Embedded computer</td><td>Special-purpose computer that functions as a component in a larger product: cars, appliances, office machines, robotics, process controllers.</td></tr>
      </table>
      <div class="callout"><b>Mobile details from the question bank.</b> A notebook fits on your lap. A Tablet PC looks like a letter-sized slate and is used with a finger or digital pen. A smartphone is an Internet-enabled telephone. A PDA gives calendar, address book, calculator, and notepad, and usually has no phone. An e-book reader is mainly for digital books. Handheld computers can be industry-specific, such as devices used by parcel delivery workers.</div>
      <h3>Types of users</h3>
      <table>
        <tr><th>User</th><th>Typical needs</th></tr>
        <tr><td>Home user</td><td>Personal finance, Web access, communications, entertainment</td></tr>
        <tr><td>SOHO user</td><td>Small office/home office: fewer than 50 employees or self-employed. Look up information, email, phone calls. Often use basic business software and some industry-specific software.</td></tr>
        <tr><td>Mobile user</td><td>Works away from a main office or school. Connects to networks, transfers information, plays games, listens to music, watches movies.</td></tr>
        <tr><td>Power user</td><td>Needs a workstation: multimedia and industry-specific software. Engineers, scientists, architects, graphic artists, desktop publishers. Sales representatives are not the classic power-user example.</td></tr>
        <tr><td>Enterprise user</td><td>Employee or customer in a large business. Communicate, process high volumes of transactions, blog. Enterprise computing is the huge network that meets a large company’s needs.</td></tr>
      </table>
      <p><b>Telecommuting</b> is working away from the company’s standard workplace and communicating through the computer. Schedules can be flexible.</p>
      <h3>Computers in society</h3>
      <ul>
        <li><b>Education:</b> students use software to learn and finish assignments.</li>
        <li><b>Finance:</b> online banking and online investing. Online trades usually cost less than broker trades.</li>
        <li><b>Government:</b> file taxes, apply for permits, pay tickets, renew licenses.</li>
        <li><b>Health care:</b> telemedicine lets professionals in separate locations hold live conferences. Computers support breakthroughs in surgery and treatment.</li>
        <li><b>Science, publishing, travel, manufacturing.</b> CAD is computer-aided design. CAM is computer-aided manufacturing: fabrication and assembly.</li>
      </ul>
      <div class="remember"><b>Chapter 1 one-breath recap.</b> Computer = electronic device following stored instructions. Five parts. Data becomes information. Software tells hardware what to do. Computers come in many sizes. Users and society depend on them.</div>
    `
  }],
  cards: [
    ["What is computer literacy?", "Knowledge and understanding of computers and their uses."],
    ["Define a computer.", "An electronic device that follows instructions stored in its own memory to accept, process, output, and store data."],
    ["Data vs information?", "Data is unprocessed. Information is processed, organized, meaningful, and useful."],
    ["Name the five computer components.", "Input, output, system unit, storage, communications."],
    ["What is online?", "Connected to a network."],
    ["Blog vs podcast?", "Blog = diary-style articles. Podcast = downloadable recorded audio."],
    ["What is a server?", "A computer that controls network resources and provides centralized storage."],
    ["What is an embedded computer?", "A special-purpose computer inside a larger product."],
    ["Who is a SOHO user?", "Small office/home office: fewer than 50 employees, or self-employed."],
    ["What is green computing?", "Reducing electricity use and environmental waste from computers."]
  ],
  quiz: [
    {q:"A computer processes ____ into ____.", choices:["information into data","data into information","storage into input","software into hardware"], a:1, why:"Computers take raw data and produce useful information."},
    {q:"Which item is a storage device?", choices:["RAM","Mouse","USB flash drive","Monitor"], a:2, why:"A USB flash drive stores data for future use. RAM is memory."},
    {q:"The fastest and most expensive computers are ____.", choices:["mainframes","servers","supercomputers","embedded computers"], a:2, why:"Supercomputers handle the heaviest calculations."},
    {q:"A special-purpose computer inside a car is a(n) ____.", choices:["mainframe","embedded computer","supercomputer","server"], a:1, why:"Embedded computers function as components of larger products."},
    {q:"CAM refers to using computers to assist with ____.", choices:["design drawings only","manufacturing processes","online banking","telemedicine"], a:1, why:"CAM is computer-aided manufacturing."}
  ]
},
{
  id: "ch2", group: "Lectures", title: "Chapter 2 · Internet & Web", subtitle: "Access, browsing, services, netiquette",
  lessons: [{
    id: "ch2-core", title: "How the Internet and Web actually work",
    html: `
      <p class="kicker">Discovering Computers · Chapter 2</p>
      <h2>Fundamentals of the World Wide Web and Internet</h2>
      <p>The Internet is a worldwide collection of networks. No single person, company, or government owns it. The Web is one service on the Internet: a worldwide collection of electronic documents called Web pages.</p>
      <h3>History you may be asked</h3>
      <ul>
        <li>1969: ARPANET becomes functional. Goals: let scientists share information, and keep working if part of the network is destroyed.</li>
        <li>1984: more than 1,000 hosts.</li>
        <li>1986: NSFnet connects to ARPANET and becomes known as the Internet.</li>
        <li>1995: NSFNet returns to research status.</li>
        <li>1996: Internet2 is founded.</li>
      </ul>
      <h3>Getting online</h3>
      <p>Broadband is high-speed Internet. Dial-up is not high-speed.</p>
      <div class="chips">
        <span class="chip">Cable</span><span class="chip">DSL</span><span class="chip">FTTP</span><span class="chip">Fixed wireless</span><span class="chip">Wi-Fi</span><span class="chip">Cellular radio</span><span class="chip">Satellite</span>
      </div>
      <p>An <b>access provider</b> gives Internet access free or for a fee.</p>
      <ul>
        <li><b>ISP:</b> Internet service provider. Regional ISPs cover a geographic area. National ISPs cover cities nationwide.</li>
        <li><b>OSP:</b> online service provider with members-only features, such as AOL and MSN in the textbook era.</li>
        <li><b>WISP:</b> wireless Internet service provider. May need a wireless modem.</li>
      </ul>
      <div class="callout"><b>Cable path, step by step.</b> You request a page → cable modem sends the signal on the TV line → neighborhood cable system → ISP → Internet backbone → destination Web server → page comes back to your computer.</div>
      <h3>Addresses</h3>
      <ul>
        <li>An <b>IP address</b> uniquely identifies each device on the Internet. It usually has four groups of numbers separated by periods, not commas.</li>
        <li>A <b>domain name</b> is the text version of an IP address. The last part is the top-level domain (TLD), such as .com, .edu, .gov.</li>
        <li>A Web page’s unique address is a <b>URL</b> (Uniform Resource Locator).</li>
        <li>Many addresses begin with <b>http://</b>, Hypertext Transfer Protocol, the rules for transferring pages. Current browsers do not always require you to type http:// or www.</li>
      </ul>
      <h3>Web vocabulary</h3>
      <table>
        <tr><th>Term</th><th>Meaning</th></tr>
        <tr><td>Web page</td><td>One electronic document. Can include text, graphics, audio, video.</td></tr>
        <tr><td>Web site</td><td>Related Web pages and associated items stored on a Web server.</td></tr>
        <tr><td>Web server</td><td>Computer that delivers requested pages.</td></tr>
        <tr><td>Browser</td><td>Software that lets you access pages: Chrome, Firefox, Safari, Edge, and the older names on the slides.</td></tr>
        <tr><td>Home page</td><td>First page a site displays. Also can mean the page a browser opens first.</td></tr>
        <tr><td>Link</td><td>Built-in connection to another page or part of a page. Surfing the Web means following links.</td></tr>
        <tr><td>Downloading</td><td>Receiving information. Uploading is sending.</td></tr>
        <tr><td>Tabbed browsing</td><td>Multiple pages in one browser window.</td></tr>
        <tr><td>Web 2.0</td><td>Sites where users interact, share, and sometimes change content.</td></tr>
      </table>
      <div class="trap"><b>Midterm favorite.</b> Web server ≠ Web site ≠ Web application. Server delivers pages. Site is the collection of pages. Web app is a site that lets you use software from any connected device.</div>
      <h3>Search tools</h3>
      <ul>
        <li>A <b>search engine</b> finds information on a topic: images, video, audio, news, maps, people, businesses, blogs.</li>
        <li>A <b>subject directory</b> classifies pages into categories and subcategories.</li>
      </ul>
      <h3>Thirteen types of Web sites</h3>
      <p>Portal, news, informational, business/marketing, blog, wiki, online social network, educational, entertainment, advocacy, Web application, content aggregator, personal.</p>
      <ul>
        <li>Portal: many Internet services from one convenient location.</li>
        <li>Business/marketing: promote or sell a product or service.</li>
        <li>Wiki: collaborative site the public can modify. Wikipedia is the classic example.</li>
        <li>Entertainment sites are for amusement, not factual reference.</li>
      </ul>
      <div class="trap"><b>Evaluate Web content.</b> No one oversees every page. Check accuracy before you trust it.</div>
      <h3>Multimedia</h3>
      <p>Multimedia combines text with graphics, animation, audio, video, and/or virtual reality.</p>
      <ul>
        <li>Graphic formats: BMP, GIF, JPEG, PNG, TIFF. A thumbnail is a small version of a larger graphic.</li>
        <li>Animation is motion created by showing still images in sequence.</li>
        <li>Audio is compressed to reduce size. MP3 can shrink a file to about one-tenth while preserving much of the quality. You need a player. Streaming transfers data in a continuous flow.</li>
        <li>Video is full-motion images. Files are usually compressed. MPEG-4 is a popular standard.</li>
        <li>VR simulates a real or imagined 3-D environment.</li>
        <li>A plug-in extends a browser’s capability.</li>
        <li>Download copyrighted music only if the copyright holder allows it.</li>
      </ul>
      <h3>Web publishing</h3>
      <p>Plan → analyze and design → create → deploy → maintain. You do not have to be a programmer to create a page.</p>
      <h3>E-commerce</h3>
      <p>A business transaction over an electronic network. Anyone with a device, a connection, and a way to pay can participate.</p>
      <ul>
        <li><b>B2C:</b> business to consumer. An electronic storefront shows products, graphics, and a shopping cart.</li>
        <li><b>C2C:</b> consumer to consumer, such as an online auction.</li>
        <li><b>B2B:</b> business to business. Most e-commerce by volume is B2B.</li>
      </ul>
      <h3>Other Internet services</h3>
      <ul>
        <li><b>E-mail:</b> messages and files over a network. An address is user name + domain name.</li>
        <li><b>Mailing list:</b> many addresses under one name. Subscribe to join, unsubscribe to leave.</li>
        <li><b>IM:</b> real-time messaging. Not all IM programs follow the same standards.</li>
        <li><b>Chat / chat room:</b> real-time typed conversation. Real time means both people are online at the same time.</li>
        <li><b>VoIP:</b> voice over IP, also called Internet telephony.</li>
        <li><b>FTP:</b> upload and download files. Some FTP sites allow anonymous access.</li>
        <li><b>Newsgroup:</b> written discussion on a subject, usually needs a newsreader.</li>
        <li><b>Message board:</b> Web-based discussion group. Easier than newsgroups, so many sites use boards.</li>
      </ul>
      <h3>Netiquette</h3>
      <p>Netiquette is the code of acceptable Internet behavior. Avoid flames: insulting or aggressive messages. Be brief, polite, and careful with ALL CAPS, which reads as shouting.</p>
      <div class="remember"><b>Chapter 2 one-breath recap.</b> Internet = networks. Web = pages. IP and domain names find machines. URLs find pages. Search, evaluate, publish, shop, communicate, and behave well online.</div>
    `
  }],
  cards: [
    ["Internet vs Web?", "Internet is the networks. Web is the collection of pages that rides on the Internet."],
    ["What was ARPANET’s disaster goal?", "Keep working even if part of the network was disabled or destroyed."],
    ["What is an IP address?", "A number that uniquely identifies a device on the Internet."],
    ["What is a URL?", "The unique address of a Web page."],
    ["Search engine vs subject directory?", "Engine finds topic matches. Directory classifies pages into categories."],
    ["What is a wiki?", "A collaborative site users can add to, modify, or delete through a browser."],
    ["B2C, C2C, B2B?", "Business to consumer, consumer to consumer, business to business."],
    ["What is VoIP?", "Speaking to others over the Internet. Also called Internet telephony."],
    ["FTP does what?", "Uploads and downloads files between computers."],
    ["What is netiquette?", "The code of acceptable Internet behavior."]
  ],
  quiz: [
    {q:"HTTP stands for rules that define how ____ transfer on the Internet.", choices:["emails","pages","printers","passwords"], a:1, why:"Hypertext Transfer Protocol governs Web page transfer."},
    {q:"A built-in connection to another Web page is a ____.", choices:["portal","link","directory","plug-in"], a:1, why:"Links let you surf from page to page."},
    {q:"Most e-commerce by volume is ____.", choices:["B2C","C2C","B2B","C2B"], a:2, why:"Business-to-business transactions dominate e-commerce volume."},
    {q:"A Web-based discussion group that does not need a newsreader is a ____.", choices:["newsgroup","message board","FTP site","mailing list"], a:1, why:"Message boards run in the browser."},
    {q:"Dial-up is high-speed broadband.", choices:["True","False"], a:1, why:"Dial-up is the older, slower connection type."}
  ]
},
{
  id: "ch3", group: "Lectures", title: "Chapter 3 · Application software", subtitle: "Business, media, home, Web apps",
  lessons: [{
    id: "ch3-core", title: "Software that helps people do work",
    html: `
      <p class="kicker">Discovering Computers · Chapter 3</p>
      <h2>Software for systems</h2>
      <p>Application software helps users be more productive and/or complete personal tasks. It is used for business, graphics and multimedia, home/personal/education, and communications.</p>
      <h3>Forms of software</h3>
      <table>
        <tr><th>Type</th><th>Meaning</th></tr>
        <tr><td>Packaged</td><td>Mass-produced software that meets the needs of a wide variety of users. Example: Microsoft Office.</td></tr>
        <tr><td>Custom</td><td>Performs functions specific to a business or industry. Built when packaged software is not enough.</td></tr>
        <tr><td>Web application</td><td>Software you use through a browser from any connected device. Google Docs is a Web application productivity suite.</td></tr>
        <tr><td>Open source</td><td>Provided for use, modification, and redistribution, usually downloadable, often free.</td></tr>
        <tr><td>Shareware</td><td>Copyrighted software distributed free for a trial period. Pay to keep using it.</td></tr>
        <tr><td>Freeware</td><td>Copyrighted software provided at no cost. The developer keeps the rights.</td></tr>
        <tr><td>Public-domain</td><td>Donated for public use. No copyright restrictions. Anyone can copy or distribute it.</td></tr>
      </table>
      <div class="trap"><b>Swap trap.</b> Freeware is copyrighted and free. Public-domain has no copyright. Shareware is free only for a trial.</div>
      <p>System software is the interface between the user, application software, and hardware. Utility programs are system software for maintenance tasks. While a computer is running, the operating system remains in memory. At startup it is loaded from the hard disk into memory, not the other way around.</p>
      <h3>Business software</h3>
      <ul>
        <li><b>Word processing:</b> create and manipulate mostly text documents. Clip art is a collection of drawings, photos, and images.</li>
        <li>Create = enter text, insert images. Edit = change existing content: insert, delete, cut, copy, paste. Format = change appearance: font, size.</li>
        <li><b>Spreadsheet:</b> rows and columns, calculations, charts. Rows and columns together are a worksheet. A workbook holds worksheets. A pie chart shows parts of a whole.</li>
        <li><b>Database:</b> organized data you can access, retrieve, and use. Database software creates, accesses, and manages a database. A query is a request for specific data. In a table, a row is a record and a column is a field.</li>
        <li><b>Presentation:</b> visual aids for a group. A clip gallery provides images, pictures, and video.</li>
        <li><b>Note taking:</b> typed text, handwriting, drawings anywhere on a page.</li>
        <li><b>PIM:</b> appointment calendar, address book, notepad.</li>
        <li><b>Software suite:</b> individual programs sold together as a unit.</li>
        <li><b>Project management:</b> plan, schedule, track, and analyze events, resources, and costs.</li>
        <li><b>Accounting:</b> record and report financial transactions.</li>
        <li><b>Document management:</b> share, distribute, and search documents in a format any user can view.</li>
        <li><b>Enterprise computing:</b> special solutions for HR, accounting, engineering, manufacturing, marketing, sales, distribution, customer service, and IT.</li>
      </ul>
      <h3>Graphics and multimedia</h3>
      <p>CAD, desktop publishing, paint/image editing, professional photo editing, video and audio editing, multimedia authoring, Web page authoring. Paint software uses tools such as pen, brush, eyedropper, and paint bucket. Photo editing removes red-eye, restores photos, and builds albums.</p>
      <h3>Home, personal, educational</h3>
      <p>Personal finance, legal, tax preparation, personal DTP, personal paint, personal photo editing, clip art/image gallery, video/audio editing, home design, travel and mapping, reference, educational, entertainment.</p>
      <h3>Communications software</h3>
      <p>Web browser, e-mail, IM, chat room, text/picture/video messaging, RSS aggregator, blogging, newsgroup/message board, FTP, VoIP, video conferencing.</p>
      <h3>Learning tools</h3>
      <ul>
        <li>Online Help is the electronic user manual.</li>
        <li>Web-based training (WBT) is CBT that uses Internet technology.</li>
        <li>Distance learning delivers education in one place while learning happens elsewhere.</li>
      </ul>
      <div class="remember"><b>Chapter 3 one-breath recap.</b> Application software does user tasks. Know the license types. Know Word, Excel, database, and presentation jobs. Web apps run in the browser.</div>
    `
  }],
  cards: [
    ["What is application software?", "Programs that make users more productive and/or assist with personal tasks."],
    ["Shareware vs freeware vs public-domain?", "Shareware = trial then pay. Freeware = free but copyrighted. Public-domain = no copyright."],
    ["Edit vs format?", "Edit changes content. Format changes appearance."],
    ["What is a worksheet?", "The rows and columns of a spreadsheet together."],
    ["What is a query?", "A request for specific data from a database."],
    ["What is a software suite?", "Individual programs available together as a unit."],
    ["What is a Web application?", "A site that lets you use software from any connected device."],
    ["What is distance learning?", "Education delivered in one location while learning happens in other locations."]
  ],
  quiz: [
    {q:"Software that performs functions specific to a business is ____.", choices:["packaged","custom","freeware","shareware"], a:1, why:"Custom software is tailor-made."},
    {q:"To change a document’s font is to ____ it.", choices:["edit","format","query","install"], a:1, why:"Formatting changes appearance."},
    {q:"In a database table, a row is a ____.", choices:["field","record","query","form"], a:1, why:"Rows are records. Columns are fields."},
    {q:"Public-domain software has copyright restrictions.", choices:["True","False"], a:1, why:"Public-domain software has no copyright restrictions."},
    {q:"Google Docs is an example of a ____.", choices:["utility program","Web application","device driver","compiler"], a:1, why:"It is used through the browser from connected devices."}
  ]
},
{
  id: "ch4", group: "Lectures", title: "Chapter 4 · System unit", subtitle: "CPU, bits, memory, ports, buses",
  lessons: [{
    id: "ch4-core", title: "Inside the box",
    html: `
      <p class="kicker">Discovering Computers · Chapter 4</p>
      <h2>System unit components</h2>
      <p>The system unit is the case that contains electronic components used to process data. The case is metal or plastic and protects those parts. Inside a desktop you typically find drive bays, power supply, sound card, video card, processor, and memory.</p>
      <p>The <b>motherboard</b> (system board) is the main circuit board. A <b>chip</b> is a small piece of semiconductor, usually silicon, with integrated circuits etched on it.</p>
      <h3>Processor / CPU</h3>
      <p>The processor, or central processing unit, interprets and carries out the basic instructions that operate a computer. Personal computer processor chips are often called microprocessors.</p>
      <ul>
        <li><b>Control unit:</b> directs and coordinates most operations.</li>
        <li><b>ALU:</b> arithmetic, comparison, and other operations.</li>
        <li>Multi-core chips contain two or more cores. Dual-core has two. Quad-core has four. Each core on a multi-core chip generally does not run faster than a single-core chip; the gain is parallel work.</li>
      </ul>
      <h3>Machine cycle</h3>
      <div class="chips"><span class="chip">1 Fetch</span><span class="chip">2 Decode</span><span class="chip">3 Execute</span><span class="chip">4 Store</span></div>
      <p>Fetch gets the instruction. Decode translates it into signals the computer can execute. Execute carries it out. Store writes the result. The midterm model answer mixed this with the information processing cycle, so know both and do not swap them.</p>
      <div class="trap"><b>Two cycles, two jobs.</b> Information processing cycle: input, process, output, storage. Machine cycle: fetch, decode, execute, store. Fetching is not translating. Translating is decoding.</div>
      <p>The <b>system clock</b> controls timing. Clock speed is measured in gigahertz (GHz), billions of ticks per second.</p>
      <h3>Data representation</h3>
      <ul>
        <li>Most computers are digital: signals are on or off.</li>
        <li>Binary uses 0 and 1. A <b>bit</b> is the smallest unit of data. Eight bits make a <b>byte</b>, which can represent one character.</li>
        <li>A circuit represents 0 or 1 by the absence or presence of an electrical charge. 0 is off, 1 is on.</li>
        <li><b>ASCII</b> is the most widely used coding scheme on PCs and servers. Example: A is 01000001.</li>
      </ul>
      <table>
        <tr><th>Unit</th><th>Approximate size</th></tr>
        <tr><td>Kilobyte (KB)</td><td>Exactly 1,024 bytes, often rounded to 1,000</td></tr>
        <tr><td>Megabyte (MB)</td><td>About 1 million bytes</td></tr>
        <tr><td>Gigabyte (GB)</td><td>About 1 billion bytes</td></tr>
        <tr><td>Terabyte (TB)</td><td>About 1 trillion bytes</td></tr>
      </table>
      <div class="fun"><b>Midterm math.</b> 4 bytes × 8 bits = 32 bits.</div>
      <h3>Memory</h3>
      <p>Memory stores instructions waiting to be executed, data those instructions need, and results. Each location has an address. Memory holds the OS, application programs, and data being processed.</p>
      <ul>
        <li><b>Volatile:</b> loses contents when power is off. RAM is the main example. RAM can hold multiple programs if there is enough of it.</li>
        <li><b>Nonvolatile:</b> keeps contents. ROM, flash memory, CMOS.</li>
        <li>RAM types: DRAM (capacitors + transistors, cheaper, main memory), SRAM (transistors, faster, expensive, cache), MRAM (magnetic states, nonvolatile).</li>
        <li>RAM chips sit on a memory module inserted into memory slots.</li>
        <li><b>Cache</b> stores frequently used instructions and data to speed processing.</li>
        <li><b>ROM</b> stores permanent data and instructions. Firmware is permanently written software, often on ROM.</li>
        <li>Flash memory can be erased and rewritten. CMOS is high speed and low power; it often stores startup settings.</li>
        <li><b>Access time</b> is how long the processor takes to read memory. Measured in nanoseconds (ns), one billionth of a second. Memory access is faster than storage access.</li>
      </ul>
      <h3>Expansion, ports, buses</h3>
      <ul>
        <li>Expansion slot: socket on the motherboard for an adapter card. Adapter cards add functions or connections. Video/graphics card sends the image to the monitor. Sound card handles audio. Network card connects computers and peripherals.</li>
        <li>Removable flash: memory cards, USB flash drives, PC Cards/ExpressCard.</li>
        <li>Port (jack): where a peripheral attaches. Connector: joins a cable to a port.</li>
        <li>USB can connect up to 127 peripherals. A USB hub shares one port. USB is plug and play friendly.</li>
        <li>Other ports: FireWire, Bluetooth (wireless headset), SCSI, eSATA, IrDA (infrared), MIDI (synthesizer music).</li>
        <li>Port replicator and docking station add connections for mobile computers. A docking station can also charge and hold the device more like a desktop.</li>
        <li>A bus lets devices communicate. Data bus carries data. Address bus carries addresses. Types: system bus, backside bus, expansion bus. The expansion bus lets the processor talk to peripherals.</li>
        <li>A bay is an opening for equipment. A drive bay holds disk drives.</li>
        <li>Power supply converts AC wall power to DC. An AC adapter is an external power supply.</li>
      </ul>
      <h3>Cleaning</h3>
      <p>Clean once or twice a year. First turn off, unplug the computer, and unplug cables. Use compressed air for dust, an antistatic wipe for the case, and a soft cloth with cleaner for the screen.</p>
      <div class="remember"><b>Chapter 4 one-breath recap.</b> CPU = control unit + ALU. Machine cycle = fetch, decode, execute, store. Bits make bytes. RAM is volatile. Cache is fast. Ports connect the outside world.</div>
    `
  }],
  cards: [
    ["What is the motherboard?", "The main circuit board of the system unit."],
    ["Control unit vs ALU?", "Control unit directs operations. ALU does arithmetic and comparisons."],
    ["Four machine cycle steps?", "Fetch, decode, execute, store."],
    ["Bit vs byte?", "Bit is 0 or 1. Byte is 8 bits, usually one character."],
    ["What is ASCII?", "The most widely used coding scheme for representing data."],
    ["Volatile vs nonvolatile?", "Volatile loses data without power. Nonvolatile keeps it."],
    ["What does cache do?", "Stores frequently used instructions and data to speed the computer."],
    ["Port vs connector?", "Port is the attachment point. Connector joins a cable to the port."],
    ["What does a power supply do?", "Converts AC wall power into DC power the computer needs."],
    ["First cleaning step?", "Turn off, unplug the computer, and unplug cables from the ports."]
  ],
  quiz: [
    {q:"Which part performs arithmetic and logical operations?", choices:["Control unit","ALU","Power supply","Motherboard"], a:1, why:"The ALU handles arithmetic, comparison, and logic."},
    {q:"4 bytes equal how many bits?", choices:["8","16","32","64"], a:2, why:"4 × 8 = 32."},
    {q:"Which memory is typically volatile?", choices:["ROM","Flash","RAM","SSD"], a:2, why:"RAM loses contents when power is removed."},
    {q:"A gigabyte is approximately ____.", choices:["1 thousand bytes","1 million bytes","1 billion bytes","1 trillion bytes"], a:2, why:"GB ≈ one billion bytes. TB ≈ one trillion."},
    {q:"The machine cycle step that translates an instruction is ____.", choices:["fetching","decoding","executing","storing"], a:1, why:"Decoding translates the instruction into signals the computer can execute."}
  ]
},
{
  id: "ch5", group: "Lectures", title: "Chapter 5 · Input & output", subtitle: "Keyboards, sensors, screens, printers",
  lessons: [{
    id: "ch5-core", title: "Getting data in and information out",
    html: `
      <p class="kicker">Discovering Computers · Chapter 5</p>
      <h2>Understanding input and output</h2>
      <p><b>Input</b> is any data and instructions entered into the memory of a computer. An input device lets users enter that data. <b>Output</b> is data processed into a useful form. An output device conveys information to people.</p>
      <h3>Keyboard</h3>
      <p>A keyboard has keys users press to enter data and instructions. Desktop keyboards include a typing area, function keys, Windows/application keys, CTRL, ALT, arrow keys, numeric keypad, NUM LOCK, media controls, and sometimes Internet controls. An ergonomic keyboard reduces wrist and hand injury risk. Ergonomics designs the workplace for comfort, efficiency, and safety. Mobile keyboards are smaller. Predictive text guesses the word you are typing.</p>
      <h3>Pointing devices</h3>
      <ul>
        <li>Mouse: most widely used desktop pointing device. Wired or wireless.</li>
        <li>Trackball: stationary device with a ball on top or side.</li>
        <li>Touchpad: flat rectangle sensitive to pressure and motion.</li>
        <li>Pointing stick: pressure-sensitive eraser-shaped stick between keys.</li>
        <li>Touch screen: touch-sensitive display.</li>
        <li>Pen input: stylus or digital pen on a flat surface.</li>
      </ul>
      <h3>Other input</h3>
      <ul>
        <li>Game controllers: gamepads, joysticks, wheels, light guns, dance pads, motion-sensing controllers, Wii Remote.</li>
        <li>Digital cameras: studio, field, point-and-shoot. Quality depends on resolution and other factors. A pixel is the smallest element in an electronic display.</li>
        <li>Voice input uses a microphone. Voice recognition distinguishes spoken words. Audio input is any sound. Music software records, composes, mixes, and edits.</li>
        <li>Video input captures full-motion images. A DV camera or capture card can be used. A webcam captures video and stills, supports IM, live broadcast, and video calls. A video conference is a meeting of geographically separated people.</li>
        <li>Flatbed scanner: works like a copy machine and creates a file of the document. This is the device used to digitize paper.</li>
        <li>OCR reads characters. A turnaround document is returned to the company that created it.</li>
        <li>OMR reads hand-drawn marks.</li>
        <li>Bar code reader uses lasers.</li>
        <li>RFID uses radio signals to read a tag. Uses: marathon times, inventory, baggage, library books, tolls, tire pressure.</li>
        <li>Magnetic stripe readers read credit, bank, and similar cards.</li>
        <li>MICR reads magnetized ink. Banks use it for checks.</li>
        <li>Biometrics verifies identity: fingerprint, face, hand geometry, voice, signature, iris, retina.</li>
        <li>Terminals: POS records purchases and updates inventory. ATM accesses bank accounts. DVD kiosk rents DVDs.</li>
      </ul>
      <h3>Display devices</h3>
      <p>A monitor is a separate display peripheral. LCD uses a liquid compound. Quality factors: resolution, response time, brightness, dot pitch, contrast ratio. Plasma uses gas plasma and can be very large. CRT uses a cathode-ray tube.</p>
      <h3>Printers</h3>
      <p>A printer produces text and graphics on a physical medium. Resolution is measured in dpi (dots per inch). Higher dpi means higher quality.</p>
      <ul>
        <li><b>Nonimpact:</b> does not strike the paper. Ink-jet, photo, laser, thermal, mobile, plotter, large-format.</li>
        <li>Ink-jet sprays tiny drops of ink.</li>
        <li>Photo printers make lab-quality pictures. PictBridge prints directly from a camera.</li>
        <li>Laser printers are high-speed and high-quality, color or black-and-white.</li>
        <li>MFP / all-in-one: print, scan, copy, sometimes fax.</li>
        <li>Thermal printers use heated pins on heat-sensitive paper. Dye-sublimation is a photo-quality thermal method.</li>
        <li>Mobile printers are small, battery-powered, and travel with you.</li>
        <li>Plotters make high-quality drawings. Large-format printers make big photo-realistic prints.</li>
        <li><b>Impact:</b> strike an inked ribbon. Dot-matrix uses tiny pins. Line printers print a whole line at a time. Useful for multipart forms.</li>
      </ul>
      <h3>Other output</h3>
      <ul>
        <li>Speakers, headphones (cover or sit outside the ear), earbuds (inside the ear canal).</li>
        <li>Voice output: the computer talks through speakers. VoIP uses both voice input and output.</li>
        <li>Data projector: throws the screen image onto a larger surface.</li>
        <li>Interactive whiteboard: touch-sensitive board that shows the computer image.</li>
      </ul>
      <h3>Physically challenged users</h3>
      <p>Examples on the slides: Braille printer and head-mounted pointer. Other common aids include screen readers, on-screen keyboards, and sip-and-puff devices.</p>
      <div class="remember"><b>Chapter 5 one-breath recap.</b> Input enters memory. Output presents information. Know keyboard, mouse family, scanners, RFID, biometrics, LCD vs CRT, impact vs nonimpact printers.</div>
    `
  }],
  cards: [
    ["What is input?", "Any data and instructions entered into the memory of a computer."],
    ["What is output?", "Data that has been processed into a useful form."],
    ["Most widely used desktop pointing device?", "The mouse."],
    ["Which device digitizes paper documents?", "A scanner."],
    ["Which device captures sound as input?", "A microphone."],
    ["OCR vs OMR?", "OCR reads characters. OMR reads marks such as filled circles."],
    ["What is RFID?", "Radio signals that communicate with a tag on an object."],
    ["Printer resolution unit?", "dpi, dots per inch."],
    ["Impact vs nonimpact?", "Impact strikes a ribbon. Nonimpact does not strike the paper."],
    ["What is an MFP?", "A multifunction peripheral that prints, scans, copies, and sometimes faxes."]
  ],
  quiz: [
    {q:"Which device is primarily used to digitize paper documents?", choices:["Scanner","Speaker","Projector","Plotter"], a:0, why:"A scanner creates a digital file from a paper document."},
    {q:"Which device captures sound as input?", choices:["Speaker","Headphones","Microphone","Projector"], a:2, why:"A microphone is the input device for sound."},
    {q:"Printer resolution is measured in ____.", choices:["pixels","hertz","dpi","pages per minute"], a:2, why:"Dots per inch measures print resolution."},
    {q:"A monitor is an input device.", choices:["True","False"], a:1, why:"A monitor is an output device."},
    {q:"MICR is used mainly by ____.", choices:["game designers","banks for checks","music studios","CAD engineers"], a:1, why:"Banks use magnetic ink character recognition for check processing."}
  ]
},
{
  id: "ch6", group: "Lectures", title: "Chapter 6 · Storage", subtitle: "Disks, flash, cloud, optical, tape",
  lessons: [{
    id: "ch6-core", title: "Where data lives after the power goes off",
    html: `
      <p class="kicker">Discovering Computers · Chapter 6</p>
      <h2>Types of storage</h2>
      <p>Storage holds data, instructions, and information for future use. A storage medium is the physical material. A storage device records and/or retrieves items. Capacity is the number of bytes a medium can hold.</p>
      <ul>
        <li><b>Reading:</b> transferring items from a storage medium into memory.</li>
        <li><b>Writing:</b> transferring items from memory to a storage medium.</li>
        <li><b>Access time:</b> time to locate an item on a medium, plus the time to deliver an item from memory to the processor.</li>
      </ul>
      <div class="trap"><b>Save vs open.</b> Opening a file reads it into memory. Saving writes it from memory to storage.</div>
      <h3>Hard disks</h3>
      <p>A hard disk has one or more inflexible circular platters with magnetic particles. Recording can be longitudinal or perpendicular. Characteristics: capacity, platters, read/write heads, cylinders, sectors and tracks, RPM, transfer rate, access time.</p>
      <ul>
        <li>The arm moves the read/write head. Location is often named by cylinder.</li>
        <li>The head floats extremely close to the platter, far closer than a tenth of an inch. A <b>head crash</b> happens when the head touches the platter. Always keep a backup.</li>
        <li>A hard disk is a magnetic storage medium.</li>
        <li>RAID: two or more integrated hard disks working together.</li>
        <li>NAS: a network server whose sole purpose is storage.</li>
        <li>External hard disk: separate unit connected by cable or wirelessly. Removable hard disk: inserted and removed from a drive.</li>
        <li>Disk controller: chip and circuits that control transfer between the disk and the system. Types: SATA, EIDE, SCSI, SAS. UMD is not a disk controller.</li>
      </ul>
      <h3>Flash memory storage</h3>
      <p>Flash chips are solid-state media with no moving parts. SSDs are faster, cooler, use less power, and last longer than magnetic hard disks. An SSD is secondary storage.</p>
      <p>Memory cards: CF, SD, SDHC, microSD, microSDHC, xD, Memory Stick, M2. USB flash drives plug into USB. ExpressCard modules fit notebook ExpressCard slots.</p>
      <h3>Cloud storage</h3>
      <p>An Internet service that stores files. Reasons: access from any computer, store large files, share access, view time-critical data, keep offsite backups, provide data-center functions. Amazon S3 is an enterprise cloud storage example. Users subscribe to cloud storage instead of keeping everything locally.</p>
      <h3>Optical discs</h3>
      <p>Flat, round, portable discs of metal, plastic, and lacquer, written and read by laser. Handle them by the edges and keep them clean.</p>
      <ul>
        <li>CD-ROM: read only. CD-R: write once, multisession. CD-RW: erasable.</li>
        <li>Picture CD: single-session CD of film photos, often 1024 × 1536. Archive disc stores online photo-center images.</li>
        <li>DVD-ROM: high capacity, read only. BD-ROM: Blu-ray, slides say 100 GB. DVD-RW, DVD+RW, DVD+RAM are rewritable.</li>
      </ul>
      <h3>Other storage</h3>
      <ul>
        <li>Tape: magnetically coated plastic ribbon. A tape drive reads and writes it. Used for backups.</li>
        <li>Magnetic stripe card vs smart card: stripe stores data magnetically; smart card has a microprocessor.</li>
        <li>Microfilm and microfiche store microscopic document images. Microfilm has the longest life expectancy among common media on the final exam.</li>
        <li>Enterprise storage handles huge volumes with special hardware for heavy use, availability, and efficiency.</li>
      </ul>
      <div class="remember"><b>Chapter 6 one-breath recap.</b> Storage is long-term. Hard disks are magnetic. SSDs are flash. Cloud is offsite. Optical uses lasers. Tape and microfilm still matter for backup and archives.</div>
    `
  }],
  cards: [
    ["Reading vs writing?", "Reading moves data from storage into memory. Writing moves data from memory to storage."],
    ["What is a head crash?", "When a read/write head touches the platter surface."],
    ["What is RAID?", "A group of two or more integrated hard disks."],
    ["SSD advantages?", "Faster access and transfer, less heat and power, longer life, no moving parts."],
    ["What is cloud storage?", "An Internet service that provides storage to users."],
    ["CD-R vs CD-RW?", "CD-R can be written but not erased. CD-RW is erasable."],
    ["What reads and writes tape?", "A tape drive."],
    ["Smart card vs magnetic stripe?", "A smart card stores data on an embedded microprocessor."],
    ["Longest life expectancy medium on the final?", "Microfilm."],
    ["Is an SSD secondary storage?", "Yes. It keeps data after power is off."]
  ],
  quiz: [
    {q:"When you save a document, the computer transfers it from ____ to ____.", choices:["storage to memory","memory to storage","CPU to cache","ROM to RAM"], a:1, why:"Saving writes from memory onto a storage medium."},
    {q:"A group of two or more integrated hard disks is ____.", choices:["NAS only","RAID","a cylinder","an optical disc"], a:1, why:"RAID combines multiple disks."},
    {q:"Which is a magnetic storage medium?", choices:["DVD","SSD","hard disk","flash memory card"], a:2, why:"Hard disks store data with magnetic particles."},
    {q:"A ____ reads and writes data on a tape.", choices:["reader","drive","port","adapter"], a:1, why:"A tape drive is the device."},
    {q:"RAM is a storage device.", choices:["True","False"], a:1, why:"RAM is volatile memory, not long-term storage."}
  ]
},
{
  id: "ch7", group: "Lectures", title: "Chapter 7 · OS & utilities", subtitle: "Booting, interfaces, malware, tools",
  lessons: [{
    id: "ch7-core", title: "The software that runs the machine",
    html: `
      <p class="kicker">Discovering Computers · Chapter 7</p>
      <h2>Utility programs and operating systems</h2>
      <p>System software controls or maintains the computer and its devices. Two types: operating systems and utility programs.</p>
      <h3>Operating system functions</h3>
      <p>An OS coordinates activities among hardware resources. Functions: start and shut down, provide a user interface, manage programs, manage memory, coordinate tasks, configure devices, establish an Internet connection, monitor performance, provide utilities, update automatically, control a network, administer security.</p>
      <ul>
        <li><b>Booting:</b> starting or restarting. Cold boot turns on a powered-off computer. Warm boot restarts from the OS.</li>
        <li>Each time a computer starts, the OS is loaded from the hard disk into memory.</li>
        <li><b>Sleep:</b> saves open work to RAM and enters a low-power state. <b>Hibernate:</b> saves open work to the hard disk, then removes power.</li>
        <li><b>GUI:</b> menus and visual images. <b>Command-line:</b> typed commands.</li>
        <li>Program management: single user vs multiuser, single tasking vs multitasking, foreground vs background, preemptive multitasking, multiprocessing.</li>
        <li>Multiprocessing uses two or more processors. A drawback is that it can reduce speed if the OS spends too much time coordinating, but the usual claim that it “reduces processing speed” is treated as false on the final because the purpose is to increase speed.</li>
        <li>Memory management optimizes RAM. Virtual memory uses storage as extra RAM and is slower than real RAM. ReadyBoost can use flash memory as extra cache.</li>
        <li>The OS decides the order of tasks.</li>
        <li>A performance monitor reports resource and device information.</li>
        <li>Built-in utilities: manage files, search, view images, secure the computer, uninstall, disk cleanup, defragment, diagnose, back up, screen savers.</li>
        <li>Automatic update installs program updates. Plug and Play lets the OS configure new devices automatically.</li>
        <li>A server OS organizes how multiple users share resources. A network administrator adds users and devices, installs software, and administers security.</li>
        <li>A user account has a user name (user ID) and a password. A password is a private combination of characters.</li>
      </ul>
      <h3>Types of operating systems</h3>
      <ul>
        <li>Stand-alone: complete OS for a desktop, notebook, or mobile computer. Windows 7 editions on the slides: Starter, Home Premium, Professional, Ultimate. First Windows version was developed in the mid-1980s. Also Mac OS X, UNIX, Linux.</li>
        <li>UNIX: multitasking OS from the early 1970s. Linux: open-source UNIX-type OS.</li>
        <li>Server OS: Windows Server 2008, UNIX, Linux, Solaris.</li>
        <li>Embedded OS lives on a ROM chip: Windows Embedded CE, Windows Phone 7, Palm OS, iPhone OS, BlackBerry, Android, Embedded Linux, Symbian.</li>
        <li>Wireless is not a type of operating system.</li>
      </ul>
      <h3>Utility programs</h3>
      <table>
        <tr><th>Utility</th><th>Job</th></tr>
        <tr><td>File manager</td><td>List, organize, copy, rename, delete, move, sort, create shortcuts</td></tr>
        <tr><td>Search utility</td><td>Find files by criteria</td></tr>
        <tr><td>Uninstaller</td><td>Remove a program and related system entries</td></tr>
        <tr><td>Image viewer</td><td>Display, copy, print graphics</td></tr>
        <tr><td>Disk cleanup</td><td>Remove unnecessary files: downloads, temporary Internet files, deleted files, unused programs</td></tr>
        <tr><td>Disk defragmenter</td><td>Reorganize files and free space so access is faster. Defragment means repair/reorganize, not diagnose.</td></tr>
        <tr><td>Backup / restore</td><td>Copy files to another medium, then return them if needed. A backup is a duplicate kept in case the original is lost or damaged.</td></tr>
        <tr><td>Screen saver</td><td>Shows a moving image or blank screen after idle time</td></tr>
        <tr><td>Personal firewall</td><td>Detects and blocks unauthorized intrusions</td></tr>
        <tr><td>Antivirus</td><td>Protects against viruses</td></tr>
        <tr><td>Spyware / adware removers</td><td>Find and delete secret collectors and unwanted ads</td></tr>
        <tr><td>Filters</td><td>Anti-spam, Web filters, phishing filters, pop-up blockers</td></tr>
        <tr><td>File compression</td><td>Shrinks files. Zipped files can be uncompressed.</td></tr>
        <tr><td>Media player</td><td>Play images, animation, audio, video</td></tr>
        <tr><td>Disc burning</td><td>Write files to recordable or rewritable optical discs</td></tr>
        <tr><td>PC maintenance</td><td>Find and fix OS and disk problems, improve performance</td></tr>
      </table>
      <h3>Malware vocabulary</h3>
      <ul>
        <li>Virus: damaging program that affects a computer negatively.</li>
        <li>Worm: copies itself repeatedly in memory or across a network.</li>
        <li>Trojan horse: hides inside or looks like a legitimate program.</li>
        <li>Spyware: secretly collects information.</li>
        <li>Adware: shows banners or pop-ups.</li>
      </ul>
      <div class="remember"><b>Chapter 7 one-breath recap.</b> OS runs the computer. Know boot, sleep vs hibernate, GUI, multitasking, virtual memory, passwords, and the utility toolbox. Malware names show up on finals.</div>
    `
  }],
  cards: [
    ["Two types of system software?", "Operating systems and utility programs."],
    ["Cold boot vs warm boot?", "Cold boot powers on from off. Warm boot restarts from the OS."],
    ["Sleep vs hibernate?", "Sleep keeps work in RAM. Hibernate saves work to disk and powers down."],
    ["What is virtual memory?", "A portion of storage used as additional RAM. It is slower than RAM."],
    ["What is a password?", "A private combination of characters associated with a user name."],
    ["What does a disk defragmenter do?", "Reorganizes files and unused space so access is faster."],
    ["Virus vs worm vs Trojan?", "Virus harms. Worm copies itself. Trojan hides as a legitimate program."],
    ["What is Plug and Play?", "The OS automatically configures new devices as you install them."],
    ["Linux is ____.", "An open-source, multitasking UNIX-type operating system."],
    ["What does a pop-up blocker do?", "Stops pop-up ads from displaying."]
  ],
  quiz: [
    {q:"Which is an operating system?", choices:["Google Chrome","Linux","Microsoft Word","Adobe Photoshop"], a:1, why:"Linux is an OS. The others are applications."},
    {q:"Virtual memory is faster than RAM.", choices:["True","False"], a:1, why:"Virtual memory uses storage, which is slower than RAM."},
    {q:"A pop-up ____ stops pop-up ads.", choices:["blocker","driver","stopper","monitor"], a:0, why:"A pop-up blocker is a filter utility."},
    {q:"The first version of Windows appeared in the mid-____.", choices:["1960s","1970s","1980s","1990s"], a:2, why:"Windows 1.0 arrived in 1985."},
    {q:"Which is NOT a type of operating system?", choices:["Wireless","Stand-alone","Server","Embedded"], a:0, why:"Wireless is a connection method, not an OS type."}
  ]
},
{
  id: "ch9", group: "Lectures", title: "Chapter 9 · Databases", subtitle: "Data hierarchy, DBMS, models, admin",
  lessons: [{
    id: "ch9-core", title: "From raw data to valuable information",
    html: `
      <p class="kicker">Discovering Computers · Chapter 9</p>
      <h2>Managing a database</h2>
      <p>A database is a collection of data organized so people can access, retrieve, and use it. Data is unprocessed. Information is processed, organized, meaningful, and useful.</p>
      <p>A DBMS lets users create a database; add, modify, and delete data; sort and retrieve data; and create forms and reports.</p>
      <ul>
        <li><b>Data integrity:</b> quality of the data.</li>
        <li><b>GIGO:</b> garbage in, garbage out. Bad input produces bad output.</li>
      </ul>
      <h3>Valuable information</h3>
      <div class="chips">
        <span class="chip">Accurate</span><span class="chip">Verifiable</span><span class="chip">Timely</span><span class="chip">Organized</span><span class="chip">Accessible</span><span class="chip">Useful</span><span class="chip">Cost-effective</span>
      </div>
      <h3>Hierarchy of data</h3>
      <p>Character → field → record → file → database.</p>
      <ul>
        <li>Character: one byte. Letter, number, space, punctuation, symbol.</li>
        <li>Field: one or more related characters. Has a field name, field size, and data type. Field size is the maximum number of characters a field can contain.</li>
        <li>Data types: Text, Numeric, AutoNumber, Currency, Date, Memo, Yes/No, Hyperlink, Object, Attachment.</li>
        <li>Record: group of related fields. A primary key uniquely identifies each record.</li>
        <li>Data file: collection of related records.</li>
      </ul>
      <h3>Maintenance and validation</h3>
      <p>File maintenance keeps data current: add, modify, delete. Validation checks data against rules: alphabetic/numeric check, range check, consistency check, completeness check, check digit, and other checks.</p>
      <h3>File processing vs database</h3>
      <table>
        <tr><th>File processing</th><th>Database approach</th></tr>
        <tr><td>Each department has its own files</td><td>Programs and users share data</td></tr>
        <tr><td>Data redundancy</td><td>Reduced redundancy</td></tr>
        <tr><td>Isolated data</td><td>Easier access, better integrity</td></tr>
        <tr><td>Changes may be needed in many files</td><td>Change data in one place</td></tr>
        <tr><td>Used for many years</td><td>Can be more vulnerable because data is centralized</td></tr>
      </table>
      <div class="trap"><b>Final exam trap.</b> Data redundancy increases, not decreases, the chance of errors. With the database approach, users do not edit every file.</div>
      <h3>DBMS tools</h3>
      <ul>
        <li>Data dictionary: data about each file and each field. Also called metadata.</li>
        <li>Query language: English-like statements. SQL is the standard relational query language.</li>
        <li>QBE: query by example, a GUI for retrieving data.</li>
        <li>Form: window for entering or modifying data.</li>
        <li>Report generator: design, fill, display, or print a report.</li>
        <li>Security: access privileges and the principle of least privilege.</li>
        <li>Recovery: backup, log, recovery utility, continuous backup.</li>
      </ul>
      <h3>Database models</h3>
      <ul>
        <li>A data model is the rules and standards for organizing data.</li>
        <li>Relational: tables of rows and columns. Each row has a primary key. Each column has a unique name. A relationship is a link within the data. SQL manages relational data.</li>
        <li>Object-oriented: stores data in objects. Often uses OQL.</li>
        <li>Multidimensional: more than two dimensions. Faster consolidation than relational for analysis.</li>
        <li>Data warehouse: huge database of historical and current transactions for analysis.</li>
      </ul>
      <h3>Web databases and people</h3>
      <p>Web databases power shopping, stock trading, job search, airline reservations, class registration, and grade checks. A Web database usually resides on a database server, accessed through a Web server.</p>
      <ul>
        <li>Database analyst (DA): field placement, relationships, user access privileges.</li>
        <li>Database administrator (DBA): data dictionary, security, performance, backup and recovery.</li>
      </ul>
      <div class="remember"><b>Chapter 9 one-breath recap.</b> Database = organized data. Hierarchy = character, field, record, file. DBMS shares data and reduces redundancy. Relational tables use keys and SQL.</div>
    `
  }],
  cards: [
    ["Define a database.", "A collection of data organized for access, retrieval, and use."],
    ["What is GIGO?", "Garbage in, garbage out. Output quality depends on input quality."],
    ["Data hierarchy?", "Character, field, record, file."],
    ["What is a primary key?", "A field that uniquely identifies each record."],
    ["What is field size?", "The maximum number of characters a field can contain."],
    ["File processing problem?", "Redundancy and isolated data."],
    ["What is a data dictionary?", "Data about each file and each field in the database."],
    ["What is SQL?", "A query language used to manage, update, and retrieve relational data."],
    ["DA vs DBA?", "Analyst designs structure and access. Administrator runs security, dictionary, performance, and recovery."],
    ["What is a relationship?", "A link within the data in a database."]
  ],
  quiz: [
    {q:"A ____ database stores data in tables of rows and columns.", choices:["relational","hierarchical","object-oriented","multidimensional"], a:0, why:"Relational databases use tables."},
    {q:"A data ____ contains data about each file and field.", choices:["log","warehouse","model","dictionary"], a:3, why:"The data dictionary stores metadata."},
    {q:"A relationship is a ____ in a database.", choices:["table","row","column","link within the data"], a:3, why:"Relationships connect data items."},
    {q:"Data redundancy decreases the chance of errors.", choices:["True","False"], a:1, why:"Redundancy increases inconsistency and errors."},
    {q:"A query is a request for ____.", choices:["a form","specific data","a report layout only","a backup"], a:1, why:"Queries retrieve specific data."}
  ]
},
{
  id: "ch11", group: "Lectures", title: "Chapter 11 · SDLC & languages", subtitle: "Systems, phases, code, control structures",
  lessons: [{
    id: "ch11-core", title: "Building systems and writing programs",
    html: `
      <p class="kicker">Discovering Computers · Chapter 11</p>
      <h2>Information system development and programming languages</h2>
      <p>A system is components that interact to achieve a common goal. An information system is hardware, software, data, people, and procedures working together to produce quality information. System development is the set of activities used to build an information system. The phases form the SDLC.</p>
      <h3>Guidelines and project control</h3>
      <ul>
        <li>Group activities into phases. Involve users. Define standards.</li>
        <li>Project management: plan, schedule, control. Identify scope, activities, time, cost, order, and parallel work.</li>
        <li>Gantt chart: time relationships as bars. PERT chart: planning and scheduling with dependencies.</li>
        <li>Feasibility tests: operational, schedule, technical, economic.</li>
        <li>Documentation: reports, diagrams, programs, and other project information.</li>
        <li>Gathering techniques: review documentation, observe, survey, interview, JAD sessions, research.</li>
      </ul>
      <h3>Why projects start</h3>
      <p>A user request, a desire to improve technology, outside pressure, or a management mandate. Users may submit a request for system services or a project request.</p>
      <h3>SDLC phases</h3>
      <ol>
        <li><b>Planning:</b> steering committee reviews and approves requests, prioritizes them, allocates resources, and forms a team.</li>
        <li><b>Analysis:</b> preliminary investigation, then detailed analysis. The system proposal checks feasibility of alternatives: packaged software, custom software, outsourcing.</li>
        <li><b>Design:</b> acquire hardware and software, then develop detailed physical design: database, input/output, program design. Analysts use mockups and layout charts. A prototype is a working model. CASE tools support SDLC activities.</li>
        <li><b>Implementation:</b> develop programs, install and test, train users, convert. Tests: unit, systems, integration, acceptance. Conversion: direct, parallel, phased, pilot.</li>
        <li><b>Operation, support, and security:</b> maintenance, performance monitoring, security assessment. A security plan identifies assets, risks, and safeguards.</li>
      </ol>
      <div class="trap"><b>Test names.</b> Unit = one program. Systems = all programs in one application. Integration = this application with other applications. Acceptance = real users and real data.</div>
      <div class="callout"><b>Acquiring hardware/software.</b> Identify technical specifications → solicit vendor proposals with RFQ, RFP, or RFI → test and evaluate → make a decision. A VAR is a value-added reseller.</div>
      <h3>Programming languages</h3>
      <ul>
        <li>A program is instructions that direct a computer. A programmer writes it in a programming language.</li>
        <li>1GL machine language: binary, the only language the computer directly recognizes.</li>
        <li>2GL assembly: symbolic codes. A source program must be converted to machine language.</li>
        <li>3GL procedural: tells the computer what to do and how. Compiler translates the whole program before execution. Interpreter converts and executes one statement at a time. Compiled programs usually run faster. C and COBOL are classic 3GLs. COBOL is English-like and business-oriented.</li>
        <li>OOP: reuse and modify objects. Faster development, good for RAD, often built in IDEs. Java uses bytecode and a JIT compiler. .NET runs many program types on Internet, intranet, computers, and devices. C++ extends C with objects. C# is Microsoft’s language based on C++.</li>
        <li>Visual Studio includes Visual Basic, Visual C++, and Visual C#. Delphi and PowerBuilder are RAD tools.</li>
        <li>4GL: nonprocedural. SQL is the popular example.</li>
        <li>Classic languages: Ada, ALGOL, APL, BASIC, Forth, FORTRAN, HyperTalk, LISP, Logo, Modula-2, Pascal, PILOT, PL/1, Prolog, RPG, Smalltalk.</li>
        <li>Application generator: creates code from a functionality specification, often inside a DBMS.</li>
        <li>Macro: recorded or written statements that automate an application task.</li>
      </ul>
      <h3>Web development</h3>
      <ul>
        <li>HTML formats Web documents. XHTML targets easier mobile display. XML uses custom tags. WML is an XML subset for microbrowsers. RSS 2.0 and ATOM are XML applications.</li>
        <li>Scripts, applets, servlets, and ActiveX add interactivity. CGI sends and receives information between browser and server.</li>
        <li>Scripting languages: JavaScript, Perl, PHP, Rexx, Tcl, VBScript. HTML is a markup language, not a scripting language.</li>
        <li>DHTML adds graphical interactivity. Ruby on Rails builds object-oriented, database-driven sites.</li>
        <li>Web 2.0: share personal information, modify content, use built-in apps. APIs let programmers interact with a site or OS.</li>
        <li>Authoring tools: Dreamweaver, Expression Web, Flash, SharePoint Designer. Multimedia tools: ToolBook, Director.</li>
      </ul>
      <h3>Program development cycle</h3>
      <p>Six steps: analyze requirements, design the solution, validate the design, implement the design, test the solution, document the solution.</p>
      <h3>Control structures</h3>
      <ul>
        <li>Sequence: actions in order.</li>
        <li>Selection: choose a path from a condition. If-then-else or case.</li>
        <li>Repetition: repeat while a condition is true. Loops.</li>
      </ul>
      <div class="remember"><b>Chapter 11 one-breath recap.</b> SDLC has five phases. Languages climb from machine to 4GL. Programs use sequence, selection, and repetition. HTML marks up pages. SQL queries databases.</div>
    `
  }],
  cards: [
    ["What is an information system?", "Hardware, software, data, people, and procedures that produce quality information."],
    ["Four feasibility tests?", "Operational, schedule, technical, economic."],
    ["First SDLC phase?", "Planning."],
    ["Unit vs integration test?", "Unit tests one program. Integration tests an application with other applications."],
    ["Compiler vs interpreter?", "Compiler translates the whole program first. Interpreter converts one statement at a time."],
    ["Main OOP benefit?", "Reuse and modify existing objects."],
    ["What is SQL’s generation?", "A fourth-generation, nonprocedural language."],
    ["HTML vs JavaScript?", "HTML is markup. JavaScript is a scripting language."],
    ["Three control structures?", "Sequence, selection, repetition."],
    ["What is CASE?", "Computer-aided software engineering tools that support SDLC activities."]
  ],
  quiz: [
    {q:"The first stage of system development is ____.", choices:["implementation","analysis","planning","design"], a:2, why:"Planning comes first, when the steering committee reviews the request."},
    {q:"Which control structure chooses an action based on a condition?", choices:["sequence","selection","repetition","compile"], a:1, why:"Selection uses if-then-else or case."},
    {q:"Which is NOT a scripting language?", choices:["HTML","Rexx","Tcl","Perl"], a:0, why:"HTML is a markup language."},
    {q:"A major OOP benefit is the ability to ____.", choices:["write code that executes very fast only","reuse and modify existing objects","write code that uses very little memory only","write system software"], a:1, why:"Reuse is the headline OOP advantage on the final."},
    {q:"CASE tools support ____.", choices:["feasibility only","prototyping only","mockups only","one or more SDLC activities"], a:3, why:"CASE supports system development activities."}
  ]
}
];
