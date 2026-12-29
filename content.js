/* ===== Hala Mahfouz: everything that can be edited without touching the design =====
   PHOTOS   name: [width, height]. Files are img/<name>.webp and img/<name>-s.webp (560px wide).
   To swap Hala's main portrait: replace img/hala-1.webp and img/hala-1-s.webp and correct its size here.
   To add a photo to the Our Work collection: add the files, one line in PHOTOS, its name in GALLERY and its description in ALT. */
window.PHOTOS = {
  'hala-1': [1041, 1040], 'hala-rafeeq': [1014, 1551], 'hala-keffiyeh': [1079, 1500],
  workshop: [1037, 776], children: [1046, 785], group: [1057, 645], 'stage-talk': [1048, 695], 'stage-play': [1052, 695], fair: [926, 787], booth: [1053, 903],
  'ramadan-1': [1067, 531], 'ramadan-2': [1067, 722], 'team-1': [1040, 580], 'team-2': [1040, 588],
  'session-1': [1058, 712], 'session-2': [1059, 709], 'session-3': [1076, 730]
};
/* the three photographs behind "In the room, on the stage, among people" */
window.ROOM = ['workshop', 'stage-talk', 'group'];
/* the Our Work collection, in order. Any number of photographs works */
window.GALLERY = ['stage-play', 'booth', 'children', 'ramadan-1', 'team-2', 'fair'];
window.REEL = ['session-1', 'session-2', 'session-3'];
window.LINKS = {
  training: 'https://docs.google.com/forms/d/e/1FAIpQLSejvTcAud3YR4VkcV3_eI6Jud4SVvpajZpMHsHeHPmo82NUQg/viewform?usp=dialog&utm_source=ig&utm_medium=social&utm_content=link_in_bio',
  mafraq: 'https://docs.google.com/forms/d/e/1FAIpQLScg4KdVL6fe8mUpHfTyVO79Yyv0SDFB47T4WLmdZYCIdj71lg/viewform',
  podcast: 'https://youtu.be/sF2NbePUTLA?si=vYwogtkO9DxovvRB',
  instagram: 'https://www.instagram.com/rafeeqorganization?jplx=ejlhYmJmOXFpYmwy',
  facebook: 'https://www.facebook.com/share/1ARoLz5DfD/'
};
window.ALT = {
  en: { 'hala-1': 'Hala Mahfouz speaking at a panel, a microphone in front of her', 'hala-rafeeq': 'Hala Mahfouz in a dark green Rafeeq sweatshirt', 'hala-keffiyeh': 'Hala Mahfouz wearing the black and white Palestinian keffiyeh', workshop: 'A trainer talks with participants seated in a circle', children: 'Children working with modelling clay around a table', group: 'A group photo of participants and the Rafeeq team', 'stage-talk': 'A conversation on stage between two speakers', 'stage-play': 'Four performers in a scene on stage', fair: 'Visitors beside the Rafeeq banner at a fair', booth: 'A visitor talking with Hala at the Rafeeq booth', 'ramadan-1': 'Children raising their hands, a girl with a medal at the front', 'ramadan-2': 'Rafeeq volunteers and children watching a puppet show', 'team-1': 'Volunteers in yellow vests, together in a sports hall', 'team-2': 'Another group of volunteers after an activity', 'session-1': 'Hala Mahfouz leading a drama therapy session with participants around the room', 'session-2': 'Participants seated around the tables during a session', 'session-3': 'Four participants following the discussion' },
  ar: { 'hala-1': 'هالا محفوظ تتحدث في جلسة حوارية وأمامها ميكروفون', 'hala-rafeeq': 'هالا محفوظ بسويت شيرت رفيق الأخضر', 'hala-keffiyeh': 'هالا محفوظ بالكوفية الفلسطينية', workshop: 'مدرّب يتحدث مع مشاركين يجلسون في حلقة', children: 'أطفال يشكّلون الصلصال حول طاولة', group: 'صورة جماعية للمشاركين وفريق رفيق', 'stage-talk': 'حوار على المسرح بين متحدثَين', 'stage-play': 'أربعة مؤدّين في مشهد على المسرح', fair: 'زوّار بجانب لوحة رفيق في معرض', booth: 'زائر يتحدث مع هالا في جناح رفيق', 'ramadan-1': 'أطفال يرفعون أيديهم وفي المقدمة طفلة تضع ميدالية', 'ramadan-2': 'متطوعو رفيق وأطفال يشاهدون مسرح دمى', 'team-1': 'متطوعون بستراتهم الصفراء في صالة رياضية', 'team-2': 'مجموعة أخرى من المتطوعين بعد النشاط', 'session-1': 'هالا محفوظ تقود جلسة علاج بالدراما والمشاركات حول القاعة', 'session-2': 'مشاركات يجلسن حول الطاولات خلال الجلسة', 'session-3': 'أربع مشاركات يتابعن الحديث' }
};
/* Ramadan 2026 results: the numbers exactly as supplied */
window.RESULTS = [
  { n: 1000, en: 'fasting children, orphans and from low-income families, shared an iftar', ar: 'إفطار 1000 طفل صائم من الأيتام وذوي الدخل المحدود' },
  { n: 220, en: 'sets of Eid clothing given to orphans and children from low-income families', ar: 'توزيع 220 كسوة عيد للأطفال الأيتام وذوي الدخل المحدود' },
  { n: 40, en: 'eligible families received zakat', ar: 'تقديم زكاة الأموال لـ 40 عائلة مستحقة' },
  { n: 130, en: 'relief parcels distributed to support the families most in need', ar: 'توزيع 130 طرداً خيرياً لدعم الأسر الأكثر احتياجاً' },
  { n: 272, en: 'volunteers joined us with their time and effort, brought together by giving and by the impact they made', ar: 'انضم إلينا 272 متطوعاً ساهموا بوقتهم وجهدهم، جمعهم العطاء وصناعة الأثر' }
];
/* in a heading, *stars* mark the words set in the heavy weight; the rest is light */
window.TEXT = {
  en: {
    title: 'Hala Mahfouz', skip: 'Skip to content', menu: 'Menu', close: 'Close', nav: 'Main', lang: 'Language',
    n1: 'Home', n2: 'Who is Hala?', n3: 'Rafeeq', n4: 'Our Work', n5: 'Contact',
    first: 'Hala', last: 'Mahfouz', hi: 'Hi, I’m Hala Mahfouz.', now: 'Founder of Rafeeq', explore: 'Explore Rafeeq',
    flip: 'Another side of Hala', back: 'Back to Hala', hi2: 'There is another side to my story.', now2: 'Advocate and founder', p2: 'The advocacy, the social impact and the work behind Rafeeq.', more: 'Read who Hala is',
    who: 'Who is Hala?', bio: 'Hala Mahfouz is a disability rights advocate and social entrepreneur. Born with muscular dystrophy, she turned personal challenges into a mission for inclusion and empowerment. She is the founder of Rafeeq, an organization providing psychosocial support, peer counseling, economic empowerment, and drama therapy for persons with disabilities. Hala is a Board of Trustees member of the Higher Council of Persons with Disabilities and works as a consultant advancing accessibility and meaningful participation in society.',
    pause: 'Pause the video', play: 'Play the video',
    r1: 'Built around what people can do.', r2: 'Rafeeq works with persons with disabilities on empowerment, opportunity and inclusion, so that people choose their own path and take their place in society.',
    s1: 'Psychosocial support', s2: 'Peer counseling', s3: 'Economic empowerment', s4: 'Drama therapy', g: 'In the room, on the stage, among people.',
    f: 'Meet the Founder', q: 'Rafeeq began with a simple belief: disability should never define a person’s possibilities. I wanted to create opportunities where people can discover their strengths, make their own choices, and take their place in society with confidence and dignity. The goal was never to make people feel different. It was to make sure they had the opportunity to thrive.', fr: 'Founder of Rafeeq',
    w: 'Our Work', wp: 'Projects and initiatives by Rafeeq.', p1: 'Ramadan', p1p: 'A Ramadan initiative focused on supporting children, families, and communities through meaningful acts of giving.',
    d: 'Drama Therapy Sessions', d0: 'for Women and Girls with Disabilities', d1: 'Tahfeez Association for Leadership and Development, in cooperation with Rafeeq, held drama therapy sessions for women and girls with disabilities, led by Hala Mahfouz. The sessions focused on building self-confidence and expressing emotions through interactive drama activities, role play, improvisation, and exercises in physical and vocal expression. Participants also trained and prepared for a play, an opportunity to develop communication and self-expression and to discover their abilities.', d2: 'The sessions are part of a series of gatherings for women and girls with disabilities. They offer psychological and social support in a safe, supportive space that respects participants’ needs and encourages them to take part, interact, and express themselves freely.',
    t: ['Confidence', 'Self-expression', 'Communication', 'Creativity', 'Participation'], dp: 'Previous photo', dn: 'Next photo',
    c: 'Be Part of the Impact', cp: 'Interested in our programs? Explore the opportunities, register for upcoming initiatives, and join a community that believes in inclusion, empowerment, and meaningful participation.',
    reg: 'Register', l1: 'Training program for persons with disabilities', l2: 'Empowerment program for persons with disabilities, Mafraq Governorate', l3: 'Podcast: Education Is Their Right', l3b: 'Watch on YouTube', follow: 'Follow Rafeeq', top: 'Back to the top', newtab: 'opens in a new tab'
  },
  ar: {
    title: 'هالا محفوظ', skip: 'انتقل إلى المحتوى', menu: 'القائمة', close: 'إغلاق', nav: 'التنقل الرئيسي', lang: 'اللغة',
    n1: 'الرئيسية', n2: 'من هي هالا؟', n3: 'رفيق', n4: 'أعمالنا', n5: 'تواصل',
    first: 'هالا', last: 'محفوظ', hi: 'مرحباً، أنا هالا محفوظ.', now: 'مؤسِّسة رفيق', explore: 'اكتشف رفيق',
    flip: 'وجه آخر لهالا', back: 'العودة إلى هالا', hi2: 'لحكايتي وجه آخر.', now2: 'مناصِرة ومؤسِّسة', p2: 'المناصرة والأثر المجتمعي والعمل وراء رفيق.', more: 'اقرأ من هي هالا',
    who: 'من هي *هالا؟*', bio: 'هالا محفوظ ناشطة في مجال حقوق الأشخاص ذوي الإعاقة ورائدة أعمال اجتماعية. وُلدت بضمور العضلات، فحوّلت تحدياتها الشخصية إلى رسالة من أجل الدمج والتمكين. أسّست مؤسسة رفيق التي تقدّم الدعم النفسي والاجتماعي، وإرشاد الأقران، والتمكين الاقتصادي، والعلاج بالدراما للأشخاص ذوي الإعاقة. وهالا عضو في مجلس أمناء المجلس الأعلى لحقوق الأشخاص ذوي الإعاقة، وتعمل مستشارة في تعزيز إمكانية الوصول والمشاركة الفاعلة في المجتمع.',
    pause: 'إيقاف الفيديو', play: 'تشغيل الفيديو',
    r1: 'نبدأ مما *يستطيعه الناس.*', r2: 'يعمل رفيق مع الأشخاص ذوي الإعاقة على التمكين والفرص والدمج، ليختار كل شخص طريقه ويأخذ مكانه في المجتمع.',
    s1: 'الدعم النفسي والاجتماعي', s2: 'إرشاد الأقران', s3: 'التمكين الاقتصادي', s4: 'العلاج بالدراما', g: 'في القاعة، وعلى المسرح، وبين الناس.',
    f: 'تعرّف إلى *مؤسِّسة رفيق*', q: 'بدأ رفيق من قناعة بسيطة: الإعاقة لا ترسم حدود ما يستطيعه الإنسان. أردت أن أصنع فرصاً يكتشف فيها الناس نقاط قوتهم، ويتخذون قراراتهم بأنفسهم، ويأخذون مكانهم في المجتمع بثقة وكرامة. لم يكن الهدف يوماً أن يشعر أحد بأنه مختلف، بل أن تكون أمامه فرصة حقيقية ليزدهر.', fr: 'مؤسِّسة رفيق',
    w: 'أعمالنا', wp: 'مشاريع رفيق ومبادراته.', p1: 'رمضان', p1p: 'مبادرة رمضانية لدعم الأطفال والعائلات والمجتمعات من خلال عطاء يترك أثراً.',
    d: 'جلسات العلاج بالدراما', d0: 'للسيدات والفتيات ذوات الإعاقة', d1: 'نفذت جمعية تحفيز للريادة والتطوير بالتعاون مع مؤسسة رفيق لتمكين الأشخاص ذوي الإعاقة جلسات علاج بالدراما للسيدات والفتيات ذوات الإعاقة قدمتها الأستاذة هالا محفوظ وركزت على تعزيز الثقة بالنفس والتعبير عن المشاعر من خلال الأنشطة الدرامية التفاعلية ولعب الأدوار والارتجال وتمارين التعبير الجسدي والصوتي إلى جانب التدريب والتحضير لمسرحية تتيح للمشاركات تنمية مهارات التواصل والتعبير عن الذات واكتشاف قدراتهن.', d2: 'وتأتي هذه الجلسات ضمن سلسلة من اللقاءات المخصصة للسيدات والفتيات ذوات الإعاقة بهدف دعمهن نفسياً واجتماعياً وتوفير مساحة آمنة وداعمة تراعي احتياجاتهن وتشجعهن على المشاركة والتفاعل والتعبير عن أنفسهن بحرية.',
    t: ['الثقة', 'التعبير عن الذات', 'التواصل', 'الإبداع', 'المشاركة'], dp: 'الصورة السابقة', dn: 'الصورة التالية',
    c: 'كن جزءاً من *الأثر*', cp: 'مهتم ببرامجنا؟ اكتشف الفرص المتاحة، وسجّل في المبادرات القادمة، وكن جزءاً من مجتمع يؤمن بالتمكين والمشاركة وصناعة الأثر.',
    reg: 'سجّل', l1: 'نموذج التسجيل في البرنامج التدريبي للأشخاص ذوي الإعاقة', l2: 'برنامج تمكين الأشخاص ذوي الإعاقة - محافظة المفرق', l3: 'بودكاست التعليم حقهم', l3b: 'شاهد على يوتيوب', follow: 'تابع رفيق', top: 'العودة إلى الأعلى', newtab: 'يفتح في نافذة جديدة'
  }
};
