import { portfolioData } from '../data/portfolioData';

/**
 * Dragon AI Service
 * Supports secure server-side LLM API calls via VITE_DRAGON_AI_API_URL
 * without ever exposing API keys in the frontend.
 * Falls back cleanly to a deterministic, factual Portfolio Knowledge Base engine
 * when no backend API is configured.
 */

const ALLOWED_INPUT_MAX_LENGTH = 400;

export const SUGGESTED_QUESTIONS = [
  "Who is Mohan?",
  "What projects has he built?",
  "What technologies does he know?",
  "What internships has he completed?",
  "How can I contact him?",
  "Does he know Java?",
  "What is StudyAI?",
];

function sanitizeQuery(input) {
  if (typeof input !== 'string') return '';
  return input.trim().slice(0, ALLOWED_INPUT_MAX_LENGTH);
}

function buildLocalFaqResponse(rawQuery) {
  const q = rawQuery.toLowerCase();
  const { developer, education, skills, experience, projects, activities, certifications } = portfolioData;

  if (/\b(hi|hello|hey|greetings|who are you)\b/.test(q)) {
    return (
      `Greetings. I am DRAGON AI, the digital assistant representing ${developer.displayName}. ` +
      `Ask me about his projects, technical skills, internships, education, achievements, or contact channels.`
    );
  }

  if (/\b(who is mohan|about|introduce|profile|bio|student)\b/.test(q)) {
    return (
      `${developer.displayName} is a B.Tech Computer Science & Engineering student at ${education[0].institution} ` +
      `(${education[0].duration}, ${education[0].details}). He is a Software Developer, Full Stack Developer, and AI & Machine Learning enthusiast ` +
      `focused on building intelligent applications and modern web experiences.`
    );
  }

  if (/\b(studyai|study ai)\b/.test(q)) {
    const studyAi = projects.find((p) => p.id === 'studyai');
    return `${studyAi.title} (${studyAi.subtitle}): ${studyAi.description} Built with: ${studyAi.tags.join(', ')}.`;
  }

  if (/\b(newstech|news tech)\b/.test(q)) {
    const newsTech = projects.find((p) => p.id === 'newstech');
    return `${newsTech.title}: ${newsTech.description} Tech stack: ${newsTech.tags.join(', ')}. GitHub: ${newsTech.github}`;
  }

  if (/\b(travelease|travel ease)\b/.test(q)) {
    const travel = projects.find((p) => p.id === 'travelease');
    return `${travel.title} (${travel.subtitle}): ${travel.description}`;
  }

  if (/\b(chatbot|campus)\b/.test(q)) {
    const bot = projects.find((p) => p.id === 'student-chatbot');
    return `${bot.title} (${bot.subtitle}): ${bot.description}`;
  }

  if (/\b(project|projects|built|portfolio|lab|archive)\b/.test(q)) {
    const list = projects.map((p) => `• ${p.title} — ${p.subtitle}`).join('\n');
    return `Here are Mohan's featured projects:\n${list}\n\nExplore them in the Project Archive section or ask me about a specific project like StudyAI or NewsTech.`;
  }

  if (/\b(java)\b/.test(q) && !/\bjavascript\b/.test(q)) {
    return (
      `Yes — Java is one of Mohan's core programming languages, alongside Python, C, and JavaScript. ` +
      `He also holds a Programming in Java certification and applies it in software development and problem solving.`
    );
  }

  if (/\b(python|c\b|javascript|react|node|express|mongodb|sql|firebase|aws|ml|ai|skill|tech|technolog|stack)\b/.test(q)) {
    return (
      `Mohan's Technology Matrix includes:\n` +
      `• Programming: ${skills.programming.items.map((i) => i.name).join(', ')}\n` +
      `• Web Development: ${skills.web.items.map((i) => i.name).join(', ')}\n` +
      `• Database: ${skills.database.items.map((i) => i.name).join(', ')}\n` +
      `• AI & ML: ${skills.ai.items.map((i) => i.name).join(', ')}\n` +
      `• Tools: ${skills.tools.items.map((i) => i.name).join(', ')}`
    );
  }

  if (/\b(intern|internship|experience|work|mission|smartbridge|eduskills|aicte|aws academy)\b/.test(q)) {
    const expList = experience
      .map((e) => `• ${e.role} at ${e.company} (${e.duration}): ${e.responsibilities[0]}`)
      .join('\n');
    return `Mohan has completed the following internships:\n${expList}`;
  }

  if (/\b(education|college|university|cgpa|gpa|degree|school|vishnu|sasi)\b/.test(q)) {
    return education
      .map((ed) => `• ${ed.degree} — ${ed.institution}, ${ed.location} (${ed.duration}) | ${ed.details}`)
      .join('\n');
  }

  if (/\b(achieve|achievement|cert|certification|hackathon|sih|gdg|iste|ambassador|award)\b/.test(q)) {
    return (
      `Mohan holds ${certifications.length} certifications (including Salesforce Certified Agentforce Specialist, AWS Academy Graduate – AI/ML, ` +
      `Google Vertex AI Prompt Design, and MongoDB Developer's Toolkit) and has participated in ${activities.length} major initiatives ` +
      `including GDG Hackathon (Top 10 among 70 teams), SIH 2024, Docathon 2024, and mentoring 40+ teams as an ISTE Member.`
    );
  }

  if (/\b(contact|email|phone|reach|linkedin|github|leetcode|hire|connect)\b/.test(q)) {
    return (
      `You can connect with Mohan via:\n` +
      `• Email: ${developer.email}\n` +
      `• Phone: ${developer.phone}\n` +
      `• GitHub: ${developer.github}\n` +
      `• LinkedIn: ${developer.linkedin}\n` +
      `• LeetCode: ${developer.leetcode}`
    );
  }

  return (
    `I can answer questions about Mohan Venkat's projects (NewsTech, StudyAI, TravelEase, Student Chatbot), ` +
    `skills (Java, Python, MERN, AI/ML), internships (SmartBridge MERN, EduSkills AWS AI-ML), education, certifications, or contact details. ` +
    `Try clicking one of the suggested queries below!`
  );
}

export async function queryDragonAI(rawQuery) {
  const query = sanitizeQuery(rawQuery);
  if (!query) {
    return {
      reply: "Please enter a question about Mohan Venkat's portfolio.",
      mode: "local",
    };
  }

  const backendUrl = import.meta.env.VITE_DRAGON_AI_API_URL;

  if (backendUrl && typeof backendUrl === 'string' && backendUrl.startsWith('http')) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);

      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          context: {
            developer: portfolioData.developer.displayName,
            skills: Object.values(portfolioData.skills).flatMap((s) => s.items.map((i) => i.name)),
            projects: portfolioData.projects.map((p) => ({ title: p.title, subtitle: p.subtitle, tags: p.tags })),
            experience: portfolioData.experience.map((e) => ({ role: e.role, company: e.company, duration: e.duration })),
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        if (data && typeof data.reply === 'string' && data.reply.trim()) {
          return { reply: data.reply.trim(), mode: "api" };
        }
      }
    } catch {
      // Fallback cleanly to local FAQ engine if backend is unreachable
    }
  }

  return {
    reply: buildLocalFaqResponse(query),
    mode: "local",
  };
}
