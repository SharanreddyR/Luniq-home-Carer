import usersData from '@/mock-data/users.json';
import knowledgeBase from '@/mock-data/ai-health-knowledge.json';
import type { AIAssistantConfig, HealthPromptCategory, PromptCategory } from '@/types/aiAssistant';

const USER_NAME = usersData.firstName;

interface KnowledgeEntry {
  id: string;
  category: PromptCategory;
  keywords: string[];
  priority: number;
  response: string;
}

interface ConversationTurn {
  role: 'user' | 'assistant';
  content: string;
}

const KB = knowledgeBase as KnowledgeEntry[];

const EMERGENCY_PATTERNS = [
  /chest pain|heart attack|can'?t breathe|difficulty breathing|severe bleeding|unconscious|stroke|suicide|emergency/i,
];

const PRECAUTION_KEYWORDS = [
  'precaution', 'precautions', 'prevent', 'prevention', 'safety', 'stay safe',
  'health precaution', 'what should i avoid', 'how to protect', 'wellness plan',
];

const MEDICINE_KEYWORDS = [
  'medicine', 'medication', 'meds', 'drug', 'pill', 'tablet', 'dose', 'dosage',
  'prescription', 'metformin', 'lisinopril', 'atorvastatin', 'telma', 'side effect',
  'interact', 'take together', 'when to take', 'missed dose', 'telmisartan',
];

const HEALTH_TIP_KEYWORDS = [
  'health tip', 'wellness', 'exercise', 'workout', 'diet', 'nutrition', 'sleep better',
  'hydration', 'healthy habit', 'lifestyle', 'heart health', 'lose weight',
  'improve my health', 'daily routine', 'stay healthy', 'simple things',
];

const REPORT_KEYWORDS = [
  'report', 'lab', 'cbc', 'blood count', 'blood test', 'test result', 'results mean',
  'hba1c', 'hb a1c', 'lipid', 'cholesterol report', 'scan', 'x-ray', 'xray', 'mri',
  'explain my', 'uploaded report', 'lab report', 'thyroid',
];

const GREETING_PATTERNS = [
  /^(hi|hello|hey|hii|helo|hola|namaste|yo|sup)[\s!.?,]*$/i,
  /^(hi|hello|hey)\s+(there|luniq|ai|assistant|sharan)[\s!.?,]*$/i,
  /^good\s*(morning|afternoon|evening|night)[\s!.?,]*$/i,
];

const THANKS_PATTERNS = [
  /^(thanks|thank you|thx|ty|appreciate it|much appreciated|ok thanks)[\s!.?,]*$/i,
];

const GOODBYE_PATTERNS = [
  /^(bye|goodbye|good bye|see you|see ya|take care|gtg)[\s!.?,]*$/i,
];

const HOW_ARE_YOU_PATTERNS = [
  /^how are you[\s!.?,]*$/i,
  /^how'?s it going[\s!.?,]*$/i,
  /^what'?s up[\s!.?,]*$/i,
];

const HELP_PATTERNS = [
  /^(help|help me)[\s!.?,]*$/i,
  /what can you (do|help)/i,
  /how (do you work|can you help)/i,
  /what are you/i,
];

const FOLLOW_UP_PATTERNS = [
  /^(yes|yeah|yep|sure|ok|okay|please|tell me more|go on|continue|and then|what else|more details)[\s!.?,]*$/i,
];

const SYMPTOM_KEYWORDS = [
  'symptom', 'fever', 'temperature', 'headache', 'dizzy', 'dizziness', 'lightheaded',
  'nausea', 'vomit', 'cough', 'coughing', 'pain', 'ache', 'hurts', 'hurt', 'sore',
  'swelling', 'rash', 'breathless', 'breathing', 'chills', 'fatigue', 'weakness',
  'sick', 'unwell', 'not feeling well', 'feel ill', 'feel sick', 'feel dizzy',
];

const APPOINTMENT_KEYWORDS = [
  'appointment', 'book nurse', 'schedule', 'nurse visit', 'doctor visit', 'home visit',
  'caregiver', 'when is my',
];

function normalize(message: string): string {
  return message.trim().toLowerCase().replace(/\s+/g, ' ');
}

function matchesAny(text: string, patterns: RegExp[]): boolean {
  return patterns.some((pattern) => pattern.test(text));
}

function containsKeyword(text: string, keywords: string[]): boolean {
  return keywords.some((kw) => text.includes(kw));
}

function personalize(text: string): string {
  return text.replace(/\{userName\}/g, USER_NAME);
}

function keywordMatches(text: string, keyword: string): boolean {
  const normalized = keyword.toLowerCase();
  if (normalized.includes(' ')) return text.includes(normalized);
  if (normalized.length <= 3) {
    return new RegExp(`\\b${normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(
      text,
    );
  }
  return text.includes(normalized);
}

function scoreKnowledgeEntry(text: string, entry: KnowledgeEntry): number {
  if (entry.response === 'greeting') {
    return matchesAny(text, GREETING_PATTERNS) ? entry.priority + 5 : 0;
  }

  let score = 0;
  for (const keyword of entry.keywords) {
    if (keywordMatches(text, keyword)) {
      score += keyword.split(' ').length > 1 ? 3 : 1;
    }
  }
  return score > 0 ? score + entry.priority : 0;
}

function findBestKnowledgeMatch(text: string): KnowledgeEntry | null {
  let best: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KB) {
    const score = scoreKnowledgeEntry(text, entry);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return bestScore >= 6 ? best : null;
}

export function detectIntent(message: string): PromptCategory {
  const text = normalize(message);

  if (!text) return 'general';
  if (matchesAny(text, EMERGENCY_PATTERNS)) return 'emergency';
  if (matchesAny(text, GREETING_PATTERNS)) return 'greeting';
  if (matchesAny(text, THANKS_PATTERNS)) return 'thanks';
  if (matchesAny(text, GOODBYE_PATTERNS)) return 'goodbye';
  if (matchesAny(text, HOW_ARE_YOU_PATTERNS)) return 'how-are-you';
  if (matchesAny(text, HELP_PATTERNS)) return 'help';
  if (containsKeyword(text, PRECAUTION_KEYWORDS)) return 'precaution';
  if (containsKeyword(text, REPORT_KEYWORDS)) return 'report';
  if (containsKeyword(text, MEDICINE_KEYWORDS)) return 'medicine';
  if (containsKeyword(text, SYMPTOM_KEYWORDS)) return 'symptom';
  if (containsKeyword(text, APPOINTMENT_KEYWORDS)) return 'appointment';
  if (containsKeyword(text, HEALTH_TIP_KEYWORDS)) return 'health-tip';

  return 'general';
}

function buildGreetingResponse(): string {
  const hour = new Date().getHours();
  const timeGreeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return `${timeGreeting}, ${USER_NAME}! 👋 I'm **Luniq AI**, your personal health assistant.\n\nI can help with:\n• **Health precautions** — diabetes, BP, heart, monsoon safety\n• **Symptom guidance** — fever, headache, cough, pain\n• **Medications** — timing, side effects, safety\n• **Lab reports** — explain your test results\n\nWhat would you like help with today?`;
}

function buildHowAreYouResponse(): string {
  return `I'm doing well, thank you for asking! I'm here and ready to help you, ${USER_NAME}.\n\nHow are **you** feeling today? Share any symptoms or ask about **health precautions** — I'll give clear, practical guidance.`;
}

function buildThanksResponse(): string {
  return `You're welcome, ${USER_NAME}! 😊\n\nRemember — I'm here for health precautions, symptoms, medicines, and report explanations anytime.\n\nFor urgent issues, use **Emergency** in the app or call **112**.`;
}

function buildGoodbyeResponse(): string {
  return `Take care, ${USER_NAME}! Wishing you good health. 🌿\n\nStay consistent with your precautions and medications. Come back anytime!`;
}

function buildHelpResponse(config: AIAssistantConfig): string {
  const capabilities = config.suggestedPrompts
    .map((p) => `• **${p.label}**`)
    .join('\n');

  return `I'm **${config.assistantName}** — your validated health assistant on Luniq HomeCare.\n\n**I can help with:**\n${capabilities}\n\n**Health precaution topics:**\n• Diabetes & blood sugar safety\n• Blood pressure & heart care\n• Monsoon & infection prevention\n• Diet, exercise & sleep\n• Medication safety\n\nUpload a lab report with the **attach** button for personalised explanation.\n\n⚠️ General health information only — always consult your doctor for medical decisions.`;
}

function buildGeneralResponse(message: string): string {
  const text = normalize(message);
  const kbMatch = findBestKnowledgeMatch(text);

  if (kbMatch && kbMatch.response !== 'greeting') {
    return personalize(kbMatch.response);
  }

  if (text.length < 4) {
    return `I didn't quite catch that, ${USER_NAME}. Try asking:\n• "What precautions should I take for high BP?"\n• "I have a mild fever — what should I do?"\n• "Explain my blood test report"`;
  }

  return `Thanks for your message, ${USER_NAME}. To give you **accurate health guidance**, please tell me:\n\n• **Health precautions** — e.g. "precautions for diabetes"\n• **A symptom** — e.g. "headache for 2 days"\n• **A medicine question** — e.g. "Telma 40 side effects"\n• **A lab report** — upload or describe the test\n\nI'll provide specific, validated precautions — not generic advice.`;
}

function buildEmergencyResponse(): string {
  return personalize(
    KB.find((e) => e.id === 'kb-emergency')?.response ??
      'Call 112 immediately for emergencies.',
  );
}

function buildAppointmentResponse(): string {
  return `I can help you get care scheduled, ${USER_NAME}!\n\nFrom the **home screen**, use Quick Actions:\n• **Book Nurse** — instant or scheduled home visits\n• **Doctor Consultation** — in-person or video\n• **Caregiver Support** — daily assistance\n\nTell me what care you need and I'll guide you to the right service.`;
}

function buildFollowUpResponse(history: ConversationTurn[]): string {
  const lastUser = [...history].reverse().find((t) => t.role === 'user');
  if (lastUser) {
    const kbMatch = findBestKnowledgeMatch(normalize(lastUser.content));
    if (kbMatch && kbMatch.response !== 'greeting') {
      return `${personalize(kbMatch.response)}\n\n---\nIs there anything specific about this you'd like me to clarify further?`;
    }
  }

  return `Of course, ${USER_NAME}! Please tell me which topic you'd like more detail on:\n\n• Diabetes precautions\n• Blood pressure / Telma 40\n• Fever or symptom care\n• Diet & exercise\n• Lab report explanation`;
}

function pickByKeywords(
  message: string,
  responses: string[],
  keywordSets: string[][],
): string {
  const text = normalize(message);

  for (let i = 0; i < keywordSets.length; i++) {
    if (keywordSets[i].some((kw) => text.includes(kw))) {
      return responses[Math.min(i, responses.length - 1)];
    }
  }

  const hash = [...text].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return responses[hash % responses.length];
}

export function buildAIResponse(
  message: string,
  config: AIAssistantConfig,
  options?: {
    forcedCategory?: PromptCategory;
    history?: ConversationTurn[];
  },
): { content: string; category: PromptCategory } {
  const text = normalize(message);
  const history = options?.history ?? [];

  if (matchesAny(text, FOLLOW_UP_PATTERNS) && history.length > 0) {
    return { content: buildFollowUpResponse(history), category: 'general' };
  }

  const kbMatch = !options?.forcedCategory ? findBestKnowledgeMatch(text) : null;
  if (kbMatch) {
    if (kbMatch.response === 'greeting') {
      return { content: buildGreetingResponse(), category: 'greeting' };
    }
    return {
      content: personalize(kbMatch.response),
      category: kbMatch.category,
    };
  }

  const category = options?.forcedCategory ?? detectIntent(message);

  if (category === 'greeting') return { content: buildGreetingResponse(), category };
  if (category === 'how-are-you') return { content: buildHowAreYouResponse(), category };
  if (category === 'thanks') return { content: buildThanksResponse(), category };
  if (category === 'goodbye') return { content: buildGoodbyeResponse(), category };
  if (category === 'help') return { content: buildHelpResponse(config), category };
  if (category === 'emergency') return { content: buildEmergencyResponse(), category };
  if (category === 'general') return { content: buildGeneralResponse(message), category };
  if (category === 'appointment') return { content: buildAppointmentResponse(), category };

  if (category === 'precaution') {
    const precautionEntry =
      KB.filter((e) => e.category === 'precaution')
        .map((e) => ({ e, score: scoreKnowledgeEntry(text, e) }))
        .sort((a, b) => b.score - a.score)[0];

    if (precautionEntry && precautionEntry.score > 0) {
      return {
        content: personalize(precautionEntry.e.response),
        category: 'precaution',
      };
    }

    const generalPrecaution = KB.find((e) => e.id === 'kb-precaution-general');
    return {
      content: personalize(generalPrecaution?.response ?? buildGeneralResponse(message)),
      category: 'precaution',
    };
  }

  const healthCategory = category as HealthPromptCategory;
  const responses = config.mockResponses[healthCategory];
  if (!responses?.length) {
    return { content: buildGeneralResponse(message), category: 'general' };
  }

  let content: string;

  if (healthCategory === 'symptom') {
    content = pickByKeywords(message, responses, [
      ['dizz', 'lightheaded', 'light-headed'],
      ['fever', 'temperature', '100.', '101', '102', '38', '39'],
      ['cough', 'cold', 'sore throat'],
      ['chest', 'breath', 'breathing'],
      ['headache', 'head ache', 'migraine'],
      ['pain', 'hurt', 'ache'],
    ]);
  } else if (healthCategory === 'medicine') {
    content = pickByKeywords(message, responses, [
      ['metformin', 'lisinopril', 'together', 'same time', 'timing'],
      ['atorvastatin', 'statin', 'side effect', 'cholesterol'],
      ['telma', 'telmisartan', 'blood pressure'],
      ['missed dose', 'forgot'],
    ]);
  } else if (healthCategory === 'health-tip') {
    content = pickByKeywords(message, responses, [
      ['sleep', 'insomnia', 'rest'],
      ['heart', 'cardio', 'walk', 'exercise'],
      ['diet', 'food', 'nutrition', 'eat'],
      ['hydrat', 'water', 'drink'],
    ]);
  } else if (healthCategory === 'report') {
    content = pickByKeywords(message, responses, [
      ['hba1c', 'a1c', 'diabetes', 'sugar'],
      ['cbc', 'blood count', 'hemoglobin', 'platelet'],
      ['lipid', 'cholesterol'],
      ['upload', 'scanned', 'photo', 'pdf'],
    ]);
  } else {
    content = responses[0];
  }

  return { content: personalize(content), category };
}
