const cvData = {
  "name": "Amanuel Tito",
  "role": "Senior Full-Stack Engineer",

  "contact": [
    { "label": "Email", "text": "emantweb@gmail.com", "link": "mailto:emantweb@gmail.com" },
    { "label": "Phone", "text": "+251 939 977 886", "link": "tel:+251939977886" },
    { "label": "Location", "text": "Kazanchis, Addis Ababa, Ethiopia", "link": null },
    { "label": "GitHub", "text": "github.com/emantggw", "link": "https://github.com/emantggw" },
    { "label": "LinkedIn", "text": "linkedin.com/in/emantggw", "link": "https://linkedin.com/in/emantggw" },
    { "label": "Telegram", "text": "t.me/emantggw", "link": "https://t.me/emantggw" },
    { "label": "Medium", "text": "medium.com/@emantggw", "link": "https://medium.com/@emantggw" }
  ],

  "summary": "Senior full-stack engineer architecting backend systems with Go, NestJS, PostgreSQL/pgvector, Firebase, Supabase, and Redis. Designs modular APIs, semantic search pipelines, background jobs, and real-time services for fintech, commerce, and media products. Built Josad (20k+ Telegram community), Gazeta, and Asayew.",

  "experience": [
    {
      "title": "Senior Mobile App Developer",
      "company": "Kacha DFS",
      "companyLink": "https://kacha.et/",
      "dates": "Jan 2026 - Present",
      "location": "Addis Ababa",
      "bullets": [
        "Develop IFB financing and partner-bank wallet applications, integrating mobile clients with financial-provider APIs.",
        "Maintain Kacha's digital wallet and payment platform serving thousands of users."
      ]
    },
    {
      "title": "Mobile App Section Head",
      "company": "Red-Cloud ICT Solutions",
      "companyLink": null,
      "dates": "Mar 2022 - Jan 2026",
      "location": "Addis Ababa",
      "bullets": [
        "Designed NestJS APIs for HuluBeje, covering order processing, real-time seat management, and delivery dispatch.",
        "Led the mobile division, setting architecture standards, reviewing code, and mentoring developers.",
        "Built CNDroid Mobile POS with ERP integration and receipt printing for merchants."
      ]
    }
  ],

  "education": {
    "degree": "BSc, Computer Science",
    "school": "Arba Minch University Institute of Technology",
    "dates": "2018 - 2021",
    "location": "Arba Minch",
    "meta": "Graduated Oct 2021, <b>CGPA 3.86 / 4.00</b>"
  },

  "skills": [
    { "group": "Backend Architecture", "items": ["Go", "NestJS", "Node.js", "TypeScript", "Clean Architecture", "REST APIs", "JWT / OAuth", "WebSockets"] },
    { "group": "Data Platforms", "items": ["PostgreSQL", "pgvector", "Redis", "Firebase / Firestore", "Supabase", "Data Modeling", "Caching"] },
    { "group": "Infrastructure & Ops", "items": ["Asynq", "Bull / BullMQ", "Docker", "Ubuntu VPS", "Grafana", "CI/CD", "Automated Testing", "Code Review"] },
    { "group": "AI, ML & Automation", "items": ["Python", "Flask", "ONNX Runtime (E5)", "SVM / BERT", "Telegraf", "Telegram Bot API", "MTProto"] },
    { "group": "Web, Mobile & Security", "items": ["Flutter", "Dart", "Android (Kotlin, Compose, Java)", "Next.js", "Firebase App Check", "Spec-driven development"] }
  ],

  "projectGroups": [
    {
      "title": "Professional Projects",
      "items": [
        {
          "name": "HuluBeje Super App",
          "desc": "Commerce super app with 50k+ downloads, backed by NestJS and Redis for ordering and real-time seat data.",
          "stack": "Flutter, Firebase, NestJS, Redis, .NET Core",
          "links": [
            { "label": "Google Play", "url": "https://play.google.com/store/apps/details?id=com.cnetsoftwares.cnetpay_client&hl=en&gl=US" }
          ]
        },
        {
          "name": "Kacha Mobile App",
          "desc": "Digital wallet and payment platform integrating partner-bank APIs, onboarding, and KYC flows.",
          "stack": "Flutter, Firebase, FinTech APIs",
          "links": [
            { "label": "Google Play", "url": "https://play.google.com/store/apps/details?id=com.kachadfs.customer&pli=1" }
          ]
        },
        {
          "name": "Berhan Derash (Loan App)",
          "desc": "Mobile financing application supporting cash loans, salary advances, and school loans.",
          "stack": "Flutter, Financial APIs, KYC",
          "links": [
            { "label": "Google Play", "url": "https://play.google.com/store/apps/details?id=com.berhan.berhanfinancing" }
          ]
        },
        {
          "name": "Hibir Digital (Hibret Bank)",
          "desc": "Mobile financing application for Hibret Bank delivered on a shared white-label Flutter core.",
          "stack": "Flutter, White-Label Financing, KYC",
          "links": [
            { "label": "Google Play", "url": "https://play.google.com/store/apps/details?id=com.hibret.hibirdigital" }
          ]
        },
        {
          "name": "HuluBeje Delivery Driver",
          "desc": "Companion delivery-driver app and dispatch integration for real-time order updates.",
          "stack": "Flutter, NestJS, Supabase",
          "links": [
            { "label": "Google Play", "url": "https://play.google.com/store/apps/details?id=com.redcloud.hulubeje_delivery_driver" }
          ]
        },
        {
          "name": "Dispatcher & Red Cache APIs",
          "desc": "Order dispatch engine and real-time seat caching services linking cinema ERP and delivery drivers.",
          "stack": "NestJS, Redis, Supabase",
          "links": []
        }
      ]
    },
    {
      "title": "Personal Projects",
      "items": [
        {
          "name": "Josad - AI Job Discovery",
          "desc": "Modular NestJS platform serving a 20k+ Telegram community with job ingestion, Python ML, and Next.js portals.",
          "stack": "NestJS, Python, Firestore, Redis, Bull, Next.js",
          "links": [
            { "label": "josad.net", "url": "https://josad.net" },
            { "label": "Telegram", "url": "https://t.me/josad_software" }
          ]
        },
        {
          "name": "Gazeta - Smart Feed Reader",
          "desc": "Multilingual feed app that aggregates multiple sources, removes duplicates, and learns from user interactions.",
          "stack": "Go, PostgreSQL, pgvector, Redis, ONNX, Flutter",
          "links": [
            { "label": "Google Play", "url": "https://play.google.com/store/apps/details?id=com.terara.gazeta" }
          ]
        },
        {
          "name": "Asayew - Telegram Ad Marketplace",
          "desc": "Modular NestJS marketplace with transactional wallet purchases, Bull scheduling, and bilingual Next.js dashboards.",
          "stack": "NestJS, Firestore, Redis, Bull, Telegraf, Next.js",
          "links": [
            { "label": "asayew.com", "url": "https://asayew.com" },
            { "label": "Bot", "url": "https://t.me/asayew_bot" }
          ]
        },
        {
          "name": "Yaz - Read-It-Later Link Saver",
          "desc": "Minimalist link saver capturing URLs from any app with scheduled reminders for saved reads.",
          "stack": "Android, Kotlin, Jetpack Compose, Room",
          "links": [
            { "label": "Google Play", "url": "https://play.google.com/store/apps/details?id=com.terara.yaz" }
          ]
        },
        {
          "name": "Organic - Mindfulness & Habits",
          "desc": "Focus and habit-building app with guided breathing, distraction shielding, and daily micro-lessons.",
          "stack": "Android, Kotlin, Jetpack Compose, Clean Arch",
          "links": [
            { "label": "Google Play", "url": "https://play.google.com/store/apps/details?id=com.terara.organic" }
          ]
        }
      ]
    }
  ],

  "packages": [
    { "name": "AnimatedMilestone", "link": "https://pub.dev/packages/animated_milestone" },
    { "name": "AnimatedReactButton", "link": "https://pub.dev/packages/animated_react_button" },
    { "name": "ConfirmationSuccess", "link": "https://pub.dev/packages/confirmation_success" },
    { "name": "WoHttp", "link": "https://pub.dev/packages/wo_http" }
  ],

  "certifications": [
    { "name": "Generative AI: Beyond Chatbot", "issuer": "Google", "date": "Dec 2026" },
    { "name": "Software Architecture & System Design Course", "issuer": "SysDesAI", "date": "Sep 2026" },
    { "name": "Understanding Agentic AI", "issuer": "Agent Academy", "date": "Jun 2026" },
    { "name": "Huawei Innovation Competition Award", "issuer": "Huawei", "date": "Aug 2021" },
    { "name": "CISCO Intro to Cybersecurity", "issuer": "Cisco", "date": "Jan 2020" },
    { "name": "CISCO Intro to IoT", "issuer": "Cisco", "date": "Jan 2020" }
  ],

  "languages": [
    { "name": "Amharic", "level": "Native" },
    { "name": "English", "level": "Proficient" }
  ],

  "moreWork": { "text": "More work on", "linkText": "github.com/emantggw", "link": "https://github.com/emantggw" }
};
