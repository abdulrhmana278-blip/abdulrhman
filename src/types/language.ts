export type Language = 'ar' | 'en';

export const translations = {
  ar: {
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      projects: 'الأعمال',
      academic: 'الشهادات',
      about: 'عني',
      contact: 'تواصل',
    },
    hero: {
      greeting: 'مرحباً، أنا',
      name: 'عبد الرحمن عمرو',
      title: 'متخصص في وكلاء الذكاء الاصطناعي وتدريب النماذج',
      subtitle:
        'أبني وكلاء ذكاء اصطناعي أذكياء وأنظمة وكلاء متعددة | متخصص في السحابة والبنية التحتية | متخصص في إعادة تدريب النماذج وبيانات اللغة العربية',
      cta: 'تواصل معي',
    },
    services: {
      title: 'خدماتي',
      subtitle: 'حلول متكاملة للوكلاء والبنية التحتية وتدريب النماذج',
      items: {
        agents: {
          title: 'تطوير حلول الذكاء الاصطناعي والوكلاء المتعددين',
          description:
            'تصميم أنظمة وكلاء منفردة ومتعددة لأتمتة العمليات، وتنفيذ أنظمة RAG للاسترجاع الذكي للمستندات وإدارة المعرفة المؤسسية.',
        },
        servers: {
          title: 'إدارة الخوادم والبنية التحتية Ubuntu',
          description:
            'إعداد خوادم Ubuntu وتحصينها وتحسينها لاستضافة نماذج الذكاء الاصطناعي وسير عمل الأتمتة بسلاسة.',
        },
        training: {
          title: 'تدريب النماذج وإعادة تدريبها ومعالجة البيانات العربية',
          description:
            'إعادة تدريب نماذج الذكاء الاصطناعي وضبطها ثم تقييم مخرجاتها، وتعليق مجموعات بيانات عربية متخصصة عالية الجودة، مع تخصص في الخط العربي ومعالجة النصوص.',
        },
      },
    },
    projects: {
      title: 'أعمالي',
      subtitle: 'وكلاء وأنظمة وأدوات بنيتها، والمنشور منها تقدر تفتحه',
      items: {
        argus: {
          title: 'Argus AI',
          description:
            'وكيل عام يستطيع التحكم في الكمبيوتر والبحث عبر الويب وإنشاء الملفات بصيغ مختلفة.',
        },
        vira: {
          title: 'Vira AI',
          description:
            'وكيل إداري متخصص في العقارات، يتولى كامل الأعمال العقارية الإدارية من الحجز إلى التقارير.',
        },
        yaqut: {
          title: 'Yaqut AI',
          description:
            'وكيل متعدد الوكلاء متخصص في الخط العربي: التعليم والتصحيح والنقد الفني والبحث العلمي الأكاديمي.',
        },
        stok: {
          title: 'Stok AI',
          description:
            'بوت واتساب عربي ذكي يتابع المخزون ويقدم تقارير المبيعات والأرباح والنقص لحظياً.',
        },
        nlp: {
          title: 'NLP AI',
          description:
            'تطبيق سطح مكتب يستقبل النص بنافذة سياق تبلغ 250,000 حرف، لتنظيف النصوص العربية ومعالجتها وتقطيعها، صُنع ليقدم لطلاب معالجة اللغة تعلماً عملياً.',
        },
        pharm: {
          title: 'Pharm AI',
          description:
            'مساعد صيدلي يراقب المبيعات وحركة المخزون ويقدم تقارير دورية، مدعوم بقاعدة بيانات واسعة للأدوية وموادها واستخداماتها.',
        },
        rscholar: {
          title: 'rscholar',
          description:
            'نظام متعدد الوكلاء لمراجعة الأدبيات العلمية بـPython من غير مكتبات خارجية. كل اقتباس لازم يتلاقى حرفيًا في المصدر، وكل رقم في المسودة لازم يكون في نص مسترجع، وفيه بوابة موافقة بشرية.',
        },
        khatbench: {
          title: 'KhatBench',
          description:
            'بنشمارك من ١٠٠ سؤال اختيار من متعدد في الخط العربي، منشور على Kaggle بلوحة نتائج عامة، ومعه ورقة بـDOI على Zenodo.',
        },
        vetpy: {
          title: 'vetpy',
          description:
            'أداة سطر أوامر بتفحص مشاريع Python وتطبع الأخطاء على طريقة مترجم Rust. منشورة على PyPI.',
        },
        linez: {
          title: 'linez',
          description:
            'أداة بتعد أسطر الكود والتعليقات والفراغات لكل لغة أو مجلد، مبنية للترمنال على الموبايل. منشورة على PyPI.',
        },
        minivecdb: {
          title: 'MiniVecDB',
          description:
            'قاعدة بيانات متجهات مدمجة مكتوبة بـRust، بتشتغل جوه التطبيق من غير سيرفر. لسه مش منشورة.',
        },
        agentwatch: {
          title: 'Agent-watch',
          description:
            'بوابة تحكم للوكلاء: كل فعل حساس بيقف لحد ما إنسان يوافق، مع سجل كامل لمين وافق وامتى وليه، وسياسات بتحدد الخطير من غيره. لسه مش منشورة.',
        },
      },
      publishedTitle: 'نماذج وبيانات وأوراق منشورة',
      published: {
        modelArabic: {
          label: 'Arabic LoRA — Qwen2.5-1.5B',
          desc: 'إضافة LoRA على Qwen2.5-1.5B للتدريب على النحو والصرف واللغة العربية.',
        },
        modelCalligraphyV2: {
          label: 'Calligraphy LoRA v2',
          desc: 'إضافة LoRA على Qwen2.5-1.5B للخط العربي، النسخة الثانية.',
        },
        modelCalligraphyOrnament: {
          label: 'Calligraphy & Ornament LoRA',
          desc: 'إضافة LoRA على Qwen2.5-1.5B للخط العربي والزخرفة الإسلامية، تجريبية.',
        },
        dsArabicMultitask: {
          label: 'Arabic Multitask Dataset',
          desc: 'مجموعة بيانات عربية متعددة المهام: نحو وصرف وإعراب وإملاء ومرادفات وتشكيل وفهم مقروء. نسخة أولية.',
        },
        dsDialects: {
          label: 'Arabic Dialects Dataset',
          desc: 'مجموعة بيانات للهجات العربية: تصنيف اللهجة، وأزواج متوازية، وتحليل المشاعر. نسخة أولية.',
        },
        dsCalligraphyOrnament: {
          label: 'Calligraphy & Ornament Dataset',
          desc: 'مجموعة بيانات متعددة الوسائط للخط العربي والزخرفة. نسخة أولية.',
        },
        dsHeritage: {
          label: 'Islamic Heritage Dataset',
          desc: 'مجموعة بيانات في التراث الإسلامي والعمارة الإسلامية. نسخة أولية.',
        },
        dsElrfaiImages: {
          label: 'Calligraphy Images — Elrfai',
          desc: '١٦٦ صورة خط للخطاط محمد الرفاعي، منشورة كمجموعة صور.',
        },
        dsHospitalPharma: {
          label: 'Hospital Pharma Data',
          desc: 'بيانات يومية لحركة صيدلية مستشفى على Kaggle.',
        },
        paperKhatBench: {
          label: 'KhatBench Paper (DOI)',
          desc: 'ورقة KhatBench على Zenodo بـDOI ثابت، أول عمل قابل للاستشهاد.',
        },
      },
    },
    academic: {
      title: 'الشهادات والشارات المهنية',
      subtitle: 'شارات معتمدة',
      description:
        '8 شارات مهارية معتمدة من Google Cloud، و12 شارة موثقة من Microsoft Azure متخصصة في وكلاء AI ومعمارية الوكلاء المتعددين، و3 شهادات من Amazon AWS، إضافة إلى شهادة Azure AI Foundry في تحليل النصوص وتطبيقات معالجة اللغة الطبيعية، وتدريب معتمد في أساسيات الأمن السيبراني والاختراق الأخلاقي.',
      stats: {
        google: 'شارات Google Cloud',
        microsoft: 'شارات Microsoft Azure',
        aws: 'شهادات Amazon AWS',
      },
    },
    about: {
      title: 'من أنا',
      subtitle: 'بناء وكلاء ذكاء اصطناعي يعملون في الواقع',
      description1:
        'أنا متخصص في الذكاء الاصطناعي، أجتهد في بناء حلول ذكية قابلة للتوسع، وتركيزي الأساسي على وكلاء الذكاء الاصطناعي وأنظمة الوكلاء المتعددة. تمتد خبرتي إلى أنظمة RAG، وتكامل API، وإعداد بيئات Ubuntu Server لتشغيل أعباء عمل الذكاء الاصطناعي ونشرها.',
      description2:
        'إلى جانب معمارية الأنظمة، أعمل على إعادة تدريب النماذج الذكية وضبطها، وأستكمل ذلك بتخصصي في البيانات العربية، مع تركيز خاص على تحسين معالجة اللغة العربية وإثراء مجموعات بيانات الخط والنصوص العربية.',
      mission: 'المهمة',
      vision: 'الرؤية',
      missionText:
        'بناء وكلاء ذكاء اصطناعي وأنظمة ذكية تؤتمت العمليات وترفع كفاءة المؤسسات',
      visionText:
        'ذكاء اصطناعي يعمل بالعربية، مدعوم ببيانات عالية الجودة ويخدم المستخدم العربي بصورة أصيلة',
    },
    footer: {
      title: 'تواصل معي',
      subtitle:
        'جاهز للتعاون في وكلاء الذكاء الاصطناعي وإعادة تدريب النماذج ومعالجة البيانات العربية',
      form: {
        name: 'الاسم',
        email: 'البريد الإلكتروني',
        message: 'الرسالة',
        send: 'إرسال',
        sending: 'جارٍ الإرسال...',
        success: 'تم إرسال رسالتك بنجاح!',
        error: 'حدث خطأ أثناء الإرسال، حاول مرة أخرى أو تواصل معي عبر القنوات المباشرة.',
      },
      social: 'تابعني',
      rights: 'جميع الحقوق محفوظة',
    },
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      projects: 'Projects',
      academic: 'Certificates',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      greeting: 'Hello, I am',
      name: 'Abd El Rahman Amr',
      title: 'AI Agents Specialist & AI Model Trainer',
      subtitle:
        'Building Intelligent AI Agents & Multi-Agent Systems | Cloud & Infrastructure Specialist | AI Model Trainer & Arabic Data Specialist',
      cta: 'Contact Me',
    },
    services: {
      title: 'My Services',
      subtitle: 'Integrated agents, infrastructure and model training solutions',
      items: {
        agents: {
          title: 'AI & Multi-Agent Development',
          description:
            'Architecting custom single and multi agent workflows to automate business processes, and implementing RAG systems for intelligent document retrieval and enterprise knowledge management.',
        },
        servers: {
          title: 'Server Administration & Infrastructure',
          description:
            'Setting up, hardening, and optimizing Ubuntu servers to host AI models and automation workflows smoothly.',
        },
        training: {
          title: 'AI Model Training & Arabic Data Processing',
          description:
            'Retraining and fine-tuning AI models, evaluating their outputs, and annotating specialized high quality Arabic datasets, with a specialty in Arabic calligraphy and text processing.',
        },
      },
    },
    projects: {
      title: 'My Work',
      subtitle: 'Agents, systems and tools I built, and the published ones are open to check',
      items: {
        argus: {
          title: 'Argus AI',
          description:
            'A general-purpose agent that can control the computer, search the web, and create files in different formats.',
        },
        vira: {
          title: 'Vira AI',
          description:
            'A real-estate focused administrative agent that handles the full scope of property administrative work, from bookings to reports.',
        },
        yaqut: {
          title: 'Yaqut AI',
          description:
            'A multi-agent system specialized in Arabic calligraphy: teaching, correction, artistic critique, and academic research.',
        },
        stok: {
          title: 'Stok AI',
          description:
            'A smart Arabic WhatsApp bot that tracks inventory and delivers real-time sales, profit, and shortage reports.',
        },
        nlp: {
          title: 'NLP AI',
          description:
            'A desktop app that ingests text with a 250,000-character context window to clean, process, and split Arabic text, built to give NLP students hands-on practice.',
        },
        pharm: {
          title: 'Pharm AI',
          description:
            'A pharmacist assistant monitoring sales and stock movement with periodic reports, backed by an extensive database of drugs, their materials, and uses.',
        },
        rscholar: {
          title: 'rscholar',
          description:
            'A multi-agent system for academic literature review in pure Python, no dependencies. Every quote must appear verbatim in a source, every number in the draft must be in retrieved text, and a human approval gate runs before execution.',
        },
        khatbench: {
          title: 'KhatBench',
          description:
            'A 100-item multiple-choice benchmark for Arabic calligraphy, published on Kaggle with a public leaderboard, plus a paper with a DOI on Zenodo.',
        },
        vetpy: {
          title: 'vetpy',
          description:
            'A command-line checker for Python projects that prints errors the way the Rust compiler does. Published on PyPI.',
        },
        linez: {
          title: 'linez',
          description:
            'A CLI that counts code, comment and blank lines per language, folder or file, built for the terminal on a phone. Published on PyPI.',
        },
        minivecdb: {
          title: 'MiniVecDB',
          description:
            'An embedded vector database written in Rust that runs inside the application with no server. Not published yet.',
        },
        agentwatch: {
          title: 'Agent-watch',
          description:
            'A control gate for agents: every sensitive action pauses until a human approves it, with a full audit trail of who approved, when and why, and policies that decide what counts as sensitive. Not published yet.',
        },
      },
      publishedTitle: 'Published models, datasets and papers',
      published: {
        modelArabic: {
          label: 'Arabic LoRA — Qwen2.5-1.5B',
          desc: 'A LoRA adapter on Qwen2.5-1.5B trained for Arabic grammar, morphology and language.',
        },
        modelCalligraphyV2: {
          label: 'Calligraphy LoRA v2',
          desc: 'A LoRA adapter on Qwen2.5-1.5B for Arabic calligraphy, second version.',
        },
        modelCalligraphyOrnament: {
          label: 'Calligraphy & Ornament LoRA',
          desc: 'An experimental LoRA adapter on Qwen2.5-1.5B for Arabic calligraphy and Islamic ornament.',
        },
        dsArabicMultitask: {
          label: 'Arabic Multitask Dataset',
          desc: 'A multi-task Arabic dataset: grammar, morphology, parsing, spelling, synonyms, diacritics and reading comprehension. Early version.',
        },
        dsDialects: {
          label: 'Arabic Dialects Dataset',
          desc: 'An Arabic dialects dataset: dialect classification, parallel pairs and sentiment. Early version.',
        },
        dsCalligraphyOrnament: {
          label: 'Calligraphy & Ornament Dataset',
          desc: 'A multimodal dataset for Arabic calligraphy and ornament. Early version.',
        },
        dsHeritage: {
          label: 'Islamic Heritage Dataset',
          desc: 'A dataset on Islamic heritage and Islamic architecture. Early version.',
        },
        dsElrfaiImages: {
          label: 'Calligraphy Images — Elrfai',
          desc: '166 calligraphy images by the calligrapher Mohammed Elrfai, published as an image set.',
        },
        dsHospitalPharma: {
          label: 'Hospital Pharma Data',
          desc: 'Daily hospital pharmacy activity data on Kaggle.',
        },
        paperKhatBench: {
          label: 'KhatBench Paper (DOI)',
          desc: 'The KhatBench paper on Zenodo with a permanent DOI, the first citable work.',
        },
      },
    },
    academic: {
      title: 'Certifications & Badges',
      subtitle: 'Certified credentials',
      description:
        '8 certified skill badges from Google Cloud, 12 verified badges from Microsoft Azure specializing in AI Agents and Multi-Agent Architecture, and 3 certifications from Amazon AWS, plus an Azure AI Foundry badge in Text Analysis and NLP applications, and certified training in cybersecurity fundamentals and ethical hacking.',
      stats: {
        google: 'Google Cloud Badges',
        microsoft: 'Microsoft Azure Badges',
        aws: 'AWS Certifications',
      },
    },
    about: {
      title: 'Who I Am',
      subtitle: 'Building AI agents that work in the real world',
      description1:
        'I am an AI Specialist dedicated to building intelligent, scalable solutions with a primary focus on AI Agents and Multi-Agent Architectures. My expertise spans Retrieval-Augmented Generation (RAG) systems, seamless API integration, and configuring robust Ubuntu Server environments for running and deploying AI workloads.',
      description2:
        'In addition to system architecture, I retrain and fine-tune AI models and evaluate their outputs, and I remain focused on refining Arabic NLP by enhancing datasets for Arabic calligraphy and text processing.',
      mission: 'Mission',
      vision: 'Vision',
      missionText:
        'Building intelligent AI agents and multi agent systems that automate operations and boost enterprise efficiency',
      visionText:
        'AI that works natively in Arabic, powered by high quality datasets',
    },
    footer: {
      title: 'Get in Touch',
      subtitle:
        'Ready to collaborate on AI agents, model retraining, and Arabic data solutions',
      form: {
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send',
        sending: 'Sending...',
        success: 'Your message has been sent successfully!',
        error: 'Something went wrong while sending. Please try again or reach me through a direct channel.',
      },
      social: 'Follow Me',
      rights: 'All rights reserved',
    },
  },
};
