import { portfolioData } from './Portfolio';
import { chatbotData } from './Chatbot';

// Use data from Portfolio.ts and Chatbot.ts
const { profile, education } = portfolioData;

export const translations = {
  en: {
    nav: {
      profile: "Profile",
      education: "Education",
      professionalDev: "Professional Development",
      experience: "Experience",
      certificates: "Certificates",
      skills: "Skills",
      family: "Family",
      contact: "Contact",
      blog: "Blog",
      research: "Research",
    },
    profile: {
      name: profile.name,
      title: profile.title,
      description: profile.fullDescription,
      downloadResume: "Download Resume",
      viewCertifications: "Certifications",
      viewResearch: "Research",
      viewBlog: "Blog",
    },
    education: {
      title: "Education",
      hsc: {
        title: education.hsc.degree,
        session: `Session: ${education.hsc.session}`,
        institute: education.hsc.institute,
        gpa: `GPA: ${education.hsc.gpa}`,
        group: `Group: ${education.hsc.group}`,
        major: `Major: ${education.hsc.major}`,
      },
      ssc: {
        title: education.ssc.degree,
        session: `Session: ${education.ssc.session}`,
        institute: education.ssc.institute,
        gpa: `GPA: ${education.ssc.gpa}`,
        group: `Group: ${education.ssc.group}`,
        major: `Major: ${education.ssc.major}`,
      },
    },
    professionalDev: {
      title: "Professional Development",
      courses: "Courses",
      olympiads: "Olympiads",
      graph: "Development Graph",
    },
    experience: {
      title: "Experience",
    },
    certificates: {
      title: "Certificates",
      verify: "Verify",
    },
    skills: {
      title: "Skills",
      language: "Language Skills",
      professional: "Professional Skills",
      communication: "Communication Skills",
      additional: "Additional Skills",
    },
    family: {
      title: "Family & Personal Info",
      familyInfo: "Family Information",
      personalInfo: "Personal Information",
    },
    contact: {
      title: "Contact Me",
      name: "Your Name",
      subject: "Subject",
      message: "Message",
      send: "Send Message",
      socialLinks: "Social Links",
    },
    footer: {
      subscribe: "Subscribe to Newsletter",
      emailPlaceholder: "Enter your email",
      subscribeBtn: "Subscribe",
      copyright: `© ${new Date().getFullYear()} ${profile.name}. All rights reserved.`,
    },
    blog: {
      title: "Blog",
      subtitle: "Web Development Projects & Insights",
      filter: "Filter by Category",
      all: "All",
    },
    research: {
      title: "Research",
      subtitle: "Academic Research Papers",
    },
    chatbot: {
      title: "Chat with Zisan's Assistant",
      placeholder: "Ask me anything about Zisan...",
      greeting: chatbotData.greeting.en,
    },
    security: {
      copyProhibited: "Copying is prohibited",
    },
  },
  bn: {
    nav: {
      profile: "প্রোফাইল",
      education: "শিক্ষা",
      professionalDev: "পেশাগত উন্নয়ন",
      experience: "অভিজ্ঞতা",
      certificates: "সনদপত্র",
      skills: "দক্ষতা",
      family: "পরিবার",
      contact: "যোগাযোগ",
      blog: "ব্লগ",
      research: "গবেষণা",
    },
    profile: {
      name: profile.nameBn,
      title: profile.titleBn,
      description: profile.fullDescriptionBn,
      downloadResume: "জীবনবৃত্তান্ত ডাউনলোড",
      viewCertifications: "সনদপত্র",
      viewResearch: "গবেষণা",
      viewBlog: "ব্লগ",
    },
    education: {
      title: "শিক্ষা",
      hsc: {
        title: education.hsc.degreeBn,
        session: `সেশন: ${education.hsc.session.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[parseInt(d)])}`,
        institute: education.hsc.instituteBn,
        gpa: `জিপিএ: ${education.hsc.gpa.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[parseInt(d)])}`,
        group: `বিভাগ: ${education.hsc.groupBn}`,
        major: `মেজর: ${education.hsc.majorBn}`,
      },
      ssc: {
        title: education.ssc.degreeBn,
        session: `সেশন: ${education.ssc.session.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[parseInt(d)])}`,
        institute: education.ssc.instituteBn,
        gpa: `জিপিএ: ${education.ssc.gpa.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[parseInt(d)])}`,
        group: `বিভাগ: ${education.ssc.groupBn}`,
        major: `মেজর: ${education.ssc.majorBn}`,
      },
    },
    professionalDev: {
      title: "পেশাগত উন্নয়ন",
      courses: "কোর্স",
      olympiads: "অলিম্পিয়াড",
      graph: "উন্নয়ন গ্রাফ",
    },
    experience: {
      title: "অভিজ্ঞতা",
    },
    certificates: {
      title: "সনদপত্র",
      verify: "যাচাই করুন",
    },
    skills: {
      title: "দক্ষতা",
      language: "ভাষা দক্ষতা",
      professional: "পেশাগত দক্ষতা",
      communication: "যোগাযোগ দক্ষতা",
      additional: "অতিরিক্ত দক্ষতা",
    },
    family: {
      title: "পরিবার ও ব্যক্তিগত তথ্য",
      familyInfo: "পারিবারিক তথ্য",
      personalInfo: "ব্যক্তিগত তথ্য",
    },
    contact: {
      title: "যোগাযোগ করুন",
      name: "আপনার নাম",
      subject: "বিষয়",
      message: "বার্তা",
      send: "বার্তা পাঠান",
      socialLinks: "সামাজিক লিঙ্ক",
    },
    footer: {
      subscribe: "নিউজলেটার সাবস্ক্রাইব করুন",
      emailPlaceholder: "আপনার ইমেইল লিখুন",
      subscribeBtn: "সাবস্ক্রাইব",
      copyright: `© ${new Date().getFullYear().toString().replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[parseInt(d)])} ${profile.nameBn}। সর্বস্বত্ব সংরক্ষিত।`,
    },
    blog: {
      title: "ব্লগ",
      subtitle: "ওয়েব ডেভেলপমেন্ট প্রকল্প ও অন্তর্দৃষ্টি",
      filter: "বিভাগ অনুসারে ফিল্টার করুন",
      all: "সব",
    },
    research: {
      title: "গবেষণা",
      subtitle: "একাডেমিক গবেষণাপত্র",
    },
    chatbot: {
      title: "জিসানের সহকারীর সাথে চ্যাট করুন",
      placeholder: "জিসান সম্পর্কে কিছু জিজ্ঞাসা করুন...",
      greeting: chatbotData.greeting.bn,
    },
    security: {
      copyProhibited: "কপি করা নিষিদ্ধ",
    },
  },
};
