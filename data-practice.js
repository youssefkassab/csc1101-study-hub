window.GLOSSARY = [
  ["ALU", "Arithmetic logic unit. Performs arithmetic, comparison, and logical operations."],
  ["Application software", "Programs that help users perform specific tasks."],
  ["ASCII", "Widely used coding scheme that represents characters as bits."],
  ["Bit / byte", "Bit is 0 or 1. Byte is 8 bits."],
  ["Booting", "Starting or restarting a computer."],
  ["Cache", "Fast memory that stores frequently used instructions and data."],
  ["Cloud storage", "Internet service that stores files off the local device."],
  ["Control unit", "Processor part that directs and coordinates operations."],
  ["Database", "Organized collection of data that can be accessed, retrieved, and used."],
  ["DBMS", "Database management system software."],
  ["Domain name", "Text version of an IP address."],
  ["Field / record", "Field is one category of data. Record is a group of related fields."],
  ["Firewall", "Utility that blocks unauthorized access."],
  ["GUI", "Graphical user interface with menus and visual images."],
  ["HTTP", "Protocol that defines how Web pages transfer."],
  ["IP address", "Number that uniquely identifies a device on the Internet."],
  ["Machine cycle", "Fetch, decode, execute, store."],
  ["Motherboard", "Main circuit board of the system unit."],
  ["Operating system", "System software that coordinates hardware and software activities."],
  ["Primary key", "Field that uniquely identifies a record."],
  ["RAM", "Volatile main memory."],
  ["ROM", "Nonvolatile memory with permanent instructions, often firmware."],
  ["SDLC", "System development life cycle."],
  ["SQL", "Query language for relational databases. A 4GL."],
  ["SSD", "Solid-state drive using flash memory."],
  ["System software", "Operating systems and utility programs."],
  ["URL", "Unique address of a Web page."],
  ["Virtual memory", "Storage used as extra RAM. Slower than RAM."],
  ["VoIP", "Voice communication over the Internet."],
  ["Web server", "Computer that delivers requested Web pages."]
];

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

window.MIDTERM = {
  title: "Midterm model · Fall 2026",
  note: "From the course midterm model answer. Essay answers follow the instructors’ key, including their wording.",
  mcq: [
    {q:"A computer has 4 bytes of data. How many bits is that?", choices:["8","16","32","64"], a:2, why:"4 × 8 = 32 bits."},
    {q:"A Web page may contain a built-in connection to another page called a ____.", choices:["portal","link","directory","index"], a:1, why:"A link connects pages."},
    {q:"Which component performs arithmetic and logical operations?", choices:["Control Unit","Power Supply","ALU","Motherboard"], a:2, why:"The ALU does arithmetic and logic."},
    {q:"Which memory is typically volatile?", choices:["ROM","Flash memory","RAM","SSD"], a:2, why:"RAM loses contents without power."},
    {q:"Primary purpose of cache memory?", choices:["Power the CPU","Reduce time to access frequently used data","Permanently store every file","Connect external devices"], a:1, why:"Cache speeds access to frequent items."},
    {q:"Which is an operating system?", choices:["Google Chrome","Linux","Microsoft Word","Adobe Photoshop"], a:1, why:"Linux is an OS."},
    {q:"Which device digitizes paper documents?", choices:["Scanner","Speaker","Projector","Plotter"], a:0, why:"A scanner creates a digital file from paper."},
    {q:"Which number system uses only 0 or 1?", choices:["Binary","Decimal","Octal","Hexadecimal"], a:0, why:"Binary is base 2."},
    {q:"Which device captures sound as input?", choices:["Speaker","Headphones","Microphone","Projector"], a:2, why:"A microphone is the sound input device."},
    {q:"Which is NOT a storage device?", choices:["USB flash drive","SSD","RAM","Hard disk"], a:2, why:"RAM is memory. The original paper also listed Mouse; both RAM and a mouse are not storage. The course distinction to remember is RAM = memory."}
  ],
  tf: [
    {q:"Application software helps users perform specific tasks.", a:true, why:"That is the definition of application software."},
    {q:"A database query can search for specific information.", a:true, why:"A query requests specific data."},
    {q:"An SSD is an example of secondary storage.", a:true, why:"SSDs keep data after power off."},
    {q:"The CPU is an output device.", a:false, why:"The CPU processes. It is not an output device."},
    {q:"The monitor is an input device.", a:false, why:"A monitor is an output device."}
  ],
  essays: [
    {
      q: "Explain the main stages of the machine cycle, with a practical example.",
      a: "Course key mapping: Fetch — enter data, example typing 1+2. Decode — control unit encodes into binary. Execute — ALU calculates 1+2. Store — save 3 and show it on the screen. Also memorize the textbook machine cycle: fetch the instruction, decode it, execute it, store the result. Do not mix this with input-process-output-storage unless the question asks for the information processing cycle."
    },
    {
      q: "Compare Web server, Web site, and Web application.",
      a: "Web server: a computer that delivers requested Web pages. Web site: a collection of related Web pages and associated items. Web application: a site that lets users access and interact with software from any connected device."
    }
  ]
};

window.FINAL = {
  title: "Final 2023/2024 · Model 2",
  note: "Practice version of the scanned final. Answers are reasoned from the lecture slides.",
  tf: [
    ["One drawback of multiprocessing is that it tends to reduce a computer’s processing speed.", false, "Multiprocessing is meant to increase speed by using more than one processor."],
    ["In a multitasking environment, many programs run in the foreground, while one program remains in the background.", false, "Usually one foreground program interacts with the user; others can run in the background."],
    ["Data redundancy in a data storage system always decreases the chance of errors.", false, "Redundancy increases inconsistency and errors."],
    ["A database uses characteristics such as field size and data type to define each field.", true, "Fields have name, size, and data type."],
    ["The field size defines the minimum number of characters a field can contain.", false, "Field size is the maximum number of characters."],
    ["Most antivirus programs also protect against worms and Trojan horses.", true, "Modern antivirus tools target multiple malware types."],
    ["Amazon EC2 and Amazon S3 are examples of cloud storage providers at the enterprise level.", true, "S3 is cloud storage. EC2 is cloud computing infrastructure often grouped with enterprise cloud services on this exam."],
    ["Users subscribe to a cloud storage service in order to access files on the Internet from any computer.", true, "Access from anywhere is a main cloud reason."],
    ["In the machine cycle, Fetching is the process of translating an instruction into signals the computer can execute.", false, "Fetching retrieves the instruction. Decoding translates it."],
    ["Streaming allows users to access and use a file while it is transmitting.", true, "Streaming plays media as it arrives."],
    ["Serial technology uses radio waves to transmit data between two devices.", false, "Serial links are typically wired. Bluetooth uses radio waves."],
    ["Each time you start a computer, the operating system is loaded from the computer’s hard disk into memory.", true, "The OS is copied from disk into RAM at startup."],
    ["When you save a document, the computer transfers the document from a storage medium to memory.", false, "Saving writes from memory to storage."],
    ["The control unit is the component of the processor that performs arithmetic, comparison, and other operations.", false, "That job belongs to the ALU."],
    ["When a computer’s power is turned off, volatile memory does not lose its contents.", false, "Volatile memory loses contents without power."],
    ["For each system development project, a company usually forms a project team.", true, "Planning forms a project development team."],
    ["The first stage of system development is called implementation.", false, "The first stage is planning."],
    ["The main advantage of a prototype is users can work with the system before it is completed.", true, "A prototype is a working model."],
    ["A Web database usually resides on a database server.", true, "The database lives on a server and is reached through the Web."],
    ["A user of a relational database refers to a record as a column.", false, "A record is a row. A field is a column."],
    ["When users modify data using the database approach, they must change all files instead of just one file.", false, "The database approach changes shared data in one place."],
    ["Encryption is the process of encoding data and information into an unreadable form.", true, "Encryption protects data by encoding it."],
    ["C++ includes all the elements of the C language plus additional features for working with objects.", true, "C++ extends C with object-oriented features."],
    ["The main disadvantage of compiled programs is that they do not run as fast as interpreted programs.", false, "Compiled programs usually run faster."],
    ["A programmer must convert machine language into assembly language before the computer can execute the program.", false, "The computer executes machine language. Assembly is translated into machine language."],
    ["An integration test verifies that all programs in an application work with other applications.", true, "Integration testing checks interaction with other applications."],
    ["A network administrator is a program that monitors network performance.", false, "A network administrator is a person. A performance monitor is the program."],
    ["Virtual memory is faster than RAM.", false, "Virtual memory uses slower storage."],
    ["The distance between a hard disk’s read/write head and the platter is about 1/10 of an inch.", false, "The head floats extremely close to the platter, far less than 1/10 inch."],
    ["The access time of memory is slow, compared with the access time of storage devices.", false, "Memory access is faster than storage access."]
  ],
  mcq: [
    {q:"A ____ is a connection within the data in a database.", choices:["table","row","column","relationship"], a:3, why:"A relationship links data."},
    {q:"A(n) ____ database stores data in tables of rows and columns.", choices:["relational","object-oriented","hierarchical","multidimensional"], a:0, why:"Relational = tables."},
    {q:"Most of today’s computers improve processing times with ____.", choices:["indices","cache","expansion cards","cooling"], a:1, why:"Cache stores frequent items."},
    {q:"A ____ is a request for specific data from the database.", choices:["form","report","capture","query"], a:3, why:"A query asks for specific data."},
    {q:"A data ____ contains data about each file and each field.", choices:["log","warehouse","model","dictionary"], a:3, why:"Data dictionary = metadata."},
    {q:"A ____ is a collection of data organized for access, retrieval, and use.", choices:["database","spreadsheet","server","webbase"], a:0, why:"That is the database definition."},
    {q:"A pop-up ____ stops pop-up ads.", choices:["blocker","driver","stopper","monitor"], a:0, why:"Pop-up blocker."},
    {q:"To defragment a disk means to ____.", choices:["slow it down","reorganize it","diagnose problems","repair physical damage only"], a:1, why:"Defragmenting reorganizes files and free space."},
    {q:"The first version of Windows was developed in the mid-____.", choices:["1960s","1970s","1980s","1990s"], a:2, why:"Mid-1980s."},
    {q:"ROM chips called ____ contain permanently written data, instructions, or information.", choices:["hardware","firmware","stoneware","courseware"], a:1, why:"Firmware is permanent software."},
    {q:"Printer resolution is measured in ____.", choices:["pixels","hertz","dots per inch","pages per minute"], a:2, why:"dpi."},
    {q:"____ allows users to speak to other users over the Internet.", choices:["WBT","VoIP","E-learning software","DL"], a:1, why:"Voice over IP."},
    {q:"The ____ control structure tells the program which action to take based on a condition.", choices:["selection","sequence","repetition","compile"], a:0, why:"Selection chooses a path."},
    {q:"Which is not a type of disk controller?", choices:["SATA","EIDE","SCSI","UMD"], a:3, why:"UMD is not a disk controller in this course list."},
    {q:"A disk ____ consists of a chip and circuits that control transfer of data to and from a disk.", choices:["controller","indexer","router","tablet"], a:0, why:"Disk controller."},
    {q:"A group of two or more integrated hard disks is called a ____.", choices:["pocket","RAID","UFC","baseline"], a:1, why:"RAID."},
    {q:"A ____ is a duplicate of a file, program, or disk that can be used if the original is lost.", choices:["cache","home site","backup","baseline"], a:2, why:"Backup."},
    {q:"Which is a magnetic storage medium?", choices:["DVD","hard disk","ExpressCard","flash memory card"], a:1, why:"Hard disks use magnetic particles."},
    {q:"Which is not a scripting language?", choices:["HTML","Tcl","Rexx","Perl"], a:0, why:"HTML is markup."},
    {q:"A major OOP benefit is the ability to ____.", choices:["write code that executes very fast","reuse and modify existing objects","write code that uses very little memory","write system software"], a:1, why:"Reuse objects."},
    {q:"____ products are software tools designed to support one or more SDLC activities.", choices:["Feasibility","Prototyping","Mockup","CASE"], a:3, why:"CASE tools."},
    {q:"____ is a query language that allows users to manage, update, and retrieve data.", choices:["SQL","QBE","XML","QBA"], a:0, why:"SQL."},
    {q:"Which is NOT a type of operating system?", choices:["Wireless","stand-alone","server","embedded"], a:0, why:"Wireless is not an OS type."},
    {q:"With a ____, users interact with menus and visual images.", choices:["command-line interface","menu-driven interface","performance-monitor interface","graphical user interface (GUI)"], a:3, why:"GUI."},
    {q:"Which has the longest life expectancy?", choices:["microfilm","CDs","hard disks","DVDs"], a:0, why:"Microfilm is archival."},
    {q:"A tape ____ reads and writes data on a tape.", choices:["reader","drive","port","adapter"], a:1, why:"Tape drive."},
    {q:"____ is a private combination of characters associated with the user name.", choices:["folder","user name","Password","cipher"], a:2, why:"Password."},
    {q:"A performance ____ reports information about computer resources and devices.", choices:["monitor","manager","reporter","roster"], a:0, why:"Performance monitor."},
    {q:"____ means the operating system automatically configures new devices as you install them.", choices:["Virtual memory","Page logging","Operational buffering","Plug and Play"], a:3, why:"Plug and Play."},
    {q:"Some users choose ____ storage instead of storing data locally.", choices:["dynamic","static","router","cloud"], a:3, why:"Cloud storage."}
  ]
};
