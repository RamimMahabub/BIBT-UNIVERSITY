/* BIBT — Bilingual English / Bangla (বাংলা) language switcher */
(function () {
    'use strict';

    const STORAGE_KEY = 'bibt_lang';

    const TEXT_MAP_BN = {
        /* Header & Utility */
        'Skip to content': 'মূল বিষয়বস্তুতে যান',
        'Bangladesh Institute of Business & Technology': 'বাংলাদেশ ইনস্টিটিউট অব বিজনেস অ্যান্ড টেকনোলজি',
        'Business · Technology · Leadership': 'ব্যবসা · প্রযুক্তি · নেতৃত্ব',
        'Apply Now': 'আবেদন করুন',
        'Programs & Fees': 'প্রোগ্রাম ও ফি',
        'All Programs': 'সকল প্রোগ্রাম',
        'Campus': 'ক্যাম্পাস',
        'News': 'সংবাদ',
        'Contact': 'যোগাযোগ',
        'Facebook': 'ফেসবুক',
        'WhatsApp: 01712-242441': 'হোয়াটসঅ্যাপ: ০১৭১২-২৪২৪৪১',
        'Call: 01611-110166': 'কল: ০১৬১১-১১০১৬৬',

        /* Nav */
        'Home': 'হোম',
        'About': 'পরিচিতি',
        'Our story': 'আমাদের গল্প',
        'Campus & facilities': 'ক্যাম্পাস ও সুযোগ-সুবিধা',
        'Message from faculty': 'শিক্ষকদের বার্তা',
        'Contact us': 'যোগাযোগ করুন',
        'Academics': 'একাডেমিক্স',
        'Admissions': 'ভর্তি',
        'How to apply': 'আবেদন প্রক্রিয়া',
        'Entry requirements': 'ভর্তির যোগ্যতা',
        'Tuition & funding': 'টিউশন ফি ও বৃত্তি',
        'Book a campus tour': 'ক্যাম্পাস ভ্রমণ বুক করুন',
        'Campus Life': 'ক্যাম্পাস জীবন',
        'Student experience': 'শিক্ষার্থীদের অভিজ্ঞতা',
        'Photo gallery': 'ফটো গ্যালারি',
        'Facilities': 'সুযোগ-সুবিধা',
        'Location & transport': 'অবস্থান ও যাতায়াত',
        'Media': 'মিডিয়া',

        /* Hero CTAs & Kickers */
        'Apply for Spring 2027': 'স্প্রিং ২০২৭-এ আবেদন করুন',
        'Explore programs': 'প্রোগ্রামসমূহ দেখুন',
        'Why BIBT': 'কেন বিআইবিটি',
        'Talk to admissions': 'ভর্তি অফিসে কথা বলুন',
        'Apparel Technology': 'অ্যাপারেল টেকনোলজি',
        'Visit the campus': 'ক্যাম্পাস পরিদর্শন করুন',
        'Campus life': 'ক্যাম্পাস জীবন',

        /* Hero Subtitles */
        'Applications are now open for Honours, MBA, and Postgraduate Diploma programs affiliated with National University.': 'জাতীয় বিশ্ববিদ্যালয়ের অধিভুক্ত অনার্স, এমবিএ এবং পোস্টগ্র্যাজুয়েট ডিপ্লোমা প্রোগ্রামে ভর্তি চলছে।',
        'Direct factory immersions and enterprise training partnerships connect your degree to Bangladesh’s leading export sector.': 'সরাসরি কারখানা পরিদর্শন ও এন্টারপ্রাইজ প্রশিক্ষণ অংশীদারিত্ব আপনার ডিগ্রিকে বাংলাদেশের শীর্ষ রপ্তানি খাতের সঙ্গে যুক্ত করে।',
        'Interactive seminars, studio workshops and faculty mentors who prepare you for real decisions from day one.': 'ইন্টারেক্টিভ সেমিনার, স্টুডিও ওয়ার্কশপ এবং অভিজ্ঞ শিক্ষকদের তত্ত্বাবধান প্রথম দিন থেকেই আপনাকে বাস্তব সিদ্ধান্তের জন্য প্রস্তুত করে।',
        'From fabric quality grading to dyeing chemistry and precision testing, theory is proven inside dedicated laboratories.': 'ফ্যাব্রিক মান নিয়ন্ত্রণ থেকে ডাইং কেমিস্ট্রি ও প্রিসিশন টেস্টিং—প্রতিটি তত্ত্ব হাতে-কলমে শেখানো হয় নিজস্ব ল্যাবরেটরিতে।',
        'A vibrant student community rooted in national heritage, leadership and academic achievement that stays with you for life.': 'জাতীয় ঐতিহ্য, নেতৃত্ব এবং একাডেমিক উৎকর্ষতায় সমৃদ্ধ এক প্রাণবন্ত শিক্ষার্থী সমাজ, যা সারাজীবন আপনার সঙ্গে থাকবে।',

        /* Quick Links */
        'Apply online': 'অনলাইনে আবেদন',
        'Start your application': 'আপনার আবেদন শুরু করুন',
        'Key dates': 'গুরুত্বপূর্ণ তারিখ',
        'Spring 2027 intake': 'স্প্রিং ২০২৭ সেশন',
        'Programs': 'প্রোগ্রামসমূহ',
        'Undergraduate & graduate': 'স্নাতক ও স্নাতকোত্তর',
        'Visit campus': 'ক্যাম্পাস পরিদর্শন',
        'Book a guided tour': 'গাইডেড ট্যুর বুক করুন',

        /* Affiliations */
        'Recognised & affiliated': 'অনুমোদিত ও অধিভুক্ত',
        'National University': 'জাতীয় বিশ্ববিদ্যালয়',
        'Bangladesh Technical Education Board (BTEB)': 'বাংলাদেশ কারিগরি শিক্ষা বোর্ড (BTEB)',
        'National Skills Development Authority Bangladesh (NSDA)': 'জাতীয় দক্ষতা উন্নয়ন কর্তৃপক্ষ বাংলাদেশ (NSDA)',

        /* Message / Quote */
        'From the faculty': 'শিক্ষকমণ্ডলীর পক্ষ থেকে',
        '“A university should do more than award degrees. It should teach people how to think, how to build, and how to lead with integrity.”': '“একটি বিশ্ববিদ্যালয়ের কাজ কেবল ডিগ্রি প্রদান নয়; বরং মানুষকে ভাবতে, গড়তে এবং সততার সাথে নেতৃত্ব দিতে শেখানো।”',
        'Bangladesh Institute of Business & Technology.': 'বাংলাদেশ ইনস্টিটিউট অব বিজনেস অ্যান্ড টেকনোলজি।',
        'Read the BIBT story': 'বিআইবিটি-র গল্প পড়ুন',

        /* Stats */
        '7': '৭',
        'Chasara': 'চাষাঢ়া',
        '2027': '২০২৭',
        'Academic programs': 'একাডেমিক প্রোগ্রাম',
        'National University affiliated': 'জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত',
        'City campus in Narayanganj': 'নারায়ণগঞ্জ সিটি ক্যাম্পাস',
        'Spring intake now open': 'স্প্রিং সেশনে ভর্তি চলছে',

        /* Academic Programs Prospectus */
        'Academic Programs': 'একাডেমিক প্রোগ্রামসমূহ',
        'National University affiliated undergraduate, graduate, and diploma programs offered at BIBT.': 'বিআইবিটি-তে পরিচালিত জাতীয় বিশ্ববিদ্যালয়ের অধিভুক্ত স্নাতক, স্নাতকোত্তর ও ডিপ্লোমা প্রোগ্রামসমূহ।',
        'Admissions & eligibility': 'ভর্তি ও যোগ্যতা',
        'Undergraduate — Honours': 'স্নাতক — অনার্স',
        'Postgraduate — MBA': 'স্নাতকোত্তর — এমবিএ',
        'Postgraduate Diploma': 'পোস্টগ্র্যাজুয়েট ডিপ্লোমা',
        'Duration': 'মেয়াদ',
        'Credits': 'ক্রেডিট',
        'Total Tuition': 'মোট টিউশন ফি',
        'Professional BBA': 'প্রফেশনাল বিবিএ (BBA)',
        'Bachelor of Business Administration · School of Business': 'ব্যাচেলর অব বিজনেস অ্যাডমিনিস্ট্রেশন · স্কুল অব বিজনেস',
        'BSc in Textile – AMT': 'বিএসসি ইন টেক্সটাইল – এএমটি (AMT)',
        'Apparel Manufacture & Technology · School of Textile & Apparel': 'অ্যাপারেল ম্যানুফ্যাকচার অ্যান্ড টেকনোলজি · স্কুল অব টেক্সটাইল অ্যান্ড অ্যাপারেল',
        'BSc in CSE': 'বিএসসি ইন সিএসই (CSE)',
        'Computer Science & Engineering · School of Computer Science': 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং · স্কুল অব কম্পিউটার সায়েন্স',
        'BSc in Biochemistry': 'বিএসসি ইন বায়োকেমিস্ট্রি',
        'Biochemistry & Molecular Biology · School of Life Sciences': 'বায়োকেমিস্ট্রি অ্যান্ড মলিকুলার বায়োলজি · স্কুল অব লাইফ সায়েন্সেস',
        'MBA (Professional)': 'এমবিএ (প্রফেশনাল)',
        'Master of Business Administration · School of Business': 'মাস্টার অব বিজনেস অ্যাডমিনিস্ট্রেশন · স্কুল অব বিজনেস',
        'MBA in Apparel Merchandising': 'এমবিএ ইন অ্যাপারেল মার্চেন্ডাইজিং',
        'Global Sourcing & RMG Leadership · School of Business & Apparel': 'গ্লোবাল সোর্সিং ও আরএমজি লিডারশিপ · স্কুল অব বিজনেস অ্যান্ড অ্যাপারেল',
        'Diploma in Library & Information Science': 'ডিপ্লোমা ইন লাইব্রেরি অ্যান্ড ইনফরমেশন সায়েন্স',
        'Postgraduate Diploma (NU) · School of Information Studies': 'পোস্টগ্র্যাজুয়েট ডিপ্লোমা (জাতীয় বিশ্ববিদ্যালয়) · স্কুল অব ইনফরমেশন স্টাডিজ',
        '4 Years': '৪ বছর',
        '2 Years': '২ বছর',
        '1 Year': '১ বছর',
        '8 Semesters': '৮ সেমিস্টার',
        '4 Semesters': '৪ সেমিস্টার',
        '2 Semesters': '২ সেমিস্টার',
        '120 Credits': '১২০ ক্রেডিট',
        '148 Credits': '১৪৮ ক্রেডিট',
        '129 Credits': '১২৯ ক্রেডিট',
        '33 Credits': '৩৩ ক্রেডিট',
        '60 Credits': '৬০ ক্রেডিট',
        '42 Credits': '৪২ ক্রেডিট',
        'TBA': 'ঘোষণা সাপেক্ষে',
        '৳ 1,70,000': '৳ ১,৭০,০০০',
        '৳ 2,40,000': '৳ ২,৪০,০০০',
        '৳ 2,26,000': '৳ ২,২৬,০০০',
        '৳ 2,92,000': '৳ ২,৯২,০০০',
        '৳ 47,000': '৳ ৪৭,০০০',
        '৳ 1,10,000': '৳ ১,১০,০০০',
        '৳ 40,500': '৳ ৪০,৫০০',
        'Details': 'বিস্তারিত',

        /* Why BIBT */
        'An education that goes beyond the classroom.': 'শ্রেণিকক্ষের গণ্ডি পেরিয়ে বাস্তবমুখী শিক্ষা।',
        'A nationally recognised institution in Narayanganj, focused on one thing: turning motivated students into capable professionals.': 'নারায়ণগঞ্জে অবস্থিত জাতীয়ভাবে স্বীকৃত একটি শিক্ষাপ্রতিষ্ঠান, যার লক্ষ্য আগ্রহী শিক্ষার্থীদের দক্ষ পেশাজীবী হিসেবে গড়ে তোলা।',
        'Career-first curriculum': 'ক্যারিয়ার-কেন্দ্রিক পাঠ্যক্রম',
        'Every course is designed backwards from the job it prepares you for — not from a textbook.': 'প্রতিটি কোর্স কেবল পাঠ্যবই নয়, বরং আধুনিক কর্মক্ষেত্রের বাস্তব চাহিদা অনুযায়ী সাজানো।',
        'Faculty from industry': 'শিল্পখাতের অভিজ্ঞ শিক্ষক',
        'Learn from practitioners who have built businesses, run factories and led teams.': 'যারা সরাসরি ব্যবসা গড়েছেন, কারখানা পরিচালনা করেছেন এবং দলকে নেতৃত্ব দিয়েছেন—তাদের কাছ থেকে শিখুন।',
        'Support beyond graduation': 'স্নাতকের পরও নিরবচ্ছিন্ন সহায়তা',
        'Small cohorts, honest feedback and a network that continues well past your final class.': 'ছোট ব্যাচে নিবিড় তত্ত্বাবধান, গঠনমূলক দিকনির্দেশনা এবং স্নাতকের পরও শক্তিশালী অ্যালামনাই নেটওয়ার্ক।',

        /* Admissions */
        'A simple, transparent process — and an admissions team that answers when you call.': 'সহজ ও স্বচ্ছ ভর্তি প্রক্রিয়া—এবং যেকোনো প্রশ্নে আমাদের ভর্তি টিম সর্বদা আপনার পাশে।',
        'Complete the application form and choose your program.': 'আবেদন ফর্ম পূরণ করুন এবং আপনার পছন্দের প্রোগ্রাম নির্বাচন করুন।',
        'Submit your documents': 'প্রয়োজনীয় কাগজপত্র জমা দিন',
        'Academic transcripts, certificates and identification.': 'একাডেমিক ট্রান্সক্রিপ্ট, সনদপত্র এবং জাতীয় পরিচয়পত্র/জন্ম নিবন্ধন।',
        'Meet the admissions team': 'ভর্তি টিমের সাথে কথা বলুন',
        'Talk through your goals, funding options and next steps.': 'আপনার লক্ষ্য, টিউশন ফি সুবিধা এবং পরবর্তী ধাপ নিয়ে আলোচনা করুন।',
        'Now accepting applications': 'বর্তমানে আবেদন গ্রহণ চলছে',
        'Honours (4 Years)': 'অনার্স (৪ বছর)',
        'Postgraduate': 'স্নাতকোত্তর',
        'Diploma (1 Year)': 'ডিপ্লোমা (১ বছর)',
        'Affiliation': 'অধিভুক্তি',
        'BBA · Textile (AMT) · CSE · Biochemistry': 'বিবিএ · টেক্সটাইল (এএমটি) · সিএসই · বায়োকেমিস্ট্রি',
        'Professional MBA · Apparel Merchandising MBA': 'প্রফেশনাল এমবিএ · অ্যাপারেল মার্চেন্ডাইজিং এমবিএ',
        'Library & Information Science': 'লাইব্রেরি অ্যান্ড ইনফরমেশন সায়েন্স',
        'Inquire on WhatsApp': 'হোয়াটসঅ্যাপে যোগাযোগ করুন',

        /* Campus Life */
        'Right on Tolaram College Road in Chasara — easy to reach, easy to stay.': 'চাষাঢ়ার তোলারাম কলেজ রোডে অবস্থিত—যাতায়াতে সহজ ও নিরাপদ।',
        'Get directions on Google Maps': 'গুগল ম্যাপে অবস্থান দেখুন',
        'Graduation day': 'সমাবর্তন ও বিদায় অনুষ্ঠান',
        'Library & reference collection': 'লাইব্রেরি ও রেফারেন্স সংগ্রহশালা',
        'Lecture theatres': 'লেকচার থিয়েটার ও শ্রেণিকক্ষ',
        'Find us': 'আমাদের ঠিকানা',
        'Office hours': 'অফিস সময়',
        'Come and see': 'ক্যাম্পাস ঘুরে দেখুন',
        'Campus tours run every week. Bring your questions — and a friend.': 'প্রতি সপ্তাহেই ক্যাম্পাস পরিদর্শনের সুযোগ রয়েছে। আপনার প্রশ্ন নিয়ে সরাসরি চলে আসুন।',
        'Book a tour via WhatsApp': 'হোয়াটসঅ্যাপে ভিজিট বুক করুন',

        /* Campus Media */
        'Campus Media': 'ক্যাম্পাস মিডিয়া',
        'Photos from student events, ceremonies, workshops, and campus life at BIBT.': 'বিআইবিটি-র শিক্ষার্থীদের অনুষ্ঠান, সমাবর্তন, ওয়ার্কশপ ও ক্যাম্পাস জীবনের স্থিরচিত্র।',
        '46 photos': '৪৬টি ছবি',
        'Show all 46 photos': 'সব ৪৬টি ছবি দেখুন',
        'Show fewer photos': 'কম ছবি দেখুন',

        /* News */
        'News & announcements': 'সংবাদ ও নোটিশ',
        'From around the institute.': 'প্রতিষ্ঠানের সাম্প্রতিক খবর।',
        'View all news': 'সকল সংবাদ দেখুন',
        'Spring 2027 applications are now open': 'স্প্রিং ২০২৭ সেশনে ভর্তি আবেদন শুরু হয়েছে',
        'Applications for all four programs are open. Early applicants are invited to book a campus tour.': 'সকল প্রোগ্রামে ভর্তি আবেদন গ্রহণ করা হচ্ছে। আগ্রহী শিক্ষার্থীদের ক্যাম্পাস পরিদর্শনের জন্য আমন্ত্রণ জানানো হচ্ছে।',
        'Digital skills workshop series returns this winter': 'শীতকালীন ডিজিটাল দক্ষতা ওয়ার্কশপ সিরিজ শুরু',
        'Short courses in freelancing, digital marketing and workplace safety open for registration.': 'ফ্রিল্যান্সিং, ডিজিটাল মার্কেটিং এবং কর্মক্ষেত্র নিরাপত্তা বিষয়ক শর্ট কোর্সে নিবন্ধন চলছে।',
        'Industry seminar: the future of apparel merchandising': 'ইন্ডাস্ট্রি সেমিনার: অ্যাপারেল মার্চেন্ডাইজিংয়ের ভবিষ্যৎ',
        "Practitioners from Narayanganj's garment sector joined students for a day of case work and conversation.": 'নারায়ণগঞ্জের গার্মেন্টস খাতের বিশেষজ্ঞরা শিক্ষার্থীদের সাথে দিনব্যাপী কেস স্টাডি ও আলোচনায় অংশ নেন।',
        'Read more': 'আরও পড়ুন',

        /* CTA & About */
        'Begin here': 'এখান থেকেই শুরু',
        'Admissions for Spring 2027 are open. Take the first step — the rest, we will build together.': 'স্প্রিং ২০২৭ সেশনে ভর্তি চলছে। প্রথম পদক্ষেপটি নিন—বাকি পথ আমরা একসাথে গড়ব।',
        'The institute': 'প্রতিষ্ঠান পরিচিতি',
        'Bangladesh Institute of Business & Technology is a nationally recognised institution affiliated with National University, offering university-level education in the heart of Narayanganj.': 'বাংলাদেশ ইনস্টিটিউট অব বিজনেস অ্যান্ড টেকনোলজি (বিআইবিটি) জাতীয় বিশ্ববিদ্যালয়ের অধিভুক্ত একটি স্বীকৃত শিক্ষাপ্রতিষ্ঠান, যা নারায়ণগঞ্জের প্রাণকেন্দ্রে মানসম্মত উচ্চশিক্ষা প্রদান করে আসছে।',
        'Our programs combine academic rigour with the practical judgement employers look for — taught in small cohorts by faculty with real industry experience.': 'আমাদের প্রোগ্রামসমূহে একাডেমিক মানদণ্ডের পাশাপাশি কর্মক্ষেত্রের বাস্তব দক্ষতার সমন্বয় ঘটানো হয়—যেখানে বাস্তব শিল্প-অভিজ্ঞতাসম্পন্ন শিক্ষকরা ছোট ব্যাচে পাঠদান করেন।',
        'Contact the institute': 'প্রতিষ্ঠানের সাথে যোগাযোগ করুন',

        /* Contact Hub */
        'Contact & Admissions Desk': 'যোগাযোগ ও ভর্তি ডেস্ক',
        'Connect with BIBT directly.': 'সরাসরি বিআইবিটি-র সাথে যুক্ত হোন।',
        'Reach our admissions counsellors by phone, message us instantly on WhatsApp, follow campus updates on Facebook, or visit us in Chasara, Narayanganj.': 'ফোনে আমাদের ভর্তি পরামর্শকদের সাথে কথা বলুন, হোয়াটসঅ্যাপে বার্তা পাঠান, ফেসবুকে আপডেট দেখুন অথবা চাষাঢ়া, নারায়ণগঞ্জে সরাসরি ক্যাম্পাসে আসুন।',
        'Open campus in Google Maps': 'গুগল ম্যাপে ক্যাম্পাস দেখুন',
        'Instant Messaging': 'তাৎক্ষণিক বার্তা',
        'WhatsApp': 'হোয়াটসঅ্যাপ',
        'Chat directly with our admissions team for fee details, eligibility, and campus visits.': 'টিউশন ফি, ভর্তির যোগ্যতা এবং ক্যাম্পাস ভিজিট সম্পর্কে জানতে সরাসরি হোয়াটসঅ্যাপে চ্যাট করুন।',
        'Message on WhatsApp': 'হোয়াটসঅ্যাপে মেসেজ করুন',
        'Admissions Hotline': 'ভর্তি হটলাইন',
        'Phone': 'ফোন',
        'Speak directly with our admissions office Sunday – Thursday, 8:00 AM – 8:00 PM.': 'রবিবার – বৃহস্পতিবার, সকাল ৮:০০টা – রাত ৮:০০টা পর্যন্ত সরাসরি ভর্তি অফিসে কথা বলুন।',
        'Official Community': 'অফিসিয়াল কমিউনিটি',
        'Follow official admission notices, seminar highlights, and student life updates.': 'অফিসিয়াল ভর্তি বিজ্ঞপ্তি, সেমিনার ও ক্যাম্পাস জীবনের নিয়মিত আপডেট পেতে ফলো করুন।',
        'Visit Facebook Page': 'ফেসবুক পেজ দেখুন',
        'City Campus': 'সিটি ক্যাম্পাস',
        'Location': 'অবস্থান',
        '2/4 Allama Iqbal Road (Tolaram College Road), Chasara, Narayanganj 1400.': '২/৪ আল্লামা ইকবাল রোড (তোলারাম কলেজ রোড), চাষাঢ়া, নারায়ণগঞ্জ ১৪০০।',
        'View on Google Maps': 'গুগল ম্যাপে দেখুন',

        /* Footer & Search */
        'Bangladesh Institute of Business & Technology. A National University affiliated institution in Narayanganj.': 'বাংলাদেশ ইনস্টিটিউট অব বিজনেস অ্যান্ড টেকনোলজি। নারায়ণগঞ্জে অবস্থিত জাতীয় বিশ্ববিদ্যালয়ের অধিভুক্ত শিক্ষাপ্রতিষ্ঠান।',
        'Honours Programs': 'অনার্স প্রোগ্রামসমূহ',
        'Postgraduate & Diploma': 'স্নাতকোত্তর ও ডিপ্লোমা',
        'BSc in Biochemistry & MB': 'বিএসসি ইন বায়োকেমিস্ট্রি ও এমবি',
        'Diploma in Library & Info Science': 'ডিপ্লোমা ইন লাইব্রেরি অ্যান্ড ইনফো সায়েন্স',
        'Close': 'বন্ধ করুন',
        'Popular searches': 'জনপ্রিয় অনুসন্ধান',

        /* Program Detail Page Chrome */
        'View all 7 programs': 'সকল ৭টি প্রোগ্রাম দেখুন',
        'Overview': 'সারসংক্ষেপ',
        'Program Overview': 'প্রোগ্রাম পরিচিতি',
        'Curriculum': 'পাঠ্যক্রম',
        'Fee Structure': 'ফি কাঠামো',
        'Career Pathways': 'ক্যারিয়ার সম্ভাবনা',
        'Photo Gallery': 'ফটো গ্যালারি',
        'Other Programs': 'অন্যান্য প্রোগ্রামসমূহ',
        'Apply for this Program': 'এই প্রোগ্রামে আবেদন করুন'
    };

    const HTML_SELECTOR_MAP_BN = [
        ['[data-chapter-copy="0"] .hero-kicker', '<span class="gold-rule"></span> স্প্রিং ২০২৭ সেশন'],
        ['[data-chapter-copy="0"] .hero-title', 'ভর্তি আবেদন<br><em>চলছে।</em>'],
        ['[data-chapter-copy="1"] .hero-kicker', '<span class="gold-rule"></span> নারায়ণগঞ্জ · বাংলাদেশ'],
        ['[data-chapter-copy="1"] .hero-title', 'শিল্পখাতই আমাদের<br><em>শ্রেণিকক্ষ।</em>'],
        ['[data-chapter-copy="2"] .hero-kicker', '<span class="gold-rule"></span> বিআইবিটি শিক্ষা'],
        ['[data-chapter-copy="2"] .hero-title', 'ভবিষ্যতের জন্য<br><em>প্রস্তুত শিক্ষা।</em>'],
        ['[data-chapter-copy="3"] .hero-kicker', '<span class="gold-rule"></span> ফলিত বিজ্ঞান ও ল্যাব'],
        ['[data-chapter-copy="3"] .hero-title', 'হাতে-কলমে<br><em>দক্ষতা অর্জন।</em>'],
        ['[data-chapter-copy="4"] .hero-kicker', '<span class="gold-rule"></span> ঐতিহ্য ও উৎকর্ষতা'],
        ['[data-chapter-copy="4"] .hero-title', 'গৌরবময় নেতৃত্ব,<br><em>মেধায় সম্মানিত।</em>'],
        ['.program-filter-btn[data-filter="all"]', 'সকল প্রোগ্রাম <span>(৭)</span>'],
        ['.program-filter-btn[data-filter="honours"]', 'অনার্স <span>(৪)</span>'],
        ['.program-filter-btn[data-filter="postgraduate"]', 'স্নাতকোত্তর · এমবিএ <span>(২)</span>'],
        ['.program-filter-btn[data-filter="diploma"]', 'ডিপ্লোমা <span>(১)</span>'],
        ['.program-fee-note', '<strong>বিশেষ দ্রষ্টব্য:</strong> জাতীয় বিশ্ববিদ্যালয়ের রেজিস্ট্রেশন ফি এবং পরীক্ষার ফর্ম পূরণ ফি উপরের টিউশন ফির অন্তর্ভুক্ত নয়।'],
        ['.admissions-copy .section-title', 'বিআইবিটি-তে ভর্তির<br>তিনটি ধাপ।'],
        ['.campus .section-title', 'ভাবনার পরিসর নিয়ে<br>শহরের প্রাণকেন্দ্রে ক্যাম্পাস।'],
        ['.campus-street', '২/৪ আল্লামা ইকবাল রোড<br>(তোলারাম কলেজ রোড)<br>চাষাঢ়া, নারায়ণগঞ্জ ১৪০০'],
        ['.campus-hours p:last-child', 'রবিবার – বৃহস্পতিবার<br>সকাল ৮:০০ – রাত ৮:০০'],
        ['.cta-title', 'আপনার নতুন অধ্যায়<br><em>শুরু হোক বিআইবিটি-তে।</em>'],
        ['.about-brand .section-title', 'ব্যবসা। প্রযুক্তি।<br>নেতৃত্ব।'],
        ['.message-author', 'ব্যবসা ও প্রযুক্তি অনুষদ<span>বাংলাদেশ ইনস্টিটিউট অব বিজনেস অ্যান্ড টেকনোলজি</span>'],
        ['.dates-note', 'ফোনে কথা বলতে চান? <a href="tel:+8801611110166">০১৬১১-১১০১৬৬</a> · <a href="tel:+8801611047998">০১৬১১-০৪৭৯৯৮</a>']
    ];

    function normalizeKey(str) {
        return str.replace(/\s+/g, ' ').trim();
    }

    function applyTextNodeTranslation(root, lang) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode: function (node) {
                const parent = node.parentElement;
                if (!parent) return NodeFilter.FILTER_REJECT;
                const tag = parent.tagName;
                if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
                if (parent.closest('.lang-switch')) return NodeFilter.FILTER_REJECT;
                if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                return NodeFilter.FILTER_ACCEPT;
            }
        });

        const nodes = [];
        let cur;
        while ((cur = walker.nextNode())) nodes.push(cur);

        nodes.forEach(function (node) {
            if (node._enOriginal === undefined) {
                node._enOriginal = node.nodeValue;
            }

            if (lang === 'en') {
                if (node.nodeValue !== node._enOriginal) {
                    node.nodeValue = node._enOriginal;
                }
                return;
            }

            const raw = node._enOriginal;
            const key = normalizeKey(raw);
            if (Object.prototype.hasOwnProperty.call(TEXT_MAP_BN, key)) {
                const leading = raw.match(/^\s*/)[0];
                const trailing = raw.match(/\s*$/)[0];
                node.nodeValue = leading + TEXT_MAP_BN[key] + trailing;
            }
        });
    }

    function applyHtmlBlocks(lang) {
        HTML_SELECTOR_MAP_BN.forEach(function (pair) {
            const el = document.querySelector(pair[0]);
            if (!el) return;
            if (el.dataset.enHtml === undefined) {
                el.dataset.enHtml = el.innerHTML;
            }
            el.innerHTML = lang === 'bn' ? pair[1] : el.dataset.enHtml;
        });
    }

    function applyPlaceholdersAndDynamic(lang) {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            if (searchInput.dataset.enPlaceholder === undefined) {
                searchInput.dataset.enPlaceholder = searchInput.getAttribute('placeholder') || '';
            }
            searchInput.setAttribute(
                'placeholder',
                lang === 'bn' ? 'প্রোগ্রাম, ভর্তি, ক্যাম্পাস খুঁজুন…' : searchInput.dataset.enPlaceholder
            );
        }

        const mediaGrid = document.getElementById('mediaGrid');
        const mediaToggleBtn = document.getElementById('mediaToggleBtn');
        if (mediaGrid && mediaToggleBtn) {
            const expanded = mediaGrid.dataset.expanded === 'true';
            mediaToggleBtn.textContent = lang === 'bn'
                ? (expanded ? 'কম ছবি দেখুন' : 'সব ৪৬টি ছবি দেখুন')
                : (expanded ? 'Show fewer photos' : 'Show all 46 photos');
        }
    }

    function setLanguage(lang) {
        const nextLang = lang === 'bn' ? 'bn' : 'en';
        window.BIBT_LANG = nextLang;

        try {
            localStorage.setItem(STORAGE_KEY, nextLang);
        } catch (e) { /* ignore storage restrictions */ }

        document.documentElement.lang = nextLang;
        document.body.classList.toggle('lang-bn', nextLang === 'bn');

        /* Apply HTML block replacements first on EN restore, or after text nodes on BN */
        if (nextLang === 'en') {
            applyHtmlBlocks('en');
            applyTextNodeTranslation(document.body, 'en');
        } else {
            applyTextNodeTranslation(document.body, 'bn');
            applyHtmlBlocks('bn');
        }
        applyPlaceholdersAndDynamic(nextLang);

        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            const active = btn.dataset.lang === nextLang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    }

    window.setBibtLanguage = setLanguage;

    function initLanguageSwitcher() {
        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                setLanguage(btn.dataset.lang);
            });
        });

        let saved = 'en';
        try {
            saved = localStorage.getItem(STORAGE_KEY) || 'en';
        } catch (e) { /* ignore */ }

        if (saved === 'bn') {
            setLanguage('bn');
        } else {
            window.BIBT_LANG = 'en';
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
    } else {
        initLanguageSwitcher();
    }
})();

