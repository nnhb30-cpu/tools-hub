"use strict";

const PHRASES = {
  "أدوات مجانية لصنّاع المحتوى والمدونين | بوابة الأدوات": "Free Tools for Creators and Bloggers | Tools Hub",
  "تخطَّ إلى المحتوى": "Skip to content",
  "مجاني للبدء • Pro قيد الإطلاق": "Free to start • Pro coming soon",
  "بوابة الأدوات": "Tools Hub",
  "أدوات مجانية لصنّاع المحتوى والمدونين": "Free tools for creators and bloggers",
  "جهّز مقطعك بجودة تصمد أمام ضغط تيك توك وسناب وإنستغرام، افحص سيو مدونتك ومحتواها، واضغط صورك وحوّلها دون رفعها لأي خادم — كل ذلك من مكان واحد وبحدود مجانية سخية.": "Prepare your video to survive TikTok, Snapchat and Instagram compression, audit your blog's SEO and content, and compress and convert your images without uploading them — all in one place with generous free limits.",
  "ابدأ الآن — اختر أداتك": "Start now — choose your tool",
  "مدونة مختبر الأدوات (يفتح في تبويب جديد)": "Tools Lab blog (opens in a new tab)",
  "اقرأ أدلة مختبر الأدوات": "Read the Tools Lab guides",
  "روابط سريعة": "Quick links",
  "الرئيسية": "Home",
  "A Studio (يفتح في تبويب جديد)": "A Studio (opens in a new tab)",
  "فحص المدونات (يفتح في تبويب جديد)": "Blog inspection (opens in a new tab)",
  "فحص المدونات": "Blog Inspection",
  "أداة الصور (يفتح في تبويب جديد)": "Image tools (opens in a new tab)",
  "أداة الصور": "Image Tools",
  "الخصوصية والحدود": "Privacy & limits",
  "الشروط والأحكام": "Terms",
  "الأدوات المتاحة": "Available tools",
  "3 أدوات": "3 tools",
  "ابحث عن أداة": "Search for a tool",
  "مثال: ضغط صور، سيو، جودة فيديو…": "e.g. compress images, SEO, video quality…",
  "تصنيفات الأدوات": "Tool categories",
  "الكل": "All",
  "فيديو": "Video",
  "صور": "Images",
  "مدونات": "Blogs",
  "جودة منصات 1080×1920 • حتى 30 مقطعًا سحابيًا": "Platform quality 1080×1920 • up to 30 cloud clips",
  "A Studio — تجهيز مقاطعك قبل النشر": "A Studio — prepare your videos before posting",
  "قص وفلاتر وأبعاد منصات جاهزة وتصدير محلي في المتصفح، وتصيير سحابي للمسجلين بجودة 1080×1920. المجاني 3 تصييرات سحابية يوميًا، وPro قيد الإطلاق لجودات أعلى وحد أكبر.": "Trimming, filters, platform presets and local export in your browser, plus cloud rendering for signed-in users at 1080×1920. Free includes 3 cloud renders a day; Pro is coming soon with higher quality and a bigger limit.",
  "فتح الاستوديو A Studio (يفتح في تبويب جديد)": "Open A Studio (opens in a new tab)",
  "فتح الاستوديو": "Open Studio",
  "حدود الباقة": "Plan limits",
  "10 فحوصات مجانية يوميًا": "10 free audits a day",
  "أداة فحص المدونات": "Blog Inspection Tool",
  "افحص سيو مدونتك ومحتواها وتقنيتها من رابط واحد، واحصل على نتيجة وتقرير خاص وأكواد إصلاح عملية قبل النشر. المجاني 10 فحوصات يوميًا، وPro قيد الإطلاق.": "Audit your blog's SEO, content and technical health from one link, with a score, a private report and practical fix code before you publish. Free includes 10 audits a day; Pro is coming soon.",
  "فتح أداة فحص المدونات (يفتح في تبويب جديد)": "Open the Blog Inspection Tool (opens in a new tab)",
  "فتح الفاحص": "Open Inspector",
  "سياسة الاستخدام": "Usage policy",
  "حتى 30 صورة • دون رفع": "Up to 30 images • no uploads",
  "أداة الصور المتعددة": "Image Tools",
  "ضغط الصور وتغيير مقاسها لبلوجر وتيك توك وإنستغرام، وتحويل صيغها وHEIC إلى JPG وجمعها في PDF — كل المعالجة داخل متصفحك فلا تغادر صورك جهازك، ودون علامة مائية.": "Compress and resize images for Blogger, TikTok and Instagram, convert formats and HEIC to JPG, and combine images into a PDF — everything runs in your browser so your images never leave your device, with no watermark.",
  "فتح أداة الصور المتعددة (يفتح في تبويب جديد)": "Open Image Tools (opens in a new tab)",
  "فتح أداة الصور": "Open Image Tools",
  "خصوصية الصور (يفتح في تبويب جديد)": "Image privacy (opens in a new tab)",
  "خصوصية الصور": "Image privacy",
  "لا توجد أداة مطابقة لبحثك. جرّب كلمة أخرى أو اختر «الكل».": "No tool matches your search. Try another word or choose “All”.",
  "ثقة وخصوصية واضحة": "Clear trust and privacy",
  "صورك تبقى على جهازك": "Your images stay on your device",
  "أداة الصور تعالج كل شيء داخل متصفحك، فلا تُرفع صورك إلى أي خادم، وتُحذف بيانات موقعها تلقائيًا عند إعادة ترميزها.": "Image Tools processes everything inside your browser, so your images are never uploaded to a server, and their location data is removed automatically when the result is re-encoded.",
  "فيديوك باختيارك": "Your video, your choice",
  "في A Studio التعديل والتصدير المحلي يعملان في متصفحك، والحفظ والتصيير السحابيان للمسجلين فقط وفي مساحة معزولة لكل حساب.": "In A Studio, local editing and export run in your browser; cloud saving and rendering are for signed-in users only, in an isolated space per account.",
  "فحص مدونة من رابط عام": "Blog audits from a public link",
  "فاحص المدونات يقرأ صفحتك العامة من الرابط الذي تدخله، وتقاريره بروابط خاصة موقّعة لا تظهر في سجل علني.": "The blog inspector reads your public page from the link you enter, and its reports use private signed links that never appear in a public log.",
  "مختبر الأدوات — أدلة وشروحات": "Tools Lab — guides and explanations",
  "مدونة أدواتنا": "Our tools blog",
  "مختبر الأدوات": "Tools Lab",
  "شرح صادق لكل أداة وحدودها، وأدلة عملية لصنّاع المحتوى والمدونين.": "An honest explanation of every tool and its limits, with practical guides for creators and bloggers.",
  "منشور الآن": "Published now",
  "تعريف بمختبر الأدوات وأدواته": "Introducing Tools Lab and its tools",
  "A Studio: جهّز مقطعك بجودة تصمد أمام ضغط المنصات": "A Studio: prepare your video to survive platform compression",
  "قادم قريبًا": "Coming soon",
  "لماذا تنخفض جودة مقطعك في تيك توك؟ وكيف تحافظ عليها؟ — 9 يناير 2027": "Why does your TikTok video quality drop, and how do you keep it? — 9 January 2027",
  "720 أم 1080؟ أي جودة ترفع بها مقطعك إلى المنصات؟ — 16 يناير 2027": "720 or 1080? Which quality should you upload? — 16 January 2027",
  "بوابة الأدوات: A Studio وفحص المدونات في مكان واحد — 23 يناير 2027": "Tools Hub: A Studio and Blog Inspection in one place — 23 January 2027",
  "فاحص المدونات: افحص سيو مدونتك من رابط واحد — 30 يناير 2027": "Blog Inspection: audit your blog's SEO from one link — 30 January 2027",
  "أداة الصور المتعددة: اضغط صورك وحوّلها دون رفعها — 6 فبراير 2027": "Image Tools: compress and convert your images without uploading them — 6 February 2027",
  "مدونة جولة الحرمين (يفتح في تبويب جديد)": "Jawlat Al-Haramain blog (opens in a new tab)",
  "جولة الحرمين": "Jawlat Al-Haramain",
  "أدلة مكة والمدينة والمعتمرين.": "Guides to Makkah, Madinah and Umrah.",
  "مدونة مسار السعودية (يفتح في تبويب جديد)": "Masar Saudi blog (opens in a new tab)",
  "مسار السعودية": "Masar Saudi",
  "سياحة وسفر وتراث ووجهات في السعودية.": "Tourism, travel, heritage and destinations in Saudi Arabia.",
  "خلاصة RSS لمقالات مختبر الأدوات (يفتح في تبويب جديد)": "Tools Lab articles RSS feed (opens in a new tab)",
  "اشترك في خلاصة RSS لتصلك مقالات مختبر الأدوات الجديدة": "Subscribe to the RSS feed for new Tools Lab articles",
  "الأسئلة الشائعة": "Frequently asked questions",
  "إجابات سريعة": "Quick answers",
  "هل الأدوات مجانية فعلًا؟": "Are the tools really free?",
  "نعم، البدء مجاني في الأدوات الثلاث دون بطاقة دفع ودون علامة مائية على نتائجك. المجاني يشمل ثلاثة تصييرات سحابية يوميًا في A Studio، وعشرة فحوصات يوميًا لفاحص المدونات، ومعالجة حتى ثلاثين صورة في المرة الواحدة داخل متصفحك في أداة الصور، وهي حدود تكفي أغلب الاستخدام اليومي لصنّاع المحتوى والمدونين.": "Yes — all three tools are free to start, with no payment card and no watermark on your results. Free includes three cloud renders a day in A Studio, ten audits a day in the Blog Inspection Tool, and up to thirty images at a time inside your browser in Image Tools — limits that cover most creators' and bloggers' daily use.",
  "أين تذهب صوري وملفاتي؟": "Where do my images and files go?",
  "صورك لا تغادر جهازك أصلًا، لأن أداة الصور تعالجها بالكامل داخل متصفحك وتحذف بيانات موقعها عند إعادة ترميز الناتج. وفي A Studio يعمل التعديل والتصدير المحلي في متصفحك، ولا يُرفع مقطعك إلى السحابة إلا إذا سجلت حسابًا واخترت الحفظ أو التصيير السحابي بنفسك، وحينها يبقى في مساحة معزولة لا يصل إليها غيرك.": "Your images never leave your device: Image Tools processes them entirely inside your browser and removes their location data when the result is re-encoded. In A Studio, local editing and export run in your browser, and your clip is uploaded to the cloud only if you create an account and choose cloud saving or rendering yourself — then it stays in an isolated space nobody else can access.",
  "أي أداة أختار لمهمتي؟": "Which tool should I choose for my task?",
  "إذا كنت تجهّز مقطعًا لتيك توك أو سناب شات أو إنستغرام فابدأ بـ A Studio لأبعاد المنصات وجودة 1080×1920. وإذا أردت معرفة مشكلات السيو والمحتوى في مدونتك قبل النشر فاستخدم فاحص المدونات من رابط واحد. أما ضغط الصور وتحويل صيغها وتغيير مقاساتها وجمعها في PDF فمكانه أداة الصور المتعددة.": "If you are preparing a video for TikTok, Snapchat or Instagram, start with A Studio for platform sizes and 1080×1920 quality. If you want to find your blog's SEO and content problems before publishing, use the Blog Inspection Tool from a single link. And for compressing images, converting formats, resizing and combining them into a PDF, Image Tools is the place.",
  "ما باقة Pro ومتى تتوفر؟": "What is the Pro plan and when will it be available?",
  "باقة Pro قيد الإطلاق في الأدوات الثلاث، وستمنح حدودًا أكبر وجودات أعلى لمن يحتاج استخدامًا مكثفًا، مثل تصييرات سحابية أكثر وفحوصات إضافية ودفعات صور أكبر. لم يُعلن سعر بعد، وستظهر الحدود والأسعار بوضوح قبل أي دفع، بينما تبقى الباقة المجانية متاحة بحدودها الحالية دون أن تتقلص.": "Pro is coming soon across all three tools, with bigger limits and higher quality for heavy use — more cloud renders, extra audits and larger image batches. No price has been announced yet, and limits and prices will be shown clearly before any payment, while the free plan stays available at its current limits without shrinking.",
  "هل أحتاج إلى حساب للبدء؟": "Do I need an account to start?",
  "لا، يمكنك استخدام أداة الصور وفاحص المدونات والتعديل المحلي في A Studio فورًا دون تسجيل. الحساب يفيدك فقط إذا أردت حفظ مقاطعك سحابيًا والوصول إليها من أجهزة أخرى أو استخدام التصيير السحابي، ويمكنك حذف مقاطعك السحابية بنفسك من داخل الأداة في أي وقت.": "No — you can use Image Tools, the Blog Inspection Tool and local editing in A Studio right away without signing up. An account only helps if you want to save clips in the cloud, reach them from other devices, or use cloud rendering, and you can delete your cloud clips yourself inside the tool at any time.",
  "كيف أتابع الأدلة والمقالات الجديدة؟": "How do I follow new guides and articles?",
  "تنشر مدونة مختبر الأدوات شرحًا صادقًا لكل أداة وحدودها وأدلة عملية لصنّاع المحتوى والمدونين بوتيرة متباعدة. يمكنك قراءة المقالات من قسم المدونة في هذه الصفحة، أو الاشتراك في خلاصة RSS ليصلك كل مقال جديد في قارئ الخلاصات الذي تفضله دون الحاجة لزيارة الصفحة كل مرة.": "The Tools Lab blog publishes an honest explanation of every tool and its limits, plus practical guides for creators and bloggers, at a relaxed pace. You can read the articles from the blog section on this page, or subscribe to the RSS feed so every new article reaches your preferred feed reader without visiting the page each time.",
  "قريبًا في البوابة": "Coming to the hub",
  "توسع تدريجي": "Gradual expansion",
  "مولّد عناوين ووصف للمقالات": "Article title and description generator",
  "باقات Pro بحدود أكبر عند ظهور طلب فعلي": "Pro plans with bigger limits when real demand appears",
  "الاستخدام والروابط الخارجية تخضع لحقوق أصحابها.": "Use and external links are subject to their owners' rights.",
  "روابط التذييل": "Footer links",
  "الخصوصية والحدود — Tools Hub": "Privacy & Limits — Tools Hub",
  "شفافية وحدود واضحة": "Clear transparency and limits",
  "سياسة الخصوصية وحدود الباقة المجانية": "Privacy policy and free plan limits",
  "توضح هذه الصفحة كيف نتعامل مع بياناتك في بوابة الأدوات والأدوات المرتبطة بها: A Studio وأداة فحص المدونات وأداة الصور المتعددة، وحدود الاستخدام المجانية الحالية.": "This page explains how we handle your data in Tools Hub and its linked tools — A Studio, the Blog Inspection Tool and Image Tools — and the current free usage limits.",
  "1. المعالجة المحلية والحفظ السحابي": "1. Local processing and cloud saving",
  "وضع الضيف (محلي)": "Guest mode (local)",
  "يتم تعديل الفيديو وتصديره محلياً داخل متصفحك، ويمكن حفظ المقاطع في قاعدة المتصفح (IndexedDB) بحد أقصى 30 مقطعاً دون الحاجة لتسجيل الدخول.": "Video is edited and exported locally inside your browser, and clips can be saved in the browser database (IndexedDB), up to 30 clips, without signing in.",
  "الحسابات المسجلة (سحابي معزول)": "Signed-in accounts (isolated cloud)",
  "عند تسجيل الدخول، تُعزل ملفات كل مستخدم عبر سياسات RLS ومجلد خاص في مخزن user-clips بحيث لا يطلع مستخدم آخر على مقاطعك.": "When you sign in, each user's files are isolated by RLS policies and a private folder in the user-clips store, so no other user can see your clips.",
  "2. حدود الباقة المجانية الحالية": "2. Current free plan limits",
  "آخر تحديث: 2 يناير 2027": "Last updated: 2 January 2027",
  "الحد الأقصى للملف السحابي:": "Maximum cloud file:",
  "50 MB للمقطع الواحد.": "50 MB per clip.",
  "الحد الأقصى للمقاطع السحابية:": "Maximum cloud clips:",
  "30 مقطعاً لكل حساب.": "30 clips per account.",
  "تصيير A Studio السحابي:": "A Studio cloud rendering:",
  "3 تصييرات يوميًا للمجاني، وPro قيد الإطلاق لحد أكبر وجودات أعلى.": "3 renders a day on Free; Pro is coming soon with a bigger limit and higher quality.",
  "فاحص المدونات:": "Blog Inspection:",
  "10 فحوصات مجانية يوميًا لكل زائر، وPro قيد الإطلاق.": "10 free audits a day per visitor; Pro is coming soon.",
  "أداة الصور:": "Image Tools:",
  "حتى 30 صورة في المرة الواحدة داخل متصفحك دون رفع، وPro قيد الإطلاق لدفعات أكبر.": "Up to 30 images at a time inside your browser with no uploads; Pro is coming soon for bigger batches.",
  "عند تجاوز الحد:": "When you exceed a limit:",
  "يبقى المقطع متاحًا محليًا أو للتنزيل، والباقات الأعلى ستتوفر مستقبلًا عند إطلاق الاشتراكات.": "Your clip stays available locally or for download, and higher plans will be offered in the future when subscriptions launch.",
  "3. الروابط الخارجية والمدونات": "3. External links and blogs",
  "قد تحتوي البوابة على روابط لأدوات أو مدونات خارجية، مثل مدونة مختبر الأدوات ومدونتي جولة الحرمين ومسار السعودية على بلوجر. تخضع تلك المواقع لسياسات الخصوصية الخاصة بها، ونتجنب أي استخدام يخالف حقوق الملكية.": "The hub may link to external tools or blogs, such as the Tools Lab blog and the Jawlat Al-Haramain and Masar Saudi blogs on Blogger. Those sites follow their own privacy policies, and we avoid any use that infringes ownership rights.",
  "4. ما البيانات التي تُعالج وأين": "4. What data is processed, and where",
  "الحساب والمقاطع السحابية": "Account and cloud clips",
  "عند إنشاء حساب في A Studio يُحفظ بريدك الإلكتروني وبيانات تسجيل الدخول لدى مزود المصادقة والتخزين Supabase، وتُحفظ المقاطع التي تختار رفعها في حاوية خاصة لا يصل إليها إلا حسابك. تبقى المقاطع محفوظة حتى تحذفها بنفسك من الأداة.": "When you create an A Studio account, your email and sign-in data are stored with the Supabase authentication and storage provider, and clips you choose to upload are kept in a private bucket only your account can access. Clips stay saved until you delete them yourself in the tool.",
  "جلب الفيديو من رابط": "Fetching video from a link",
  "عند استخدام جلب الفيديو من رابط، يُرسل الرابط الذي تدخله إلى خدمة استخراج خارجية (RapidAPI) لجلب معلومات الفيديو، ولا يُرفع المقطع إلى حسابك السحابي إلا بعد تأكيدك.": "When you fetch a video from a link, the link you enter is sent to an external extraction service (RapidAPI) to get the video information, and the clip is not uploaded to your cloud account until you confirm.",
  "الاستضافة والتخزين المحلي": "Hosting and local storage",
  "تُستضاف البوابة والأدوات على Vercel، وقد تعالج سجلات الخادم التقنية المعتادة مثل عنوان IP ونوع المتصفح لأغراض التشغيل والأمان. تحفظ الأداة مقاطع الضيف وإعداداتها محليًا في متصفحك (IndexedDB)، ويمكنك حذفها من المتصفح في أي وقت.": "The hub and tools are hosted on Vercel, whose usual technical server logs, such as IP address and browser type, may be processed for operation and security. The tool saves guest clips and settings locally in your browser (IndexedDB), and you can delete them from the browser at any time.",
  "الصور وفحص المدونات": "Images and blog audits",
  "أداة الصور تعالج صورك داخل متصفحك فلا تُرفع إلى خادم، وتُحذف بيانات EXIF ومنها الموقع عند إعادة ترميز الناتج. وفاحص المدونات يقرأ الصفحة العامة من الرابط الذي تدخله ويحفظ نتيجة الفحص لعرض تقريرك الخاص الموقّع، دون سجل علني.": "Image Tools processes your images inside your browser so they are never uploaded to a server, and EXIF data including location is removed when the result is re-encoded. The blog inspector reads the public page from the link you enter and saves the audit result to show your private signed report, with no public log.",
  "حذف بياناتك والتواصل": "Deleting your data and contacting us",
  "يمكنك حذف مقاطعك السحابية من داخل A Studio. لطلب حذف حسابك أو الاستفسار عن بياناتك، تواصل معنا عبر": "You can delete your cloud clips inside A Studio. To request account deletion or ask about your data, contact us through",
  "حساب GitHub الخاص بالمشروع": "the project's GitHub account",
  "الشروط والأحكام — Tools Hub": "Terms — Tools Hub",
  "استخدام مسؤول": "Responsible use",
  "باستخدامك لبوابة Tools Hub أو الأدوات المرتبطة بها: A Studio وأداة فحص المدونات وأداة الصور المتعددة، والروابط الإثرائية، فإنك توافق على الشروط التالية.": "By using Tools Hub or its linked tools — A Studio, the Blog Inspection Tool and Image Tools — and the related links, you agree to the following terms.",
  "1. الاستخدام القانوني وحقوق الملكية": "1. Lawful use and ownership rights",
  "يلتزم المستخدم باستخدام الأدوات لأغراض مشروعة ونظيفة، واحترام حقوق النشر والملكية الفكرية للمحتوى والروابط الخارجية. لا تتحمل البوابة مسؤولية إساءة الاستخدام أو رفع ملفات مخالفة من قِبل المستخدم.": "Users must use the tools for lawful, clean purposes and respect copyright and intellectual property in content and external links. The hub is not responsible for misuse or for infringing files uploaded by a user.",
  "2. الباقة المجانية والترقيات المستقبلية": "2. Free plan and future upgrades",
  "حدود A Studio المجانية:": "A Studio free limits:",
  "ملف سحابي حتى 50 MB و30 مقطعًا سحابيًا لكل حساب و3 تصييرات سحابية يوميًا.": "Cloud files up to 50 MB, 30 cloud clips per account, and 3 cloud renders a day.",
  "حدود الأداتين الأخريين:": "The other two tools' limits:",
  "فاحص المدونات 10 فحوصات يوميًا، وأداة الصور حتى 30 صورة في المرة داخل متصفحك.": "Blog Inspection: 10 audits a day. Image Tools: up to 30 images at a time inside your browser.",
  "إتاحة الخدمة:": "Service availability:",
  "تُقدَّم الأدوات على خطط مجانية وقد تتغير حدودها أو تتوقف مؤقتاً للصيانة.": "The tools run on free plans; their limits may change or they may pause temporarily for maintenance.",
  "الباقات المدفوعة:": "Paid plans:",
  "Pro قيد الإطلاق دون سعر معلن بعد، وستُعرض أي حدود أو أسعار بوضوح مسبق قبل أي دفع.": "Pro is coming soon with no announced price yet, and any limits or prices will be shown clearly in advance before any payment.",
  "3. إخلاء المسؤولية والروابط الخارجية": "3. Disclaimer and external links",
  "تُعرض الأدوات «كما هي» دون ضمانات مطلقة لخلوها من الأخطاء أو توافقها مع كل متصفح. كما أن الروابط المتجهة إلى مدونات بلوجر أو خدمات خارجية تخضع لإدارة وشروط أصحابها.": "The tools are provided “as is” without absolute guarantees that they are error-free or compatible with every browser. Links to Blogger blogs or external services are subject to their owners' management and terms."
};

const META_EN = {
  "index.html": {
    title: "Free Tools for Creators and Bloggers | Tools Hub",
    description: "Free tools for creators and bloggers: prepare videos at platform quality, audit your blog's SEO, and compress and convert images inside your browser without uploading them."
  },
  "privacy.html": {
    title: "Privacy & Limits — Tools Hub",
    description: "Tools Hub privacy policy and current free plan limits for A Studio, the Blog Inspection Tool and Image Tools."
  },
  "terms.html": {
    title: "Terms — Tools Hub",
    description: "Terms for using Tools Hub and its A Studio, Blog Inspection and Image Tools, and the free plan limits."
  }
};

let currentLang = "ar";
const originalText = new WeakMap();
const originalAttrs = new WeakMap();

function normalize(value) {
  return value.replace(/\s+/g, " ").trim();
}

function collectTextNodes() {
  const nodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style")) return NodeFilter.FILTER_REJECT;
      return normalize(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "ar";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";
  try { localStorage.setItem("tools-hub-lang", currentLang); } catch (e) { /* storage unavailable */ }

  for (const node of collectTextNodes()) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const original = originalText.get(node);
    const key = normalize(original);
    if (currentLang === "en" && PHRASES[key]) {
      const leading = original.match(/^\s*/)[0];
      const trailing = original.match(/\s*$/)[0];
      node.nodeValue = leading + PHRASES[key] + trailing;
    } else {
      node.nodeValue = original;
    }
  }

  for (const el of document.querySelectorAll("[aria-label], [placeholder], [title]")) {
    if (!originalAttrs.has(el)) {
      originalAttrs.set(el, {
        "aria-label": el.getAttribute("aria-label"),
        placeholder: el.getAttribute("placeholder"),
        title: el.getAttribute("title")
      });
    }
    const saved = originalAttrs.get(el);
    for (const attr of ["aria-label", "placeholder", "title"]) {
      const value = saved[attr];
      if (value == null) continue;
      el.setAttribute(attr, currentLang === "en" && PHRASES[normalize(value)] ? PHRASES[normalize(value)] : value);
    }
  }

  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const meta = META_EN[page] || META_EN["index.html"];
  if (!document.body.dataset.originalTitle) document.body.dataset.originalTitle = document.title;
  document.title = currentLang === "en" ? meta.title : document.body.dataset.originalTitle;
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    const tag = document.querySelector(selector);
    if (!tag) continue;
    if (!tag.dataset.originalContent) tag.dataset.originalContent = tag.getAttribute("content") || "";
    tag.setAttribute("content", currentLang === "en" ? meta.description : tag.dataset.originalContent);
  }
  for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
    const tag = document.querySelector(selector);
    if (!tag) continue;
    if (!tag.dataset.originalContent) tag.dataset.originalContent = tag.getAttribute("content") || "";
    tag.setAttribute("content", currentLang === "en" ? meta.title : tag.dataset.originalContent);
  }

  const toggle = document.getElementById("lang-toggle");
  if (toggle) {
    toggle.textContent = currentLang === "en" ? "العربية" : "English";
    toggle.setAttribute("aria-label", currentLang === "en" ? "التبديل إلى العربية" : "Switch to English");
  }
  updateSearchStatus();
}

function initialLanguage() {
  try {
    const saved = localStorage.getItem("tools-hub-lang");
    if (saved === "ar" || saved === "en") return saved;
  } catch (e) { /* storage unavailable */ }
  return (navigator.language || "ar").toLowerCase().startsWith("ar") ? "ar" : "en";
}

let activeFilter = "all";

function visibleCards() {
  return [...document.querySelectorAll(".tool-card[data-category]")].filter((card) => !card.hidden);
}

function updateSearchStatus() {
  const status = document.getElementById("search-status");
  const count = document.getElementById("tools-count");
  const cards = document.querySelectorAll(".tool-card[data-category]");
  if (!cards.length) return;
  const shown = visibleCards().length;
  if (count) {
    count.textContent = currentLang === "en"
      ? `${shown} of ${cards.length} tools`
      : `${shown} من ${cards.length} أدوات`;
  }
  if (status) {
    status.textContent = currentLang === "en"
      ? (shown ? `Showing ${shown} tool${shown === 1 ? "" : "s"}.` : "No matching tools.")
      : (shown ? `تظهر الآن ${shown} أداة.` : "لا توجد أدوات مطابقة.");
  }
}

function applyFilter() {
  const input = document.getElementById("tool-search");
  const query = normalize((input && input.value) || "").toLowerCase();
  let shown = 0;
  for (const card of document.querySelectorAll(".tool-card[data-category]")) {
    const inCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const haystack = normalize(`${card.textContent} ${card.dataset.search || ""}`).toLowerCase();
    const matches = inCategory && (!query || query.split(" ").every((word) => haystack.includes(word)));
    card.hidden = !matches;
    if (matches) shown += 1;
  }
  const empty = document.getElementById("no-results");
  if (empty) empty.hidden = shown !== 0;
  updateSearchStatus();
}

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("lang-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => applyLanguage(currentLang === "en" ? "ar" : "en"));
  }
  const input = document.getElementById("tool-search");
  if (input) input.addEventListener("input", applyFilter);
  for (const button of document.querySelectorAll(".filter-btn")) {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      for (const other of document.querySelectorAll(".filter-btn")) {
        const selected = other === button;
        other.classList.toggle("active", selected);
        other.setAttribute("aria-pressed", String(selected));
      }
      applyFilter();
    });
  }
  applyLanguage(initialLanguage());
  applyFilter();
});
