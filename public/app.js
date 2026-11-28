// Step 1: welcome, sign-up, login. Later steps add the rest of the app.
const T = {
  ar: {
    app: 'وظفني حالًا', slogan: 'مستقبلك المهني يبدأ من هنا', create: 'إنشاء حساب جديد', login: 'تسجيل الدخول',
    f1: ['ذكاء اصطناعي', 'مطابقة الوظائف مع مؤهلاتك ومهاراتك'], f2: ['شركات حقيقية', 'تقديم ومتابعة حالة الطلب'], f3: ['حماية من النصب', 'نراجع الإعلانات المشبوهة'],
    pick: 'اختر نوع حسابك', seeker: 'باحث عن عمل', seekerD: 'أبحث عن وظيفة', company: 'شركة / صاحب عمل', companyD: 'أريد توظيف موظفين',
    name: 'الاسم بالكامل', cname: 'اسم الشركة', email: 'البريد الإلكتروني', pass: 'كلمة المرور', passH: '8+', show: 'إظهار', hide: 'إخفاء',
    next: 'متابعة', submit: 'إنشاء الحساب', enter: 'دخول', google: 'التسجيل بواسطة Google (قريبًا)', or: 'أو', haveAcc: 'عندي حساب', noAcc: 'ليس لدي حساب', back: 'رجوع',
    gnote: 'تسجيل Google يحتاج مفاتيح من Google وسيُضاف لاحقًا.',
    hello: 'أهلًا', logout: 'تسجيل الخروج', done: 'تم إنشاء حسابك. الخطوة التالية: ملفك الشخصي والوظائف.', as: 'نوع الحساب',
    e: { bad_email: 'البريد الإلكتروني غير صحيح', weak_password: 'كلمة المرور قصيرة (8 أحرف على الأقل)', email_taken: 'هذا البريد مسجل بالفعل، سجّل الدخول', bad_credentials: 'البريد أو كلمة المرور غير صحيحة', too_many: 'محاولات كثيرة، حاول بعد قليل', missing: 'أكمل كل الحقول', net: 'تعذر الاتصال بالخادم', bad_role: 'اختر نوع الحساب' },
    lang: 'English', dark: 'الوضع الليلي', light: 'الوضع النهاري',
    jobs: { explore: 'استكشاف الوظائف', search: 'ابحث عن وظيفة أو شركة أو مهارة', latest: 'أحدث الوظائف', results: 'وظيفة', none: 'مفيش وظائف مطابقة', filters: 'تصفية', gov: 'كل المحافظات', type: 'كل أنواع الدوام', remoteOnly: 'عن بُعد فقط', sortNew: 'الأحدث', sortSal: 'الأعلى راتبًا', sortMatch: 'الأنسب لي', minSal: 'الحد الأدنى للراتب',
      my: 'وظائفي', post: 'نشر وظيفة', title: 'المسمى الوظيفي', desc: 'وصف الوظيفة والمهام', req: 'المتطلبات', qual: 'المؤهل المطلوب', exp: 'سنوات الخبرة المطلوبة', skills: 'المهارات المطلوبة (افصل بفاصلة)', smin: 'الراتب من', smax: 'الراتب إلى', openings: 'عدد الموظفين المطلوبين', deadline: 'آخر موعد للتقديم', remote: 'عمل عن بُعد', publish: 'نشر', posted: 'نُشرت', ago: 'منذ', today: 'اليوم', d: 'يوم', salary: 'الراتب', noSal: 'غير معلن', place: 'مكان العمل', source: 'المصدر', internal: 'وظفني حالًا', openOrig: 'فتح الإعلان الأصلي', saveJ: 'حفظ الوظيفة', unsave: 'إزالة من المحفوظات', share: 'مشاركة', copied: 'تم نسخ الرابط', match: 'التوافق مع ملفك', have: 'مهارات عندك', miss: 'مهارات ناقصة', applicants: 'متقدم', close: 'إغلاق الوظيفة', pending: 'قيد المراجعة بسبب علامات مشبوهة في النص', limit: 'الباقة المجانية: 5 وظائف منشورة كحد أقصى', posted_ok: 'تم نشر الوظيفة', needProfile: 'ما فيش وظائف منشورة لسه', back: 'رجوع للوظائف', applyLater: 'التقديم يتفعل في الخطوة الجاية', warn: 'تنبيه: لا تدفع أي مبلغ ولا ترسل بيانات بنك مقابل وظيفة.', closed: 'مغلقة', flagged: 'مراجعة', egp: 'جنيه', from: 'من', to: 'إلى', full: 'دوام كامل', part: 'دوام جزئي', remoteT: 'عن بُعد', freelance: 'عمل حر', pickType: 'نوع الدوام' },
    ap: { apply: 'قدّم الآن', cover: 'رسالة التقديم (اختياري)', coverPh: 'عرّف بنفسك واكتب ليه مناسب للوظيفة', send: 'إرسال الطلب', withdraw: 'سحب الطلب', mine: 'طلباتي', none: 'لسه ما قدمتش على وظائف', done: 'تم إرسال طلبك', already: 'قدمت على هذه الوظيفة من قبل', needName: 'كمّل ملفك الشخصي قبل التقديم', deadline: 'انتهى موعد التقديم', applicants: 'المتقدمون', noApps: 'لا يوجد متقدمون بعد', cv: 'عرض السيرة الذاتية', noCv: 'بدون CV', filterQ: 'كل المؤهلات', minM: 'أقل نسبة توافق', status: 'الحالة', appliedAt: 'تاريخ التقديم', sendCover: 'رسالة التقديم', ok: 'تم تحديث الحالة', st: { applied: 'تم التقديم', review: 'قيد المراجعة', viewed: 'تمت مشاهدة الطلب', interview: 'مقابلة شخصية', accepted: 'مقبول', rejected: 'مرفوض' }, confirmW: 'تأكيد السحب' },
    hm: { hi: 'أهلًا', search: 'ابحث عن وظيفة', go: 'بحث', suggested: 'وظائف مقترحة لك', latest: 'أحدث الوظائف', near: 'وظائف قريبة من محافظتك', remote: 'وظائف عن بُعد', top: 'الأعلى راتبًا', today: 'نُشرت اليوم', companies: 'شركات موصى بها', more: 'عرض الكل', empty: 'لا توجد نتائج هنا لسه', saved: 'المحفوظات', savedNone: 'لسه ما حفظتش وظائف', report: 'إبلاغ عن الوظيفة', reasons: ['طلب فلوس أو رسوم', 'إعلان وهمي أو مضلل', 'تواصل مشبوه', 'إعلان مكرر', 'أخرى'], rsend: 'إرسال البلاغ', rdone: 'وصلنا بلاغك وهنراجعه', jobsN: 'وظيفة', setProfile: 'كمّل ملفك لتظهر لك وظائف أنسب', src: 'مصادر الوظائف', last: 'آخر تحديث' },
    nt: { title: 'الإشعارات', none: 'لا توجد إشعارات', match: 'وظيفة مناسبة لمؤهلاتك', applicant: 'متقدم جديد', deadline: 'اقترب موعد انتهاء التقديم', 'status:applied': 'تم التقديم', 'status:review': 'طلبك قيد المراجعة', 'status:viewed': 'تمت مشاهدة طلبك', 'status:interview': 'تمت دعوتك لمقابلة شخصية', 'status:accepted': 'تم قبول طلبك', 'status:rejected': 'تم رفض طلبك', markRead: 'تحديد الكل كمقروء', pref: 'إشعارات الوظائف المناسبة', on: 'مفعّلة', off: 'متوقفة' },
    ad: { title: 'لوحة الإدارة', users: 'المستخدمون', seekers: 'الباحثون عن عمل', companies: 'الشركات', jobs: 'وظائف منشورة', apps: 'طلبات التوظيف', pending: 'وظائف قيد المراجعة', unver: 'شركات تنتظر التوثيق', reports: 'بلاغات مفتوحة', approve: 'اعتماد', hide: 'إخفاء', resolve: 'تم الحل', hideRes: 'إخفاء الوظيفة وحل البلاغ', verify: 'توثيق', unverify: 'إلغاء التوثيق', hunter: 'جمع الوظائف من المصادر', run: 'تشغيل الآن', running: 'جاري الجمع…', log: 'سجل نشاط الجمع', noPend: 'لا شيء بانتظار المراجعة', disable: 'إيقاف الحساب', enable: 'تفعيل الحساب', accounts: 'الحسابات', flags: 'علامات' },
    x: { assistant: 'مساعد AI', aiHello: 'أنا مساعد التوظيف. اطلب مني وظائف أو CV أو تجهيز لمقابلة، بالعامية أو الفصحى.', aiPh: 'اكتب طلبك هنا', aiSend: 'إرسال', aiEx: ['ابحث لي عن وظيفة بدون خبرة في القاهرة', 'عايز شغل من المنزل', 'ابحث عن وظائف براتب يبدأ من 7000 جنيه', 'رشح لي شركات توظف حديثي التخرج', 'ما المهارات التي أحتاج لتعلمها', 'جهزني لمقابلة عمل', 'ساعدني أعمل CV احترافي', 'اكتب لي رسالة تقديم'], sumBtn: 'ملخص الوظيفة', letterBtn: 'رسالة تقديم', aiRule: 'ملخص آلي بقواعد، ليس نموذج ذكاء اصطناعي', scamT: 'فحص الاحتيال', high: 'خطر مرتفع', med: 'يحتاج حذر', low: 'لا علامات واضحة', scamNote: 'الفحص آلي بكلمات وأنماط معروفة وقد يخطئ. لا تدفع أي مبلغ للتقديم.', aiNote: 'مساعد بقواعد جاهزة، وجميع الوظائف من قاعدة بيانات التطبيق.', aiLlm: 'يعمل بنموذج ذكاء اصطناعي', thinking: 'جاري التفكير…',
      menu: 'المزيد', msgs: 'الرسائل', cvT: 'السيرة الذاتية', train: 'التدريب والاختبارات', map: 'الخريطة', cmp: 'المقارنة', hist: 'شاهدتها مؤخرًا', add: 'قارن', added: 'أُضيفت للمقارنة', cmpMax: 'تقارن حتى 3 وظائف', cmpNone: 'أضف وظيفتين أو أكثر من صفحة الوظيفة', dist: 'المسافة التقريبية', km: 'كم', here: 'موقعي',
      cvLang: 'لغة السيرة', tpl: 'التصميم', classic: 'كلاسيكي', modern: 'عصري', summary: 'نبذة عنك', expT: 'الخبرات (كل خبرة في سطر)', eduT: 'التعليم', saveD: 'حفظ البيانات', pdf: 'تحميل PDF', analyze: 'تحليل السيرة', forJob: 'تحسين لوظيفة محفوظة', pickJob: 'اختر وظيفة', strengths: 'نقاط القوة', weak: 'نقاط تحتاج تحسين', pdfNote: 'من نافذة الطباعة اختر "حفظ كـ PDF".', saved2: 'تم الحفظ',
      courses: 'دورات مجانية', tests: 'اختبارات', interview: 'تدريب مقابلة', start: 'ابدأ', next: 'التالي', finish: 'إنهاء', score: 'نتيجتك', testNote: 'الاختبارات تدريبية وليست ضمانًا للقبول في الوظيفة.', again: 'إعادة', ansPh: 'اكتب إجابتك', tip: 'نصيحة', q: 'سؤال', of: 'من', resLink: 'فتح الموقع', certNote: 'الشهادات تصدر من المواقع نفسها عند توفرها، وليست من التطبيق.',
      chatNone: 'لا توجد محادثات. تبدأ المحادثة بعد التقديم على وظيفة.', send: 'إرسال', msgPh: 'اكتب رسالة', attachCv: 'إرفاق سيرتي', cvAtt: 'سيرة ذاتية مرفقة', msgCo: 'راسل الشركة', msgSeeker: 'راسل', ivAt: 'موعد المقابلة', ivSet: 'حدد موعد المقابلة', mapT: 'الوظائف حسب المحافظة', mapHint: 'اضغط على محافظة لعرض وظائفها. موقعك لا يُرسل لأحد.', useLoc: 'استخدم موقعي', plan: 'الباقة', mapNone: 'لا توجد وظائف بمحافظات محددة بعد' },
    nav: ['الرئيسية', 'استكشاف', 'حسابي'], myprofile: 'ملفي الشخصي', save: 'حفظ', saved: 'تم الحفظ', complete: 'اكتمال الملف', photo: 'الصورة الشخصية', logo: 'شعار الشركة', change: 'تغيير',
    cv: 'السيرة الذاتية (PDF)', cvUp: 'رفع CV', cvOk: 'تم رفع السيرة الذاتية', cvBad: 'الملف لازم يكون PDF وأقل من 3 ميجا', imgBad: 'الصورة لازم تكون PNG أو JPG',
    sec: { personal: 'البيانات الشخصية', edu: 'التعليم', work: 'الخبرة والمهارات', pref: 'الوظيفة المطلوبة', about: 'عن الشركة', contact: 'التواصل والموقع' },
    ver: 'حساب موثّق', unver: 'في انتظار التوثيق من الإدارة', homeSoon: 'الوظائف والبحث في الخطوات الجاية.', fill: 'كمّل ملفك عشان الوظائف المناسبة تظهرلك.',
    wt: { full: 'دوام كامل', part: 'دوام جزئي', remote: 'عن بُعد', freelance: 'عمل حر' }, pickOpt: 'اختر', lvl: ['مبتدئ', 'متوسط', 'متقدم', 'لغة أم'],
  },
  en: {
    app: 'Wazzefny Now', slogan: 'Your career starts here', create: 'Create new account', login: 'Log in',
    f1: ['AI matching', 'Jobs matched to your qualifications and skills'], f2: ['Real employers', 'Apply and track your application'], f3: ['Scam protection', 'Suspicious ads are reviewed'],
    pick: 'Choose your account type', seeker: 'Job seeker', seekerD: 'I am looking for a job', company: 'Company / employer', companyD: 'I want to hire',
    name: 'Full name', cname: 'Company name', email: 'Email', pass: 'Password', passH: '8+', show: 'Show', hide: 'Hide',
    next: 'Continue', submit: 'Create account', enter: 'Log in', google: 'Sign up with Google (soon)', or: 'or', haveAcc: 'I have an account', noAcc: "I don't have an account", back: 'Back',
    gnote: 'Google sign-in needs keys from Google and comes later.',
    hello: 'Welcome', logout: 'Log out', done: 'Your account is ready. Next step: your profile and jobs.', as: 'Account type',
    e: { bad_email: 'Invalid email', weak_password: 'Password too short (8+ characters)', email_taken: 'Email already registered, log in instead', bad_credentials: 'Wrong email or password', too_many: 'Too many attempts, try again soon', missing: 'Fill in all fields', net: 'Cannot reach the server', bad_role: 'Choose an account type' },
    lang: 'العربية', dark: 'Dark mode', light: 'Light mode',
    jobs: { explore: 'Explore jobs', search: 'Search jobs, companies or skills', latest: 'Latest jobs', results: 'jobs', none: 'No matching jobs', filters: 'Filters', gov: 'All governorates', type: 'All job types', remoteOnly: 'Remote only', sortNew: 'Newest', sortSal: 'Highest salary', sortMatch: 'Best match', minSal: 'Minimum salary',
      my: 'My jobs', post: 'Post a job', title: 'Job title', desc: 'Description and duties', req: 'Requirements', qual: 'Required qualification', exp: 'Years of experience', skills: 'Required skills (comma separated)', smin: 'Salary from', smax: 'Salary to', openings: 'Openings', deadline: 'Application deadline', remote: 'Remote work', publish: 'Publish', posted: 'Posted', ago: '', today: 'today', d: 'd ago', salary: 'Salary', noSal: 'Not stated', place: 'Location', source: 'Source', internal: 'Wazzefny Now', openOrig: 'Open original ad', saveJ: 'Save job', unsave: 'Remove from saved', share: 'Share', copied: 'Link copied', match: 'Match with your profile', have: 'Skills you have', miss: 'Missing skills', applicants: 'applicants', close: 'Close job', pending: 'Under review: suspicious wording found', limit: 'Free plan: 5 live jobs maximum', posted_ok: 'Job published', needProfile: 'No jobs posted yet', back: 'Back to jobs', applyLater: 'Applying arrives in the next step', warn: 'Warning: never pay money or share bank details for a job.', closed: 'Closed', flagged: 'Review', egp: 'EGP', from: 'from', to: 'to', full: 'Full time', part: 'Part time', remoteT: 'Remote', freelance: 'Freelance', pickType: 'Job type' },
    ap: { apply: 'Apply now', cover: 'Cover letter (optional)', coverPh: 'Introduce yourself and say why you fit', send: 'Send application', withdraw: 'Withdraw application', mine: 'My applications', none: 'You have not applied yet', done: 'Application sent', already: 'You already applied to this job', needName: 'Complete your profile before applying', deadline: 'Application deadline passed', applicants: 'Applicants', noApps: 'No applicants yet', cv: 'View CV', noCv: 'No CV', filterQ: 'All qualifications', minM: 'Minimum match', status: 'Status', appliedAt: 'Applied', sendCover: 'Cover letter', ok: 'Status updated', st: { applied: 'Applied', review: 'Under review', viewed: 'Viewed', interview: 'Interview', accepted: 'Accepted', rejected: 'Rejected' }, confirmW: 'Confirm withdraw' },
    hm: { hi: 'Welcome', search: 'Search for a job', go: 'Search', suggested: 'Suggested for you', latest: 'Latest jobs', near: 'Jobs near your governorate', remote: 'Remote jobs', top: 'Highest paying', today: 'Posted today', companies: 'Recommended companies', more: 'See all', empty: 'Nothing here yet', saved: 'Saved', savedNone: 'You have not saved jobs yet', report: 'Report this job', reasons: ['Asks for money or fees', 'Fake or misleading', 'Suspicious contact', 'Duplicate ad', 'Other'], rsend: 'Send report', rdone: 'Report received, we will review it', jobsN: 'jobs', setProfile: 'Complete your profile for better matches', src: 'Job sources', last: 'Last updated' },
    nt: { title: 'Notifications', none: 'No notifications', match: 'A job matching your profile', applicant: 'New applicant', deadline: 'Application deadline is close', 'status:applied': 'Applied', 'status:review': 'Your application is under review', 'status:viewed': 'Your application was viewed', 'status:interview': 'You are invited to an interview', 'status:accepted': 'Your application was accepted', 'status:rejected': 'Your application was rejected', markRead: 'Mark all as read', pref: 'Matching job alerts', on: 'On', off: 'Off' },
    ad: { title: 'Admin dashboard', users: 'Users', seekers: 'Job seekers', companies: 'Companies', jobs: 'Live jobs', apps: 'Applications', pending: 'Jobs in review', unver: 'Companies awaiting verification', reports: 'Open reports', approve: 'Approve', hide: 'Hide', resolve: 'Resolved', hideRes: 'Hide job and resolve', verify: 'Verify', unverify: 'Remove verification', hunter: 'Job collection from sources', run: 'Run now', running: 'Collecting…', log: 'Collection activity log', noPend: 'Nothing waiting for review', disable: 'Disable account', enable: 'Enable account', accounts: 'Accounts', flags: 'Flags' },
    x: { assistant: 'AI assistant', aiHello: 'I am your job assistant. Ask for jobs, a CV or interview prep.', aiPh: 'Type your request', aiSend: 'Send', aiEx: ['Find me an entry-level job in Cairo', 'I want to work from home', 'Jobs with salary starting at 7000 EGP', 'Recommend companies hiring fresh graduates', 'What skills do I need to learn', 'Prepare me for an interview', 'Help me make a professional CV', 'Write me a cover letter'], sumBtn: 'Job summary', letterBtn: 'Cover letter', aiRule: 'Automatic rule-based summary, not an AI model', scamT: 'Scam check', high: 'High risk', med: 'Be careful', low: 'No clear red flags', scamNote: 'Automatic check on known words and patterns, it can be wrong. Never pay to apply.', aiNote: 'Rule-based assistant. All jobs come from the app database.', aiLlm: 'Powered by an AI model', thinking: 'Thinking…',
      menu: 'More', msgs: 'Messages', cvT: 'CV', train: 'Training and tests', map: 'Map', cmp: 'Compare', hist: 'Recently viewed', add: 'Compare', added: 'Added to compare', cmpMax: 'Compare up to 3 jobs', cmpNone: 'Add two or more jobs from a job page', dist: 'Approx. distance', km: 'km', here: 'My location',
      cvLang: 'CV language', tpl: 'Design', classic: 'Classic', modern: 'Modern', summary: 'About you', expT: 'Experience (one per line)', eduT: 'Education', saveD: 'Save data', pdf: 'Download PDF', analyze: 'Analyze CV', forJob: 'Tailor to a saved job', pickJob: 'Choose a job', strengths: 'Strengths', weak: 'Needs improvement', pdfNote: 'In the print dialog choose "Save as PDF".', saved2: 'Saved',
      courses: 'Free courses', tests: 'Tests', interview: 'Interview practice', start: 'Start', next: 'Next', finish: 'Finish', score: 'Your score', testNote: 'Tests are for practice and do not guarantee a job.', again: 'Retry', ansPh: 'Write your answer', tip: 'Tip', q: 'Question', of: 'of', resLink: 'Open site', certNote: 'Certificates come from those sites when offered, not from this app.',
      chatNone: 'No conversations. Chat opens after you apply to a job.', send: 'Send', msgPh: 'Write a message', attachCv: 'Attach my CV', cvAtt: 'CV attached', msgCo: 'Message company', msgSeeker: 'Message', ivAt: 'Interview time', ivSet: 'Set interview time', mapT: 'Jobs by governorate', mapHint: 'Tap a governorate to see its jobs. Your location is never sent.', useLoc: 'Use my location', plan: 'Plan', mapNone: 'No jobs with a governorate yet' },
    nav: ['Home', 'Explore', 'My account'], myprofile: 'My profile', save: 'Save', saved: 'Saved', complete: 'Profile complete', photo: 'Profile photo', logo: 'Company logo', change: 'Change',
    cv: 'CV (PDF)', cvUp: 'Upload CV', cvOk: 'CV uploaded', cvBad: 'File must be a PDF under 3 MB', imgBad: 'Image must be PNG or JPG',
    sec: { personal: 'Personal details', edu: 'Education', work: 'Experience and skills', pref: 'Desired job', about: 'About the company', contact: 'Contact and location' },
    ver: 'Verified account', unver: 'Waiting for admin verification', homeSoon: 'Jobs and search come in the next steps.', fill: 'Complete your profile so matching jobs can show up.',
    wt: { full: 'Full time', part: 'Part time', remote: 'Remote', freelance: 'Freelance' }, pickOpt: 'Select', lvl: ['Beginner', 'Intermediate', 'Advanced', 'Native'],
  },
};
const ls = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const S = { chat: [], aiBusy: false, cvd: null, cva: null, cvjob: null, ttab: 'courses', quiz: null, iq: 0, cth: {}, msgs: null, threads: null, me: 0, cmp: ls('cmp', []), cmpJobs: null, mapc: null, geoMsg: '', notifs: null, unread: 0, admin: null, adminUsers: null, hunting: false, homeData: null, saved: null, co: null, reporting: false, applying: false, confirmW: 0, apps: null, appl: null, af: {}, jobId: 0, f: {}, list: null, mine: null, job: null, lang: localStorage.getItem('lang') || 'ar', theme: localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'), view: 'welcome', role: '', user: null, err: '', busy: false, showPw: false };
const t = () => T[S.lang];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LOGO = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#2f80ed"/><path d="M14 20l9 26 9-18 9 18 9-26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

async function api(path, opts = {}) {
  try {
    const r = await fetch('/api' + path, { method: opts.method || 'GET', headers: { 'Content-Type': 'application/json' }, body: opts.body ? JSON.stringify(opts.body) : undefined });
    return { ok: r.ok, data: await r.json().catch(() => ({})) };
  } catch { return { ok: false, data: { error: 'net' } }; }
}
function shell(inner) {
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr'; document.documentElement.dataset.theme = S.theme;
  document.title = t().app + ' | ' + (S.lang === 'ar' ? 'Wazzefny Now' : 'وظفني حالًا');
  const nav = S.user ? `<nav class="nav"><button data-a="go-home" class="${S.view === 'home' || S.view === 'welcome' ? 'on' : ''}">${t().nav[0]}</button><button data-a="${S.user.role === 'company' ? 'go-myjobs' : 'go-explore'}" class="${['explore', 'myjobs', 'post', 'job'].includes(S.view) ? 'on' : ''}">${S.user.role === 'company' ? t().jobs.my : t().nav[1]}</button>${S.user.role === 'seeker' ? `<button data-a="go-saved" class="${S.view === 'saved' ? 'on' : ''}">${t().hm.saved}</button><button data-a="go-myapps" class="${S.view === 'myapps' ? 'on' : ''}">${t().ap.mine}</button>` : ''}${S.user.role === 'seeker' ? `<button data-a="go-assistant" class="${S.view === 'assistant' ? 'on' : ''}">${t().x.assistant}</button>` : ''}<button data-a="go-profile" class="${S.view === 'profile' ? 'on' : ''}">${t().nav[2]}</button>${S.user.role === 'admin' ? `<button data-a="go-admin" class="${S.view === 'admin' ? 'on' : ''}">${t().ad.title}</button>` : ''}<button data-a="go-notifs" class="${S.view === 'notifs' ? 'on' : ''}">${t().nt.title}${S.unread ? ` <b class="dot">${S.unread}</b>` : ''}</button><button data-a="logout">${t().logout}</button></nav>` : '';
  return `<div class="top"><div class="logo">${LOGO}<span>${t().app}</span></div><div class="tools"><button class="chip" data-a="theme">${S.theme === 'dark' ? t().light : t().dark}</button><button class="chip" data-a="lang">${t().lang}</button></div></div>${nav}${inner}`;
}
const field = (id, label, type = 'text', extra = '') => `<label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" ${extra} required>`;
function welcome() {
  const f = [t().f1, t().f2, t().f3].map(x => `<div class="feat"><b>${x[0]}</b>${x[1]}</div>`).join('');
  return `<section class="hero">${LOGO.replace('<svg', '<svg class="big"')}<h1>${t().app}</h1><div class="en">${S.lang === 'ar' ? 'Wazzefny Now' : 'وظفني حالًا'}</div><p>${t().slogan}</p>
  <div class="btns"><button class="btn pri" data-a="go-signup">${t().create}</button><button class="btn sec" data-a="go-login">${t().login}</button></div></section><div class="features">${f}</div>`;
}
function signup() {
  const r = S.role;
  return `<div class="wrap"><button class="back" data-a="go-welcome">← ${t().back}</button><form class="card" id="f" novalidate><h2>${t().create}</h2><p class="sub">${t().pick}</p>
  <div class="roles" role="radiogroup" aria-label="${t().as}">
   <button type="button" class="role ${r === 'seeker' ? 'on' : ''}" role="radio" aria-checked="${r === 'seeker'}" data-role="seeker"><svg class="ic" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#2f80ed" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/></svg><b>${t().seeker}</b><small>${t().seekerD}</small></button>
   <button type="button" class="role ${r === 'company' ? 'on' : ''}" role="radio" aria-checked="${r === 'company'}" data-role="company"><svg class="ic" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#2f80ed" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/></svg><b>${t().company}</b><small>${t().companyD}</small></button></div>
  ${field('name', r === 'company' ? t().cname : t().name, 'text', 'autocomplete="name" maxlength="120"')}
  ${field('email', t().email, 'email', 'autocomplete="email" dir="ltr"')}
  <label for="password">${t().pass}</label><div class="pw"><input id="password" type="${S.showPw ? 'text' : 'password'}" autocomplete="new-password" placeholder="${t().passH}" dir="ltr" required><button type="button" class="chip" data-a="pw">${S.showPw ? t().hide : t().show}</button></div>
  <div class="err" role="alert">${esc(S.err)}</div><button class="btn pri" style="width:100%" ${S.busy ? 'disabled' : ''}>${t().submit}</button>
  <div class="sep">${t().or}</div><button type="button" class="gbtn" disabled>${t().google}</button><p class="note">${t().gnote}</p>
  <p class="note"><button type="button" class="link" data-a="go-login">${t().haveAcc}</button></p></form></div>`;
}
function loginV() {
  return `<div class="wrap"><button class="back" data-a="go-welcome">← ${t().back}</button><form class="card" id="f" novalidate><h2>${t().login}</h2><p class="sub">${t().slogan}</p>
  ${field('email', t().email, 'email', 'autocomplete="email" dir="ltr"')}
  <label for="password">${t().pass}</label><div class="pw"><input id="password" type="${S.showPw ? 'text' : 'password'}" autocomplete="current-password" dir="ltr" required><button type="button" class="chip" data-a="pw">${S.showPw ? t().hide : t().show}</button></div>
  <div class="err" role="alert">${esc(S.err)}</div><button class="btn pri" style="width:100%" ${S.busy ? 'disabled' : ''}>${t().enter}</button>
  <div class="sep">${t().or}</div><button type="button" class="gbtn" disabled>${t().google.replace(/.*Google.*/, S.lang === 'ar' ? 'الدخول بواسطة Google (قريبًا)' : 'Log in with Google (soon)')}</button>
  <p class="note"><button type="button" class="link" data-a="go-signup">${t().noAcc}</button></p></form></div>`;
}
const typeName = v => ({ full: t().jobs.full, part: t().jobs.part, remote: t().jobs.remoteT, freelance: t().jobs.freelance }[v] || v || '');
const sal = j => j.salary_min || j.salary_max ? `${j.salary_min ? t().jobs.from + ' ' + j.salary_min.toLocaleString('en') : ''} ${j.salary_max ? t().jobs.to + ' ' + j.salary_max.toLocaleString('en') : ''} ${t().jobs.egp}`.trim() : t().jobs.noSal;
const ago = d => { const n = Math.floor((Date.now() - new Date(d)) / 864e5); return n <= 0 ? t().jobs.today : S.lang === 'ar' ? (n === 1 ? 'منذ يوم' : `منذ ${n} يوم`) : `${n}${t().jobs.d}`; };
const jobCard = j => `<article class="job" tabindex="0" data-job="${j.id}"><div class="jh"><div class="jl">${esc((j.company_name || '?').charAt(0))}</div><div><h4>${esc(j.title)}</h4><span class="co">${esc(j.company_name)}${j.company_verified ? ' ✓' : ''}</span></div>${j.match ? `<b class="pc ${j.match.score >= 70 ? 'hi' : ''}">${j.match.score}%</b>` : ''}</div>
 <div class="tags"><span>${esc([j.city, j.governorate].filter(Boolean).join('، ') || (j.remote ? typeName('remote') : '-'))}</span>${j.job_type ? `<span>${typeName(j.job_type)}</span>` : ''}${j.remote ? `<span>${t().jobs.remoteT}</span>` : ''}<span>${sal(j)}</span></div><small class="mut">${ago(j.posted_at)} · ${j.source === 'internal' ? t().jobs.internal : esc(j.source)}</small></article>`;
const GOV = ['القاهرة','الجيزة','الإسكندرية','القليوبية','الشرقية','الدقهلية','الغربية','المنوفية','البحيرة','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','شمال سيناء','جنوب سيناء','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح'];
const QUAL = ['ثانوية عامة','دبلوم','بكالوريوس','ليسانس','ماجستير','دكتوراه'];
const FIELDS = {
  seeker: [
    ['personal', [['full_name','الاسم بالكامل','Full name'],['birth','تاريخ الميلاد','Date of birth','date'],['country','الدولة','Country'],['governorate','المحافظة','Governorate','gov'],['city','المدينة','City'],['phone','رقم الهاتف','Phone','tel']]],
    ['edu', [['qualification','المؤهل الدراسي','Qualification','qual'],['school','الجامعة أو المدرسة','University or school'],['major','التخصص','Major'],['grad_year','سنة التخرج','Graduation year','number']]],
    ['work', [['experience','الخبرات السابقة','Previous experience','area'],['skills','المهارات (افصل بفاصلة)','Skills (comma separated)'],['languages','اللغات ومستواها (مثال: عربي لغة أم، إنجليزي متوسط)','Languages and level']]],
    ['pref', [['desired_job','الوظيفة المطلوبة','Desired job'],['expected_salary','الراتب المتوقع (جنيه شهريًا)','Expected salary (EGP per month)','number'],['work_type','نوع العمل','Work type','wt'],['areas','المحافظات التي تستطيع العمل بها (افصل بفاصلة)','Governorates you can work in (comma separated)']]],
  ],
  company: [
    ['about', [['company_name','اسم الشركة','Company name'],['description','وصف الشركة','Description','area'],['size','عدد الموظفين','Company size']]],
    ['contact', [['website','الموقع الإلكتروني','Website','url'],['social','وسائل التواصل (روابط)','Social links'],['phone','رقم الهاتف','Phone','tel'],['governorate','المحافظة','Governorate','gov'],['city','المدينة','City']]],
  ],
};
const REQUIRED = { seeker: ['full_name','governorate','phone','qualification','major','skills','desired_job','work_type'], company: ['company_name','description','governorate','phone'] };
const pct = u => { const p = u.profile, r = REQUIRED[u.role] || []; const extra = u.role === 'seeker' ? [p.photo, p.cv_file || p.experience] : [p.logo]; const all = [...r.map(k => p[k]), ...extra]; return Math.round(100 * all.filter(Boolean).length / all.length); };
function input(k, f, p) {
  const [id, ar, en, kind] = f; const label = S.lang === 'ar' ? ar : en; const v = esc(p[id] || '');
  if (kind === 'gov') return `<label for="p_${id}">${label}</label><select id="p_${id}" data-k="${id}"><option value="">${t().pickOpt}</option>${GOV.map(g => `<option ${p[id] === g ? 'selected' : ''}>${g}</option>`).join('')}</select>`;
  if (kind === 'qual') return `<label for="p_${id}">${label}</label><select id="p_${id}" data-k="${id}"><option value="">${t().pickOpt}</option>${QUAL.map(g => `<option ${p[id] === g ? 'selected' : ''}>${g}</option>`).join('')}</select>`;
  if (kind === 'wt') return `<label for="p_${id}">${label}</label><select id="p_${id}" data-k="${id}"><option value="">${t().pickOpt}</option>${Object.entries(t().wt).map(([a, b]) => `<option value="${a}" ${p[id] === a ? 'selected' : ''}>${b}</option>`).join('')}</select>`;
  if (kind === 'area') return `<label for="p_${id}">${label}</label><textarea id="p_${id}" data-k="${id}" rows="3" maxlength="3000">${v}</textarea>`;
  const dir = ['tel', 'url', 'number', 'date'].includes(kind) ? 'dir="ltr"' : '';
  return `<label for="p_${id}">${label}</label><input id="p_${id}" data-k="${id}" type="${kind || 'text'}" value="${v}" ${dir} maxlength="300">`;
}
function profileV() {
  const u = S.user, p = u.profile, c = pct(u); const imgKey = u.role === 'company' ? 'logo' : 'photo';
  const img = p[imgKey] ? `<img src="${p[imgKey]}" alt="">` : `<span>${esc((u.name || '?').trim().charAt(0))}</span>`;
  const secs = FIELDS[u.role].map(([s, fs]) => `<h3>${t().sec[s]}</h3>${fs.map(f => input(s, f, p)).join('')}`).join('');
  const cv = u.role === 'seeker' ? `<h3>${t().cv}</h3><div class="cvrow"><span>${p.cv_file ? '✓ ' + t().cvOk : '—'}</span><label class="chip" for="cvf" style="margin:0;cursor:pointer">${t().cvUp}</label><input id="cvf" type="file" accept="application/pdf" hidden></div>` : '';
  const ver = u.role === 'company' ? `<p class="badge ${p.verified ? 'ok' : ''}">${p.verified ? '✓ ' + t().ver : t().unver}</p>` : '';
  return `<div class="wrap wide">${menuV()}<div class="card"><div class="phead"><label class="avatar" for="imgf" title="${t().change}">${img}<small>${t().change}</small></label><input id="imgf" type="file" accept="image/png,image/jpeg" hidden>
  <div><h2>${esc(u.name)}</h2><span class="sub" dir="ltr">${esc(u.email)}</span>${ver}</div></div>
  <div class="bar" aria-label="${t().complete}"><i style="width:${c}%"></i></div><p class="sub">${t().complete}: <b>${c}%</b></p>
  <form id="pf" novalidate>${secs}${cv}<div class="err" role="alert">${esc(S.err)}</div><div class="ok" role="status">${esc(S.msg || '')}</div><button class="btn pri" style="width:100%;margin-top:10px">${t().save}</button></form></div></div>`;
}
function myAppsV() {
  const A = t().ap, L = S.apps;
  const rows = (L || []).map(a => `<article class="job" data-job="${a.job_id}" tabindex="0"><div class="jh"><div class="jl">${esc((a.company_name || '?').charAt(0))}</div><div><h4>${esc(a.title)}</h4><span class="co">${esc(a.company_name)} · ${ago(a.created)}</span></div><span class="stp ${a.status}">${A.st[a.status]}</span></div>${a.interview_at ? `<small class="ok">${t().x.ivAt}: <span dir="ltr">${esc(a.interview_at.replace('T', ' '))}</span></small>` : ''}</article>`).join('');
  return `<div class="wrap wide"><h2 class="ph">${A.mine}</h2><div class="jobs">${L ? rows || `<p class="note">${A.none}</p>` : ''}</div></div>`;
}
function applicantsV() {
  const A = t().ap, D = S.appl, F = S.af; if (!D) return `<div class="wrap wide"><p class="note">…</p></div>`;
  const cards = D.applicants.map(a => `<article class="card ap"><div class="jh"><div class="jl">${esc((a.name || '?').charAt(0))}</div><div><h4>${esc(a.name)}</h4><span class="co">${esc([a.qualification, a.major].filter(Boolean).join(' · '))}</span></div><b class="pc ${a.match.score >= 70 ? 'hi' : ''}">${a.match.score}%</b></div>
   ${a.skills ? `<div class="tags">${a.skills.split(/[,،]/).map(x => `<span>${esc(x.trim())}</span>`).join('')}</div>` : ''}
   ${a.experience ? `<small class="mut">${esc(a.experience)}</small>` : ''}${a.cover ? `<p class="pre"><small class="mut">${A.sendCover}:</small>\n${esc(a.cover)}</p>` : ''}
   <div class="acts"><select data-st="${a.id}">${Object.entries(A.st).map(([k, v]) => `<option value="${k}" ${a.status === k ? 'selected' : ''}>${v}</option>`).join('')}</select>${a.status === 'interview' ? `<input type="datetime-local" dir="ltr" data-iv="${a.id}" value="${esc(a.interview_at || '')}" aria-label="${t().x.ivSet}" style="width:auto">` : ''}${a.has_cv ? `<a class="chip" href="/api/cv/${a.user_id}" target="_blank" rel="noopener">${A.cv}</a>` : `<small class="mut">${A.noCv}</small>`}${a.phone ? `<a class="chip" dir="ltr" href="tel:${esc(a.phone)}">${esc(a.phone)}</a>` : ''}<a class="chip" dir="ltr" href="mailto:${esc(a.email)}">${esc(a.email)}</a></div></article>`).join('');
  return `<div class="wrap wide"><button class="back" data-a="go-myjobs">← ${t().jobs.my}</button><h2 class="ph">${A.applicants}: ${esc(D.job.title)}</h2>
  <form id="aff" class="card sfm"><div class="frow"><select id="af_q"><option value="">${A.filterQ}</option>${QUAL.map(q => `<option ${F.qualification === q ? 'selected' : ''}>${q}</option>`).join('')}</select><input id="af_m" type="number" dir="ltr" placeholder="${A.minM}" value="${esc(F.min_match || '')}"></div><button class="btn pri">${t().jobs.filters}</button></form>
  <div class="jobs">${cards || `<p class="note">${A.noApps}</p>`}</div><div class="ok" role="status">${esc(S.msg || '')}</div></div>`;
}
async function loadAppl() {
  const q = new URLSearchParams(); if (S.af.qualification) q.set('qualification', S.af.qualification); if (S.af.min_match) q.set('min_match', S.af.min_match);
  S.appl = (await api(`/company/jobs/${S.jobId}/applicants?${q}`)).data; render();
}
async function loadJobs() {
  const q = new URLSearchParams(); const F = S.f;
  if (F.q) q.set('q', F.q); if (F.governorate) q.set('governorate', F.governorate); if (F.job_type) q.set('job_type', F.job_type); if (F.remote) q.set('remote', '1'); if (F.min_salary) q.set('min_salary', F.min_salary); q.set('sort', F.sort || 'new');
  const r = await api('/jobs?' + q); S.list = r.data; render();
}
function exploreV() {
  const F = S.f, J = t().jobs, L = S.list;
  const opts = (arr, cur, all) => `<option value="">${all}</option>` + arr.map(([v, l]) => `<option value="${esc(v)}" ${cur === v ? 'selected' : ''}>${esc(l)}</option>`).join('');
  return `<div class="wrap wide"><h2 class="ph">${J.explore}</h2><form id="sf" class="card sfm"><input id="q" type="search" placeholder="${J.search}" value="${esc(F.q || '')}">
  <div class="frow"><select id="f_gov">${opts(GOV.map(g => [g, g]), F.governorate, J.gov)}</select><select id="f_type">${opts(Object.keys(t().wt).map(k => [k, typeName(k)]), F.job_type, J.type)}</select>
  <select id="f_sort"><option value="new" ${F.sort !== 'salary' && F.sort !== 'match' ? 'selected' : ''}>${J.sortNew}</option><option value="salary" ${F.sort === 'salary' ? 'selected' : ''}>${J.sortSal}</option>${S.user.role === 'seeker' ? `<option value="match" ${F.sort === 'match' ? 'selected' : ''}>${J.sortMatch}</option>` : ''}</select>
  <input id="f_sal" type="number" dir="ltr" placeholder="${J.minSal}" value="${esc(F.min_salary || '')}"><label class="chk"><input type="checkbox" id="f_rem" ${F.remote ? 'checked' : ''}> ${J.remoteOnly}</label></div>
  <button class="btn pri">${S.lang === 'ar' ? 'بحث' : 'Search'}</button></form>
  <p class="sub">${L ? `<b>${L.total}</b> ${J.results}` : '…'}</p><div class="jobs">${L ? (L.jobs.map(jobCard).join('') || `<p class="note">${J.none}</p>`) : ''}</div></div>`;
}
function myJobsV() {
  const J = t().jobs, L = S.mine;
  const rows = (L || []).map(j => `<article class="job" data-job="${j.id}" tabindex="0"><div class="jh"><div><h4>${esc(j.title)}</h4><span class="co">${j.applicants} ${J.applicants} · ${ago(j.posted_at)}</span></div><span class="st ${j.status}">${j.status === 'active' ? '●' : j.status === 'closed' ? J.closed : J.flagged}</span></div>${j.status === 'pending' ? `<small class="err">${J.pending}</small>` : ''}<div class="acts"><button class="chip" data-appl="${j.id}">${t().ap.applicants} (${j.applicants})</button>${j.status === 'active' ? `<button class="chip" data-close="${j.id}">${J.close}</button>` : ''}</div></article>`).join('');
  return `<div class="wrap wide"><h2 class="ph">${J.my}</h2><button class="btn pri" style="width:100%;margin-bottom:12px" data-a="go-post">+ ${J.post}</button>${L ? rows || `<p class="note">${J.needProfile}</p>` : ''}</div>`;
}
function postV() {
  const J = t().jobs; const f = (id, l, type = 'text', x = '') => `<label for="j_${id}">${l}</label><input id="j_${id}" type="${type}" ${x}>`; const ta = (id, l) => `<label for="j_${id}">${l}</label><textarea id="j_${id}" rows="4"></textarea>`;
  return `<div class="wrap wide"><button class="back" data-a="go-myjobs">← ${t().back}</button><form class="card" id="jf" novalidate><h2>${J.post}</h2>${f('title', J.title)}${ta('description', J.desc)}${ta('requirements', J.req)}
  <label for="j_qualification">${J.qual}</label><select id="j_qualification"><option value="">${t().pickOpt}</option>${QUAL.map(g => `<option>${g}</option>`).join('')}</select>${f('experience', J.exp)}${f('skills', J.skills)}
  <div class="two">${f('salary_min', J.smin, 'number', 'dir="ltr"')}${f('salary_max', J.smax, 'number', 'dir="ltr"')}</div>
  <label for="j_governorate">${t().sec.contact.split(' ')[0] === 'التواصل' ? 'المحافظة' : 'Governorate'}</label><select id="j_governorate"><option value="">${t().pickOpt}</option>${GOV.map(g => `<option>${g}</option>`).join('')}</select>${f('city', S.lang === 'ar' ? 'المدينة' : 'City')}
  <label for="j_job_type">${J.pickType}</label><select id="j_job_type">${Object.keys(t().wt).map(k => `<option value="${k}">${typeName(k)}</option>`).join('')}</select>
  <label class="chk"><input type="checkbox" id="j_remote"> ${J.remote}</label><div class="two">${f('openings', J.openings, 'number', 'dir="ltr" value="1" min="1"')}${f('deadline', J.deadline, 'date', 'dir="ltr"')}</div>
  <div class="err" role="alert">${esc(S.err)}</div><button class="btn pri" style="width:100%">${J.publish}</button><p class="note">${J.limit}</p></form></div>`;
}
function jobV() {
  const J = t().jobs, j = S.job; if (!j) return `<div class="wrap wide"><p class="note">…</p></div>`;
  const sec = (h, x) => x ? `<h3>${h}</h3><p class="pre">${esc(x)}</p>` : '';
  const m = j.match ? `<div class="mbox"><b class="pc ${j.match.score >= 70 ? 'hi' : ''}">${j.match.score}%</b><div><b>${J.match}</b><div class="bar"><i style="width:${j.match.score}%"></i></div>${j.match.matched.length ? `<small>${J.have}: ${j.match.matched.map(esc).join('، ')}</small><br>` : ''}${j.match.missing.length ? `<small class="err" style="display:block">${J.miss}: ${j.match.missing.map(esc).join('، ')}</small>` : ''}</div></div>` : '';
  const co = j.company ? `<span class="co" data-co="${j.company.id}" style="cursor:pointer;text-decoration:underline">${esc(j.company.name)}${j.company.verified ? ' ✓' : ''}</span>` : `<span class="co">${esc(j.company_name)}</span>`;
  const A = t().ap, app = j.application;
  const appBox = j.source !== 'internal' || S.user.role !== 'seeker' ? '' : app ? `<div class="mbox"><span class="stp ${app.status}">${A.st[app.status]}</span><div><small>${A.appliedAt}: ${ago(app.created)}</small></div>${app.status !== 'accepted' && app.status !== 'rejected' ? `<button class="chip" data-withdraw="${app.id}">${S.confirmW === app.id ? A.confirmW : A.withdraw}</button>` : ''}</div>`
    : S.applying ? `<form id="af" class="mbox" style="display:block"><label for="cv_text">${A.cover}</label><textarea id="cv_text" rows="4" maxlength="3000" placeholder="${A.coverPh}"></textarea><div class="err" role="alert">${esc(S.err)}</div><button class="btn pri" style="width:100%">${A.send}</button></form>` : '';
  const apply = j.source !== 'internal' ? `<a class="btn pri ab" href="${esc(j.source_url)}" target="_blank" rel="noopener noreferrer nofollow">${J.openOrig} ↗</a>` : S.user.role === 'seeker' && !j.application && !S.applying ? `<button class="btn pri ab" data-apply="1" ${j.can_apply_internal ? '' : 'disabled'}>${j.can_apply_internal ? A.apply : A.deadline}</button>` : '';
  return `<div class="wrap wide"><button class="back" data-a="go-explore">← ${J.back}</button><div class="card"><div class="jh"><div class="jl">${esc((j.company_name || '?').charAt(0))}</div><div><h2 style="margin:0">${esc(j.title)}</h2>${co}</div></div>
  ${m}${appBox}<div class="facts"><div><small>${J.salary}</small><b>${sal(j)}</b></div><div><small>${J.place}</small><b>${esc([j.city, j.governorate].filter(Boolean).join('، ') || '-')}${j.remote ? ' · ' + J.remoteT : ''}</b></div><div><small>${J.pickType}</small><b>${typeName(j.job_type) || '-'}</b></div><div><small>${J.posted}</small><b>${ago(j.posted_at)}</b></div><div><small>${J.deadline}</small><b>${esc(j.deadline || '-')}</b></div><div><small>${J.source}</small><b>${j.source === 'internal' ? J.internal : esc(j.source)}</b></div></div>
  ${sec(J.desc, j.description)}${sec(J.req, j.requirements)}${sec(J.qual, j.qualification)}${sec(J.exp, j.experience)}${sec(J.skills.split(' (')[0], j.skills)}
  ${S.aiOut ? `<div class="mbox" style="display:block"><b>${S.aiOut.title}</b><p class="pre">${esc(S.aiOut.text)}</p><small class="mut">${S.aiOut.ai ? t().x.aiLlm : t().x.aiRule}</small></div>` : ''}${j.scam ? `<div class="mbox" style="display:block;border-color:#e53935"><b class="err">${t().x.scamT}: ${j.scam.level === 'high' ? t().x.high : j.scam.level === 'medium' ? t().x.med : t().x.low}</b>${j.scam.reasons.length ? `<ul>${j.scam.reasons.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}<small class="mut">${t().x.scamNote}</small></div>` : ''}<p class="note warn">${J.warn}</p><div class="acts">${apply}${S.user.role === 'seeker' ? `<button class="chip" data-save="${j.id}">${j.saved ? J.unsave : J.saveJ}</button>` : ''}<button class="chip" data-share="${j.id}">${J.share}</button>${S.user.role === 'seeker' ? `<button class="chip" data-cmpadd="${j.id}">${t().x.add}</button><button class="chip" data-ai-job="sum">${t().x.sumBtn}</button><button class="chip" data-ai-job="letter">${t().x.letterBtn}</button>` : ''}<button class="chip" data-report="1">⚑ ${t().hm.report}</button></div>${S.reporting ? `<form id="rf" class="mbox" style="display:block"><label for="rr">${t().hm.report}</label><select id="rr">${t().hm.reasons.map(r => `<option>${r}</option>`).join('')}</select><button class="btn pri" style="width:100%;margin-top:10px">${t().hm.rsend}</button></form>` : ''}<div class="ok" role="status">${esc(S.msg || '')}</div></div></div>`;
}
function resizeImg(file, max = 256) {
  return new Promise((ok, no) => { const im = new Image(); im.onload = () => { const r = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * r); c.height = Math.round(im.height * r); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', 0.82)); }; im.onerror = no; im.src = URL.createObjectURL(file); });
}
function row(title, jobs, extra = '') { return jobs.length ? `<section class="sec"><div class="sh"><h3>${title}</h3>${extra}</div><div class="hs">${jobs.map(jobCard).join('')}</div></section>` : ''; }
function home() {
  const u = S.user, H = t().hm, D = S.homeData;
  if (u.role === 'company') return `<div class="wrap wide"><div class="card"><h2>${H.hi} ${esc(u.name)}</h2><p class="sub">${t().company}</p><div class="bar"><i style="width:${pct(u)}%"></i></div><p class="sub">${t().complete}: <b>${pct(u)}%</b></p><button class="btn pri" style="width:100%" data-a="go-myjobs">${t().jobs.my}</button></div></div>`;
  const prof = pct(u) < 70 ? `<div class="card" style="margin-bottom:14px"><p style="margin:0 0 8px">${H.setProfile} (${pct(u)}%)</p><button class="btn pri" style="width:100%" data-a="go-profile">${t().myprofile}</button></div>` : '';
  const body = !D ? '<p class="note">…</p>' : row(H.suggested, D.suggested) + row(H.today, D.today) + row(H.latest, D.latest) + row(H.near, D.near) + row(H.remote, D.remote) + row(H.top, D.top_salary)
    + (D.companies.length ? `<section class="sec"><div class="sh"><h3>${H.companies}</h3></div><div class="hs">${D.companies.map(c => `<article class="job" data-co="${c.id}"><div class="jh"><div class="jl">${esc((c.name || '?').charAt(0))}</div><div><h4>${esc(c.name)}${c.verified ? ' ✓' : ''}</h4><span class="co">${c.n} ${H.jobsN}</span></div></div></article>`).join('')}</div></section>` : '')
    + `<p class="note">${H.src}: ${D.sources.map(x => `${x.source === 'internal' ? t().jobs.internal : esc(x.source)} (${x.n})`).join(' · ')}</p>`;
  const hv = ls('hist', []); const hist = hv.length ? `<p class="note">${t().x.hist}: ${hv.map(i => `<a href="#" data-job="${i}">#${i}</a>`).join(' ')}</p>` : '';
  return `<div class="wrap wide"><h2 class="ph">${H.hi} ${esc(u.name)}</h2>${hist}<form id="hs" class="card sfm"><input id="hq" type="search" placeholder="${H.search}"><button class="btn pri">${H.go}</button></form>${prof}${body}</div>`;
}
function notifV() {
  const N = t().nt, L = S.notifs;
  const rows = (L || []).map(n => `<article class="job ${n.read ? '' : 'unread'}" tabindex="0" data-nlink="${esc(n.link)}"><b>${N[n.kind] || n.kind}</b><div class="co">${esc(n.title)}</div><small class="mut">${ago(n.created)}</small></article>`).join('');
  const pref = S.user.role === 'seeker' ? `<label class="chk" style="margin:12px 0"><input type="checkbox" id="np" ${S.user.profile.notify_kinds === 'off' ? '' : 'checked'}> ${N.pref}</label>` : '';
  return `<div class="wrap wide"><h2 class="ph">${N.title}</h2>${pref}<div class="jobs">${L ? rows || `<p class="note">${N.none}</p>` : ''}</div></div>`;
}
function adminV() {
  const A = t().ad, D = S.admin; if (!D) return `<div class="wrap wide"><p class="note">…</p></div>`;
  const stat = (n, l) => `<div class="stat"><b>${n}</b><small>${l}</small></div>`;
  const pend = D.pending.map(j => `<article class="job" data-job="${j.id}"><h4>${esc(j.title)}</h4><span class="co">${esc(j.company_name)} · ${esc(j.source)}</span><div class="tags">${j.flags.split(',').filter(Boolean).map(f => `<span>${esc(f)}</span>`).join('')}</div><div class="acts"><button class="chip" data-ajob="${j.id}" data-st="active">${A.approve}</button><button class="chip" data-ajob="${j.id}" data-st="hidden">${A.hide}</button></div></article>`).join('');
  const reps = D.reports.map(r => `<article class="job"><h4>${esc(r.title || '#' + r.job_id)}</h4><span class="co">${esc(r.reason)}</span><div class="acts"><button class="chip" data-arep="${r.id}" data-jid="${r.job_id}" data-hide="1">${A.hideRes}</button><button class="chip" data-arep="${r.id}" data-jid="${r.job_id}">${A.resolve}</button></div></article>`).join('');
  const cos = D.company_list.map(c => `<article class="job"><div class="jh"><div><h4>${esc(c.name)}${c.verified ? ' ✓' : ''}</h4><span class="co" dir="ltr">${esc(c.email)}</span></div><button class="chip" data-aver="${c.id}" data-v="${c.verified ? 0 : 1}">${c.verified ? A.unverify : A.verify}</button></div><div class="acts"><small class="mut">${t().x.plan}</small><select data-plan="${c.id}" style="width:auto">${['free', 'pro', 'enterprise'].map(p => `<option ${c.plan === p ? 'selected' : ''}>${p}</option>`).join('')}</select></div></article>`).join('');
  const users = (S.adminUsers || []).map(x => `<article class="job"><div class="jh"><div><h4>${esc(x.name || x.email)} <small class="mut">${x.role}</small></h4><span class="co" dir="ltr">${esc(x.email)}</span></div>${x.role === 'admin' ? '' : `<button class="chip" data-adis="${x.id}" data-d="${x.disabled ? 0 : 1}">${x.disabled ? A.enable : A.disable}</button>`}</div></article>`).join('');
  const logs = D.logs.map(l => `<small class="mut" dir="ltr" style="display:block">${esc(l.ts.slice(0, 16))} ${esc(l.kind)} ${esc(l.detail.slice(0, 160))}</small>`).join('');
  return `<div class="wrap wide"><h2 class="ph">${A.title}</h2><div class="stats">${stat(D.users, A.users)}${stat(D.seekers, A.seekers)}${stat(D.companies, A.companies)}${stat(D.jobs, A.jobs)}${stat(D.applications, A.apps)}${stat(D.pending_jobs, A.pending)}${stat(D.unverified_companies, A.unver)}${stat(D.open_reports, A.reports)}</div>
  <h3>${A.pending}</h3><div class="jobs">${pend || `<p class="note">${A.noPend}</p>`}</div><h3>${A.reports}</h3><div class="jobs">${reps || `<p class="note">${A.noPend}</p>`}</div>
  <h3>${A.companies}</h3><div class="jobs">${cos}</div><h3>${A.accounts}</h3><div class="jobs">${users}</div>
  <h3>${A.hunter}</h3><p class="sub">${D.sources.map(x => esc(x.name)).join('، ')}</p><button class="btn pri" style="width:100%" data-hunt="1" ${S.hunting ? 'disabled' : ''}>${S.hunting ? A.running : A.run}</button><h3>${A.log}</h3>${logs}</div>`;
}

const COORD = { 'القاهرة': [30.04, 31.24], 'الجيزة': [30.01, 31.21], 'الإسكندرية': [31.2, 29.92], 'القليوبية': [30.46, 31.18], 'الشرقية': [30.59, 31.5], 'الدقهلية': [31.04, 31.38], 'الغربية': [30.79, 31.0], 'المنوفية': [30.55, 31.01], 'البحيرة': [31.03, 30.47], 'كفر الشيخ': [31.11, 30.94], 'دمياط': [31.42, 31.81], 'بورسعيد': [31.27, 32.3], 'الإسماعيلية': [30.6, 32.27], 'السويس': [29.97, 32.55], 'شمال سيناء': [31.13, 33.8], 'جنوب سيناء': [28.24, 33.62], 'الفيوم': [29.31, 30.84], 'بني سويف': [29.07, 31.1], 'المنيا': [28.11, 30.75], 'أسيوط': [27.18, 31.18], 'سوهاج': [26.56, 31.7], 'قنا': [26.16, 32.72], 'الأقصر': [25.69, 32.64], 'أسوان': [24.09, 32.9], 'البحر الأحمر': [27.26, 33.81], 'الوادي الجديد': [25.45, 30.55], 'مطروح': [31.35, 27.24] };
const km = (a, b) => { if (!a || !b) return null; const R = 6371, r = x => x * Math.PI / 180, dl = r(b[0] - a[0]), dn = r(b[1] - a[1]); const h = Math.sin(dl / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(dn / 2) ** 2; return Math.round(2 * R * Math.asin(Math.sqrt(h))); };
const COURSES = [
  ['freeCodeCamp', 'https://www.freecodecamp.org/', 'برمجة وويب', 'Coding and web', 'مجاني بالكامل، بشهادات إنجليزي', 'Free, with certifications'],
  ['CS50 (Harvard)', 'https://cs50.harvard.edu/x/', 'علوم الحاسب', 'Computer science', 'كورس مجاني من هارفارد', 'Free Harvard course'],
  ['W3Schools', 'https://www.w3schools.com/', 'HTML, CSS, SQL, Python', 'HTML, CSS, SQL, Python', 'شروحات وتدريبات عملية', 'Tutorials and exercises'],
  ['إدراك Edraak', 'https://www.edraak.org/', 'دورات بالعربي', 'Arabic courses', 'منصة عربية للدورات المجانية', 'Arabic free-course platform'],
  ['Grow with Google', 'https://learndigital.withgoogle.com/digitalgarage', 'تسويق رقمي ومهارات عمل', 'Digital marketing and work skills', 'دورات من جوجل', 'Courses from Google'],
  ['Coursera', 'https://www.coursera.org/', 'مجالات متعددة', 'Many fields', 'يمكن مراجعة الدورة مجانًا في كثير منها (الشهادة غالبًا بمقابل)', 'Many can be audited free (certificate often paid)'],
];
const QUIZ = {
  english: [['en', 'Choose the correct word: She ___ to work every day.', ['go', 'goes', 'going', 'gone'], 1], ['en', 'The opposite of "increase" is:', ['grow', 'decrease', 'expand', 'raise'], 1], ['en', 'Which sentence is correct?', ['He don\'t like tea.', 'He doesn\'t likes tea.', 'He doesn\'t like tea.', 'He not like tea.'], 2], ['en', '"I have lived here ___ 2020."', ['for', 'since', 'during', 'from'], 1], ['en', 'Choose the polite request:', ['Give me the file.', 'Could you send me the file, please?', 'Send file now.', 'You must send the file.'], 1], ['en', '"Deadline" means:', ['a long break', 'the last time to finish something', 'a salary', 'a meeting room'], 1], ['en', 'Plural of "company":', ['companys', 'companies', 'companyes', 'company'], 1], ['en', '"We ___ the report yesterday."', ['finish', 'finished', 'finishes', 'finishing'], 1]],
  computer: [['ar', 'أي برنامج مخصص للجداول الحسابية؟', ['Word', 'Excel', 'Paint', 'Chrome'], 1], ['ar', 'اختصار النسخ في ويندوز:', ['Ctrl+V', 'Ctrl+C', 'Ctrl+X', 'Ctrl+Z'], 1], ['ar', 'ما معنى PDF؟', ['صيغة ملف مستند ثابتة', 'برنامج مونتاج', 'لعبة', 'نوع ذاكرة'], 0], ['ar', 'في Excel، الدالة التي تجمع أرقامًا هي:', ['SUM', 'COUNTIF', 'IF', 'LEN'], 0], ['ar', 'كلمة المرور القوية تكون:', ['اسمك فقط', '123456', 'طويلة وفيها حروف وأرقام ورموز', 'تاريخ ميلادك'], 2], ['ar', 'أي منها متصفح إنترنت؟', ['Firefox', 'Photoshop', 'Excel', 'Zoom'], 0], ['ar', 'الرسالة التي تطلب بيانات بنكية من بريد مجهول غالبًا:', ['حقيقية', 'تصيّد واحتيال', 'دعوة عمل', 'إعلان رسمي'], 1], ['ar', 'اختصار التراجع عن آخر خطوة:', ['Ctrl+Z', 'Ctrl+P', 'Ctrl+S', 'Ctrl+A'], 0]],
  logic: [['ar', 'ما العدد التالي: 2، 4، 8، 16، ...؟', ['24', '32', '30', '20'], 1], ['ar', 'إذا كان 3 عمال ينهون عملًا في 6 أيام، فكم يومًا يحتاج 6 عمال؟', ['12', '3', '9', '2'], 1], ['ar', 'أكمل: 5، 10، 15، ...', ['18', '20', '25', '30'], 1], ['ar', 'أحمد أطول من علي، وعلي أطول من محمود. من الأقصر؟', ['أحمد', 'علي', 'محمود', 'لا يمكن معرفته'], 2], ['ar', 'ما ناتج 15% من 200؟', ['15', '20', '30', '35'], 2], ['ar', 'ما العدد المختلف: 4، 9، 16، 20، 25؟', ['4', '9', '20', '25'], 2], ['ar', 'ثمن 4 أقلام 20 جنيه. فكم ثمن 10 أقلام بنفس السعر؟', ['40', '50', '60', '45'], 1], ['ar', 'إذا كان اليوم الأحد، فبعد 10 أيام يكون:', ['الأربعاء', 'الخميس', 'الجمعة', 'الأحد'], 1]],
};
const IQ = [['عرّفني بنفسك.', 'Tell me about yourself.', 'ابدأ بدراستك ثم مهاراتك ثم سبب اهتمامك بالوظيفة، في دقيقة تقريبًا.'], ['لماذا تريد هذه الوظيفة؟', 'Why do you want this job?', 'اربط مهاراتك بمهام الوظيفة واذكر شيئًا عن الشركة.'], ['ما نقاط قوتك؟', 'What are your strengths?', 'اذكر نقطتين مع مثال حقيقي لكل واحدة.'], ['ما نقطة ضعفك؟', 'What is your weakness?', 'اختر نقطة حقيقية وقل كيف تعمل على تحسينها.'], ['حدثني عن موقف حللت فيه مشكلة.', 'Tell me about a time you solved a problem.', 'استخدم: الموقف، ما فعلته، النتيجة.'], ['أين ترى نفسك بعد 3 سنوات؟', 'Where do you see yourself in 3 years?', 'اذكر هدفًا مهنيًا واقعيًا مرتبطًا بالشركة.'], ['ما الراتب المتوقع؟', 'What salary do you expect?', 'اذكر نطاقًا معقولًا حسب السوق وخبرتك، واظهر مرونة.'], ['هل لديك أسئلة لنا؟', 'Do you have questions for us?', 'اسأل عن مهام أول 3 شهور وفرصة التعلم وطريقة تقييم الأداء.']];

function assistantV() {
  const X = t().x, C = S.chat;
  const msgs = C.map(m => `<div class="bub ${m.role}"><div class="pre">${esc(m.text)}</div>${m.jobs?.length ? `<div class="jobs" style="margin-top:8px">${m.jobs.map(jobCard).join('')}</div>` : ''}${m.action ? `<button class="chip" data-a="go-${m.action}" style="margin-top:8px">${m.action === 'cv' ? X.cvT : X.train}</button>` : ''}</div>`).join('');
  return `<div class="wrap wide"><h2 class="ph">${X.assistant}</h2><div class="bub bot"><div class="pre">${X.aiHello}</div></div>${S.chat.length ? '' : `<div class="tags" style="margin:10px 0">${X.aiEx.map(e => `<button class="chip" data-ex="${esc(e)}">${esc(e)}</button>`).join('')}</div>`}${msgs}${S.aiBusy ? `<div class="bub bot">${X.thinking}</div>` : ''}
  <form id="aif" class="card sfm" style="margin-top:12px"><input id="aiq" placeholder="${X.aiPh}" maxlength="500" autocomplete="off"><button class="btn pri">${X.aiSend}</button></form><p class="note">${X.aiNote}</p></div>`;
}
async function askAI(text) {
  if (!text.trim() || S.aiBusy) return; S.chat.push({ role: 'me', text }); S.aiBusy = true; render();
  const r = await api('/assistant', { method: 'POST', body: { message: text, jobId: S.job?.id } }); S.aiBusy = false;
  S.chat.push(r.ok ? { role: 'bot', text: r.data.reply, jobs: r.data.jobs, action: r.data.action } : { role: 'bot', text: t().e.net }); render();
  window.scrollTo(0, document.body.scrollHeight);
}
function cvData() { const p = S.user.profile; let d = {}; try { d = JSON.parse(p.cv_data || '{}'); } catch {} return { summary: d.summary ?? '', exp: d.exp ?? (p.experience || ''), edu: d.edu ?? [p.qualification, p.major, p.school, p.grad_year].filter(Boolean).join(' - '), lang: d.lang || S.lang, tpl: d.tpl || 'classic' }; }
function cvHtml(d) {
  const p = S.user.profile, ar = d.lang === 'ar', L = ar ? { s: 'نبذة', e: 'الخبرات', ed: 'التعليم', sk: 'المهارات', la: 'اللغات', c: 'التواصل' } : { s: 'Summary', e: 'Experience', ed: 'Education', sk: 'Skills', la: 'Languages', c: 'Contact' };
  const list = x => String(x || '').split(/\n|،|,/).map(v => v.trim()).filter(Boolean);
  const sec = (h, body) => body ? `<h5>${h}</h5>${body}` : '';
  return `<div class="cv ${d.tpl}" dir="${ar ? 'rtl' : 'ltr'}"><header><h1>${esc(p.full_name || S.user.name)}</h1><div>${esc(p.desired_job || '')}</div><small>${[p.phone, S.user.email, [p.city, p.governorate].filter(Boolean).join(', ')].filter(Boolean).map(esc).join(' · ')}</small></header>
  ${sec(L.s, d.summary ? `<p>${esc(d.summary)}</p>` : '')}${sec(L.e, `<ul>${String(d.exp || '').split('\n').filter(x => x.trim()).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`)}${sec(L.ed, d.edu ? `<p>${esc(d.edu)}</p>` : '')}${sec(L.sk, `<p class="chips">${list(p.skills).map(x => `<span>${esc(x)}</span>`).join('')}</p>`)}${sec(L.la, p.languages ? `<p>${esc(p.languages)}</p>` : '')}</div>`;
}
function cvAnalyze(d, ar) {
  const p = S.user.profile, ok = [], bad = [], T = (a, e) => ar ? a : e, skills = String(p.skills || '').split(/[,،]/).filter(x => x.trim()).length;
  (d.summary.length >= 80 ? ok : bad).push(d.summary.length >= 80 ? T('نبذة جيدة', 'Good summary') : T('أضف نبذة من 2 إلى 3 أسطر (80 حرف على الأقل)', 'Add a 2-3 line summary (80+ characters)'));
  (skills >= 5 ? ok : bad).push(skills >= 5 ? T(`${skills} مهارات`, `${skills} skills`) : T('أضف 5 مهارات على الأقل', 'List at least 5 skills'));
  (d.exp.trim() ? ok : bad).push(d.exp.trim() ? T('الخبرات مذكورة', 'Experience listed') : T('أضف خبرات أو تدريبات أو مشاريع، حتى لو بسيطة', 'Add experience, internships or projects'));
  (/\d/.test(d.exp) ? ok : bad).push(/\d/.test(d.exp) ? T('فيها أرقام وإنجازات', 'Includes numbers') : T('اكتب إنجازات بالأرقام (مثال: خدمت 40 عميل يوميًا)', 'Quantify achievements (e.g. served 40 clients daily)'));
  (p.phone ? ok : bad).push(p.phone ? T('رقم الهاتف موجود', 'Phone present') : T('أضف رقم الهاتف', 'Add phone number'));
  (p.languages ? ok : bad).push(p.languages ? T('اللغات مذكورة', 'Languages listed') : T('أضف اللغات', 'Add languages'));
  (p.photo ? ok : []).length;
  return { ok, bad };
}
function cvV() {
  const X = t().x, d = S.cvd || (S.cvd = cvData()), ar = S.lang === 'ar'; const A = S.cva;
  return `<div class="wrap wide"><h2 class="ph">${X.cvT}</h2><div class="card"><form id="cvf2" novalidate>
  <label>${X.cvLang}</label><div class="tags"><button type="button" class="chip ${d.lang === 'ar' ? 'selc' : ''}" data-cvset="lang:ar">العربية</button><button type="button" class="chip ${d.lang === 'en' ? 'selc' : ''}" data-cvset="lang:en">English</button></div>
  <label>${X.tpl}</label><div class="tags"><button type="button" class="chip ${d.tpl === 'classic' ? 'selc' : ''}" data-cvset="tpl:classic">${X.classic}</button><button type="button" class="chip ${d.tpl === 'modern' ? 'selc' : ''}" data-cvset="tpl:modern">${X.modern}</button></div>
  <label for="cv_summary">${X.summary}</label><textarea id="cv_summary" rows="3" maxlength="600">${esc(d.summary)}</textarea>
  <label for="cv_exp">${X.expT}</label><textarea id="cv_exp" rows="4" maxlength="2500">${esc(d.exp)}</textarea>
  <label for="cv_edu">${X.eduT}</label><input id="cv_edu" value="${esc(d.edu)}" maxlength="300">
  <div class="acts" style="margin-top:12px"><button class="btn pri" style="flex:1">${X.saveD}</button><button type="button" class="chip" data-cvact="pdf">${X.pdf}</button><button type="button" class="chip" data-cvact="analyze">${X.analyze}</button></div><p class="note">${X.pdfNote}</p><div class="ok" role="status">${esc(S.msg || '')}</div></form></div>
  ${A ? `<div class="card" style="margin-top:12px"><h3 style="margin-top:0">${X.strengths}</h3><ul>${A.ok.map(x => `<li>${esc(x)}</li>`).join('') || '-'}</ul><h3>${X.weak}</h3><ul>${A.bad.map(x => `<li>${esc(x)}</li>`).join('') || '-'}</ul></div>` : ''}
  <div class="card" style="margin-top:12px"><h3 style="margin-top:0">${X.forJob}</h3><select id="cvj"><option value="">${X.pickJob}</option>${(S.saved || []).map(j => `<option value="${j.id}">${esc(j.title)}</option>`).join('')}</select>${S.cvjob ? `<p><b>${S.cvjob.match.score}%</b> ${t().jobs.match}</p>${S.cvjob.match.missing.length ? `<p class="err">${t().jobs.miss}: ${S.cvjob.match.missing.map(esc).join('، ')}</p>` : ''}<p class="note">${ar ? 'أضف المهارات الناقصة لو عندك فعلًا خبرة فيها، وركز النبذة على مهام الوظيفة.' : 'Add missing skills only if you truly have them, and focus your summary on the job duties.'}</p>` : ''}</div>
  <div id="cvprev" class="card" style="margin-top:12px;padding:0;overflow:hidden">${cvHtml(d)}</div></div>`;
}
function trainV() {
  const X = t().x, ar = S.lang === 'ar', tab = S.ttab;
  const tabs = `<div class="tags" style="margin:0 0 12px">${[['courses', X.courses], ['tests', X.tests], ['interview', X.interview]].map(([k, l]) => `<button class="chip ${tab === k ? 'selc' : ''}" data-ttab="${k}">${l}</button>`).join('')}</div>`;
  let body = '';
  if (tab === 'courses') body = `<div class="jobs">${COURSES.map(c => `<article class="job"><h4>${esc(c[0])}</h4><span class="co">${ar ? c[2] : c[3]}</span><p style="margin:6px 0">${ar ? c[4] : c[5]}</p><a class="chip" href="${c[1]}" target="_blank" rel="noopener noreferrer">${X.resLink} ↗</a></article>`).join('')}</div><p class="note">${X.certNote}</p>`;
  else if (tab === 'tests') {
    const q = S.quiz;
    if (!q) body = `<p class="note">${X.testNote}</p><div class="jobs">${[['english', ar ? 'اختبار اللغة الإنجليزية' : 'English test'], ['computer', ar ? 'اختبار الكمبيوتر' : 'Computer skills test'], ['logic', ar ? 'اختبار الذكاء والمنطق' : 'Logic test']].map(([k, l]) => `<article class="job"><h4>${l}</h4><span class="co">${QUIZ[k].length} ${X.q}</span><button class="chip" data-quiz="${k}" style="margin-top:8px">${X.start}</button></article>`).join('')}</div>`;
    else if (q.done) body = `<div class="card"><h3 style="margin-top:0">${X.score}: ${q.score} / ${QUIZ[q.k].length}</h3><div class="bar"><i style="width:${100 * q.score / QUIZ[q.k].length}%"></i></div><p class="note">${X.testNote}</p><button class="chip" data-quiz="${q.k}">${X.again}</button></div>`;
    else { const it = QUIZ[q.k][q.i]; body = `<div class="card" dir="${it[0] === 'en' ? 'ltr' : 'rtl'}"><small class="mut">${X.q} ${q.i + 1} ${X.of} ${QUIZ[q.k].length}</small><h3 style="margin:6px 0 12px;border:0">${esc(it[1])}</h3>${it[2].map((o, n) => `<button class="role ${q.pick === n ? 'on' : ''}" style="display:block;width:100%;margin:6px 0;text-align:start" data-qpick="${n}">${esc(o)}</button>`).join('')}<button class="btn pri" style="width:100%;margin-top:10px" data-qnext="1" ${q.pick == null ? 'disabled' : ''}>${q.i + 1 === QUIZ[q.k].length ? X.finish : X.next}</button></div>`; }
  } else {
    const i = S.iq, it = IQ[i];
    body = `<div class="card"><small class="mut">${X.q} ${i + 1} ${X.of} ${IQ.length}</small><h3 style="margin:6px 0;border:0">${ar ? it[0] : it[1]}</h3><textarea id="ians" rows="5" placeholder="${X.ansPh}"></textarea><p class="note" style="text-align:start"><b>${X.tip}:</b> ${it[2]}</p><button class="btn pri" style="width:100%" data-inext="1">${X.next}</button></div>`;
  }
  return `<div class="wrap wide"><h2 class="ph">${X.train}</h2>${tabs}${body}</div>`;
}
function chatV() {
  const X = t().x, C = S.cth;
  if (C.open) { const m = (S.msgs || []).map(x => `<div class="bub ${x.from_id === S.me ? 'me' : 'bot'}"><div class="pre">${esc(x.body)}</div>${x.cv ? `<a class="chip" href="/api/cv/${x.from_id}" target="_blank" rel="noopener">${X.cvAtt} ↗</a>` : ''}<small class="mut">${ago(x.created)}</small></div>`).join('');
    return `<div class="wrap wide"><button class="back" data-a="go-chat" data-close-chat="1">← ${X.msgs}</button><h2 class="ph">${esc(C.name || '')}</h2>${m}<form id="mf" class="card sfm" style="margin-top:10px"><input id="mb" placeholder="${X.msgPh}" maxlength="2000" autocomplete="off">${S.user.role === 'seeker' && S.user.profile.cv_file ? `<label class="chk"><input type="checkbox" id="mcv"> ${X.attachCv}</label>` : ''}<button class="btn pri">${X.send}</button></form></div>`; }
  const rows = (S.threads || []).map(th => `<article class="job" data-thread="${th.id}" data-tname="${esc(th.name)}" tabindex="0"><div class="jh"><div class="jl">${esc((th.name || '?').charAt(0))}</div><div><h4>${esc(th.name)}${th.unread ? ` <b class="dot">${th.unread}</b>` : ''}</h4><span class="co">${esc((th.last?.body || '').slice(0, 60))}</span></div></div></article>`).join('');
  return `<div class="wrap wide"><h2 class="ph">${X.msgs}</h2><div class="jobs">${S.threads ? rows || `<p class="note">${X.chatNone}</p>` : ''}</div></div>`;
}
function cmpV() {
  const X = t().x, J = t().jobs, L = S.cmpJobs; if (!L) return `<div class="wrap wide"><p class="note">…</p></div>`;
  if (L.length < 2) return `<div class="wrap wide"><h2 class="ph">${X.cmp}</h2><p class="note">${X.cmpNone}</p></div>`;
  const row = (l, f) => `<tr><th>${l}</th>${L.map(j => `<td>${f(j)}</td>`).join('')}</tr>`;
  return `<div class="wrap wide"><h2 class="ph">${X.cmp}</h2><div class="tw"><table class="cmp"><tr><th></th>${L.map(j => `<th><a href="#" data-job="${j.id}">${esc(j.title)}</a><br><small>${esc(j.company_name)}</small></th>`).join('')}</tr>
  ${row(J.salary, sal)}${row(J.place, j => esc([j.city, j.governorate].filter(Boolean).join('، ') || '-'))}${row(J.pickType, j => typeName(j.job_type) || '-')}${row(J.qual, j => esc(j.qualification || '-'))}${row(J.exp, j => esc(j.experience || '-'))}${row(J.skills.split(' (')[0], j => esc(j.skills || '-'))}${S.user.role === 'seeker' ? row(J.match, j => `<b>${j.match?.score ?? '-'}%</b>`) : ''}${row(J.deadline, j => esc(j.deadline || '-'))}</table></div><button class="chip" data-cmpclear="1" style="margin-top:12px">✕</button></div>`;
}
function mapV() {
  const X = t().x, ar = S.lang === 'ar', cnt = Object.fromEntries((S.mapc || []).map(c => [c.g, c.n])); const max = Math.max(1, ...Object.values(cnt));
  const W = 360, H = 400, x = lon => (lon - 24.5) / (36.2 - 24.5) * W, y = lat => (32 - lat) / (32 - 21.8) * H;
  const dots = Object.entries(COORD).map(([g, [la, lo]]) => { const n = cnt[g] || 0, r = n ? 7 + 13 * n / max : 4; return `<g data-gov="${esc(g)}" style="cursor:pointer" tabindex="0" role="button" aria-label="${esc(g)} ${n}"><circle cx="${x(lo)}" cy="${y(la)}" r="${r}" fill="${n ? '#2f80ed' : '#9db0cf'}" fill-opacity="${n ? .75 : .5}"/>${n ? `<text x="${x(lo)}" y="${y(la) + 4}" font-size="11" text-anchor="middle" fill="#fff" font-weight="700">${n}</text>` : ''}</g>`; }).join('');
  const mine = S.user.profile.governorate; const label = `<text x="8" y="16" font-size="11" fill="#5b6b85">${ar ? 'البحر المتوسط' : 'Mediterranean'}</text><text x="${W - 8}" y="${H - 6}" font-size="11" text-anchor="end" fill="#5b6b85">${ar ? 'السودان' : 'Sudan'}</text>`;
  const list = Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([g, n]) => `<article class="job" data-gov="${esc(g)}" tabindex="0"><div class="jh"><div><h4>${esc(g)}</h4>${mine && COORD[mine] && COORD[g] ? `<span class="co">${X.dist}: ~${km(COORD[mine], COORD[g])} ${X.km}</span>` : ''}</div><b class="pc hi">${n}</b></div></article>`).join('');
  return `<div class="wrap wide"><h2 class="ph">${X.mapT}</h2><div class="card"><svg viewBox="0 0 ${W} ${H}" style="width:100%;max-height:70vh;background:var(--sky);border-radius:12px" role="img" aria-label="${X.mapT}">${label}${dots}</svg><p class="note">${X.mapHint}</p><button class="chip" data-geo="1">${X.useLoc}</button> <span class="ok" id="geo">${esc(S.geoMsg || '')}</span></div><div class="jobs" style="margin-top:12px">${list || `<p class="note">${X.mapNone}</p>`}</div></div>`;
}
function menuV() {
  const X = t().x, u = S.user;
  const items = u.role === 'seeker' ? [['myapps', t().ap.mine], ['chat', X.msgs], ['cv', X.cvT], ['train', X.train], ['map', X.map], ['cmp', X.cmp], ['notifs', t().nt.title]] : u.role === 'company' ? [['chat', X.msgs], ['notifs', t().nt.title]] : [['notifs', t().nt.title]];
  return `<div class="tags" style="margin:0 0 14px">${items.map(([k, l]) => `<button class="chip" data-a="go-${k}">${l}${k === 'notifs' && S.unread ? ` <b class="dot">${S.unread}</b>` : ''}</button>`).join('')}</div>`;
}

function savedV() {
  const H = t().hm, L = S.saved;
  return `<div class="wrap wide"><h2 class="ph">${H.saved}</h2><div class="jobs">${L ? L.map(jobCard).join('') || `<p class="note">${H.savedNone}</p>` : ''}</div></div>`;
}
function companyV() {
  const C = S.co; if (!C) return `<div class="wrap wide"><p class="note">…</p></div>`; const c = C.company;
  return `<div class="wrap wide"><button class="back" data-a="go-explore">← ${t().jobs.back}</button><div class="card"><div class="jh"><div class="jl">${c.logo ? `<img src="${c.logo}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:12px">` : esc((c.name || '?').charAt(0))}</div><div><h2 style="margin:0">${esc(c.name)}${c.verified ? ' ✓' : ''}</h2><span class="co">${esc([c.city, c.governorate].filter(Boolean).join('، '))}</span></div></div><p class="pre">${esc(c.description || '')}</p>${c.website ? `<a class="chip" dir="ltr" href="${esc(c.website)}" target="_blank" rel="noopener noreferrer nofollow">${esc(c.website)}</a>` : ''}</div><h3>${t().hm.latest}</h3><div class="jobs">${C.jobs.map(jobCard).join('')}</div></div>`;
}
function render() {
  const keep = ['name', 'email', 'password'].reduce((o, id) => { const el = document.getElementById(id); if (el) o[id] = el.value; return o; }, {});
  const v = S.user ? ({ profile: profileV, explore: exploreV, myjobs: myJobsV, post: postV, job: jobV, myapps: myAppsV, assistant: assistantV, cv: cvV, train: trainV, chat: chatV, cmp: cmpV, map: mapV, notifs: notifV, admin: adminV, saved: savedV, company: companyV, applicants: applicantsV }[S.view] || home)() : S.view === 'signup' ? signup() : S.view === 'login' ? loginV() : welcome();
  document.getElementById('app').innerHTML = shell(v);
  for (const [id, val] of Object.entries(keep)) { const el = document.getElementById(id); if (el) el.value = val; }
  const f = document.getElementById('f'); if (f) f.onsubmit = submit;
  const sf = document.getElementById('sf'); if (sf) sf.onsubmit = e => { e.preventDefault(); S.f = { q: val('q'), governorate: val('f_gov'), job_type: val('f_type'), sort: val('f_sort'), min_salary: val('f_sal'), remote: document.getElementById('f_rem').checked }; loadJobs(); };
  const jf = document.getElementById('jf'); if (jf) jf.onsubmit = postJob;
  const np = document.getElementById('np'); if (np) np.onchange = async () => { const r = await api('/me', { method: 'PUT', body: { notify_kinds: np.checked ? 'on' : 'off' } }); if (r.ok) S.user = r.data.user; };
  const hs = document.getElementById('hs'); if (hs) hs.onsubmit = e => { e.preventDefault(); S.f = { q: val('hq') }; go('explore'); };
  const rf = document.getElementById('rf'); if (rf) rf.onsubmit = async e => { e.preventDefault(); await api(`/jobs/${S.job.id}/report`, { method: 'POST', body: { reason: val('rr') } }); S.reporting = false; S.msg = '✓ ' + t().hm.rdone; render(); };
  const af = document.getElementById('af'); if (af) af.onsubmit = sendApp;
  const aff = document.getElementById('aff'); if (aff) aff.onsubmit = e => { e.preventDefault(); S.af = { qualification: val('af_q'), min_match: val('af_m') }; loadAppl(); };
  document.querySelectorAll('[data-st]').forEach(el => el.onchange = async () => { const r = await api('/applications/' + el.dataset.st, { method: 'PUT', body: { status: el.value } }); S.msg = r.ok ? '✓ ' + t().ap.ok : t().e.net; await loadAppl(); });
  const pf = document.getElementById('pf'); if (pf) pf.onsubmit = saveProfile;
  const imgf = document.getElementById('imgf'); if (imgf) imgf.onchange = uploadImg;
  const aif = document.getElementById('aif'); if (aif) aif.onsubmit = e => { e.preventDefault(); const q = document.getElementById('aiq').value; askAI(q); };
  const cvf2 = document.getElementById('cvf2'); if (cvf2) cvf2.onsubmit = async e => { e.preventDefault(); collectCv(); const r = await api('/me', { method: 'PUT', body: { cv_data: JSON.stringify({ summary: S.cvd.summary, exp: S.cvd.exp, edu: S.cvd.edu, lang: S.cvd.lang, tpl: S.cvd.tpl }) } }); if (r.ok) S.user = r.data.user; S.msg = '✓ ' + t().x.saved2; render(); };
  const cvj = document.getElementById('cvj'); if (cvj) cvj.onchange = async () => { collectCv(); S.cvjob = null; if (cvj.value) { const r = await api('/jobs/' + cvj.value); if (r.ok) S.cvjob = r.data.job; } render(); };
  const mf = document.getElementById('mf'); if (mf) mf.onsubmit = async e => { e.preventDefault(); const b = document.getElementById('mb').value.trim(); if (!b) return; await api('/messages', { method: 'POST', body: { to: S.cth.open, body: b, cv: !!document.getElementById('mcv')?.checked } }); await openThread(S.cth.open, S.cth.name); };
  document.querySelectorAll('[data-iv]').forEach(el => el.onchange = async () => { if (!el.value) return; const st = document.querySelector(`[data-st="${el.dataset.iv}"]`).value; const r = await api('/applications/' + el.dataset.iv, { method: 'PUT', body: { status: st, interview_at: el.value } }); S.msg = r.ok ? '✓ ' + t().ap.ok : t().e.net; await loadAppl(); });
  document.querySelectorAll('[data-plan]').forEach(el => el.onchange = async () => { await api('/admin/plan', { method: 'POST', body: { id: Number(el.dataset.plan), plan: el.value } }); S.msg = '✓'; });
  const cvf = document.getElementById('cvf'); if (cvf) cvf.onchange = uploadCv;
}
function collectCv() { if (!S.cvd) return; const g = id => document.getElementById(id); if (g('cv_summary')) { S.cvd.summary = g('cv_summary').value; S.cvd.exp = g('cv_exp').value; S.cvd.edu = g('cv_edu').value; } }
const val = id => document.getElementById(id).value.trim();
async function postJob(e) {
  e.preventDefault(); const g = id => document.getElementById('j_' + id).value.trim();
  const b = { title: g('title'), description: g('description'), requirements: g('requirements'), qualification: g('qualification'), experience: g('experience'), skills: g('skills'), salary_min: g('salary_min'), salary_max: g('salary_max'), governorate: g('governorate'), city: g('city'), job_type: g('job_type'), remote: document.getElementById('j_remote').checked, openings: g('openings'), deadline: g('deadline') };
  if (!b.title || !b.description) { S.err = t().e.missing; return render(); }
  const r = await api('/jobs', { method: 'POST', body: b });
  if (!r.ok) { S.err = r.data.error === 'free_plan_limit' ? t().jobs.limit : t().e.net; return render(); }
  S.err = ''; go('myjobs');
}
async function go(v, id) {
  S.view = v; S.err = ''; S.msg = ''; S.showPw = false; S.applying = false; S.reporting = false; S.confirmW = 0; render();
  if (v === 'notifs') { S.notifs = null; render(); const r = (await api('/notifications')).data; S.notifs = r.notifications || []; S.unread = 0; await api('/notifications/read', { method: 'POST' }); render(); }
  if (v === 'admin') { S.admin = null; render(); S.admin = (await api('/admin/stats')).data; S.adminUsers = (await api('/admin/users')).data.users; render(); }
  if (v === 'home') { S.homeData = null; render(); S.homeData = (await api('/home')).data; render(); }
  if (v === 'saved') { S.saved = null; render(); S.saved = (await api('/saved')).data.jobs || []; render(); }
  if (v === 'company') { S.co = null; render(); S.co = (await api('/companies/' + id)).data; render(); }
  if (v === 'myapps') { S.apps = null; render(); S.apps = (await api('/applications')).data.applications || []; render(); }
  if (v === 'applicants') { S.jobId = id; S.af = {}; S.appl = null; render(); await loadAppl(); }
  if (v === 'assistant') { S.aiOut = null; }
  if (v === 'cv') { S.cvd = null; S.cva = null; S.cvjob = null; render(); S.saved = (await api('/saved')).data.jobs || []; render(); }
  if (v === 'train') { S.quiz = null; S.iq = 0; }
  if (v === 'chat') { S.cth = {}; S.threads = null; render(); S.threads = (await api('/threads')).data.threads || []; render(); }
  if (v === 'cmp') { S.cmpJobs = null; render(); S.cmpJobs = (await Promise.all(S.cmp.map(i => api('/jobs/' + i)))).filter(r => r.ok).map(r => r.data.job); render(); }
  if (v === 'map') { S.mapc = null; render(); S.mapc = (await api('/map')).data.counts || []; render(); }
  if (v === 'explore') await loadJobs();
  if (v === 'myjobs') { S.mine = null; render(); S.mine = (await api('/company/jobs')).data.jobs || []; render(); }
  if (v === 'job') { S.job = null; S.aiOut = null; render(); S.job = (await api('/jobs/' + id)).data.job; if (S.job) { const h = ls('hist', []).filter(x => x !== S.job.id); h.unshift(S.job.id); localStorage.setItem('hist', JSON.stringify(h.slice(0, 8))); } render(); }
}
async function sendApp(e) {
  e.preventDefault(); const r = await api(`/jobs/${S.job.id}/apply`, { method: 'POST', body: { cover: document.getElementById('cv_text').value.trim() } });
  if (!r.ok) { const k = r.data.error; S.err = k === 'already_applied' ? t().ap.already : k === 'profile_incomplete' ? t().ap.needName : k === 'deadline_passed' ? t().ap.deadline : t().e.net; return render(); }
  S.applying = false; S.err = ''; S.job = (await api('/jobs/' + S.job.id)).data.job; S.msg = '✓ ' + t().ap.done; render();
}
async function saveProfile(e) {
  e.preventDefault(); const b = {}; document.querySelectorAll('#pf [data-k]').forEach(el => { b[el.dataset.k] = el.value.trim(); });
  const r = await api('/me', { method: 'PUT', body: b }); S.err = ''; S.msg = '';
  if (r.ok) { S.user = r.data.user; S.msg = '✓ ' + t().saved; } else S.err = t().e.net; render();
}
async function uploadImg(e) {
  const f = e.target.files[0]; if (!f) return; if (!/^image\/(png|jpeg)$/.test(f.type)) { S.err = t().imgBad; return render(); }
  const key = S.user.role === 'company' ? 'logo' : 'photo'; const r = await api('/me', { method: 'PUT', body: { [key]: await resizeImg(f) } });
  if (r.ok) S.user = r.data.user; render();
}
async function uploadCv(e) {
  const f = e.target.files[0]; if (!f) return; S.err = '';
  if (f.size > 3e6) { S.err = t().cvBad; return render(); }
  const r = await fetch('/api/me/cv', { method: 'POST', headers: { 'Content-Type': 'application/pdf' }, body: f });
  if (r.ok) S.user = (await api('/me')).data.user; else S.err = t().cvBad; render();
}
async function openThread(id, name) { S.cth = { open: id, name }; S.msgs = null; render(); const r = await api('/messages?with=' + id); S.msgs = r.data.messages || []; S.me = r.data.me; render(); window.scrollTo(0, document.body.scrollHeight); }
async function submit(e) {
  e.preventDefault(); const v = id => document.getElementById(id)?.value.trim() || '';
  const body = { email: v('email'), password: document.getElementById('password').value };
  if (S.view === 'signup') { if (!S.role) { S.err = t().e.bad_role; return render(); } body.role = S.role; body.name = v('name'); if (!body.name || !body.email || !body.password) { S.err = t().e.missing; return render(); } }
  else if (!body.email || !body.password) { S.err = t().e.missing; return render(); }
  S.busy = true; S.err = ''; render();
  const r = await api(S.view === 'signup' ? '/signup' : '/login', { method: 'POST', body });
  S.busy = false;
  if (r.ok) { S.user = r.data.user; S.err = ''; if (r.ok) { poll(); go('home'); return; } } else S.err = t().e[r.data.error] || t().e.net;
  render();
}
document.addEventListener('click', async e => {
  const nl = e.target.closest('[data-nlink]'); if (nl) { const [k, id] = nl.dataset.nlink.split('-'); return k === 'chat' ? (await go('chat'), openThread(Number(id), '')) : k === 'job' ? go('job', id) : k === 'applicants' ? go('applicants', id) : null; }
  const aj = e.target.closest('[data-ajob]'); if (aj) { await api('/admin/job', { method: 'POST', body: { id: aj.dataset.ajob, status: aj.dataset.st } }); return go('admin'); }
  const ar_ = e.target.closest('[data-arep]'); if (ar_) { await api('/admin/report', { method: 'POST', body: { id: ar_.dataset.arep, job_id: ar_.dataset.jid, hide: !!ar_.dataset.hide } }); return go('admin'); }
  const av = e.target.closest('[data-aver]'); if (av) { await api('/admin/verify', { method: 'POST', body: { id: av.dataset.aver, verified: av.dataset.v === '1' } }); return go('admin'); }
  const ad = e.target.closest('[data-adis]'); if (ad) { await api('/admin/user', { method: 'POST', body: { id: ad.dataset.adis, disabled: ad.dataset.d === '1' } }); return go('admin'); }
  const hu = e.target.closest('[data-hunt]'); if (hu) { S.hunting = true; render(); await api('/admin/hunter', { method: 'POST', body: {} }); S.hunting = false; return go('admin'); }
  const rp = e.target.closest('[data-report]'); if (rp) { S.reporting = !S.reporting; return render(); }
  const cc = e.target.closest('[data-co]'); if (cc) return go('company', cc.dataset.co);
  const ap1 = e.target.closest('[data-apply]'); if (ap1) { S.applying = true; return render(); }
  const wd = e.target.closest('[data-withdraw]'); if (wd) { const id = Number(wd.dataset.withdraw); if (S.confirmW !== id) { S.confirmW = id; return render(); } await api('/applications/' + id, { method: 'DELETE' }); S.confirmW = 0; S.job = (await api('/jobs/' + S.job.id)).data.job; return render(); }
  const al = e.target.closest('[data-appl]'); if (al) return go('applicants', al.dataset.appl);
  const jc = e.target.closest('[data-job]'); if (jc && !e.target.closest('[data-close]')) return go('job', jc.dataset.job);
  const cl = e.target.closest('[data-close]'); if (cl) { await api('/jobs/' + cl.dataset.close, { method: 'DELETE' }); return go('myjobs'); }
  const sv = e.target.closest('[data-save]'); if (sv) { await api('/saved/' + sv.dataset.save, { method: S.job.saved ? 'DELETE' : 'PUT' }); S.job.saved = !S.job.saved; return render(); }
  const sh = e.target.closest('[data-share]'); if (sh) { const link = location.origin + '/#job-' + sh.dataset.share; try { await navigator.clipboard.writeText(link); S.msg = t().jobs.copied; } catch { S.msg = link; } return render(); }
  const ex = e.target.closest('[data-ex]'); if (ex) return askAI(ex.dataset.ex);
  const cs = e.target.closest('[data-cvset]'); if (cs) { collectCv(); const [k, v] = cs.dataset.cvset.split(':'); S.cvd[k] = v; return render(); }
  const ca = e.target.closest('[data-cvact]'); if (ca) { collectCv(); if (ca.dataset.cvact === 'pdf') { render(); return setTimeout(() => window.print(), 100); } S.cva = cvAnalyze(S.cvd, S.lang === 'ar'); return render(); }
  const tt = e.target.closest('[data-ttab]'); if (tt) { S.ttab = tt.dataset.ttab; S.quiz = null; return render(); }
  const qz = e.target.closest('[data-quiz]'); if (qz) { S.quiz = { k: qz.dataset.quiz, i: 0, pick: null, score: 0, done: false }; return render(); }
  const qp = e.target.closest('[data-qpick]'); if (qp) { S.quiz.pick = Number(qp.dataset.qpick); return render(); }
  const qn = e.target.closest('[data-qnext]'); if (qn) { const q = S.quiz; if (QUIZ[q.k][q.i][3] === q.pick) q.score++; q.i++; q.pick = null; if (q.i >= QUIZ[q.k].length) { q.done = true; api('/tests/result', { method: 'POST', body: { test: q.k, score: q.score, total: QUIZ[q.k].length } }); } return render(); }
  const inx = e.target.closest('[data-inext]'); if (inx) { S.iq = (S.iq + 1) % IQ.length; return render(); }
  const th = e.target.closest('[data-thread]'); if (th) return openThread(Number(th.dataset.thread), th.dataset.tname);
  const ca2 = e.target.closest('[data-cmpadd]'); if (ca2) { const id = Number(ca2.dataset.cmpadd); if (!S.cmp.includes(id)) { if (S.cmp.length >= 3) { S.msg = t().x.cmpMax; return render(); } S.cmp.push(id); localStorage.setItem('cmp', JSON.stringify(S.cmp)); } S.msg = t().x.added; return go('cmp'); }
  if (e.target.closest('[data-cmpclear]')) { S.cmp = []; localStorage.setItem('cmp', '[]'); return go('cmp'); }
  const gv = e.target.closest('[data-gov]'); if (gv) { S.f = { governorate: gv.dataset.gov }; return go('explore'); }
  const aj2 = e.target.closest('[data-ai-job]'); if (aj2) { const k = aj2.dataset.aiJob; const X = t().x; if (k === 'sum') { const r = await api('/jobs/' + S.job.id + '/summary'); S.aiOut = r.ok ? { title: X.sumBtn, text: r.data.summary, ai: r.data.ai } : null; } else { const r = await api('/assistant', { method: 'POST', body: { message: S.lang === 'ar' ? 'اكتب لي رسالة تقديم' : 'write me a cover letter', jobId: S.job.id } }); S.aiOut = r.ok ? { title: X.letterBtn, text: r.data.reply, ai: r.data.llm } : null; } return render(); }
  if (e.target.closest('[data-geo]')) { const el = e.target.closest('[data-geo]'); if (!navigator.geolocation) { S.geoMsg = '-'; return render(); } navigator.geolocation.getCurrentPosition(p => { let best = null; for (const [g, c] of Object.entries(COORD)) { const d = km([p.coords.latitude, p.coords.longitude], c); if (!best || d < best[1]) best = [g, d]; } S.geoMsg = `${best[0]} (~${best[1]} ${t().x.km})`; render(); }, () => { S.geoMsg = '-'; render(); }); return; }
  const b = e.target.closest('[data-a],[data-role]'); if (!b) return;
  if (b.dataset.role) { S.role = b.dataset.role; S.err = ''; return render(); }
  const a = b.dataset.a;
  if (a === 'lang') { S.lang = S.lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('lang', S.lang); }
  else if (a === 'theme') { S.theme = S.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('theme', S.theme); }
  else if (a === 'pw') S.showPw = !S.showPw;
  else if (a === 'logout') { await api('/logout', { method: 'POST' }); S.user = null; S.view = 'welcome'; }
  else if (a.startsWith('go-')) { await go(a.slice(3)); return; }
  render();
});
const h = location.hash.slice(1).split('-'); if (['signup', 'login'].includes(h[0])) { S.view = h[0]; S.role = h[1] || ''; }
async function poll() { if (!S.user) return; const r = await api('/notifications'); if (r.ok && r.data.unread !== S.unread && S.view !== 'notifs') { S.unread = r.data.unread; if (!document.activeElement || !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) render(); } }
setInterval(poll, 30000);
(async () => { const r = await api('/me'); S.user = r.data.user || null; if (S.user && h[0] === 'job') return go('job', h[1]); if (S.user) { poll(); return go('home'); } render(); })();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
