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
    { title: "Live projects you can open", text: "Paraffin, RumeDio Shop and YT BG Player are real products. Click through them below and judge the work yourself." },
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
      desc: "An online marketplace for shoppers in Bangladesh. Customers browse mobiles, fashion, electronics and groceries, add items to a cart and pay with cash on delivery.",
      points: [
        "Product catalogue with a dedicated flash sale page",
        "Shopping cart, customer login and account registration",
        "My orders page where customers see their order history",
        "Location-based delivery pricing: Dhaka ৳60, outside Dhaka ৳120, free in Dhaka over ৳1,500",
        "Help and support centre for customers"
      ],
      tech: ["Single-page app", "Cash on delivery", "Hosted on Vercel"],   // <-- write the real tech stack
      live: "https://rumedio.vercel.app/#/",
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
