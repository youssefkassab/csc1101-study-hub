window.LECTURE_UNITS = [
{
  id: "ch1",
  group: "Foundations · Ch 1–3",
  priority: "Foundation",
  title: "Chapter 1 · Intro to Computers",
  subtitle: "Cycle, 5 components, categories, users, green computing",
  lessons: [{
    id: "ch1-core",
    title: "Basic Introduction to Computers",
    html: `
      <p class="kicker">Curriculum Chapter 1 · Official QB + Midterm + Final 2025</p>
      <h2>Basic Introduction to Computers</h2>
      <p><b>Computer literacy</b> (digital literacy) means having knowledge and understanding of computers and their uses <span class="etag qb">QB</span>.</p>
      <div class="remember"><b>Core Definition <span class="etag qb">QB</span></b> A <b>computer</b> is an electronic device, operating under the control of instructions stored in its own memory, that can accept data (input), process the data according to specified rules, produce results (output), and store the results for future use.</div>

      <h3>Data vs. Information &amp; Information Processing Cycle</h3>
      <table>
        <tr><th>Term</th><th>Exact Exam Meaning</th></tr>
        <tr><td><b>Data</b> <span class="etag qb">QB</span></td><td>A collection of <b>unprocessed</b> items: text, numbers, images, audio, and video.</td></tr>
        <tr><td><b>Information</b> <span class="etag qb">QB</span></td><td>Processed data that conveys meaning and is organized and useful to people.</td></tr>
        <tr><td><b>Information Processing Cycle</b> <span class="etag mid">Midterm</span></td><td>The 4 core operations: <b>Input → Process → Output → Storage</b>. Communications has become an essential part of the process.</td></tr>
      </table>
      <div class="trap"><b>Exam Trap.</b> A computer processes <b>data into information</b> — never information into data. Also, <b>Storage</b> is the 4th step of the Information Processing Cycle; don't mix it with the CPU's Machine Cycle (Fetch → Decode → Execute → Store).</div>

      <h3>The Five Components of a Computer <span class="etag qb">QB</span></h3>
      <table>
        <tr><th>Component</th><th>Job</th><th>Exam Examples</th></tr>
        <tr><td><b>Input device</b></td><td>Allows you to enter data and instructions into a computer</td><td>Keyboard, mouse, microphone, scanner, Web cam</td></tr>
        <tr><td><b>Output device</b></td><td>Conveys information to one or more people</td><td>Monitor, printer, speakers</td></tr>
        <tr><td><b>System unit</b></td><td>Case that contains the electronic components used to process data</td><td>Motherboard, processor (CPU), memory (RAM), power supply</td></tr>
        <tr><td><b>Storage device</b></td><td>Records (writes) and/or retrieves (reads) items to and from storage media for future use</td><td>Hard disk, SSD, USB flash drive, optical disc, memory card</td></tr>
        <tr><td><b>Communications device</b></td><td>Enables a computer to send and receive data, instructions, and information</td><td>Modem, network card, Wi-Fi adapter</td></tr>
      </table>
      <div class="trap"><b>Midterm Trap <span class="etag mid">Midterm 2026</span>.</b> <b>Memory (RAM)</b> stores instructions waiting to be executed — it is <b>NOT</b> a storage device. A <b>mouse</b> is an input device, not storage. A <b>monitor</b> is output, not input.</div>

      <h3>Hardware, Software, Users &amp; UI</h3>
      <ul>
        <li><b>Hardware</b>: The electric, electronic, and mechanical components of a computer <span class="etag qb">QB</span>.</li>
        <li><b>Software (Program)</b>: A series of instructions that tells the computer what tasks to perform and how to perform them <span class="etag qb">QB</span>.</li>
        <li><b>System software</b>: Controls or maintains the computer and its devices. Two types: <b>Operating System (OS)</b> and <b>Utility Programs</b> <span class="etag f25">Final 2025</span>.</li>
        <li><b>Application software</b>: Programs designed to make users more productive and/or assist with personal tasks <span class="etag mid">Midterm 2026</span>.</li>
        <li><b>Installing</b>: The process of setting up software to work with the computer, printer, and other hardware (<b>Install → Run → Use</b>) <span class="etag qb">QB</span>.</li>
        <li><b>User</b>: Anyone who communicates with a computer or utilizes the information it generates. <b>Programmer</b>: Someone who develops software or writes instructions directing the computer.</li>
        <li><b>GUI (Graphical User Interface)</b>: Lets you interact with text, graphics, and visual images such as <b>icons</b> (miniature images representing a program, instruction, or object).</li>
      </ul>

      <h3>Advantages, Disadvantages &amp; Green Computing</h3>
      <table>
        <tr><th>Advantages</th><th>Disadvantages</th></tr>
        <tr>
          <td><b>Speed</b>, <b>Reliability</b>, <b>Consistency</b>, <b>Storage</b>, <b>Communications</b></td>
          <td><b>Violation of Privacy</b>, <b>Public Safety</b>, <b>Impact on Labor Force</b>, <b>Health Risks</b>, <b>Impact on Environment</b></td>
        </tr>
      </table>
      <p><b>Green computing</b> involves reducing the electricity consumed and environmental waste generated when using a computer. <b>Strategies:</b> recycling, regulating manufacturing processes, extending the life of computers, and immediately donating or properly disposing of replaced computers <span class="etag qb">QB</span>.</p>

      <h3>Networks &amp; the Internet</h3>
      <ul>
        <li><b>Network</b>: A collection of computers and devices connected together, often wirelessly, via communications devices and transmission media. A connected computer is <b>online</b>.</li>
        <li><b>Internet</b>: A worldwide collection of networks that connects millions of businesses, government agencies, educational institutions, and individuals.</li>
        <li><b>Web</b>: Contains billions of documents called Web pages (text, graphics, audio, video).</li>
        <li><b>Social networking Web site</b> (online social network): Encourages members to share interests, ideas, stories, photos, music, and videos.</li>
        <li><b>Blog</b>: Informal Web site of time-stamped diary-style articles, usually newest first. <b>Podcast</b>: Recorded audio stored on a Web site that can be downloaded.</li>
        <li><b>Internet uses</b>: Communicate, research/access info, shop, bank &amp; invest, online trading, entertainment, share info, download videos, Web applications.</li>
      </ul>

      <h3>Categories of Computers <span class="etag qb">QB</span></h3>
      <table>
        <tr><th>Category</th><th>Key Exam Facts</th></tr>
        <tr><td><b>Personal computer (PC)</b></td><td>Performs all input, processing, output, and storage activities by itself. Popular architectures: PC and Apple. A <b>desktop</b> fits on or under a desk.</td></tr>
        <tr><td><b>Mobile computer</b></td><td>Personal computer you can carry from place to place: <b>notebook/laptop</b>, <b>netbook</b>, <b>Tablet PC</b> (letter-sized slate used with finger or digital pen).</td></tr>
        <tr><td><b>Mobile device</b></td><td>Small enough to hold in your hand: <b>smart phone</b> (Internet-enabled phone), <b>PDA</b> (calendar/address book/notepad, usually no phone), <b>e-book reader</b>, <b>handheld computer</b> (industry-specific, e.g., parcel delivery), <b>portable media player</b>, <b>digital camera</b>.</td></tr>
        <tr><td><b>Game console</b></td><td>Mobile computing device designed for single-player or multiplayer video games (handheld models integrate controls, screen, and speakers).</td></tr>
        <tr><td><b>Server</b></td><td>Controls access to hardware, software, and other resources on a network and provides a <b>centralized storage area</b>.</td></tr>
        <tr><td><b>Mainframe</b></td><td>Large, expensive, powerful computer that handles <b>hundreds or thousands of connected users simultaneously</b>.</td></tr>
        <tr><td><b>Supercomputer</b></td><td>The <b>fastest, most powerful, and most expensive</b> computer — processes more than <b>one quadrillion</b> instructions per second (aerospace, weather, complex math).</td></tr>
        <tr><td><b>Embedded computer</b></td><td><b>Special-purpose</b> computer that functions as a component in a larger product (consumer electronics, home automation, robotics, office machines, cars). <b>Car examples:</b> adaptive cruise control, airbags, tire pressure monitoring, drive-by-wire, telematics.</td></tr>
      </table>

      <h3>Types of Computer Users &amp; Applications in Society</h3>
      <table>
        <tr><th>User Type</th><th>Typical Profile &amp; Needs</th></tr>
        <tr><td><b>Home user</b></td><td>Personal finance, Web access, communications, entertainment.</td></tr>
        <tr><td><b>SOHO user</b></td><td>Small Office / Home Office: <b>fewer than 50 employees</b> or self-employed. Looks up info, sends email, makes phone calls; basic business + some industry-specific software.</td></tr>
        <tr><td><b>Mobile user</b></td><td>Works away from a main office or school; connects to networks, transfers info, plays games/media.</td></tr>
        <tr><td><b>Power user</b></td><td>Requires a <b>workstation</b> with multimedia &amp; industry-specific software (engineers, scientists, architects, graphic artists, desktop publishers — NOT sales reps).</td></tr>
        <tr><td><b>Enterprise user</b></td><td>Employee or customer in a large business (hundreds/thousands of employees); high-volume transactions, communications, blogs. <b>Telecommuting</b> = working away from the company's standard workplace via computer.</td></tr>
      </table>
      <ul>
        <li><b>Education <span class="etag f25">Final 2025</span></b>: <b>Students use software to assist with learning or to complete assignments.</b></li>
        <li><b>Finance</b>: Online banking and online investing (online trades usually have lower fees than brokers).</li>
        <li><b>Government</b>: File taxes, apply for permits/licenses, pay parking tickets, report crimes.</li>
        <li><b>Health care</b>: <b>Telemedicine</b> allows professionals in separate locations to hold live conferences on the computer.</li>
        <li><b>Manufacturing</b>: <b>CAM</b> (Computer-Aided Manufacturing) uses computers to assist with fabrication and assembly. (<b>CAD</b> = Computer-Aided Design.)</li>
        <li>Other society areas: <b>Science</b>, <b>Publishing</b>, <b>Travel</b>.</li>
      </ul>
    `
  }],
  cards: [
    ["Define computer literacy.", "Having knowledge and understanding of computers and their uses."],
    ["Define a computer.", "An electronic device operating under stored instructions in its memory that accepts data, processes it, produces output, and stores results for future use."],
    ["Data vs. Information?", "Data is unprocessed raw items. Information is processed, organized, meaningful, and useful data."],
    ["4 steps of the Information Processing Cycle?", "Input → Process → Output → Storage (with Communications as an essential modern addition)."],
    ["Name the 5 components of a computer.", "Input device, Output device, System unit, Storage device, Communications device."],
    ["Hardware vs. Software?", "Hardware = electric, electronic, and mechanical parts. Software (program) = series of instructions telling hardware what to do and how."],
    ["Two types of System Software?", "Operating systems and utility programs."],
    ["What is Green Computing?", "Reducing electricity consumption and environmental waste (recycle, regulate manufacturing, extend life, donate/dispose properly)."],
    ["Server vs. Mainframe vs. Supercomputer?", "Server = controls network resources & centralized storage. Mainframe = hundreds/thousands of simultaneous users. Supercomputer = fastest, most powerful (>1 quadrillion IPS)."],
    ["What is an Embedded Computer?", "A special-purpose computer functioning as a component in a larger product (cars, appliances, robotics)."],
    ["Who is a SOHO user?", "Small Office / Home Office user: fewer than 50 employees or self-employed."],
    ["Who is a Power User?", "Needs a workstation and industry-specific/multimedia software (engineers, scientists, architects, graphic artists)."],
    ["What is Telecommuting?", "Working away from a company's standard workplace and communicating with the office via computer."],
    ["What is CAM vs. Telemedicine?", "CAM = Computer-Aided Manufacturing (fabrication/assembly). Telemedicine = live medical conferences between separate locations."]
  ],
  essays: [
    {
      q: "What are the five components of a computer? Briefly state the role of each.",
      a: "1) Input device: enters data and instructions (keyboard, mouse). 2) Output device: conveys information to people (monitor, printer). 3) System unit: case holding electronic processing components (motherboard, CPU, RAM). 4) Storage device: holds data and information for future use (HDD, SSD, USB). 5) Communications device: sends and receives data over networks (modem, Wi-Fi adapter).",
      keywords: ["input", "output", "system unit", "storage", "communications"],
      tag: "Final Review"
    },
    {
      q: "Mention the advantages and disadvantages of using computers.",
      a: "Advantages: Speed, reliability, consistency, storage, communications. Disadvantages: Violation of privacy, public safety, impact on labor force, health risks, impact on environment.",
      keywords: ["speed", "reliability", "consistency", "privacy", "health risks", "environment"],
      tag: "Final Review"
    },
    {
      q: "What is green computing? Mention its main strategies.",
      a: "Green computing involves reducing the electricity consumed and environmental waste generated when using a computer. Strategies: recycling, regulating manufacturing processes, extending the life of computers, and immediately donating or properly disposing of replaced computers.",
      keywords: ["electricity", "environmental waste", "recycling", "extend life", "dispose"],
      tag: "Final Review"
    }
  ],
  quiz: []
},
{
  id: "ch2",
  group: "Foundations · Ch 1–3",
  priority: "Foundation",
  title: "Chapter 2 · Internet & Web",
  subtitle: "ARPANET, IP/Domain/URL, browsers, e-commerce, VoIP, FTP",
  lessons: [{
    id: "ch2-core",
    title: "Fundamentals of the World Wide Web and Internet",
    html: `
      <p class="kicker">Curriculum Chapter 2 · Official QB + Midterm + Final 2024 &amp; 2025</p>
      <h2>The Internet &amp; World Wide Web</h2>
      <p>The <b>Internet</b> is a worldwide collection of networks linking millions of businesses, agencies, institutions, and individuals. <b>No single person, company, or government owns or controls the Internet.</b> The <b>World Wide Web (WWW)</b> is one service on the Internet: a worldwide collection of electronic documents (Web pages) <span class="etag qb">QB</span>.</p>

      <h3>History of the Internet <span class="etag qb">QB</span></h3>
      <ul>
        <li><b>September 1969 — ARPANET</b> becomes functional. <b>Two goals:</b> (1) Allow scientists at different physical locations to share information and work together; (2) Function even if part of the network were disabled or destroyed by a disaster.</li>
        <li><b>1984:</b> More than 1,000 individual computers linked as hosts.</li>
        <li><b>1986:</b> NSFnet connects to ARPANET and becomes known as the Internet.</li>
        <li><b>1995:</b> NSFnet terminates its network on the Internet and resumes status as research network.</li>
        <li><b>1996:</b> Internet2 is founded. Today: 550+ million hosts.</li>
      </ul>

      <h3>Connecting to the Internet &amp; Access Providers</h3>
      <p><b>Broadband</b> = high-speed Internet connections (<b>Dial-up is NOT broadband</b> <span class="etag qb">QB</span>):</p>
      <div class="chips">
        <span class="chip">Cable</span><span class="chip">DSL</span><span class="chip">FTTP (Fiber to the Premises)</span><span class="chip">Fixed wireless</span><span class="chip">Wi-Fi</span><span class="chip">Cellular radio</span><span class="chip">Satellite</span>
      </div>
      <table>
        <tr><th>Provider</th><th>Role</th></tr>
        <tr><td><b>Access provider</b></td><td>Business that provides individuals and organizations access to the Internet free or for a fee.</td></tr>
        <tr><td><b>ISP</b> (Internet Service Provider)</td><td><b>Regional ISP</b> covers a specific geographic area; <b>National ISP</b> covers cities and towns nationwide.</td></tr>
        <tr><td><b>OSP</b> (Online Service Provider)</td><td>Provides Internet access plus members-only features (e.g., AOL, MSN).</td></tr>
        <tr><td><b>WISP</b> (Wireless ISP)</td><td>Provides wireless Internet access to computers and mobile devices (may require a wireless modem).</td></tr>
      </table>

      <h3>Addresses on the Internet <span class="etag f25">Final 2025</span> <span class="etag qb">QB</span></h3>
      <table>
        <tr><th>Term</th><th>Exact Exam Definition</th></tr>
        <tr><td><b>IP address</b> <span class="etag f25">Final 2025</span></td><td>A <b>number</b> that uniquely identifies each computer or device connected to the Internet (4 groups of numbers separated by <b>periods</b>, not commas).</td></tr>
        <tr><td><b>Domain name</b></td><td>The <b>text version</b> of an IP address. Ends with a <b>TLD (Top-Level Domain)</b> identifying the organization type (e.g., <code>.com</code>, <code>.edu</code>, <code>.gov</code>, <code>.org</code>).</td></tr>
        <tr><td><b>URL</b> (Uniform Resource Locator)</td><td>The <b>unique address of a Web page</b> (protocol + domain name + path + page name).</td></tr>
        <tr><td><b>HTTP</b></td><td><b>Hypertext Transfer Protocol</b> — rules that define how pages transfer on the Internet.</td></tr>
      </table>

      <h3>Web Terms &amp; Midterm Comparison <span class="etag mid">Midterm 2026</span> <span class="etag f25">Final 2025</span></h3>
      <table>
        <tr><th>Term</th><th>Exact Definition</th></tr>
        <tr><td><b>Web server</b> <span class="etag mid">Midterm 2026</span></td><td>A <b>computer</b> that delivers requested Web pages to your computer.</td></tr>
        <tr><td><b>Web site</b> <span class="etag mid">Midterm 2026</span></td><td>A <b>collection of related Web pages</b> and associated items stored on a Web server.</td></tr>
        <tr><td><b>Web application</b> <span class="etag mid">Midterm 2026</span> <span class="etag f25">Final 2025</span></td><td>A <b>Web site</b> that allows users to access and interact with <b>software</b> from any computer or device connected to the Internet.</td></tr>
        <tr><td><b>Web 2.0</b></td><td>Web sites that provide a means for users to share personal info, modify site content, and/or have software built into the site.</td></tr>
        <tr><td><b>Web browser</b></td><td>Application software that lets users access and view Web pages (Chrome, Firefox, Safari, Opera, Internet Explorer).</td></tr>
        <tr><td><b>Home page</b></td><td>The first page that a Web site displays.</td></tr>
        <tr><td><b>Link (Hyperlink)</b> <span class="etag mid">Midterm 2026</span></td><td>A built-in connection to another Web page or part of a Web page. <b>Surfing the Web</b> = following links.</td></tr>
        <tr><td><b>Tabbed browsing</b></td><td>Viewing multiple Web pages in a single browser window.</td></tr>
        <tr><td><b>Downloading vs. Uploading</b></td><td><b>Downloading</b> = receiving information. <b>Uploading</b> = sending information.</td></tr>
      </table>

      <h3>Searching &amp; Types of Web Sites</h3>
      <ul>
        <li><b>Search engine</b>: Finds information related to a specific topic (images, videos, audio, news, maps, people, businesses, blogs).</li>
        <li><b>Subject directory</b>: Classifies Web pages in an organized set of categories and subcategories.</li>
        <li><b>13 Types of Web Sites</b>: Portal (variety of Internet services from one location), News, Informational, Business/Marketing, Blog, <b>Wiki</b> (collaborative site users can add/modify/delete content — e.g., Wikipedia), Online Social Network, Educational, Entertainment, Advocacy, Web Application, Content Aggregator, Personal.</li>
        <li><b>Evaluating Web Content</b>: <b>No one oversees the content of Web pages</b>, so evaluate accuracy, authority, objectivity, currency, and coverage before trusting a site.</li>
      </ul>

      <h3>Multimedia on the Web &amp; Web Publishing</h3>
      <ul>
        <li><b>Multimedia</b>: Any application combining text with graphics, animation, audio, video, and/or virtual reality.</li>
        <li><b>Graphic</b>: Digital representation of nontext information (<b>BMP, GIF, JPEG, PNG, TIFF</b>). A <b>thumbnail</b> is a small version of a larger graphic.</li>
        <li><b>Animation</b>: Appearance of motion created by displaying a series of still images in sequence.</li>
        <li><b>Audio &amp; Video</b>: Compressed to reduce file size (e.g., MP3 shrinks audio to ~1/10th; MPEG-4 for video).</li>
        <li><b>Streaming</b> <span class="etag f24">Final 2024</span>: Transferring data in a continuous and even flow, allowing users to <b>access and use a file while it is transmitting</b>.</li>
        <li><b>Virtual Reality (VR)</b>: Uses computers to simulate a real or imagined 3-D environment.</li>
        <li><b>Plug-in</b>: A program that extends the capability of a Web browser.</li>
        <li><b>Web Publishing (5 steps in order)</b>: <b>1. Plan → 2. Analyze &amp; Design → 3. Create → 4. Deploy → 5. Maintain</b>.</li>
      </ul>

      <h3>E-Commerce &amp; Other Internet Services</h3>
      <table>
        <tr><th>Service / Type</th><th>Key Exam Meaning</th></tr>
        <tr><td><b>B2C</b> (Business-to-Consumer)</td><td>Sale of goods and services to the general public (electronic storefront + shopping cart).</td></tr>
        <tr><td><b>C2C</b> (Consumer-to-Consumer)</td><td>One consumer sells directly to another (e.g., online auctions).</td></tr>
        <tr><td><b>B2B</b> (Business-to-Business)</td><td>Sale of goods and services among businesses. <b>Most e-commerce by volume is B2B</b> <span class="etag qb">QB</span>.</td></tr>
        <tr><td><b>E-mail</b></td><td>Transmission of messages and files via a computer network (user name + @ + domain name).</td></tr>
        <tr><td><b>Mailing list</b></td><td>Group of e-mail names and addresses given a single name (<b>subscribe</b> to join, <b>unsubscribe</b> to leave).</td></tr>
        <tr><td><b>Instant Messaging (IM)</b></td><td>Real-time Internet communications service (notifies when contacts are online).</td></tr>
        <tr><td><b>Chat / Chat room</b></td><td><b>Real-time</b> typed conversation on a server (both people are online at the same time).</td></tr>
        <tr><td><b>VoIP</b> <span class="etag f24">Final 2024</span></td><td><b>Voice over IP</b> (Internet telephony) — enables users to <b>speak to other users over the Internet</b>.</td></tr>
        <tr><td><b>FTP</b></td><td><b>File Transfer Protocol</b> — Internet standard that permits file <b>uploading and downloading</b>.</td></tr>
        <tr><td><b>Newsgroup vs. Message board</b></td><td>Newsgroup = online area for written discussions (needs a newsreader). <b>Message board</b> = Web-based discussion group (easier, runs in browser).</td></tr>
      </table>
      <p><b>Netiquette</b>: The code of acceptable Internet behavior. Avoid <b>flames</b> (abusive/insulting messages), avoid typing in ALL CAPS (shouting), keep messages brief, and be polite.</p>
    `
  }],
  cards: [
    ["Internet vs. World Wide Web?", "Internet = worldwide collection of networks. Web = worldwide collection of electronic documents (Web pages) on the Internet."],
    ["What were ARPANET's two goals (1969)?", "1) Let scientists at different locations share info; 2) Keep functioning even if part of the network is disabled/destroyed."],
    ["Is dial-up broadband?", "No. Broadband is high-speed (Cable, DSL, FTTP, Wi-Fi, Fixed Wireless, Cellular, Satellite)."],
    ["ISP vs. OSP vs. WISP?", "ISP = regional/national access. OSP = includes members-only features. WISP = wireless Internet access."],
    ["IP address vs. Domain name vs. URL?", "IP = unique number for a device. Domain name = text version of IP (ends with TLD). URL = unique address of a Web page."],
    ["Compare Web server, Web site, and Web application.", "Web server = computer delivering pages. Web site = collection of related pages. Web application = site letting you use software via Internet."],
    ["What is a link (hyperlink)?", "A built-in connection to another Web page or part of a Web page."],
    ["Search engine vs. Subject directory?", "Search engine finds info on a specific topic. Subject directory classifies Web pages into categories."],
    ["What is a Wiki?", "A collaborative Web site that allows users to create, add to, modify, or delete content via a browser."],
    ["What is Streaming?", "Transferring data in a continuous flow so users can access and use a file while it is transmitting."],
    ["5 steps of Web Publishing?", "1. Plan → 2. Analyze & design → 3. Create → 4. Deploy → 5. Maintain."],
    ["B2C vs. C2C vs. B2B?", "B2C = business to consumer. C2C = consumer to consumer (auctions). B2B = business to business (largest by volume)."],
    ["What is VoIP vs. FTP?", "VoIP = speaking over the Internet (Internet telephony). FTP = uploading and downloading files."],
    ["What is Netiquette & what are flames?", "Netiquette = code of acceptable Internet behavior. Flames = abusive or insulting online messages."]
  ],
  essays: [
    {
      q: "Compare between Web server, Web site, and Web application.",
      a: "Web server: a computer that delivers requested Web pages to your computer. Web site: a collection of related Web pages and associated items. Web application: a Web site that allows users to access and interact with software from any computer or device connected to the Internet.",
      keywords: ["computer delivers pages", "collection of related Web pages", "interact with software"],
      tag: "Midterm 2026"
    },
    {
      q: "What is the difference between a search engine and a subject directory?",
      a: "A search engine finds information related to a specific topic (Web pages, images, videos, maps, news). A subject directory classifies Web pages into an organized set of categories and subcategories.",
      keywords: ["specific topic", "classifies", "categories"],
      tag: "Final Review"
    },
    {
      q: "Differentiate between IP address and domain name.",
      a: "An IP address is a number that uniquely identifies each computer or device connected to the Internet (4 groups of numbers separated by periods). A domain name is the text version of an IP address, ending with a top-level domain (TLD) such as .com or .edu.",
      keywords: ["number", "uniquely identifies", "text version", "TLD"],
      tag: "Final Review"
    },
    {
      q: "What were the two main goals of ARPANET? And mention the three types of e-commerce.",
      a: "ARPANET (1969) goals: (1) allow scientists at different physical locations to share information, and (2) function even if part of the network were disabled or destroyed. E-commerce types: B2C (business-to-consumer), C2C (consumer-to-consumer), and B2B (business-to-business).",
      keywords: ["1969", "scientists", "destroyed", "B2C", "C2C", "B2B"],
      tag: "Final Review"
    }
  ],
  quiz: []
},
{
  id: "ch3",
  group: "Foundations · Ch 1–3",
  priority: "Foundation",
  title: "Chapter 3 · Application Software",
  subtitle: "7 forms, business apps, media, Web apps, learning tools",
  lessons: [{
    id: "ch3-core",
    title: "Software for Systems & Application Software",
    html: `
      <p class="kicker">Curriculum Chapter 3 · Official QB + Midterm + Final 2025</p>
      <h2>Application Software</h2>
      <p><b>Application software</b> consists of programs designed to make users more productive and/or assist with personal tasks <span class="etag mid">Midterm 2026</span>. It falls into <b>4 main categories</b>: (1) Business, (2) Graphics &amp; Multimedia, (3) Home / Personal / Educational, and (4) Communications.</p>
      <div class="remember"><b>System Software Interface <span class="etag f25">Final 2025</span>.</b> <b>System software</b> serves as the <b>interface between the user, the application software, and the computer's hardware</b>. Two types: Operating Systems and Utility Programs. At startup, the OS loads from the <b>hard disk into memory</b> and remains in memory while the computer runs.</div>

      <h3>The 7 Forms of Available Software <span class="etag qb">QB Essay</span> <span class="etag f25">Final 2025</span></h3>
      <table>
        <tr><th>Form</th><th>Exact Definition &amp; Key Distinction</th></tr>
        <tr><td><b>Packaged software</b></td><td>Mass-produced, copyrighted retail software that meets the needs of a wide variety of users (e.g., Microsoft Office, Adobe).</td></tr>
        <tr><td><b>Custom software</b></td><td>Performs functions specific to a business or industry; tailor-made by programmers when packaged software is not enough.</td></tr>
        <tr><td><b>Web application</b> <span class="etag f25">Final 2025</span></td><td>A Web site that allows users to access and interact with software from any computer or device connected to the Internet (e.g., Google Docs, webmail).</td></tr>
        <tr><td><b>Open source software</b></td><td>Provided for use, modification, and redistribution with no copyright restrictions on changing internal instructions; usually free to download.</td></tr>
        <tr><td><b>Shareware</b></td><td>Copyrighted software distributed at no cost for a <b>trial period</b>; you pay to keep using it after the trial.</td></tr>
        <tr><td><b>Freeware</b></td><td><b>Copyrighted</b> software provided at <b>no cost</b> (the developer retains copyright).</td></tr>
        <tr><td><b>Public-domain software</b></td><td>Donated for public use with <b>NO copyright restrictions</b> — anyone can copy or distribute it freely.</td></tr>
      </table>
      <div class="trap"><b>Classic Swap Trap.</b> <b>Freeware</b> = free + copyrighted. <b>Public-domain</b> = free + NO copyright. <b>Shareware</b> = free ONLY for a trial period.</div>

      <h3>Business Software <span class="etag f25">Final 2025</span> <span class="etag qb">QB</span></h3>
      <p><b>Business software</b> is application software that assists people while performing business activities (such as project management and documentation) <span class="etag f25">Final 2025</span>.</p>
      <table>
        <tr><th>Software Type</th><th>Job &amp; Exam Keywords</th></tr>
        <tr><td><b>Word processing</b></td><td>Create and manipulate mostly text documents. <b>Create</b> = enter text/images. <b>Edit</b> = change existing content (insert, delete, cut, copy, paste). <b>Format</b> = change appearance (font, size). <b>Clip art</b> = collection of drawings/photos.</td></tr>
        <tr><td><b>Spreadsheet</b></td><td>Organize data in <b>rows and columns</b> and perform calculations. Rows &amp; columns collectively = <b>worksheet</b> (saved in a <b>workbook</b>). <b>Charting</b> depicts data graphically (e.g., pie chart shows parts of a whole).</td></tr>
        <tr><td><b>Database software</b></td><td>Create, access, and manage a database. A <b>query</b> requests specific data. Row = <b>record</b>; Column = <b>field</b>.</td></tr>
        <tr><td><b>Presentation</b></td><td>Create visual aids for presentations to communicate ideas to a group (includes clip gallery).</td></tr>
        <tr><td><b>Note taking</b></td><td>Enter typed text, handwritten comments, drawings, or sketches anywhere on a page.</td></tr>
        <tr><td><b>Software suite</b></td><td>Collection of individual programs available together as a unit (lower cost, consistent interface).</td></tr>
        <tr><td><b>PIM</b> (Personal Info Manager)</td><td>Includes appointment calendar, address book, and notepad.</td></tr>
        <tr><td><b>Project management</b></td><td>Plan, schedule, track, and analyze events, resources, and costs of a project.</td></tr>
        <tr><td><b>Accounting</b></td><td>Record and report financial transactions.</td></tr>
        <tr><td><b>Document management</b></td><td>Share, distribute, and search documents in a format any user can view (e.g., PDF).</td></tr>
        <tr><td><b>Enterprise computing</b></td><td>Specialized software for HR, accounting, engineering, manufacturing, marketing, sales, distribution, customer service, and IT.</td></tr>
      </table>

      <h3>Graphics &amp; Multimedia, Home/Personal, and Communications</h3>
      <ul>
        <li><b>Graphics &amp; Multimedia</b>: <b>CAD</b> (Computer-Aided Design — engineers/architects), <b>Desktop Publishing (DTP)</b>, Paint/Image editing (pen, brush, eyedropper, paint bucket), Professional Photo editing (remove red-eye, retouch), Video &amp; Audio editing, Multimedia authoring, Web page authoring.</li>
        <li><b>Home, Personal &amp; Educational</b>: Personal finance, legal, tax preparation, personal DTP, personal paint/photo editing, clip art/image gallery, home design/landscaping, travel &amp; mapping, reference, educational, entertainment.</li>
        <li><b>Communications</b>: Web browser, e-mail, instant messaging, chat room, text/picture/video messaging, RSS aggregator, blogging, newsgroup/message board, FTP, VoIP, video conferencing.</li>
      </ul>

      <h3>Learning Tools for Application Software</h3>
      <ul>
        <li><b>Online Help</b>: Electronic equivalent of a user manual.</li>
        <li><b>Web-based training (WBT)</b>: Type of CBT (Computer-Based Training) that uses Internet technology.</li>
        <li><b>Distance learning (DL)</b>: Delivery of education at one location while the learning takes place at other locations.</li>
      </ul>
    `
  }],
  cards: [
    ["Define application software.", "Programs designed to make users more productive and/or assist with personal tasks."],
    ["What is the role of system software?", "Serves as the interface between the user, the application software, and the computer's hardware."],
    ["Name the 4 categories of application software.", "Business; Graphics & Multimedia; Home/Personal/Educational; Communications."],
    ["Shareware vs. Freeware vs. Public-domain?", "Shareware = free trial then pay. Freeware = free + copyrighted. Public-domain = free + NO copyright restrictions."],
    ["Packaged vs. Custom vs. Open Source?", "Packaged = mass-produced retail. Custom = built for a specific business. Open source = free to use, modify, and redistribute source code."],
    ["Create vs. Edit vs. Format in word processing?", "Create = enter content. Edit = change existing content (cut/copy/paste/delete). Format = change appearance (font, size)."],
    ["What is a worksheet?", "The rows and columns collectively in spreadsheet software."],
    ["What is a software suite?", "A collection of individual programs available together as a unit."],
    ["What does a PIM include?", "Appointment calendar, address book, and notepad."],
    ["What is CAD software used for?", "Computer-Aided Design — creating engineering, architectural, and scientific designs."],
    ["What is Online Help?", "The electronic equivalent of a user manual."],
    ["What is Distance Learning (DL)?", "Delivery of education at one location while learning takes place at other locations."]
  ],
  essays: [
    {
      q: "Define the seven categories (forms) of software: packaged, custom, Web application, open source, shareware, freeware, and public-domain.",
      a: "Packaged: mass-produced copyrighted retail software (e.g., MS Office). Custom: tailor-made for a specific business/industry. Web application: Web site allowing users to interact with software from any Internet-connected device. Open source: provided for use, modification, and redistribution without copyright restrictions on code. Shareware: copyrighted software free for a trial period. Freeware: copyrighted software provided at no cost. Public-domain: donated for public use with no copyright restrictions.",
      keywords: ["packaged", "custom", "Web application", "open source", "shareware", "freeware", "public-domain"],
      tag: "Official QB Essay"
    },
    {
      q: "Distinguish between system software and application software, and mention the four categories of application software.",
      a: "System software controls or maintains the computer and acts as the interface between the user, application software, and hardware (OS and utility programs). Application software helps users be more productive or complete personal tasks. Four categories: Business, Graphics & Multimedia, Home/Personal/Educational, and Communications.",
      keywords: ["interface", "OS", "utility", "productive", "business", "graphics", "home", "communications"],
      tag: "Final Review"
    }
  ],
  quiz: []
},
{
  id: "ch4",
  group: "Core Hardware · Ch 4–6",
  priority: "Core Exam",
  title: "Chapter 4 · System Unit",
  subtitle: "CPU, Machine Cycle, Binary/ASCII, RAM/ROM/Cache, Ports",
  lessons: [{
    id: "ch4-core",
    title: "System Unit Components",
    html: `
      <p class="kicker">Curriculum Chapter 4 · Official QB + Midterm + Final 2024 &amp; 2025</p>
      <h2>System Unit Components</h2>
      <p>The <b>system unit</b> is the case that contains electronic components used to process data (inside a desktop: drive bays, power supply, sound card, video card, processor, memory). The <b>motherboard</b> (system board) is the <b>main circuit board of the system unit</b> <span class="etag f25">Final 2025</span>. A <b>computer chip</b> is a small piece of semiconductor (silicon) containing integrated circuits.</p>

      <h3>Processor (CPU) &amp; Machine Cycle <span class="etag mid">Midterm 2026</span> <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span></h3>
      <ul>
        <li><b>Processor (CPU)</b>: Interprets and carries out the basic instructions that operate a computer (microprocessor on PCs).</li>
        <li><b>Control Unit (CU)</b>: Directs and coordinates most of the operations in the computer.</li>
        <li><b>Arithmetic Logic Unit (ALU)</b> <span class="etag mid">Midterm</span> <span class="etag f24">Final 2024</span>: Performs <b>arithmetic, comparison, and other (logical) operations</b>.</li>
        <li><b>Multi-core processor</b>: Single chip with 2+ separate cores (Dual-core = 2, Quad-core = 4). Gains speed via parallel work, not because each individual core runs faster than a single-core chip.</li>
        <li><b>System clock</b>: Controls the timing of all computer operations. Pace (clock speed) is measured in <b>gigahertz (GHz)</b> — billions of ticks per second.</li>
      </ul>
      <div class="remember"><b>Machine Cycle (4 Steps in Exact Order) <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span></b>
        <ol>
          <li><b>Fetch</b>: Obtaining a program instruction or data item from memory.</li>
          <li><b>Decode</b>: <b>Translating</b> the instruction into signals the computer can execute.</li>
          <li><b>Execute</b>: Carrying out the commands (e.g., ALU performs arithmetic/comparison).</li>
          <li><b>Store</b>: Writing the result to memory (not necessarily permanent storage).</li>
        </ol>
      </div>
      <div class="trap"><b>#1 Exam Trap (Came in BOTH Final 2024 &amp; Final 2025!).</b> "Fetching is the process of translating an instruction into signals..." → <b>FALSE!</b> <b>Decoding</b> translates; <b>Fetching</b> obtains the instruction from memory. Also: CU does NOT do arithmetic — the <b>ALU</b> does!</div>

      <h3>Data Representation: Bits, Bytes &amp; ASCII <span class="etag mid">Midterm 2026</span></h3>
      <ul>
        <li>Most computers are <b>digital</b> (two states: on/off). The <b>binary system</b> uses two unique digits: <b>0 and 1</b> (absence or presence of an electrical charge) <span class="etag mid">Midterm 2026</span>.</li>
        <li><b>Bit</b> (binary digit): Smallest unit of data (0 or 1). <b>Byte</b> = <b>8 bits</b>; represents a single character.</li>
        <li><b>Midterm Math <span class="etag mid">Midterm 2026</span></b>: <b>4 bytes = 4 × 8 = 32 bits</b>.</li>
        <li><b>ASCII</b> (American Standard Code for Information Interchange): The most widely used coding scheme to represent data on PCs/servers (e.g., keyboard press → electronic <b>scan code</b> → binary/ASCII).</li>
      </ul>
      <table>
        <tr><th>Unit</th><th>Approximate Size</th></tr>
        <tr><td><b>Kilobyte (KB)</b></td><td>1,024 bytes (~1 thousand bytes)</td></tr>
        <tr><td><b>Megabyte (MB)</b></td><td>~1 million bytes</td></tr>
        <tr><td><b>Gigabyte (GB)</b></td><td>~1 billion bytes</td></tr>
        <tr><td><b>Terabyte (TB)</b></td><td>~1 trillion bytes</td></tr>
      </table>

      <h3>Memory: Volatile vs. Nonvolatile &amp; RAM Types <span class="etag qb">QB Essay</span> <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span></h3>
      <p><b>Memory</b> stores instructions waiting to be executed, data needed by those instructions, and results of processing. Each byte sits at a unique <b>address</b>. Memory holds 3 categories: (1) OS &amp; system software, (2) application programs, (3) data &amp; information being processed.</p>
      <ul>
        <li><b>Volatile memory</b> <span class="etag mid">Midterm</span> <span class="etag f24">Final 2024</span>: <b>Loses</b> its contents when power is turned off (e.g., <b>RAM</b>).</li>
        <li><b>Nonvolatile memory</b>: <b>Does NOT lose</b> contents when power is removed (e.g., <b>ROM</b>, <b>Flash memory</b>, <b>CMOS</b>).</li>
        <li><b>RAM</b> <span class="etag f25">Final 2025</span>: Can hold <b>multiple programs simultaneously</b>, provided there is enough RAM. Program transfer: start PC → OS loads from hard disk into RAM → open app → loads into RAM → quit app → removed from RAM.</li>
        <li><b>Memory modules</b>: Small circuit boards holding RAM chips, inserted into <b>memory slots</b> on the motherboard.</li>
        <li><b>Recommended Min RAM</b>: Home 2 GB, Mobile 2 GB, SOHO 4 GB, Enterprise 4 GB, Power 8 GB.</li>
        <li><b>Memory Cache</b> <span class="etag mid">Midterm</span> <span class="etag f24">Final 2024</span>: Speeds processing times by storing <b>frequently used instructions and data</b>.</li>
        <li><b>ROM</b> <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span>: Memory chips storing <b>permanent</b> data and instructions. ROM chips containing permanently written data/instructions are called <b>firmware</b>.</li>
        <li><b>Flash memory</b>: Nonvolatile memory that can be erased electronically and rewritten.</li>
        <li><b>CMOS</b>: High speed, consumes little power (stores startup/BIOS configuration settings).</li>
        <li><b>Access time</b> <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span>: Amount of time the processor takes to read from memory, measured in <b>nanoseconds (ns)</b>. <b>Memory access time is MUCH FASTER than storage devices!</b></li>
      </ul>

      <h4>Comparison of SRAM, DRAM, and MRAM <span class="etag qb">Official QB Essay</span></h4>
      <table>
        <tr><th>Feature</th><th>SRAM (Static RAM)</th><th>DRAM (Dynamic RAM)</th><th>MRAM (Magnetoresistive RAM)</th></tr>
        <tr><td><b>Data Storage</b></td><td>Transistors</td><td>Capacitors &amp; transistors (must be re-energized)</td><td>Magnetic states</td></tr>
        <tr><td><b>Speed</b></td><td>Very fast</td><td>Slower than SRAM</td><td>Fast (depends on technology)</td></tr>
        <tr><td><b>Cost</b></td><td>Expensive</td><td>Low cost</td><td>Generally expensive</td></tr>
        <tr><td><b>Volatility</b></td><td>Volatile</td><td>Volatile</td><td><b>Non-volatile</b></td></tr>
        <tr><td><b>Uses / Location</b></td><td>CPU Cache (inside/near CPU)</td><td>Main Memory (RAM modules)</td><td>Embedded, aerospace, industrial, automotive</td></tr>
      </table>

      <h3>Expansion, Ports, Buses, Bays &amp; Cleaning</h3>
      <ul>
        <li><b>Expansion slot</b>: Socket on the motherboard that can hold an <b>adapter card</b> (video/graphics card, sound card, network card).</li>
        <li><b>Removable flash memory</b>: Memory cards, USB flash drives, PC Cards / ExpressCard modules.</li>
        <li><b>Port (jack)</b>: Point at which a peripheral attaches to or communicates with a system unit. <b>Connector</b>: Joins a cable to a port.</li>
        <li><b>USB port</b>: Connects up to <b>127 different peripherals</b> together with a single connector (via a USB hub).</li>
        <li><b>Special ports <span class="etag qb">QB</span></b>: <b>FireWire</b>, <b>Bluetooth</b> (radio waves — e.g., wireless headset; NOTE: <b>Serial</b> technology is wired, NOT radio waves <span class="etag f24">Final 2024</span>), <b>SCSI</b>, <b>eSATA</b>, <b>IrDA</b> (infrared), <b>MIDI</b> (electronic music synthesizer).</li>
        <li><b>Port replicator</b>: External device providing connections to peripherals. <b>Docking station</b>: External device attaching to a mobile computer to give desktop-like connections/power.</li>
        <li><b>Bus</b>: Allows devices inside and attached to the system unit to communicate (<b>Data bus</b> transfers data; <b>Address bus</b> transfers addresses). Types: <b>System bus</b>, <b>Backside bus</b>, <b>Expansion bus</b> (processor ↔ peripherals).</li>
        <li><b>Bay</b>: Opening inside the system unit to install additional equipment (e.g., <b>drive bay</b> for disk drives).</li>
        <li><b>Power supply</b>: Converts wall outlet <b>AC power into DC power</b>. External peripherals use an <b>AC adapter</b>.</li>
        <li><b>Cleaning</b>: Clean once or twice a year — <b>first turn off, unplug the computer, and unplug all cables</b>. Use compressed air for dust, antistatic wipe for the case, soft cloth + cleaner for the screen.</li>
      </ul>
    `
  }],
  cards: [
    ["What is the motherboard?", "The main circuit board of the system unit; its computer chips contain integrated circuits."],
    ["Control Unit vs. ALU?", "Control Unit directs and coordinates operations. ALU performs arithmetic, comparison, and logical operations."],
    ["4 steps of the Machine Cycle (in order)?", "1. Fetch (obtain from memory) → 2. Decode (translate into signals) → 3. Execute (carry out) → 4. Store (write result to memory)."],
    ["Clock speed unit & memory access time unit?", "Clock speed = Gigahertz (GHz). Memory access time = Nanoseconds (ns)."],
    ["4 bytes equals how many bits?", "32 bits (1 byte = 8 bits)."],
    ["What is ASCII?", "American Standard Code for Information Interchange — the most widely used coding scheme to represent characters."],
    ["Volatile vs. Nonvolatile memory?", "Volatile loses contents when power is off (RAM). Nonvolatile keeps contents without power (ROM, Flash, CMOS)."],
    ["SRAM vs. DRAM vs. MRAM?", "SRAM = fast, expensive, volatile, used in cache. DRAM = cheaper, volatile, main RAM. MRAM = magnetic states, NON-VOLATILE."],
    ["What is Memory Cache?", "Fast memory storing frequently used instructions and data to speed up processing."],
    ["What is Firmware?", "ROM chips containing permanently written data, instructions, or information."],
    ["Memory access time vs. Storage access time?", "Memory access time is MUCH FASTER than storage devices (nanoseconds vs. milliseconds)."],
    ["Port vs. Connector?", "Port = point where a peripheral attaches to the system unit. Connector = joins a cable to a port."],
    ["USB capacity & Bluetooth vs. MIDI?", "USB connects up to 127 peripherals. Bluetooth uses radio waves (wireless headsets). MIDI connects music synthesizers."],
    ["What does the Power Supply convert?", "Converts wall outlet AC power into DC power."]
  ],
  essays: [
    {
      q: "What are the three basic types of RAM? Compare SRAM, DRAM, and MRAM.",
      a: "DRAM (Dynamic RAM): uses capacitors & transistors, low cost, volatile, slower than SRAM, used as main RAM. SRAM (Static RAM): uses transistors, very fast, expensive, volatile, used as CPU cache. MRAM (Magnetoresistive RAM): stores data using magnetic states, fast, expensive, NON-VOLATILE, used in embedded/aerospace/industrial systems.",
      keywords: ["DRAM", "SRAM", "MRAM", "capacitors", "transistors", "magnetic", "volatile", "non-volatile", "cache"],
      tag: "Official QB Essay"
    },
    {
      q: "Explain the main stages of the machine cycle with a practical example.",
      a: "1) Fetch: get the instruction/data from memory (e.g., input 1+2). 2) Decode: Control Unit translates the instruction into binary/signals the computer can execute. 3) Execute: ALU carries out the operation (calculates 1+2 = 3). 4) Store: writes the result (3) back to memory (and displays/saves it).",
      keywords: ["Fetch", "Decode", "Execute", "Store", "Control Unit", "ALU"],
      tag: "Midterm 2026"
    },
    {
      q: "Compare volatile and nonvolatile memory, and explain the role of cache memory.",
      a: "Volatile memory (e.g., RAM) loses its contents when power is turned off. Nonvolatile memory (e.g., ROM, flash memory, CMOS) retains its contents without power. Cache memory speeds processing times by storing frequently used instructions and data.",
      keywords: ["volatile", "RAM", "nonvolatile", "ROM", "flash", "CMOS", "cache", "frequently used"],
      tag: "Final Review"
    },
    {
      q: "Differentiate between Control Unit (CU) and ALU, and between a port and a connector.",
      a: "CU directs and coordinates most computer operations; ALU performs arithmetic, comparison, and logical operations. A port (jack) is the point where a peripheral attaches to the system unit; a connector joins a cable to a port.",
      keywords: ["directs", "arithmetic", "comparison", "port", "connector"],
      tag: "Final Review"
    }
  ],
  quiz: []
},
{
  id: "ch5",
  group: "Core Hardware · Ch 4–6",
  priority: "Core Exam",
  title: "Chapter 5 · Input & Output",
  subtitle: "Part 1 Input (OCR/OMR/MICR/RFID) & Part 2 Output (LCD/Printers)",
  lessons: [{
    id: "ch5-core",
    title: "Understanding Input (Part 1) & Output (Part 2)",
    html: `
      <p class="kicker">Curriculum Chapter 5 (Parts 1 &amp; 2) · Midterm + Final 2024 &amp; 2025 + Mock</p>
      <h2>Part 1 · Understanding Input</h2>
      <p><b>Input</b> is any data and instructions entered into the memory of a computer. An <b>input device</b> is any hardware component that allows users to enter data and instructions.</p>

      <h3>Keyboards &amp; Pointing Devices</h3>
      <ul>
        <li><b>Keyboard</b>: Desktop keyboards usually have <b>101–105 keys</b> (typing area, numeric keypad, function keys, CTRL, ALT, arrow keys, WINDOWS, APPLICATION, and <b>toggle keys</b> like NUM LOCK).</li>
        <li><b>Ergonomic keyboard</b>: Designed to reduce wrist and hand injuries. <b>Ergonomics</b> incorporates comfort, efficiency, and safety into workplace design. Mobile keyboards are smaller and often use <b>predictive text input</b>.</li>
        <li><b>Pointing device</b>: Controls a <b>pointer</b> (small on-screen symbol).
          <ul>
            <li><b>Mouse</b>: Most widely used desktop pointing device; fits under palm; can be <b>wired OR wireless</b> <span class="etag qb">Mock</span>.</li>
            <li><b>Trackball</b>: Stationary pointing device with a ball on its top or side.</li>
            <li><b>Touchpad</b>: Small, flat, rectangular pad sensitive to pressure and motion.</li>
            <li><b>Pointing stick</b>: Pressure-sensitive device shaped like a pencil eraser between keyboard keys.</li>
          </ul>
        </li>
        <li><b>Touch screen</b>: Touch-sensitive display (e.g., Microsoft Surface). <b>Touch-sensitive pad</b>: Used on media players.</li>
        <li><b>Pen input</b>: Touching a flat surface with a <b>stylus</b> or <b>digital pen</b> to write, draw, or make selections.</li>
      </ul>
      <div class="trap"><b>Final 2025 Trap <span class="etag f25">Final 2025</span>!</b> A <b>graphics tablet</b> (digitizer) is the flat, rectangular, electronic, plastic board used by architects, mapmakers, designers, and artists — <b>NOT a stylus</b>! (Final 2025 Q1 #8 tested this exact swap!)</div>

      <h3>Game Controllers, Cameras, Audio &amp; Video Input</h3>
      <ul>
        <li><b>Game controllers</b>: Gamepads, joysticks &amp; wheels, light guns, dance pads, motion-sensing controllers (Wii Remote).</li>
        <li><b>Digital camera</b>: Takes &amp; stores pictures digitally (studio, field, point-and-shoot; uses a CCD chip). Quality depends on <b>resolution</b> (horizontal × vertical pixels). A <b>pixel</b> is the smallest element in an electronic display.</li>
        <li><b>Voice &amp; Audio input</b> <span class="etag mid">Midterm 2026</span>: <b>Microphone</b> captures sound/voice as input. <b>Voice recognition</b> distinguishes spoken words. Music production software records, composes, mixes, and edits audio.</li>
        <li><b>Video input</b>: Capturing full-motion images (DV camera, or <b>video capture card</b> converting analog → digital).</li>
        <li><b>Web cam</b> <span class="etag f25">Final 2025</span>: A type of <b>digital video camera</b> that enables a user to capture video and still images, send video e-mail, broadcast live images, add live images to IM, and make video calls.</li>
        <li><b>Video conference</b>: Meeting between two or more geographically separated people.</li>
      </ul>

      <h3>Scanners, Optical Readers, Biometrics &amp; Terminals</h3>
      <table>
        <tr><th>Device / Tech</th><th>How It Works &amp; Exam Use</th></tr>
        <tr><td><b>Flatbed Scanner</b> <span class="etag mid">Midterm 2026</span></td><td>Works like a copy machine; primarily used to <b>digitize paper documents</b> into a digital file in memory.</td></tr>
        <tr><td><b>OCR</b> (Optical Character Recognition)</td><td>Reads printed/handwritten characters from documents (e.g., <b>turnaround document</b> returned to the company that sent it).</td></tr>
        <tr><td><b>OMR</b> (Optical Mark Recognition)</td><td>Reads <b>hand-drawn marks</b> such as small circles or rectangles (multiple-choice test sheets).</td></tr>
        <tr><td><b>Bar code reader</b></td><td>Uses <b>laser beams</b> to read bar codes.</td></tr>
        <tr><td><b>RFID</b> <span class="etag qb">Mock</span></td><td>Uses <b>radio signals</b> (NOT lasers!) to communicate with a tag placed in/attached to an object (inventory, baggage, tolls, library books, marathons, tire pressure).</td></tr>
        <tr><td><b>Magnetic stripe card reader</b></td><td>Reads the magnetic stripe on credit, entertainment, bank, and similar cards.</td></tr>
        <tr><td><b>MICR</b> (Magnetic Ink Character Recognition)</td><td>Reads characters printed with magnetized ink. Used almost exclusively by the <b>banking industry for check processing</b>.</td></tr>
        <tr><td><b>Biometric input</b></td><td>Authenticates identity by verifying a personal characteristic: <b>fingerprint, face, hand geometry, voice, signature, iris, retina</b>.</td></tr>
        <tr><td><b>Terminals</b></td><td><b>POS terminal</b> (records purchases, processes payment, updates inventory), <b>ATM</b> (bank account access), <b>DVD kiosk</b> (self-service rental).</td></tr>
      </table>

      <hr style="border:0;border-top:1px solid var(--line);margin:26px 0" />
      <h2>Part 2 · Understanding Output</h2>
      <p><b>Output</b> is data that has been processed into a useful form (text, graphics, audio, video). An <b>output device</b> is hardware that conveys information to one or more people (monitors, printers, speakers/headphones/earbuds, data projectors, interactive whiteboards).</p>

      <h3>Display Devices</h3>
      <ul>
        <li><b>Monitor</b> <span class="etag mid">Midterm 2026</span>: A display device packaged as a separate peripheral (<b>output device, NOT input</b>).</li>
        <li><b>LCD</b>: Uses a liquid compound to present information. <b>5 Quality factors:</b> resolution, response time, brightness, dot pitch, contrast ratio.</li>
        <li><b>Plasma monitor</b>: Uses gas plasma technology; screens up to 150 inches.</li>
        <li><b>CRT monitor</b>: Desktop monitor that contains a cathode-ray tube.</li>
      </ul>

      <h3>Printers: Impact vs. Nonimpact <span class="etag f24">Final 2024</span> <span class="etag qb">Mock Essay</span></h3>
      <p>A <b>printer</b> produces text and graphics on a physical medium. Printer resolution is measured in <b>dpi (dots per inch)</b> <span class="etag f24">Final 2024</span> — higher dpi = higher quality.</p>
      <table>
        <tr><th>Category</th><th>Mechanism</th><th>Types &amp; Key Facts</th></tr>
        <tr>
          <td><b>Nonimpact Printers</b></td>
          <td>Form characters and graphics <b>WITHOUT actually striking the paper</b></td>
          <td>
            <b>Ink-jet</b> (sprays tiny drops of liquid ink) <span class="etag qb">Mock</span>;
            <b>Photo printer</b> (lab-quality color; <b>PictBridge</b> prints directly from digital camera);
            <b>Laser printer</b> (high-speed, high-quality, color or B&amp;W);
            <b>MFP / All-in-one</b> (prints, scans, copies, sometimes faxes);
            <b>Thermal</b> (electrically heated pins on heat-sensitive paper — e.g., dye-sublimation);
            <b>Mobile printer</b> (small, lightweight, battery-powered);
            <b>Plotter</b> (high-quality architectural/engineering drawings);
            <b>Large-format printer</b> (photo-realistic large prints).
          </td>
        </tr>
        <tr>
          <td><b>Impact Printers</b></td>
          <td>Form characters by <b>striking a mechanism against an inked ribbon</b></td>
          <td>
            <b>Dot-matrix printer</b> (tiny wire pins strike inked ribbon);
            <b>Line printer</b> (prints an <b>entire line</b> at a time — NOT one character at a time!). Useful for multipart forms.
          </td>
        </tr>
      </table>

      <h3>Other Output Devices &amp; Physically Challenged Users</h3>
      <ul>
        <li><b>Audio output</b>: Speakers (music/movies/games), <b>Headphones</b> (cover or sit outside the ear), <b>Earbuds / earphones</b> (rest <b>inside the ear canal</b>).</li>
        <li><b>Voice output</b>: Hearing a person's voice or the computer talking through speakers (VoIP uses both voice input and output).</li>
        <li><b>Data projector</b>: Takes text and images from a computer screen and projects them onto a larger screen.</li>
        <li><b>Interactive whiteboard</b> <span class="etag qb">Mock</span>: Touch-sensitive device resembling a dry-erase board that displays the image on a connected computer screen.</li>
        <li><b>Physically challenged users</b>: <b>Head-mounted pointer</b> (input) and <b>Braille printer</b> (output).</li>
        <li><b>Suggested Output by User</b>: Home (19–20" LCD, ink-jet/photo), SOHO (20–22", MFP/laser), Mobile (mobile printer, projector), Power (30", plotter/large-format/dye-sub), Enterprise (high-speed laser, line printer for mainframe reports, interactive whiteboard).</li>
      </ul>
    `
  }],
  cards: [
    ["Input vs. Output?", "Input = data/instructions entered into memory. Output = data processed into a useful form."],
    ["Graphics tablet vs. Stylus?", "Graphics tablet = flat, rectangular, electronic, plastic board for architects/artists. Stylus = pen-like device used on a flat surface."],
    ["Name 4 pointing devices.", "Mouse (wired/wireless), trackball (stationary), touchpad (flat pad), pointing stick (pencil-eraser shape between keys)."],
    ["What is a Web cam?", "A digital video camera that captures video & still images, sends video email, broadcasts live, and supports video calls."],
    ["Which device digitizes paper documents? Which captures sound?", "Scanner digitizes paper. Microphone captures sound as input."],
    ["OCR vs. OMR vs. MICR?", "OCR reads characters. OMR reads hand-drawn marks (test circles). MICR reads magnetic ink (banks for checks)."],
    ["RFID vs. Bar code reader?", "RFID uses radio signals to read a tag. Bar code reader uses laser beams."],
    ["What is Biometrics?", "Verifying identity via a personal characteristic (fingerprint, face, hand geometry, voice, signature, iris, retina)."],
    ["5 LCD quality factors?", "Resolution, response time, brightness, dot pitch, contrast ratio."],
    ["Printer resolution unit?", "dpi (dots per inch) — higher dpi means higher quality."],
    ["Impact vs. Nonimpact printers?", "Impact strikes an inked ribbon (dot-matrix, line printer). Nonimpact does NOT strike paper (ink-jet, laser, thermal, photo, plotter)."],
    ["What is PictBridge?", "Technology allowing photo printers to print directly from a digital camera."],
    ["Headphones vs. Earbuds?", "Headphones cover or sit outside the ear. Earbuds rest inside the ear canal."],
    ["What is an Interactive Whiteboard & an MFP?", "Interactive whiteboard = touch-sensitive board showing computer screen. MFP = all-in-one (print, scan, copy, sometimes fax)."]
  ],
  essays: [
    {
      q: "Differentiate between impact printers and nonimpact printers with examples.",
      a: "Impact printers form characters by striking a mechanism against an inked ribbon that contacts the paper (examples: dot-matrix printer, line printer). Nonimpact printers form characters and graphics on paper without striking it (examples: ink-jet, laser, thermal, photo, plotter).",
      keywords: ["striking", "inked ribbon", "dot-matrix", "line", "without striking", "ink-jet", "laser", "thermal"],
      tag: "Final Mock Exam"
    },
    {
      q: "Compare OCR, OMR, and MICR.",
      a: "OCR (Optical Character Recognition) reads printed or handwritten characters from documents (e.g., turnaround documents). OMR (Optical Mark Recognition) reads hand-drawn marks such as filled circles/rectangles on test sheets. MICR (Magnetic Ink Character Recognition) reads text printed with magnetized ink, used mainly by banks to process checks.",
      keywords: ["characters", "turnaround", "hand-drawn marks", "magnetic ink", "banks", "checks"],
      tag: "Final Review"
    },
    {
      q: "What is biometrics? Give four examples of biometric devices/identifiers.",
      a: "Biometrics authenticates a person's identity by verifying a personal characteristic. Examples: fingerprint reader, face recognition, iris/retinal scanner, voice verification, hand geometry, signature verification.",
      keywords: ["identity", "personal characteristic", "fingerprint", "face", "iris", "voice"],
      tag: "Final Review"
    }
  ],
  quiz: []
},
{
  id: "ch6",
  group: "Core Hardware · Ch 4–6",
  priority: "Core Exam",
  title: "Chapter 6 · Types of Storage",
  subtitle: "Hard disks, RAID/NAS, SSD, Cloud storage, Optical, Tape, Microfilm",
  lessons: [{
    id: "ch6-core",
    title: "Types of Storage",
    html: `
      <p class="kicker">Curriculum Chapter 6 · Midterm + Final 2024 &amp; 2025 + Mock</p>
      <h2>Types of Storage</h2>
      <p><b>Storage</b> holds data, instructions, and information for future use. A <b>storage medium</b> is the physical material on which data is kept. A <b>storage device</b> is hardware that records (writes) and/or retrieves (reads) items to and from storage media. <b>Capacity</b> is the number of bytes a storage medium can hold.</p>
      <table>
        <tr><th>Operation</th><th>Exact Direction</th></tr>
        <tr><td><b>Reading</b> (Opening a file) <span class="etag qb">Mock</span></td><td>Transferring items from a <b>storage medium INTO memory</b>.</td></tr>
        <tr><td><b>Writing</b> (Saving a document) <span class="etag f24">Final 2024</span></td><td>Transferring items from <b>memory TO a storage medium</b>.</td></tr>
        <tr><td><b>Access time</b> <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span></td><td>Time it takes a storage device to locate an item on a medium. <b>Storage access time is MUCH SLOWER than memory (RAM).</b></td></tr>
      </table>
      <div class="trap"><b>Final 2024 Trap <span class="etag f24">Final 2024</span>!</b> "When you save a document, the computer transfers it from a storage medium to memory." → <b>FALSE!</b> Saving = writing from <b>memory TO storage</b>!</div>

      <h3>Hard Disks <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span></h3>
      <ul>
        <li>A <b>hard disk</b> contains one or more inflexible, circular <b>platters</b> that use <b>magnetic particles</b> to store data — it is a <b>magnetic storage medium</b> <span class="etag f24">Final 2024</span>.</li>
        <li><b>You can read from and write on a hard disk any number of times</b> <span class="etag f25">Final 2025</span>.</li>
        <li><b>Recording methods</b>: <b>Longitudinal recording</b> aligns magnetic particles horizontally; <b>Perpendicular recording</b> aligns them vertically (higher capacity).</li>
        <li><b>8 Characteristics of a hard disk</b>: Capacity, platters, read/write heads, cylinders, sectors &amp; tracks, revolutions per minute (RPM), transfer rate, access time.</li>
        <li><b>Cylinder</b>: The vertical section of a track that passes through all platters (location of the read/write head).</li>
        <li><b>Head crash</b> <span class="etag qb">Mock</span>: Occurs when a read/write head touches the surface of a platter → always keep a <b>backup</b>!</li>
        <li><b>Head-to-platter distance <span class="etag f24">Final 2024</span></b>: About <b>3 millionths of an inch (0.000003")</b> — NOT 1/10 of an inch!</li>
        <li><b>RAID</b> (Redundant Array of Independent Disks) <span class="etag f24">Final 2024</span>: A group of <b>two or more integrated hard disks</b>.</li>
        <li><b>NAS</b> (Network Attached Storage): A server connected to a network with the <b>sole purpose of providing storage</b>.</li>
        <li><b>External hard disk</b>: Separate free-standing hard disk connected via cable or wirelessly. <b>Removable hard disk</b>: Inserted into and removed from a drive.</li>
        <li><b>Disk controller</b> <span class="etag f24">Final 2024</span>: Special-purpose chip and electronic circuits that control data transfer between a disk and the system bus. <b>Types: SATA, EIDE, SCSI, SAS</b> (<b>UMD is NOT a disk controller!</b>).</li>
      </ul>

      <h3>Flash Memory Storage &amp; SSDs <span class="etag mid">Midterm 2026</span> <span class="etag qb">Mock Essay</span></h3>
      <ul>
        <li><b>Flash memory chips</b> are a type of <b>solid-state media</b> — they contain <b>NO moving parts</b>.</li>
        <li>An <b>SSD (Solid State Drive)</b> is an example of <b>secondary storage</b> <span class="etag mid">Midterm 2026</span>.</li>
        <li><b>4+ Advantages of SSDs over magnetic hard disks</b> <span class="etag qb">Mock Essay</span>: (1) <b>Faster access times</b>, (2) <b>Faster transfer rates</b>, (3) <b>Generate less heat and consume less power</b>, (4) <b>Last longer</b> (no moving parts).</li>
        <li><b>Memory cards</b>: CF, SD, SDHC, microSD, microSDHC, xD Picture Card, Memory Stick, M2.</li>
        <li><b>USB flash drive</b>: Plugs into a USB port. <b>ExpressCard module</b>: Fits in a notebook's ExpressCard slot.</li>
      </ul>

      <h3>Cloud Storage <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025 Essay</span></h3>
      <div class="remember"><b>Final 2025 Essay Favorite <span class="etag f25">Final 2025</span>.</b> <b>Cloud storage</b> is an <b>Internet service that provides storage to computer users</b> (instead of storing locally). Enterprise examples: <b>Amazon EC2 and Amazon S3</b> <span class="etag f24">Final 2024</span>.</div>
      <p><b>6 Reasons to use Cloud Storage</b> (memorize at least 3 for essays):</p>
      <ol>
        <li><b>Access files on the Internet from any computer or device</b> with Internet access <span class="etag f24">Final 2024</span>.</li>
        <li>Store large audio, video, and graphics files instantaneously.</li>
        <li>Allow others to access their files.</li>
        <li>View time-critical data and images immediately.</li>
        <li>Store <b>offsite backups</b> of data.</li>
        <li>Provide data center functions.</li>
      </ol>

      <h3>Optical Discs</h3>
      <p>Flat, round, portable discs made of metal, plastic, and lacquer that are written and read by a <b>laser</b>. Care: hold by edges, never bend/scratch, keep away from heat.</p>
      <table>
        <tr><th>Disc Type</th><th>Read / Write / Erase Rules</th></tr>
        <tr><td><b>CD-ROM</b></td><td>Read-only (cannot write or erase).</td></tr>
        <tr><td><b>CD-R</b> <span class="etag qb">Mock</span></td><td>Multisession optical disc on which users can <b>write, but NOT erase</b>.</td></tr>
        <tr><td><b>CD-RW</b></td><td><b>Erasable and rewritable</b> multisession disc (needs CD-RW drive).</td></tr>
        <tr><td><b>Picture CD / Archive disc</b></td><td>Picture CD = single-session CD-ROM storing digital film photos (1024×1536). Archive disc = stores photos from an online photo center.</td></tr>
        <tr><td><b>DVD-ROM</b></td><td>High-capacity, read-only optical disc. Rewritable DVDs: <b>DVD-RW, DVD+RW, DVD+RAM</b>.</td></tr>
        <tr><td><b>BD-ROM (Blu-ray)</b></td><td>High-capacity Blu-ray disc — course slides list <b>100 GB</b>.</td></tr>
      </table>

      <h3>Other Types of Storage <span class="etag f24">Final 2024</span></h3>
      <ul>
        <li><b>Tape</b>: Magnetically coated ribbon of plastic capable of storing large amounts of data at low cost. A <b>tape drive</b> reads and writes data on a tape <span class="etag f24">Final 2024</span>.</li>
        <li><b>Magnetic stripe card</b>: Contains a magnetic stripe storing info. <b>Smart card</b>: Stores data on a thin <b>microprocessor embedded in the card</b>.</li>
        <li><b>Microfilm &amp; Microfiche</b> <span class="etag f24">Final 2024</span>: Store microscopic images of documents on roll (microfilm) or sheet (microfiche) film. <b>Microfilm has the LONGEST life expectancy</b> among common storage media!</li>
        <li><b>Enterprise storage</b>: Stores huge volumes of data for large businesses (heavy use, maximum availability, efficiency).</li>
      </ul>
    `
  }],
  cards: [
    ["Reading vs. Writing (Saving)?", "Reading = storage → memory. Writing (saving) = memory → storage."],
    ["Can you read/write a hard disk any number of times?", "Yes (Final 2025 True). Hard disks are magnetic read/write media."],
    ["Longitudinal vs. Perpendicular recording?", "Longitudinal aligns magnetic particles horizontally. Perpendicular aligns them vertically."],
    ["What is a Head Crash & what is the head-to-platter distance?", "Head crash = read/write head touches platter surface. Normal distance is ~3 millionths of an inch (NOT 1/10 inch)."],
    ["What is RAID vs. NAS?", "RAID = group of 2+ integrated hard disks. NAS = network server whose sole purpose is storage."],
    ["4 Disk Controller types (and the 1 exam distractor)?", "SATA, EIDE, SCSI, SAS. (UMD is NOT a disk controller!)"],
    ["4 Advantages of SSDs over magnetic hard disks?", "Faster access times, faster transfer rates, less heat & power, last longer (no moving parts)."],
    ["Define Cloud Storage & give 3 reasons to use it.", "Internet service providing storage. Reasons: access from any device, offsite backups, share files with others, store large files instantly."],
    ["Enterprise cloud storage examples from Final 2024?", "Amazon EC2 and Amazon S3."],
    ["CD-ROM vs. CD-R vs. CD-RW?", "CD-ROM = read only. CD-R = write once/multisession, NOT erasable. CD-RW = erasable & rewritable."],
    ["What reads and writes data on tape?", "A tape drive."],
    ["Smart card vs. Magnetic stripe card?", "Smart card stores data on a thin embedded microprocessor; magnetic stripe stores data magnetically."],
    ["Which storage medium has the longest life expectancy?", "Microfilm (and microfiche)."]
  ],
  essays: [
    {
      q: "Define cloud storage and write 3 reasons for using cloud storage.",
      a: "Cloud storage is an Internet service that provides storage to computer users. Reasons (any 3): (1) Access files on the Internet from any computer or device with Internet access; (2) Store offsite backups of data; (3) Allow others to access their files; (4) Store large audio/video/graphics files instantaneously; (5) View time-critical data immediately; (6) Provide data center functions.",
      keywords: ["Internet service", "storage", "any computer", "offsite backups", "share"],
      tag: "Final 2025 Essay"
    },
    {
      q: "Mention four advantages of Solid State Drives (SSDs) over magnetic hard disks.",
      a: "1) Faster access times; 2) Faster transfer rates; 3) Generate less heat and consume less power; 4) Last longer (because flash memory has no moving parts).",
      keywords: ["faster access", "faster transfer", "less heat", "less power", "last longer", "no moving parts"],
      tag: "Final Mock Exam"
    },
    {
      q: "Compare CD-ROM, CD-R, and CD-RW, and list the characteristics of a hard disk.",
      a: "CD-ROM: read-only. CD-R: multisession disc you can write to but not erase. CD-RW: erasable and rewritable disc. Hard disk characteristics: capacity, platters, read/write heads, cylinders, sectors & tracks, RPM, transfer rate, access time.",
      keywords: ["read-only", "write not erase", "erasable", "platters", "cylinders", "RPM"],
      tag: "Final Review"
    }
  ],
  quiz: []
},
{
  id: "ch7",
  group: "High-Weight Final · Ch 7, 9, 11",
  priority: "High Priority",
  title: "Chapter 7 · OS & Utilities",
  subtitle: "Booting, Sleep/Hibernate, Virtual Memory, OS Types, Utilities, Malware",
  lessons: [{
    id: "ch7-core",
    title: "Operating Systems and Utility Programs",
    html: `
      <p class="kicker">Curriculum Chapter 7 · High-Weight Final Chapter · Final 2024 &amp; 2025 + Midterm + Mock</p>
      <h2>Operating Systems &amp; Utility Programs</h2>
      <p><b>System software</b> consists of programs that control or maintain the operations of the computer and its devices. Two types: <b>Operating Systems (OS)</b> and <b>Utility Programs</b> <span class="etag f25">Final 2025</span>.</p>
      <div class="remember"><b>Core Definitions.</b> An <b>Operating System (OS)</b> is a set of programs that coordinate all the activities among computer hardware resources. A <b>Utility Program</b> is a type of <b>system software</b> (NOT application software!) that allows a user to perform <b>maintenance-type tasks</b> <span class="etag f25">Final 2025</span>.</div>

      <h3>12 Operating System Functions</h3>
      <div class="chips">
        <span class="chip">Start &amp; shut down</span><span class="chip">Provide UI</span><span class="chip">Manage programs</span><span class="chip">Manage memory</span><span class="chip">Coordinate tasks</span><span class="chip">Configure devices</span><span class="chip">Establish Internet connection</span><span class="chip">Monitor performance</span><span class="chip">Provide utilities</span><span class="chip">Automatic updates</span><span class="chip">Control a network</span><span class="chip">Administer security</span>
      </div>

      <h3>Starting, Shutting Down &amp; User Interfaces</h3>
      <table>
        <tr><th>Concept</th><th>Exact Exam Meaning</th></tr>
        <tr><td><b>Booting</b> <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span></td><td>Starting or restarting a computer. Each time you start a computer, the OS is loaded (copied) from the <b>hard disk INTO memory</b> (never memory → hard disk!).</td></tr>
        <tr><td><b>Cold boot vs. Warm boot</b></td><td><b>Cold boot</b> = turning on a computer that has been powered off completely. <b>Warm boot</b> = using the OS to restart.</td></tr>
        <tr><td><b>Sleep mode vs. Hibernate</b> <span class="etag qb">Mock Essay</span></td><td><b>Sleep mode</b> saves open documents/programs to <b>RAM</b> and puts the PC in a low-power state. <b>Hibernate</b> saves open documents/programs to a <b>hard disk</b> before removing power.</td></tr>
        <tr><td><b>GUI vs. Command-line</b> <span class="etag f24">Final 2024</span></td><td><b>GUI</b>: interact with menus and visual images (buttons, icons). <b>Command-line</b>: type commands on a keyboard.</td></tr>
      </table>

      <h3>Managing Programs, Memory, Devices &amp; Security</h3>
      <ul>
        <li><b>Single user / Multiuser</b>: One user vs. two or more users simultaneously.</li>
        <li><b>Single tasking / Multitasking</b> <span class="etag f24">Final 2024</span>: In multitasking, <b>ONE program runs in the foreground</b> (active with the user) while <b>other programs run in the background</b> (NOT many in foreground!).</li>
        <li><b>Preemptive multitasking</b>: OS interrupts a program that is executing and passes control to another.</li>
        <li><b>Multiprocessing</b> <span class="etag f24">Final 2024</span>: Uses two or more processors to <b>INCREASE processing speed</b> (claiming it reduces speed is <b>FALSE</b>!).</li>
        <li><b>Virtual memory</b> <span class="etag f24">Final 2024</span>: A portion of a storage medium functioning as additional RAM. <b>Virtual memory is SLOWER than RAM!</b></li>
        <li><b>Windows ReadyBoost</b>: Uses flash memory as an additional memory cache.</li>
        <li><b>Driver</b>: Small program that tells the OS how to communicate with a specific device.</li>
        <li><b>Plug and Play</b> <span class="etag f24">Final 2024</span> <span class="etag qb">Mock</span>: Means the OS <b>automatically configures new devices as you install them</b>.</li>
        <li><b>Performance monitor</b> <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span>: A <b>program</b> that assesses and reports information about various computer resources and devices.</li>
        <li><b>Server OS &amp; Network Administrator</b> <span class="etag f24">Final 2024</span>: Server OS organizes how multiple users share network resources. A <b>network administrator is a PERSON</b> (NOT a program!) who uses the server OS to add/remove users, install software, and manage security.</li>
        <li><b>User name (ID) &amp; Password</b> <span class="etag f24">Final 2024</span>: User name identifies a specific user. A <b>password</b> is a <b>private combination of characters associated with the user name</b> allowing access to resources.</li>
      </ul>

      <h3>The 3 Types of Operating Systems <span class="etag f24">Final 2024</span></h3>
      <table>
        <tr><th>OS Type</th><th>Examples &amp; Exam Facts</th></tr>
        <tr><td><b>Stand-alone OS</b></td><td>Complete OS on a desktop, notebook, or mobile computer: <b>Windows</b> (first version developed in the <b>mid-1980s</b> <span class="etag f24">Final 2024</span>; Windows 7 editions: Starter, Home Premium, Professional, Ultimate), <b>Mac OS X</b> (ease of use standard), <b>UNIX</b> (multitasking, early 1970s), <b>Linux</b> (<b>open-source, UNIX-type</b> OS <span class="etag mid">Midterm 2026</span>).</td></tr>
        <tr><td><b>Server OS</b></td><td>Windows Server 2008, UNIX, Linux, Solaris.</td></tr>
        <tr><td><b>Embedded OS</b></td><td>Resides on a <b>ROM chip</b> on a mobile device or consumer electronic device: Windows Embedded CE, Windows Phone 7, Palm OS, iPhone OS, BlackBerry, Android, Embedded Linux, Symbian OS.</td></tr>
      </table>
      <div class="trap"><b>Final 2024 Trap <span class="etag f24">Final 2024</span>.</b> <b>"Wireless" is NOT a type of operating system!</b> The 3 types are Stand-alone, Server, and Embedded.</div>

      <h3>Utility Programs <span class="etag f25">Final 2025 Essay</span> <span class="etag f24">Final 2024</span></h3>
      <table>
        <tr><th>Utility</th><th>What It Does</th></tr>
        <tr><td><b>File manager</b></td><td>Displays files, organizes, copies, renames, deletes, moves, sorts, and creates shortcuts.</td></tr>
        <tr><td><b>Search utility</b></td><td>Locates files on your computer based on criteria you specify.</td></tr>
        <tr><td><b>Uninstaller</b></td><td>Removes a program AND any associated entries in system files.</td></tr>
        <tr><td><b>Image viewer</b></td><td>Displays, copies, and prints graphics files.</td></tr>
        <tr><td><b>Disk cleanup</b></td><td>Searches for and removes unnecessary files (downloaded program files, temporary Internet files, deleted files, unused program files).</td></tr>
        <tr><td><b>Disk defragmenter</b> <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span></td><td><b>Reorganizes</b> files and unused space on a hard disk so the OS accesses data quicker and programs run faster. <b>Fragmentation slows down disk access and the entire computer's performance</b> <span class="etag f25">Final 2025</span>.</td></tr>
        <tr><td><b>Backup &amp; Restore</b> <span class="etag f24">Final 2024</span></td><td><b>Backup</b> = duplicate of a file, program, or disk used if original is lost/damaged. <b>Restore</b> = reverses the process and returns files to original form.</td></tr>
        <tr><td><b>Screen saver</b></td><td>Displays a moving image or blank screen if no keyboard/mouse activity occurs for a specified time.</td></tr>
        <tr><td><b>Personal firewall</b></td><td>Detects and protects a personal computer from unauthorized intrusions.</td></tr>
        <tr><td><b>Antivirus program</b> <span class="etag f24">Final 2024</span></td><td>Protects against viruses — <b>most antivirus programs also protect against worms and Trojan horses</b>.</td></tr>
        <tr><td><b>Filters</b> <span class="etag f24">Final 2024</span></td><td>Anti-spam, Web filters, Phishing filters, <b>Pop-up blockers</b> (stops pop-up ads on Web pages).</td></tr>
        <tr><td><b>File compression</b></td><td>Shrinks size of files (zipped files); can be uncompressed.</td></tr>
        <tr><td><b>Media player / Disc burning / PC maintenance</b></td><td>Play multimedia / write to optical discs / fix OS &amp; disk problems.</td></tr>
      </table>

      <h3>Malware Types (Know the Exact Differences!) <span class="etag f24">Final 2024</span> <span class="etag qb">Mock</span></h3>
      <ul>
        <li><b>Virus</b>: Potentially damaging program that affects a computer negatively.</li>
        <li><b>Worm</b>: <b>Copies itself repeatedly</b> in memory or over a network.</li>
        <li><b>Trojan horse</b>: <b>Hides within or looks like a legitimate program</b> (NOT a worm!).</li>
        <li><b>Spyware</b> (removed by spyware remover): Placed on a computer without user's knowledge that <b>secretly collects information</b> about the user.</li>
        <li><b>Adware</b> (removed by adware remover): Displays online advertisements in a banner or pop-up window.</li>
      </ul>
    `
  }],
  cards: [
    ["Define Utility Program & give 3 examples.", "System software allowing maintenance-type tasks. Examples: file manager, disk defragmenter, antivirus, backup utility, uninstaller, disk cleanup."],
    ["Which direction does the OS load during booting?", "From the HARD DISK into MEMORY (RAM) — never memory to hard disk!"],
    ["Cold boot vs. Warm boot?", "Cold boot = turning on a completely powered-off PC. Warm boot = restarting using the OS."],
    ["Sleep mode vs. Hibernate?", "Sleep saves open work to RAM (low-power state). Hibernate saves open work to the HARD DISK and removes power."],
    ["Multitasking foreground vs. background?", "ONE program runs in the foreground; other programs run in the background."],
    ["Does multiprocessing increase or decrease speed?", "INCREASES processing speed by using two or more processors."],
    ["Is virtual memory faster or slower than RAM?", "SLOWER than RAM (it uses a portion of storage as extra RAM)."],
    ["Performance monitor vs. Network administrator?", "Performance monitor = PROGRAM that reports computer resources/devices. Network administrator = PERSON who manages the network."],
    ["What is Plug and Play?", "The OS automatically configures new devices as you install them."],
    ["Name the 3 types of Operating Systems.", "Stand-alone, Server, and Embedded (resides on ROM). 'Wireless' is NOT an OS type!"],
    ["When was the first version of Windows developed?", "Mid-1980s. (Linux = open-source UNIX-type OS; UNIX = early 1970s.)"],
    ["What does defragmenting a disk mean?", "Reorganizing files and unused space so access is faster. Fragmentation slows disk access and overall performance."],
    ["Virus vs. Worm vs. Trojan horse?", "Virus = damaging program. Worm = copies itself repeatedly. Trojan horse = hides within/looks like a legitimate program."],
    ["What is a Password & a Pop-up Blocker?", "Password = private combination of characters associated with a user name. Pop-up blocker = filter stopping pop-up ads."]
  ],
  essays: [
    {
      q: "Define utility program and mention 3 different utility programs.",
      a: "A utility program is a type of system software that allows a user to perform maintenance-type tasks. Examples (any 3): File manager, disk defragmenter, antivirus program, backup/restore utility, disk cleanup, uninstaller, personal firewall, file compression utility.",
      keywords: ["system software", "maintenance-type tasks", "file manager", "disk defragmenter", "antivirus", "backup"],
      tag: "Final 2025 Essay"
    },
    {
      q: "Differentiate between Sleep mode and Hibernate.",
      a: "Sleep mode saves any open documents and programs to RAM, turns off unneeded functions, and places the computer in a low-power state. Hibernate saves any open documents and programs to a hard disk before removing power from the computer.",
      keywords: ["RAM", "low-power", "hard disk", "removes power"],
      tag: "Final Mock Exam"
    },
    {
      q: "Differentiate between a virus, a worm, and a Trojan horse.",
      a: "A virus is a potentially damaging computer program that affects a computer negatively. A worm copies itself repeatedly in memory or over a network. A Trojan horse hides within or looks like a legitimate program.",
      keywords: ["damaging", "copies itself repeatedly", "hides within", "legitimate program"],
      tag: "Final Review"
    },
    {
      q: "Define operating system, list five of its functions, and mention the three types of operating systems with examples.",
      a: "An OS is a set of programs coordinating all activities among computer hardware resources. Functions (any 5): start/shut down, provide UI, manage programs, manage memory, coordinate tasks, configure devices, monitor performance, administer security. 3 types: Stand-alone (Windows, Mac OS X, Linux), Server (Windows Server, Solaris), Embedded (Android, iPhone OS).",
      keywords: ["hardware resources", "stand-alone", "server", "embedded"],
      tag: "Final Review"
    }
  ],
  quiz: []
},
{
  id: "ch9",
  group: "High-Weight Final · Ch 7, 9, 11",
  priority: "High Priority",
  title: "Chapter 9 · Databases",
  subtitle: "Hierarchy, Validation, DBMS, Recovery, SQL, Relational, DA/DBA",
  lessons: [{
    id: "ch9-core",
    title: "Managing a Database",
    html: `
      <p class="kicker">Curriculum Chapter 9 · High-Weight Final Chapter · Final 2024 &amp; 2025 + Midterm + Mock</p>
      <h2>Managing a Database</h2>
      <div class="remember"><b>Core Definitions <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span>.</b>
        <ul>
          <li><b>Database</b>: A collection of data organized in a manner that allows access, retrieval, and use of that data.</li>
          <li><b>DBMS (Database Management System)</b> <span class="etag f25">Final 2025</span>: Software that allows users to create a computerized database; add, modify, and delete data; sort and retrieve data; and create forms and reports from the data.</li>
          <li><b>Data integrity</b>: Identifies the quality of the data. <b>GIGO (Garbage In, Garbage Out)</b>: You cannot create accurate information from inaccurate data.</li>
        </ul>
      </div>

      <h3>7 Qualities of Valuable Information</h3>
      <div class="chips">
        <span class="chip">Accurate</span><span class="chip">Verifiable</span><span class="chip">Timely</span><span class="chip">Organized</span><span class="chip">Accessible</span><span class="chip">Useful</span><span class="chip">Cost-effective</span>
      </div>

      <h3>Hierarchy of Data (Smallest → Largest) <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span></h3>
      <p><b>Character → Field → Record → Data File → Database</b></p>
      <table>
        <tr><th>Level</th><th>Exact Exam Details</th></tr>
        <tr><td><b>Character</b></td><td>One byte: number, letter, space, punctuation mark, or symbol.</td></tr>
        <tr><td><b>Field</b> <span class="etag f24">Final 2024</span></td><td>Combination of one or more related characters (a <b>column</b> in a relational table). Defined by <b>field name</b>, <b>field size</b>, and <b>data type</b>.</td></tr>
        <tr><td><b>Field size</b> <span class="etag f24">Final 2024</span></td><td>Defines the <b>MAXIMUM</b> number of characters a field can contain (<b>NOT minimum!</b>).</td></tr>
        <tr><td><b>Record</b> <span class="etag f24">Final 2024</span></td><td>Group of related fields (a <b>row</b> in a relational table — NOT a column!).</td></tr>
        <tr><td><b>Primary key</b> <span class="etag f25">Final 2025 Essay</span> <span class="etag qb">Mock</span></td><td>A field that <b>uniquely identifies each record</b> in a file/table.</td></tr>
        <tr><td><b>Data file</b></td><td>Collection of related records.</td></tr>
      </table>
      <p><b>Common Data Types</b>: Text, Numeric, AutoNumber, Currency, Date, Memo, Yes/No, Hyperlink, Object, Attachment.</p>

      <h3>Maintaining Data &amp; Validation Checks <span class="etag f25">Final 2025</span> <span class="etag qb">Mock</span></h3>
      <ul>
        <li><b>File maintenance</b>: Procedures that keep data current — <b>adding</b> records, <b>modifying</b> records (to correct or update), and <b>deleting</b> records. <b>The maintenance of a database is an ongoing task that companies measure constantly against overall goals</b> <span class="etag f25">Final 2025</span>.</li>
        <li><b>Validation</b> <span class="etag qb">Mock</span>: Compares data with a set of rules or values to find out if the data is correct.
          <ul>
            <li><b>Alphabetic / Numeric check</b>: Ensures only letters or only numbers are entered.</li>
            <li><b>Range check</b>: Determines whether a number is within a specified range.</li>
            <li><b>Consistency check</b>: Tests data in two or more associated fields to ensure they agree.</li>
            <li><b>Completeness check</b>: Verifies that a required field contains data (is not empty).</li>
            <li><b>Check digit</b>: Number(s) or character(s) appended to/inserted into a primary key to confirm its accuracy.</li>
          </ul>
        </li>
      </ul>

      <h3>File Processing vs. Database Approach <span class="etag f24">Final 2024</span> <span class="etag qb">Mock Essay</span></h3>
      <table>
        <tr><th>File Processing System</th><th>Database Approach</th></tr>
        <tr><td>Each department/area has its own set of files</td><td>Programs and users <b>share data</b></td></tr>
        <tr><td><b>Data redundancy</b> (same data stored in many files)</td><td><b>Reduced data redundancy</b></td></tr>
        <tr><td><b>Isolated data</b> (hard to share across departments)</td><td>Improved data integrity, easier access, reduced development time</td></tr>
        <tr><td>Updating requires changing multiple files</td><td>Change data in <b>ONE place only</b> <span class="etag f24">Final 2024</span></td></tr>
        <tr><td>Used for many years</td><td>Can be <b>more vulnerable</b> because data is centralized</td></tr>
      </table>
      <div class="trap"><b>Final 2024 Traps <span class="etag f24">Final 2024</span>!</b> (1) Data redundancy <b>INCREASES</b> (never decreases) the chance of errors. (2) With the database approach, users do NOT change all files — they change data in one place!</div>

      <h3>DBMS Tools, Security &amp; Recovery Techniques <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025 Essay</span></h3>
      <ul>
        <li><b>Data dictionary</b> <span class="etag f24">Final 2024</span>: Contains <b>data about each file in the database and each field</b> within those files (metadata).</li>
        <li><b>Query</b> <span class="etag mid">Midterm</span> <span class="etag f24">Final 2024</span>: A <b>request for specific data</b> from the database.</li>
        <li><b>Query language</b>: Simple English-like statements to display, print, or store data.</li>
        <li><b>QBE (Query by Example)</b>: Provides a GUI to assist users with retrieving data.</li>
        <li><b>Form</b>: Window on screen providing areas for entering or modifying data.</li>
        <li><b>Report generator</b>: Allows users to design a report on screen, retrieve data into it, and display or print it.</li>
        <li><b>Access privileges</b> <span class="etag f25">Final 2025</span>: Define actions a specific user/group can perform. <b>Most DBMSs allow different levels of access privileges to be identified for EACH FIELD</b>. <b>Principle of least privilege</b>: Users get only the access needed to do their job.</li>
      </ul>
      <div class="remember"><b>4 Techniques to Restore a Damaged Database <span class="etag f25">Final 2025 Essay</span></b>
        <ol>
          <li><b>Backup</b>: A copy of the entire database.</li>
          <li><b>Log</b>: A listing of activities that change the contents of the database.</li>
          <li><b>Recovery utility</b>: Uses the logs and/or backups to restore a database when it becomes damaged or destroyed.</li>
          <li><b>Continuous backup</b>: A backup plan in which all data is backed up whenever a change is made.</li>
        </ol>
      </div>

      <h3>Database Models, Web Databases &amp; Administration <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span></h3>
      <ul>
        <li><b>Data model</b>: Consists of rules and standards that define how the database organizes data.</li>
        <li><b>Relational database</b> <span class="etag f24">Final 2024</span>: Stores data in <b>tables that consist of rows (records) and columns (fields)</b>. Each row has a primary key; each column has a unique name. A <b>relationship</b> is a <b>link (connection) within the data</b>.</li>
        <li><b>SQL (Structured Query Language)</b> <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span>: Query language that allows users to <b>manage, update, and retrieve data</b> (relational databases; 4GL).</li>
        <li><b>Object-oriented database (OODB)</b>: Stores data in objects; often uses <b>OQL (Object Query Language)</b>.</li>
        <li><b>Multidimensional database</b>: Stores data in more than two dimensions; consolidates data much faster than relational.</li>
        <li><b>Data warehouse</b> <span class="etag qb">Mock</span>: Huge database that stores and manages data required to <b>analyze historical and current transactions</b>.</li>
        <li><b>Web database</b> <span class="etag f24">Final 2024</span>: Usually <b>resides on a database server</b> (used for shopping, stocks, job search, airline reservations, class registration, grade checks).</li>
        <li><b>Database Analyst (DA)</b>: Decides proper placement of fields, defines data relationships, and identifies users' access privileges.</li>
        <li><b>Database Administrator (DBA)</b>: Creates and maintains the <b>data dictionary</b>, manages <b>security</b>, monitors <b>performance</b>, and checks <b>backup and recovery</b> procedures.</li>
      </ul>
    `
  }],
  cards: [
    ["Define Database vs. DBMS.", "Database = organized collection of data for access/retrieval/use. DBMS = software to create, add/modify/delete, sort/retrieve, and make forms/reports."],
    ["What is Data Integrity & GIGO?", "Data integrity = quality of data. GIGO = Garbage In, Garbage Out (output accuracy depends on input accuracy)."],
    ["Data Hierarchy (smallest to largest)?", "Character → Field → Record → Data File → Database."],
    ["What is Field Size? (Classic Final Trap!)", "The MAXIMUM number of characters a field can contain (NOT minimum!)."],
    ["In a relational table, what is a Record vs. a Field?", "Record = ROW. Field = COLUMN."],
    ["Define Primary Key.", "A field that uniquely identifies each record in a database table/file."],
    ["Name the 4 database recovery/restore techniques.", "1) Backup (copy), 2) Log (list of changes), 3) Recovery utility (uses logs/backups), 4) Continuous backup (backs up on every change)."],
    ["Name the 5 Validation Checks.", "Alphabetic/numeric check, Range check, Consistency check, Completeness check, Check digit."],
    ["File processing vs. Database approach?", "File processing = separate files, redundancy, isolated data. Database = shared data, less redundancy, update in ONE place (but can be more vulnerable)."],
    ["What is a Data Dictionary?", "Contains data about each file in the database and each field within those files (metadata)."],
    ["What is a Query & what does SQL stand for?", "Query = request for specific data. SQL = Structured Query Language (manage, update, retrieve data)."],
    ["What is a Relationship & a Data Warehouse?", "Relationship = link/connection within database data. Data warehouse = huge DB analyzing historical & current transactions."],
    ["Where does a Web database usually reside?", "On a database server."],
    ["DA vs. DBA?", "DA (Analyst) = field placement, relationships, access privileges. DBA (Administrator) = data dictionary, security, performance, backup & recovery."]
  ],
  essays: [
    {
      q: "Define the primary key and mention three different techniques to restore the database in case of damage.",
      a: "A primary key is a field that uniquely identifies each record in a database file/table. Three recovery techniques: (1) Backup — a copy of the database; (2) Log — a listing of activities that change the contents of the database; (3) Recovery utility — uses the logs and/or backups to restore a damaged database. (Also: Continuous backup — backs up all data whenever a change is made.)",
      keywords: ["uniquely identifies", "each record", "Backup", "Log", "Recovery utility", "Continuous backup"],
      tag: "Final 2025 Essay"
    },
    {
      q: "Differentiate between the file processing approach and the database approach.",
      a: "File processing: each department has its own separate files, leading to data redundancy and isolated data; changes must be repeated across multiple files. Database approach: programs and users share data in one place, reducing data redundancy, improving data integrity, allowing easier access, and reducing development time (though centralized data can be more vulnerable).",
      keywords: ["isolated", "redundancy", "shared data", "less redundancy", "integrity", "vulnerable"],
      tag: "Final Mock Exam"
    },
    {
      q: "What is validation? Explain the five types of validation checks.",
      a: "Validation compares data with a set of rules or values to check if it is correct. Checks: (1) Alphabetic/numeric check (letters vs. numbers only); (2) Range check (within a specified range); (3) Consistency check (two or more related fields agree); (4) Completeness check (required field has data); (5) Check digit (added to a key to verify accuracy).",
      keywords: ["rules", "alphabetic/numeric", "range", "consistency", "completeness", "check digit"],
      tag: "Final Review"
    },
    {
      q: "Differentiate between a Database Analyst (DA) and a Database Administrator (DBA), and list the 7 qualities of valuable information.",
      a: "DA decides field placement, defines data relationships, and identifies access privileges. DBA creates/maintains the data dictionary, manages security, monitors performance, and checks backup & recovery. 7 qualities: Accurate, Verifiable, Timely, Organized, Accessible, Useful, Cost-effective.",
      keywords: ["DA", "relationships", "DBA", "data dictionary", "security", "accurate", "timely", "cost-effective"],
      tag: "Final Review"
    }
  ],
  quiz: []
},
{
  id: "ch11",
  group: "High-Weight Final · Ch 7, 9, 11",
  priority: "High Priority",
  title: "Chapter 11 · SDLC & Languages",
  subtitle: "SDLC phases, testing, conversion, 1GL–4GL, compiler/interpreter, control structures",
  lessons: [{
    id: "ch11-core",
    title: "Information System Development & Programming Languages",
    html: `
      <p class="kicker">Curriculum Chapter 11 · Highest-Weight Final Chapter · Final 2024 &amp; 2025 + Mock</p>
      <h2>Part 1 · System Development (SDLC)</h2>
      <div class="remember"><b>Core Definitions <span class="etag f25">Final 2025</span>.</b>
        <ul>
          <li><b>System</b>: A set of components that interact to achieve a common goal.</li>
          <li><b>Information System (IS)</b> <span class="etag f25">Final 2025</span>: A collection of <b>hardware, software, data, people, and procedures</b> that work together to produce quality information.</li>
          <li><b>SDLC (System Development Life Cycle)</b> <span class="etag f25">Final 2025</span>: System development activities grouped into phases. <b>3 General Guidelines:</b> (1) Group activities into phases, (2) Involve users, (3) Define standards.</li>
        </ul>
      </div>

      <h3>Project Management, Feasibility &amp; Gathering Techniques</h3>
      <ul>
        <li><b>Project management</b>: Planning, scheduling, and controlling activities during system development. Project leader identifies scope, activities, time &amp; cost estimates, order, and parallel activities.</li>
        <li><b>Gantt chart</b>: Popular bar-chart tool showing time relationships among project activities. <b>PERT chart</b>: Network diagram also used for planning and scheduling time with dependencies.</li>
        <li><b>4 Tests of Feasibility</b>: <b>Operational</b> (will it work &amp; be accepted?), <b>Schedule</b> (is the deadline reasonable?), <b>Technical</b> (are HW/SW/skills available?), <b>Economic</b> (do benefits outweigh costs?).</li>
        <li><b>Documentation</b>: Collection &amp; summarization of data/info (reports, diagrams, programs).</li>
        <li><b>Data &amp; Info Gathering Techniques (6)</b>: Review documentation, Observe, Survey, Interview, <b>JAD (Joint Application Design) sessions</b>, Research.</li>
        <li><b>Project request</b> (request for system services) starts due to: user request, desire to improve technology, situations beyond control, or management mandate.</li>
      </ul>

      <h3>The 5 SDLC Phases (Memorize in Exact Order!) <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025</span></h3>
      <ol>
        <li><b>1. Planning</b> <span class="etag f24">Final 2024</span>: <b>FIRST stage</b> (NOT implementation!). The <b>steering committee</b> receives project requests, reviews &amp; approves them, prioritizes them, allocates resources, and <b>forms a project development team</b>.</li>
        <li><b>2. Analysis</b>: Two major activities: (a) <b>Preliminary investigation</b> (exact nature of the problem → Feasibility report), and (b) <b>Detailed analysis</b> (study current system, determine user requirements, recommend solution). The <b>system proposal</b> evaluates alternatives: <b>Packaged software, Custom software, or Outsourcing</b>.</li>
        <li><b>3. Design</b>: Two major activities: (a) <b>Acquire hardware &amp; software</b> (identify specs → solicit vendor proposals via <b>RFQ, RFP, RFI</b> to vendors/<b>VARs</b> → test &amp; evaluate → decision), and (b) <b>Develop detailed (physical) design</b> (database, input/output using <b>mockups &amp; layout charts</b>, program design).
          <ul>
            <li><b>Prototype (proof of concept)</b> <span class="etag f24">Final 2024</span>: Working model of the proposed system. <b>Main advantage: users can work with the system before it is completed.</b> Drawbacks: incomplete documentation; users may accept it as final.</li>
            <li><b>CASE tools</b> <span class="etag f24">Final 2024</span>: Computer-Aided Software Engineering tools designed to <b>support one or more activities of system development</b>.</li>
          </ul>
        </li>
        <li><b>4. Implementation</b> <span class="etag f25">Final 2025</span>: Develop programs, <b>install &amp; test</b>, <b>train users</b> (one-on-one, classroom, WBT), and <b>convert to the new system</b>.</li>
        <li><b>5. Operation, Support, and Security</b>: Perform maintenance, monitor system performance, assess system security. <b>Computer security plan</b>: identify all information assets → identify all security risks → for each risk, identify safeguards to detect, prevent, and recover. (<b>Encryption</b> = encoding data into an unreadable form <span class="etag f24">Final 2024</span>.)</li>
      </ol>

      <h4>The 4 Types of Testing <span class="etag f24">Final 2024</span> <span class="etag qb">Mock</span></h4>
      <table>
        <tr><th>Test Type</th><th>What It Verifies</th></tr>
        <tr><td><b>Unit test</b></td><td>Each individual program or object works by itself.</td></tr>
        <tr><td><b>Systems test</b></td><td>All programs in an application work together properly.</td></tr>
        <tr><td><b>Integration test</b> <span class="etag f24">Final 2024</span></td><td>An application works with <b>other applications</b>.</td></tr>
        <tr><td><b>Acceptance test</b> <span class="etag qb">Mock</span></td><td>The new system works with <b>actual data</b> (performed by end users).</td></tr>
      </table>

      <h4>The 4 Conversion Strategies <span class="etag f25">Final 2025</span> <span class="etag qb">Mock</span></h4>
      <table>
        <tr><th>Strategy</th><th>Exact Exam Meaning</th></tr>
        <tr><td><b>Direct conversion</b> <span class="etag f25">Final 2025</span></td><td>User <b>stops using the old system and begins using the new system on a certain date</b>.</td></tr>
        <tr><td><b>Parallel conversion</b> <span class="etag f25">Final 2025</span> <span class="etag qb">Mock</span></td><td>Old and new systems run <b>side by side (together) for a period of time</b>.</td></tr>
        <tr><td><b>Phased conversion</b></td><td>Each location converts at a separate time (converted in parts; larger systems).</td></tr>
        <tr><td><b>Pilot conversion</b></td><td>Only <b>one location/department</b> uses the new system first to prove it works.</td></tr>
      </table>

      <hr style="border:0;border-top:1px solid var(--line);margin:26px 0" />
      <h2>Part 2 · Programming Languages &amp; Program Development</h2>
      <p>A <b>computer program</b> is a series of instructions that directs a computer to perform tasks.</p>
      <table>
        <tr><th>Generation / Type</th><th>Key Exam Facts</th></tr>
        <tr><td><b>1GL · Machine language</b> <span class="etag f24">Final 2024</span></td><td>Binary (0s &amp; 1s); the <b>ONLY language the computer directly recognizes</b>.</td></tr>
        <tr><td><b>2GL · Assembly language</b> <span class="etag f24">Final 2024</span></td><td>Symbolic instruction codes; a source program must be converted into <b>machine language</b> (NEVER machine → assembly!) before execution.</td></tr>
        <tr><td><b>3GL · Procedural language</b></td><td>Programmer specifies <b>WHAT</b> to do and <b>HOW</b> to do it (e.g., <b>C</b>, <b>COBOL</b> — business-oriented, English-like statements).</td></tr>
        <tr><td><b>OOP</b> (Object-Oriented) <span class="etag f24">Final 2024</span></td><td><b>Major benefit: ability to reuse and modify existing objects</b> (faster development, good for RAD, uses IDEs). Examples: <b>Java</b> (Sun Microsystems; JIT compiler converts bytecode), <b>.NET</b>, <b>C++</b> (extends C with objects <span class="etag f24">Final 2024</span>), <b>C#</b> (Microsoft, based on C++), Visual Studio (VB, VC++, VC#), Delphi, PowerBuilder.</td></tr>
        <tr><td><b>4GL</b> (Nonprocedural) <span class="etag f24">Final 2024</span></td><td>Enables users/programmers to access data in a database — e.g., <b>SQL</b>.</td></tr>
        <tr><td><b>Application generator / Macro</b></td><td>App generator creates code from a specification (often in DBMS). <b>Macro</b> = recorded/written statements automating an application task.</td></tr>
      </table>

      <div class="remember"><b>Compiler vs. Interpreter <span class="etag f24">Final 2024</span> <span class="etag f25">Final 2025 Essay</span> <span class="etag qb">Mock Essay</span></b>
        <ul>
          <li><b>Compiler</b>: Translates the <b>ENTIRE</b> source program into machine language <b>BEFORE</b> executing it. <b>Compiled programs run FASTER</b> than interpreted programs!</li>
          <li><b>Interpreter</b>: Converts and executes <b>ONE statement at a time</b> (easier to debug, runs slower).</li>
        </ul>
      </div>

      <h3>Web Development Languages <span class="etag f24">Final 2024</span></h3>
      <ul>
        <li><b>HTML</b>: A special <b>formatting (markup) language</b> for Web documents — <b>HTML is NOT a scripting language!</b> <span class="etag f24">Final 2024</span></li>
        <li><b>XHTML</b>: Markup language enabling sites to display more easily on mobile devices.</li>
        <li><b>XML</b>: Allows developers to create customized tags (WML subset for microbrowsers; RSS 2.0 &amp; ATOM are XML apps).</li>
        <li><b>Scripting languages</b> <span class="etag f24">Final 2024</span>: <b>JavaScript, Perl, PHP, Rexx, Tcl, VBScript</b> (use <b>CGI</b> to communicate between browser &amp; Web server).</li>
        <li><b>DHTML</b> (graphical interactivity), <b>Ruby on Rails</b> (OO database-driven sites), <b>Web 2.0 &amp; APIs</b> (let programmers interact with a site/OS), Web authoring tools (Dreamweaver, Expression Web, Flash, SharePoint Designer), Multimedia authoring (ToolBook, Director).</li>
      </ul>

      <h3>Program Development Cycle (6 Steps) &amp; Control Structures <span class="etag f24">Final 2024</span> <span class="etag qb">Mock</span></h3>
      <p><b>6 Steps (in order):</b> <b>1. Analyze requirements → 2. Design solution → 3. Validate design → 4. Implement design → 5. Test solution → 6. Document solution</b>.</p>
      <table>
        <tr><th>Control Structure</th><th>What It Does</th></tr>
        <tr><td><b>Sequence</b></td><td>Shows one or more actions following each other in order.</td></tr>
        <tr><td><b>Selection</b> <span class="etag f24">Final 2024</span></td><td>Tells the program <b>which action to take, based on a certain condition</b> (if-then-else, case).</td></tr>
        <tr><td><b>Repetition (Loop)</b> <span class="etag qb">Mock</span></td><td>Repeats one or more actions <b>as long as a condition is met</b>.</td></tr>
      </table>
    `
  }],
  cards: [
    ["Define Information System (IS).", "A collection of hardware, software, data, people, and procedures that work together to produce quality information."],
    ["5 SDLC Phases in order?", "1. Planning → 2. Analysis → 3. Design → 4. Implementation → 5. Operation, Support & Security."],
    ["What is the FIRST stage of SDLC?", "Planning (steering committee reviews requests, prioritizes, allocates resources, forms project team)."],
    ["4 Tests of Feasibility?", "Operational, Schedule, Technical, Economic."],
    ["Gantt chart vs. PERT chart?", "Both plan and schedule project time; Gantt uses horizontal bars, PERT is a network diagram with dependencies."],
    ["Main advantage of a Prototype?", "Users can work with the system before it is completed (working model / proof of concept)."],
    ["What are CASE tools?", "Computer-Aided Software Engineering software tools that support one or more SDLC activities."],
    ["Unit vs. Systems vs. Integration vs. Acceptance Test?", "Unit = 1 program. Systems = all programs in 1 app. Integration = app with OTHER apps. Acceptance = actual data by users."],
    ["Direct vs. Parallel vs. Phased vs. Pilot Conversion?", "Direct = stop old/start new on a date. Parallel = run both together. Phased = in parts. Pilot = 1 location first."],
    ["Compiler vs. Interpreter?", "Compiler translates ENTIRE program first (runs faster). Interpreter translates & executes ONE statement at a time."],
    ["Which language does the computer directly recognize?", "Machine language (1GL, binary). Assembly must be translated TO machine language (never the reverse!)."],
    ["Major benefit of OOP?", "Ability to reuse and modify existing objects. (C++ extends C with objects.)"],
    ["HTML vs. Scripting Languages?", "HTML is a formatting/markup language (NOT scripting!). Scripting: JavaScript, Perl, PHP, Rexx, Tcl, VBScript."],
    ["3 Control Structures?", "Sequence (in order), Selection (based on a condition: if-then-else/case), Repetition (loop while condition holds)."]
  ],
  essays: [
    {
      q: "What is the difference between a compiler and an interpreter in programming languages?",
      a: "A compiler translates an entire source program into machine language before executing it (compiled programs run faster; errors are reported after compilation). An interpreter converts and executes one code statement at a time (easier to debug immediately, but runs slower).",
      keywords: ["entire program", "before executing", "faster", "one statement at a time"],
      tag: "Final 2025 Essay"
    },
    {
      q: "List and briefly explain the five phases of the System Development Life Cycle (SDLC).",
      a: "1) Planning: steering committee reviews/approves requests, prioritizes, allocates resources, forms project team. 2) Analysis: preliminary investigation + detailed analysis → system proposal. 3) Design: acquire HW/SW + detailed physical design (database, I/O, program). 4) Implementation: develop programs, install & test, train users, convert. 5) Operation, support & security: maintenance, performance monitoring, security assessment.",
      keywords: ["Planning", "Analysis", "Design", "Implementation", "Operation, support, and security"],
      tag: "Final Review"
    },
    {
      q: "Compare the four conversion strategies and the four types of system testing.",
      a: "Conversion: Direct (stop old, start new on a certain date), Parallel (run old and new side by side), Phased (convert in parts), Pilot (one location/department tries it first). Testing: Unit (one program), Systems (all programs in one app), Integration (app works with other apps), Acceptance (new system works with actual data).",
      keywords: ["Direct", "Parallel", "Phased", "Pilot", "Unit", "Systems", "Integration", "Acceptance"],
      tag: "Final Review"
    },
    {
      q: "What is feasibility? Mention its four tests, and explain the three basic control structures.",
      a: "Feasibility measures how suitable system development will be to the organization: Operational, Schedule, Technical, and Economic. Control structures: Sequence (actions in order), Selection (action based on a condition: if-then-else/case), Repetition (repeats actions while a condition is met).",
      keywords: ["Operational", "Schedule", "Technical", "Economic", "Sequence", "Selection", "Repetition"],
      tag: "Final Review"
    }
  ],
  quiz: []
}
];
