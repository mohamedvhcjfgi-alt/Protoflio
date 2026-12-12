(() => {
  'use strict';

  const translations = {
    en: {
      skip:'Skip to content', menu:'Menu', navHome:'Home', navAbout:'About Me', navEducation:'Education', navSkills:'Skills', navProjects:'Projects',
      footerText:'A work in progress, documented with care.',
      homeEyebrow:'COMPUTING · SYSTEMS · EXPERIMENTS', homeKicker:'A student building a strong technical foundation.', homeTitleLead:'I’m', homeIntro:'I study Computers and Information Technology, explore how software meets the physical world, and document each step as I learn.', homeCtaProjects:'Explore my work', homeCtaAbout:'A little about me', homeMeta:'Undergraduate · Computers & Information Technology',
      radarLabel:'SYSTEM VIEW / 001', radarStatus:'Concept animation', radarFoot:'A visual motif — not a live sensor feed.', orbitNoteOne:'Observe', orbitNoteTwo:'Understand',
      stripTitle:'A learning journey, made visible.', stripText:'This portfolio separates what I have practised, what I have designed, and what I am curious to explore next.',
      focusEyebrow:'AREAS OF FOCUS', focusTitle:'Where my curiosity\nis taking me.', focusLink:'See learning areas', focusOneTitle:'Programming logic', focusOneText:'C++ foundations through small problems, conditions, operators and step-by-step reasoning.', focusTwoTitle:'Embedded systems', focusTwoText:'A radar project has introduced me to sensor measurements, servo movement and serial data.', focusThreeTitle:'Human-centred technology', focusThreeText:'I am interested in how machine learning and language tools could make interfaces more useful.',
      featuredEyebrow:'SELECTED WORK', featuredTitle:'Ideas with a technical thread.', featuredLink:'All projects', featuredRadarType:'HARDWARE / DOCUMENTED DESIGN', featuredRadarTitle:'Arduino Uno Radar', featuredRadarText:'Distance and angle scanning with an ultrasonic sensor, servo and a Processing display.', featuredAiType:'CONCEPT / EXPLORATION', featuredAiTitle:'AI Smart-Room Radar', featuredAiText:'A concept for combining sensing ideas into a clearer picture of a room.',
      closingEyebrow:'NEXT STEP', closingTitle:'Learn it. Test it.\nMake it clearer.', closingText:'The goal is steady progress: stronger fundamentals, better experiments and work that can be explained as well as demonstrated.', closingCta:'View my education',
      aboutEyebrow:'THE PERSON BEHIND THE WORK', aboutTitle:'Curious by nature.\nLearning by doing.', aboutLede:'I am Mohamed Tarek Farag, a student in Computers and Information Technology. I am building my technical foundation through coursework, small programming exercises and early hardware project work.', aboutMonogramCaption:'A practical mindset, still in progress.', aboutStoryEyebrow:'MY APPROACH', aboutStoryTitle:'Start with the fundamentals.\nStay curious about the system.', aboutStoryTextOne:'My current work sits between introductory programming and the first steps of embedded projects. C++ exercises help me practise logic and structured problem-solving, while the Arduino radar work has helped me understand how a sensor, a controller and a computer display can fit into one system.', aboutStoryTextTwo:'I am also interested in the human side of technology: how interfaces guide people, and how machine learning or natural language processing might make software easier to use. These are interests I am exploring, not claims of completed AI products.', principleOne:'Understand before building', principleTwo:'Be honest about what works', principleThree:'Improve through iteration',
      aboutInterestsEyebrow:'WHAT I AM EXPLORING', aboutInterestsTitle:'Three connected interests.', interestOneTitle:'Software foundations', interestOneText:'Programming logic, software development concepts and learning how to structure a solution.', interestTwoTitle:'Sensing and embedded systems', interestTwoText:'Connecting physical sensors to a controller and making the collected data understandable.', interestThreeTitle:'Useful interfaces', interestThreeText:'Exploring user experience, recommendations and natural-language interaction as future directions.', aboutQuote:'I want my portfolio to show not only the finished result, but also the thinking, experiments and learning behind it.', aboutQuoteBy:'MOHAMED TAREK FARAG · STUDENT PORTFOLIO',
      eduEyebrow:'ACADEMIC BACKGROUND', eduTitle:'Learning the language\nof technology.', eduLede:'My academic path is currently centred on computing foundations, introductory programming and understanding how digital systems are designed and used.', eduStatus:'Undergraduate study', eduInstitutionLabel:'INSTITUTION SHOWN IN COURSEWORK', eduInstitution:'Innovation University', eduFaculty:'Faculty of Computers and Information Technology', eduLevelLabel:'Study level', eduLevel:'First-year coursework', eduFocusLabel:'Academic focus', eduFocus:'Computers & Information Technology', eduVerifyNote:'Institution and faculty wording are taken from submitted academic files. Exact degree title and current year are awaiting confirmation.', eduSideEyebrow:'LEARNING TIMELINE', timelineOneLabel:'PROGRAMMING', timelineOneTitle:'Introduction to C++', timelineOneText:'Variables, input/output, arithmetic, comparison, conditional statements and logical operators.', timelineTwoLabel:'SOFTWARE DEVELOPMENT', timelineTwoTitle:'How software gets built', timelineTwoText:'Introductory work on the SDLC, development roles, testing, deployment and development models.', timelineThreeLabel:'DIGITAL TOOLS', timelineThreeTitle:'Productivity and collaboration', timelineThreeText:'Coursework involving spreadsheet organization, sorting and filtering, presentations, and collaborative document workflows.', courseworkEyebrow:'SELECTED COURSEWORK', courseworkTitle:'The foundations behind the projects.', courseOneTitle:'Introduction to Programming', courseOneText:'Short C++ solutions covering arithmetic, comparisons, conditions, logical operators and a basic calculator.', courseTwoTitle:'Introduction to Software Development', courseTwoText:'Reading and written exercises about software types, SDLC stages, DevOps, testing and Agile concepts.', courseThreeTitle:'Digital Productivity & Collaboration', courseThreeText:'Academic tasks involving Google Docs/Drive collaboration workflows and spreadsheet data organization.',
      skillsEyebrow:'SKILLS & LEARNING AREAS', skillsTitle:'A foundation in progress.\nBuilt one layer at a time.', skillsLede:'This page distinguishes skills practised in coursework from tools encountered through project design and topics I am interested in learning next.', skillsFilterLabel:'EXPLORE BY CATEGORY', filterAll:'All areas', filterFoundations:'Foundations', filterHardware:'Hardware exposure', filterTools:'Digital tools', filterInterests:'Interests', evidencePractised:'PRACTISED IN COURSEWORK', evidenceExposure:'PROJECT DESIGN EXPOSURE', evidenceCoursework:'ACADEMIC TOOL USE', evidenceInterest:'AREAS OF INTEREST', skillCppText:'Introductory programming exercises with variables, console input/output, arithmetic, comparisons, if/else conditions and logical operators.', skillHardwareTitle:'Arduino & sensors', skillHardwareText:'Radar system planning and presentation involving Arduino Uno, HC-SR04, a servo, laser indicator, serial data and Processing visualisation. Hands-on testing is not yet confirmed.', skillToolsTitle:'Digital productivity', skillToolsText:'Coursework involving Excel tables, sorting and filtering, PowerPoint presentations, and Google Docs/Drive collaboration workflows.', skillAiTitle:'AI, ML & language', skillAiText:'Exploring how machine learning, natural language processing and recommendation ideas could support more useful user experiences. These are learning interests, not verified implementation skills.', skillsDisclaimer:'No percentage ratings are used: the evidence available supports practice and exposure, not a reliable numerical proficiency score.', nextEyebrow:'A PRACTICAL NEXT STEP', nextTitle:'Turn exposure into tested experience.', nextText:'The most valuable next improvements are to complete and test a small hardware prototype, organise its code, and publish clear documentation with real photos or a short demonstration.', nextOne:'Strengthen C++ fundamentals', nextTwo:'Test the radar hardware and serial output', nextThree:'Create a GitHub repository and project notes',
      projectsEyebrow:'PROJECTS & ACADEMIC WORK', projectsTitle:'From a working idea\nto a clearer system.', projectsLede:'A selection of documented coursework, technical designs and concepts. Each entry states its current evidence level so the page stays honest and useful.', projectsFilterLabel:'FILTER THE WORK', filterAllWork:'All work', filterHardwareProject:'Hardware', filterConcepts:'Concepts', filterSoftware:'Software & coursework', radarProjectType:'HARDWARE SYSTEM / DESIGN DOCUMENTATION', statusDocumented:'DOCUMENTED · BUILD UNCONFIRMED', radarProjectTitle:'Arduino Uno Radar', radarProjectDesc:'A small scanning radar design that measures the distance of nearby objects, associates each reading with a servo angle and sends the data to a computer for a radar-style display.', detailsSummary:'Explore the details', radarHowTitle:'How it is designed to work', radarHowText:'The servo sweeps the ultrasonic sensor from 15° to 165°. The Arduino triggers the HC-SR04, measures the echo time, calculates distance and sends angle-distance pairs over USB serial to Processing.', radarPartsTitle:'Documented components', radarPartsText:'Arduino Uno, HC-SR04 ultrasonic sensor, servo motor, laser pointer with a 220Ω resistor, MB102 power module, 9V battery, breadboard and a laptop running Processing.', radarLimitsTitle:'Known design limits', radarLimitsText:'Soft or angled surfaces can absorb or scatter the echo. The sensor beam is relatively wide, and the sweep speed limits how quickly the radar can refresh.', evidenceStatusTitle:'Evidence status', radarEvidenceText:'A project presentation documents the architecture, components, pin mapping and data flow. A working physical build, source-code repository and test results have not been confirmed yet.', smartProjectType:'SYSTEM CONCEPT / VISUAL EXPLORATION', statusConcept:'CONCEPT ONLY', smartProjectTitle:'AI Smart-Room Radar', smartProjectDesc:'A future direction for the radar idea: combining different sensing sources to build a more informative picture of a room and highlight unusual activity.', smartFeaturesTitle:'Ideas shown in the concept artwork', smartFeaturesText:'Thermal monitoring, Wi-Fi/Bluetooth or radio-signal analysis, air-quality and humidity sensing, sound analysis, room mapping and AI-based anomaly detection.', smartEvidenceText:'Two visual concept boards describe the possible system. The added sensors, AI analysis, prediction and alerting are proposals, not confirmed hardware or software features.', cppProjectType:'PROGRAMMING COURSEWORK', statusCoursework:'COURSEWORK', cppProjectTitle:'C++ Logic Exercises', cppProjectDesc:'A collection of introductory programming solutions used to practise basic input/output, arithmetic, comparisons, conditional logic and small problem-solving tasks.', cppTopicsTitle:'Examples from the exercises', cppTopicsText:'Number checks, maximum of two or three values, even/odd checks, right-triangle validation, a basic arithmetic calculator, a simple login-condition exercise and grade classification.', cppEvidenceText:'Submitted C++ exercise sheets are available. These are learning exercises, not a published standalone application.', uxProjectType:'IDEA EXPLORATION / WRITTEN WORK', statusIdea:'IDEA STAGE', uxProjectTitle:'Personalised UX with ML & NLP', uxProjectDesc:'An explored app-improvement idea: use recommendation signals to help people choose, natural-language questions to find information and personalisation to make the experience more relevant.', uxIdeaTitle:'The user problem', uxIdeaText:'Too many choices can make an app harder to use, while users may struggle to find the right information. The written proposal explores recommendations and natural-language search as possible responses.', uxEvidenceText:'The idea appears in a written academic exercise. No working app, trained model or NLP feature has been supplied as evidence.', projectFootnote:'Links to source repositories and live demos will be added when real public URLs are available. No placeholder links are presented as working projects.'
    },
    ar: {
      skip:'تجاوز إلى المحتوى', menu:'القائمة', navHome:'الرئيسية', navAbout:'من أنا', navEducation:'التعليم', navSkills:'المهارات', navProjects:'المشروعات',
      footerText:'رحلة تعلم مستمرة، أوثق خطواتها بعناية.',
      homeEyebrow:'علوم الحاسب · الأنظمة · التجارب', homeKicker:'طالب يبني أساسًا تقنيًا قويًا خطوة بخطوة.', homeTitleLead:'أنا', homeIntro:'أدرس الحاسبات وتكنولوجيا المعلومات، وأستكشف كيف يلتقي البرمجيات بالعالم الحقيقي، وأوثق ما أتعلمه في كل خطوة.', homeCtaProjects:'استكشف أعمالي', homeCtaAbout:'نبذة عني', homeMeta:'طالب جامعي · الحاسبات وتكنولوجيا المعلومات',
      radarLabel:'عرض النظام / 001', radarStatus:'حركة تصورية', radarFoot:'رسم توضيحي فقط — وليس بثًا مباشرًا من حساس.', orbitNoteOne:'الملاحظة', orbitNoteTwo:'الفهم',
      stripTitle:'رحلة تعلم موثقة وواضحة.', stripText:'يفصل هذا الموقع بين ما تدربت عليه، وما أعددت تصميمه، وما أرغب في استكشافه مستقبلًا.',
      focusEyebrow:'مجالات الاهتمام', focusTitle:'إلى أين يقودني\nفضولي التقني؟', focusLink:'عرض مجالات التعلم', focusOneTitle:'منطق البرمجة', focusOneText:'أساسيات C++ من خلال المسائل الصغيرة والشروط والمعاملات والتفكير المنظم خطوة بخطوة.', focusTwoTitle:'الأنظمة المدمجة', focusTwoText:'عرّفني مشروع الرادار على قياس الحساسات وحركة السيرفو ونقل البيانات التسلسلي.', focusThreeTitle:'تقنية تتمحور حول الإنسان', focusThreeText:'أهتم بكيفية استخدام تعلم الآلة وأدوات اللغة لجعل واجهات الاستخدام أكثر فائدة.',
      featuredEyebrow:'أعمال مختارة', featuredTitle:'أفكار يجمعها خيط تقني واحد.', featuredLink:'كل المشروعات', featuredRadarType:'عتاد إلكتروني / تصميم موثق', featuredRadarTitle:'رادار Arduino Uno', featuredRadarText:'قياس المسافة والزاوية باستخدام حساس فوق صوتي وسيرفو وواجهة عرض عبر Processing.', featuredAiType:'مفهوم / استكشاف', featuredAiTitle:'رادار الغرفة الذكي بالذكاء الاصطناعي', featuredAiText:'تصور يجمع أفكار الاستشعار لتكوين صورة أوضح عن بيئة الغرفة.',
      closingEyebrow:'الخطوة القادمة', closingTitle:'تعلّم. اختبر.\nثم حسّن.', closingText:'الهدف هو التقدم المستمر: أساسيات أقوى، وتجارب أفضل، وأعمال يمكن شرحها وعرضها عمليًا.', closingCta:'استكشف تعليمي',
      aboutEyebrow:'الشخص وراء الأعمال', aboutTitle:'فضولي بطبيعتي.\nوأتعلم بالتجربة.', aboutLede:'أنا محمد طارق فرج، طالب في مجال الحاسبات وتكنولوجيا المعلومات. أعمل على بناء أساس تقني من خلال المقررات الجامعية وتدريبات البرمجة ومشروعات إلكترونية في مراحلها الأولى.', aboutMonogramCaption:'عقلية عملية ما زالت تتطور.', aboutStoryEyebrow:'طريقة عملي', aboutStoryTitle:'ابدأ بالأساسيات.\nوافهم النظام بالكامل.', aboutStoryTextOne:'يجمع عملي الحالي بين البرمجة التمهيدية وأولى خطوات مشروعات الأنظمة المدمجة. تساعدني تدريبات C++ على ممارسة المنطق وحل المسائل بشكل منظم، بينما عرّفني مشروع رادار Arduino على كيفية جمع الحساس ووحدة التحكم وشاشة الكمبيوتر داخل نظام واحد.', aboutStoryTextTwo:'أهتم أيضًا بالجانب الإنساني للتكنولوجيا: كيف توجه الواجهات المستخدم، وكيف يمكن لتعلم الآلة أو معالجة اللغة الطبيعية أن يجعل استخدام البرامج أسهل. هذه مجالات أستكشفها، وليست ادعاءً بامتلاك منتجات ذكاء اصطناعي مكتملة.', principleOne:'افهم قبل أن تبني', principleTwo:'كن دقيقًا في وصف ما يعمل', principleThree:'حسّن العمل بالتجربة والتكرار',
      aboutInterestsEyebrow:'ما أستكشفه', aboutInterestsTitle:'ثلاثة اهتمامات مترابطة.', interestOneTitle:'أساسيات البرمجيات', interestOneText:'منطق البرمجة ومفاهيم تطوير البرمجيات وتعلم كيفية تنظيم الحل.', interestTwoTitle:'الاستشعار والأنظمة المدمجة', interestTwoText:'ربط الحساسات الفعلية بوحدة تحكم وتحويل البيانات إلى معلومات مفهومة.', interestThreeTitle:'واجهات مفيدة', interestThreeText:'استكشاف تجربة المستخدم والتوصيات والتفاعل باللغة الطبيعية كاتجاهات مستقبلية.', aboutQuote:'أريد أن يعرض موقعي النتيجة النهائية، وكذلك طريقة التفكير والتجارب والتعلم التي قادت إليها.', aboutQuoteBy:'MOHAMED TAREK FARAG · ملف أعمال طالب جامعي',
      eduEyebrow:'الخلفية الأكاديمية', eduTitle:'أتعلم لغة\nالتكنولوجيا.', eduLede:'يركز مساري الأكاديمي حاليًا على أساسيات الحوسبة والبرمجة التمهيدية وفهم طريقة تصميم الأنظمة الرقمية واستخدامها.', eduStatus:'دراسة جامعية', eduInstitutionLabel:'الجامعة المذكورة في الأعمال الدراسية', eduInstitution:'جامعة الابتكار — Innovation University', eduFaculty:'كلية الحاسبات وتكنولوجيا المعلومات', eduLevelLabel:'المستوى الدراسي', eduLevel:'أعمال مقررات الفرقة الأولى', eduFocusLabel:'المجال الأكاديمي', eduFocus:'الحاسبات وتكنولوجيا المعلومات', eduVerifyNote:'اسم الجامعة والكلية من الملفات الدراسية المرسلة. الاسم الرسمي الدقيق للبرنامج والفرقة الحالية في انتظار التأكيد.', eduSideEyebrow:'المسار التعليمي', timelineOneLabel:'البرمجة', timelineOneTitle:'مقدمة في C++', timelineOneText:'المتغيرات والإدخال والإخراج والعمليات الحسابية والمقارنة والجمل الشرطية والمعاملات المنطقية.', timelineTwoLabel:'تطوير البرمجيات', timelineTwoTitle:'كيف يتم بناء البرامج', timelineTwoText:'مفاهيم تمهيدية عن دورة حياة تطوير البرمجيات SDLC وأدوار التطوير والاختبار والنشر ونماذج التطوير.', timelineThreeLabel:'الأدوات الرقمية', timelineThreeTitle:'الإنتاجية والتعاون', timelineThreeText:'أعمال دراسية تشمل تنظيم جداول البيانات والفرز والتصفية والعروض التقديمية وسير عمل المستندات التعاونية.', courseworkEyebrow:'مقررات وأعمال مختارة', courseworkTitle:'الأساس الذي بُنيت عليه المشروعات.', courseOneTitle:'مقدمة في البرمجة', courseOneText:'حلول C++ قصيرة تشمل العمليات الحسابية والمقارنات والشروط والمعاملات المنطقية وآلة حاسبة بسيطة.', courseTwoTitle:'مقدمة في تطوير البرمجيات', courseTwoText:'تدريبات قراءة وكتابة عن أنواع البرامج ومراحل SDLC وDevOps والاختبار ومفاهيم Agile.', courseThreeTitle:'الإنتاجية والتعاون الرقمي', courseThreeText:'مهام أكاديمية حول التعاون باستخدام Google Docs وDrive وتنظيم بيانات جداول البيانات.',
      skillsEyebrow:'المهارات ومجالات التعلم', skillsTitle:'أساس تقني قيد التطوير.\nطبقة بعد طبقة.', skillsLede:'توضح هذه الصفحة الفرق بين المهارات التي تدربت عليها في الدراسة، والأدوات التي تعاملت معها أثناء تصميم المشروعات، والموضوعات التي أرغب في تعلمها.', skillsFilterLabel:'استكشف حسب التصنيف', filterAll:'كل المجالات', filterFoundations:'أساسيات', filterHardware:'خبرة بالمكونات', filterTools:'أدوات رقمية', filterInterests:'اهتمامات', evidencePractised:'تم التدريب عليها دراسيًا', evidenceExposure:'اطلاع من خلال تصميم مشروع', evidenceCoursework:'استخدام في أعمال أكاديمية', evidenceInterest:'مجالات اهتمام', skillCppText:'تدريبات برمجة تمهيدية باستخدام المتغيرات وإدخال وإخراج البيانات والعمليات الحسابية والمقارنات والشروط والمعاملات المنطقية.', skillHardwareTitle:'Arduino والحساسات', skillHardwareText:'تخطيط وعرض مشروع رادار يتضمن Arduino Uno وHC-SR04 وسيرفو ومؤشر ليزر ونقل بيانات تسلسلي وعرضًا باستخدام Processing. لم يتم تأكيد الاختبار العملي حتى الآن.', skillToolsTitle:'الأدوات الرقمية والإنتاجية', skillToolsText:'أعمال دراسية تتضمن جداول Excel والفرز والتصفية وعروض PowerPoint وسير عمل التعاون باستخدام Google Docs وDrive.', skillAiTitle:'الذكاء الاصطناعي وتعلم الآلة واللغة', skillAiText:'استكشاف كيف يمكن لتعلم الآلة ومعالجة اللغة الطبيعية وأفكار التوصيات دعم تجربة استخدام أكثر فائدة. هذه اهتمامات تعليمية وليست مهارات تنفيذ مثبتة.', skillsDisclaimer:'لا أستخدم نسبًا مئوية للإتقان؛ فالأدلة المتاحة تثبت التدريب والاطلاع، ولا تكفي لإعطاء تقييم رقمي موثوق.', nextEyebrow:'الخطوة العملية التالية', nextTitle:'حوّل المعرفة الأولية إلى تجربة مختبرة.', nextText:'أهم خطوات التطوير هي استكمال نموذج إلكتروني صغير واختباره، وتنظيم الكود، ونشر توثيق واضح بصور حقيقية أو فيديو توضيحي قصير.', nextOne:'تقوية أساسيات C++', nextTwo:'اختبار عتاد الرادار والبيانات التسلسلية', nextThree:'إنشاء مستودع GitHub وتوثيق المشروع',
      projectsEyebrow:'المشروعات والأعمال الأكاديمية', projectsTitle:'من فكرة أولية\nإلى نظام أوضح.', projectsLede:'مجموعة من الأعمال الدراسية والتصميمات التقنية والأفكار. أوضح حالة الدليل المتاح لكل عمل حتى يظل الموقع دقيقًا ومفيدًا.', projectsFilterLabel:'تصفية الأعمال', filterAllWork:'كل الأعمال', filterHardwareProject:'إلكترونيات', filterConcepts:'أفكار وتصميمات', filterSoftware:'برمجيات وأعمال دراسية', radarProjectType:'نظام إلكتروني / توثيق التصميم', statusDocumented:'التصميم موثق · التنفيذ غير مؤكد', radarProjectTitle:'رادار Arduino Uno', radarProjectDesc:'تصميم رادار صغير لمسح الأجسام القريبة وقياس المسافة وربط كل قراءة بزاوية السيرفو، ثم إرسال البيانات إلى الكمبيوتر لعرضها بشكل يشبه شاشة الرادار.', detailsSummary:'استكشف التفاصيل', radarHowTitle:'طريقة العمل المقترحة', radarHowText:'يحرك السيرفو الحساس فوق الصوتي من زاوية 15° إلى 165°. يرسل الأردوينو نبضة إلى HC-SR04، ويقيس زمن الصدى ويحسب المسافة، ثم يرسل أزواج الزاوية والمسافة عبر USB Serial إلى برنامج Processing.', radarPartsTitle:'المكونات المذكورة في التوثيق', radarPartsText:'Arduino Uno، وحساس HC-SR04 فوق الصوتي، ومحرك سيرفو، ومؤشر ليزر مع مقاومة 220Ω، ووحدة طاقة MB102، وبطارية 9V، ولوحة Breadboard، ولابتوب يعمل عليه Processing.', radarLimitsTitle:'حدود التصميم المعروفة', radarLimitsText:'قد تمتص الأسطح الناعمة أو المائلة الصدى أو تشتته. كما أن زاوية الحساس واسعة نسبيًا، وسرعة المسح تحدد سرعة تحديث الرادار.', evidenceStatusTitle:'حالة الدليل المتاح', radarEvidenceText:'يوجد عرض تقديمي يوثق المعمارية والمكونات وتوزيع الأرجل ومسار البيانات. لم يتم التأكد بعد من وجود نموذج فعلي يعمل أو مستودع للكود أو نتائج اختبارات.', smartProjectType:'مفهوم نظام / استكشاف بصري', statusConcept:'مرحلة التصور فقط', smartProjectTitle:'رادار الغرفة الذكي بالذكاء الاصطناعي', smartProjectDesc:'اتجاه مستقبلي لفكرة الرادار: دمج مصادر استشعار مختلفة لبناء صورة أكثر إفادة عن الغرفة وإظهار الأنشطة غير المعتادة.', smartFeaturesTitle:'الأفكار الظاهرة في التصميم التصوري', smartFeaturesText:'مراقبة الحرارة، وتحليل إشارات Wi-Fi أو Bluetooth أو الراديو، وقياس جودة الهواء والرطوبة، وتحليل الصوت، ورسم خريطة الغرفة، واكتشاف الأنماط غير الطبيعية باستخدام الذكاء الاصطناعي.', smartEvidenceText:'يوجد تصميمان بصريان يشرحان النظام المحتمل. الحساسات الإضافية وتحليل الذكاء الاصطناعي والتنبؤ والتنبيهات مقترحات وليست ميزات فعلية مؤكدة.', cppProjectType:'أعمال مقرر البرمجة', statusCoursework:'عمل دراسي', cppProjectTitle:'تدريبات المنطق باستخدام C++', cppProjectDesc:'مجموعة حلول برمجية تمهيدية للتدرب على الإدخال والإخراج والعمليات الحسابية والمقارنات والمنطق الشرطي وحل المسائل الصغيرة.', cppTopicsTitle:'أمثلة من التدريبات', cppTopicsText:'تحديد إشارة العدد، وإيجاد الأكبر بين قيمتين أو ثلاث، وتحديد الزوجي والفردي، وفحص المثلث القائم، وآلة حاسبة بسيطة، وشروط تسجيل دخول أولية، وتصنيف الدرجات.', cppEvidenceText:'توجد ملفات لتدريبات C++ المقدمة دراسيًا. هذه تمارين تعليمية وليست تطبيقًا مستقلًا منشورًا.', uxProjectType:'استكشاف فكرة / عمل كتابي', statusIdea:'مرحلة الفكرة', uxProjectTitle:'تجربة استخدام مخصصة باستخدام ML وNLP', uxProjectDesc:'فكرة لتحسين تطبيق: استخدام التوصيات لمساعدة المستخدم على الاختيار، والأسئلة باللغة الطبيعية للوصول إلى المعلومات، والتخصيص لجعل التجربة أكثر ملاءمة.', uxIdeaTitle:'المشكلة التي نحاول حلها', uxIdeaText:'قد تجعل كثرة الاختيارات استخدام التطبيق أكثر صعوبة، وقد يجد المستخدم صعوبة في الوصول إلى المعلومة المناسبة. يستكشف المقترح المكتوب التوصيات والبحث باللغة الطبيعية كحلول محتملة.', uxEvidenceText:'وردت الفكرة في عمل أكاديمي مكتوب. لم يتم تقديم تطبيق يعمل أو نموذج تعلم آلة مدرب أو ميزة NLP منفذة كدليل.', projectFootnote:'ستضاف روابط مستودعات الكود والعروض الحية عندما تتوفر روابط عامة فعلية. لن نعرض روابط وهمية على أنها مشروعات عاملة.'
    }
  };

  const pageTitles = {
    en: {home:'Home', about:'About Me', education:'Education', skills:'Skills', projects:'Projects'},
    ar: {home:'الرئيسية', about:'من أنا', education:'التعليم', skills:'المهارات', projects:'المشروعات'}
  };

  let currentLang = 'en';
  try { currentLang = localStorage.getItem('mt-portfolio-language') === 'ar' ? 'ar' : 'en'; } catch (_) {}

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const dict = translations[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (key === 'homeCtaAbout' || key === 'focusLink' || key === 'featuredLink') {
          node.innerHTML = `${dict[key]} <span aria-hidden="true">↗</span>`;
        } else if (key === 'detailsSummary') {
          node.innerHTML = `${dict[key]} <span aria-hidden="true">＋</span>`;
        } else {
          node.textContent = dict[key];
        }
      }
    });
    const page = document.body.dataset.page || 'home';
    document.title = `${pageTitles[currentLang][page]} | Mohamed Tarek Farag`;
    document.querySelectorAll('.lang-toggle').forEach((button) => {
      button.innerHTML = currentLang === 'en'
        ? '<span class="lang-active">EN</span><span class="lang-divider">/</span><span>AR</span>'
        : '<span>EN</span><span class="lang-divider">/</span><span class="lang-active">AR</span>';
      button.setAttribute('aria-label', currentLang === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية');
    });
    const radarToggle = document.getElementById('radar-toggle');
    if (radarToggle) {
      const paused = radarToggle.getAttribute('aria-pressed') === 'false';
      radarToggle.setAttribute('aria-label', currentLang === 'en' ? (paused ? 'Play radar animation' : 'Pause radar animation') : (paused ? 'تشغيل حركة الرادار' : 'إيقاف حركة الرادار'));
    }
    try { localStorage.setItem('mt-portfolio-language', currentLang); } catch (_) {}
  }

  document.querySelectorAll('.lang-toggle').forEach((button) => {
    button.addEventListener('click', () => applyLanguage(currentLang === 'en' ? 'ar' : 'en'));
  });

  const page = document.body.dataset.page;
  document.querySelectorAll('[data-nav]').forEach((link) => {
    if (link.dataset.nav === page) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const radar = document.getElementById('radar-visual');
  const radarToggle = document.getElementById('radar-toggle');
  if (radar && radarToggle) {
    radarToggle.addEventListener('click', () => {
      const paused = radar.classList.toggle('paused');
      radarToggle.setAttribute('aria-pressed', String(!paused));
      radarToggle.querySelector('.pause-icon').textContent = paused ? '▶' : 'Ⅱ';
      radarToggle.setAttribute('aria-label', currentLang === 'en' ? (paused ? 'Play radar animation' : 'Pause radar animation') : (paused ? 'تشغيل حركة الرادار' : 'إيقاف حركة الرادار'));
    });
  }

  function setupFilters(buttonSelector, itemSelector, dataKey) {
    const buttons = [...document.querySelectorAll(buttonSelector)];
    const items = [...document.querySelectorAll(itemSelector)];
    if (!buttons.length || !items.length) return;
    buttons.forEach((button) => button.addEventListener('click', () => {
      const selected = button.dataset[dataKey];
      buttons.forEach((candidate) => candidate.classList.toggle('active', candidate === button));
      items.forEach((item) => { item.hidden = selected !== 'all' && item.dataset[dataKey.replace('Filter','Category')] !== selected; });
    }));
  }
  setupFilters('[data-skill-filter]', '.skill-card', 'skillFilter');
  setupFilters('[data-project-filter]', '.project-card', 'projectFilter');

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const progress = document.getElementById('scroll-progress');
  function updateProgress() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  }
  window.addEventListener('scroll', updateProgress, {passive:true});
  window.addEventListener('resize', updateProgress);
  updateProgress();

  const revealNodes = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealNodes.forEach((node) => node.classList.add('reveal'));
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {threshold:0.12, rootMargin:'0px 0px -35px 0px'});
    revealNodes.forEach((node) => observer.observe(node));
  }

  applyLanguage(currentLang);
})();
