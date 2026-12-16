/* ====== EDIT ONLY THIS FILE TO CHANGE THE SITE CONTENT ====== */
const SITE = {
  name: "Ruhul Amin",                      // <-- your name
  role: "Web & Android Developer",                  // <-- your title
  tagline: "I build fast, mobile-friendly websites, online stores and Android apps, and I test every detail by hand before I hand it over.", // <-- hero er choto porichoy
  typed: ["websites", "Android apps", "online stores", "ideas with AI"],   // <-- words typed in the hero
  status: "Open for new projects",   // <-- green status in the hero; use "" to hide it
  location: "Bangladesh",
  education: { school: "Sylhet Engineering College", degree: "Electrical and Electronic Engineering" },
  cv: "",                                // put your CV PDF in downloads/, then write "downloads/cv.pdf"
  photo: "assets/photo.jpg",              // <-- put your photo in assets/ (initials show if missing)
  meta: [["Based in", "Bangladesh, working worldwide"], ["Reply time", "Within 24 hours"], ["Languages", "English & বাংলা"]],
  why: [
    { title: "Live projects you can open", text: "Paraffin and YT BG Player are real products, and RumeDio Shop is a working demo store. Click through them below and judge the work yourself." },
    { title: "Clear scope before I start", text: "You get a plain summary of what I will build, the timeline and the price. No surprises halfway through." },
    { title: "Tested on real screens", text: "I check every page on phone, tablet and desktop, and I read the AI-written code before it ships." }
  ],
  faq: [
    { q: "How do we start?", a: "Send me a short message about what you need. I reply within a day with questions, a timeline and a price." },
    { q: "Do you use AI to write code?", a: "Yes, and I say so openly. I use AI tools to move faster, then review, test and fix the result myself, so you get working software." },
    { q: "Can you work with my existing site or app?", a: "Yes. Share the link or the code and I will tell you what I can fix or add." },
    { q: "Will I get the source code?", a: "Yes. When the project is done I hand over the files and explain how to manage them." }
  ],
  about: [
    "I'm Ruhul Amin, an expert vibe coder who builds websites and apps by coding with AI, and an Electrical and Electronic Engineering student at Sylhet Engineering College.",
    "I don't build AI models. I use AI tools to write, test and ship code faster, then review the result with an engineer's problem-solving mindset. That is how I took RumeDio Shop, Paraffin and YT BG Player from idea to a working product.",
    "I care about clean results: fast, reliable and easy to use. I keep learning new AI tools and turn real problems into simple digital products."
  ],
  services: [
    { title: "AI-Assisted Development", text: "Websites and apps built by coding with AI tools, then reviewed and tested by hand for quality." },
    { title: "Websites & E-commerce", text: "Responsive websites and online stores with catalogue, cart, accounts and cash-on-delivery checkout, like RumeDio Shop." },
    { title: "Android Apps", text: "Focused Android apps, like YT BG Player for background listening." },
    { title: "Data Entry & Word Documents", text: "Accurate data entry, clean MS Word and Excel documents, tables and formatting, delivered on time." },
    { title: "Lab Reports, Assignments & Cover Pages", text: "Neatly formatted lab reports and assignments with professional cover pages. I also built a free Cover Page Maker you can try." },
    { title: "UI & Responsive Design", text: "Sharp interfaces that work smoothly on phones, tablets and desktops." }
  ],
  skills: [
    { group: "Coding with AI", items: ["Vibe coding", "Prompt engineering", "AI-assisted development"] },
    { group: "Web", items: ["HTML", "CSS", "JavaScript", "Responsive design", "Single-page apps"] },
    { group: "Mobile", items: ["Android", "Kotlin", "Media3"] },
    { group: "Tools", items: ["Git", "GitHub", "Vercel"] },
    { group: "Engineering", items: ["Electrical Engineering", "Electronics", "MATLAB", "AutoCAD"] },
    { group: "Documents & data entry", items: ["Data entry", "MS Word formatting", "MS Excel", "Lab reports", "Assignment formatting", "Cover page design"] }
  ],
  process: [
    { title: "Understand", text: "We talk through your goals, audience and budget so the scope is clear before any code is written." },
    { title: "Design", text: "I plan the structure and look first, so you can see the direction early and give feedback." },
    { title: "Build", text: "Clean, fast, mobile-friendly code, built with AI tools and checked by hand across screen sizes." },
    { title: "Launch", text: "I deploy it, make sure everything works and hand over what you need to manage it." }
  ],
  projects: [
    {
      title: "Paraffin (প্যারাফিন)",
      kind: "EdTech platform",
      facts: [["Platform", "Web"], ["Language", "Bangla"], ["Exams", "Admission, HSC, SSC, BCS"]],
      desc: "A Bangla EdTech platform for students in Bangladesh. It brings chapter-wise MCQ question banks, online model tests, live exams and result analysis into one place.",
      points: [
        "Chapter-wise MCQ question bank for Class 6-8, SSC, HSC, admission and BCS",
        "Live exams, model tests and quizzes with result analysis",
        "Courses, PDF books and notes in one place",
        "Vocab Baaz for English vocabulary and game-style learning",
        "Bookmarks and mentor support for students"
      ],
      tech: ["Web platform", "Bangla interface", "Exams & question bank"],
      live: "https://paraffin.tech/",
      code: "",
      image: "",
      file: ""
    },
    {
      title: "RumeDio Shop",
      kind: "Web app",
      facts: [["Platform", "Web"], ["Payments", "Cash on delivery"], ["Delivery", "Dhaka & all districts"]],
      desc: "A sample online store for shoppers in Bangladesh, running as a demo with sample products. Browse mobiles, fashion, electronics and groceries, add items to the cart and place a cash-on-delivery order.",
      points: [
        "Product catalogue with a dedicated flash sale page",
        "Shopping cart, customer login and account registration",
        "My orders page where customers see their order history",
        "Location-based delivery pricing: Dhaka ৳60, outside Dhaka ৳120, free in Dhaka over ৳1,500",
        "Help and support centre for customers"
      ],
      tech: ["Single-page app", "Cash on delivery", "Hosted on Vercel"],   // <-- write the real tech stack
      live: "/rumedio-demo",
      code: "",
      image: "",                           // screenshot: "assets/rumedio.jpg"
      file: ""
    },
    {
      title: "YT BG Player",
      kind: "Android app",
      facts: [["Platform", "Android 7.0+"], ["Version", "1.0"], ["Size", "9.4 MB"]],
      desc: "An Android app for listening in the background. Media keeps playing with notification controls while you use other apps or lock your screen.",
      points: [
        "Background playback with media notification controls",
        "Built-in download service",
        "Accepts shared links from other apps",
        "Works on Android 7.0 and above"
      ],
      tech: ["Android", "Kotlin", "Media3"],
      live: "",
      code: "",
      image: "",                           // app screenshot: "assets/ytbgplayer.jpg"
      file: "downloads/YT-BG-Player.apk",
      fileLabel: "APK · 9.4 MB",
      note: "To install: open the downloaded file and allow “Install unknown apps” for your browser if Android asks."
    }
  ],
  contact: {
    email: "ruhulamineasy@gmail.com",
    links: [
      // Add your profile URLs below. Empty ones stay hidden.
      { label: "Fiverr",   url: "" },
      { label: "Upwork",   url: "" },
      { label: "LinkedIn", url: "" },
      { label: "WhatsApp", url: "https://wa.me/8801933141533" },
      { label: "Facebook", url: "https://fb.com/ruhulamineasy" },
      { label: "GitHub",   url: "https://github.com/ruhul-amin33" }
    ]
  }
};

/* ====== LIVE DEMOS: shown in the "Live demos" section. Add, remove or reorder here. ====== */
SITE.demoIntro = "Don't take my word for it. Open any demo below, click around and judge the work yourself.";
SITE.demoFeature = {
  title: "Seven Layer Tea House",
  kind: "Sample business website",
  desc: "This is the kind of website I build for a shop, cafe or small business. A full menu, a cart that sends the order straight to WhatsApp, opening hours and a map, all working on phone and desktop.",
  points: ["Menu with prices and categories", "Order cart that sends the order on WhatsApp", "Opening hours and location", "Light and dark mode"],
  href: "/cafe-demo"
};
SITE.demos = [
  { title: "Paraffin", type: "Live website", desc: "Bangla EdTech platform: MCQ question bank, live exams and result analysis.", href: "https://paraffin.tech/", ext: true, cta: "Open live site", glyph: "P", t: "#136f8f" },
  { title: "RumeDio Shop", type: "Demo store", desc: "Online store demo with flash sale, cart, delivery pricing and cash-on-delivery checkout.", href: "/rumedio-demo", cta: "Open demo", glyph: "R", t: "#b4542f" },
  { title: "YT BG Player", type: "Android app", desc: "Background playback with notification controls. Install it on your phone.", href: "downloads/YT-BG-Player.apk", dl: true, cta: "Download APK", glyph: "▶", t: "#7a3fb0" },
  { title: "Machine Lab", type: "3D simulator", desc: "Wire a DC motor, generator and alternator on a 3D bench with live meters.", href: "/energy-lab", cta: "Open demo", image: "assets/machine-lab.svg" },
  { title: "Robotics World", type: "3D simulator", desc: "Build Arduino and ESP32 circuits on a 3D breadboard and run sketches.", href: "/breadboard", lab: "robotics", cta: "Open demo", glyph: "⚙", t: "#0d6b78" },
  { title: "Electronics II Lab", type: "3D simulator", desc: "Oscilloscope, function generator and amplifier circuits with live waveforms.", href: "/electronics-lab", lab: "electronics", cta: "Open demo", glyph: "∿", t: "#1d4f7a" },
  { title: "Typing Practice", type: "Web app", desc: "500 levels, sound, and progress saved to your account across devices.", href: "/typing", cta: "Open demo", glyph: "Aa", t: "#2f7d4f" },
  { title: "Learn Code", type: "Web app", desc: "Python, JavaScript, CSS, HTML and SQL lessons with a built-in compiler.", href: "/learn", cta: "Open demo", glyph: "</>", t: "#3b5bb0" },
  { title: "Cover Page Maker", type: "Web tool", desc: "Fill a form and download a print-ready A4 cover page as PDF or PNG.", href: "/cover", cta: "Open demo", glyph: "▤", t: "#a2672a" }
];
