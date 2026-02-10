import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData, OptimizationResult, BoostLevel } from "../types";
import { INITIAL_RESUME } from "../constants";

const parseResumeSchema = {
  type: Type.OBJECT,
  properties: {
    personalInfo: {
      type: Type.OBJECT,
      properties: {
        fullName: { type: Type.STRING },
        email: { type: Type.STRING },
        phone: { type: Type.STRING },
        linkedin: { type: Type.STRING },
        website: { type: Type.STRING },
        location: { type: Type.STRING },
        title: { type: Type.STRING },
      },
      required: ["fullName", "email"],
    },
    summary: { type: Type.STRING },
    skills: { type: Type.ARRAY, items: { type: Type.STRING } },
    experience: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          company: { type: Type.STRING },
          position: { type: Type.STRING },
          startDate: { type: Type.STRING },
          endDate: { type: Type.STRING },
          description: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["company", "position", "description"],
      },
    },
    education: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          institution: { type: Type.STRING },
          degree: { type: Type.STRING },
          startDate: { type: Type.STRING },
          endDate: { type: Type.STRING },
          description: { type: Type.STRING },
        },
        required: ["institution", "degree"],
      },
    },
    projects: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
          link: { type: Type.STRING },
        },
        required: ["name", "description"],
      },
    },
    certifications: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          issuer: { type: Type.STRING },
          date: { type: Type.STRING },
        },
        required: ["name"],
      },
    },
    awards: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          issuer: { type: Type.STRING },
          date: { type: Type.STRING },
          description: { type: Type.STRING },
        },
        required: ["title"],
      },
    },
  },
  required: ["personalInfo", "summary", "experience", "education", "skills"],
};

const optimizeSchema = {
  type: Type.OBJECT,
  properties: {
    score: { type: Type.NUMBER, description: "A score from 0 to 100 rating the original resume." },
    feedback: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of constructive feedback points." },
    missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Keywords found in JD but missing in resume." },
    optimizedResume: parseResumeSchema,
  },
  required: ["score", "feedback", "missingKeywords", "optimizedResume"],
};

const getAI = () => {
  if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
    throw new Error("API Key is missing. Please check your environment variables.");
  }
  return new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
}

// Helper to remove control characters and excessive whitespace
const cleanText = (text: string) => {
  if (!text) return "";
  return text
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();
}

// Helper to strip markdown from JSON response
const cleanJsonResponse = (text: string) => {
  let cleaned = text.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json/, '').replace(/```$/, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```/, '').replace(/```$/, '');
  }
  return cleaned;
}

// Ensure data integrity
const sanitizeResumeData = (data: any): ResumeData => {
  if (!data) return INITIAL_RESUME;

  const ensureArray = (arr: any) => Array.isArray(arr) ? arr : [];
  const ensureStringArray = (val: any) => {
    if (Array.isArray(val)) return val.map(String);
    if (typeof val === 'string') return [val];
    return [];
  };

  return {
    personalInfo: {
      fullName: data.personalInfo?.fullName || '',
      email: data.personalInfo?.email || '',
      phone: data.personalInfo?.phone || '',
      linkedin: data.personalInfo?.linkedin || '',
      website: data.personalInfo?.website || '',
      location: data.personalInfo?.location || '',
      title: data.personalInfo?.title || '',
    },
    visibleSections: {
      summary: data.visibleSections?.summary ?? true,
      experience: data.visibleSections?.experience ?? true,
      education: data.visibleSections?.education ?? true,
      skills: data.visibleSections?.skills ?? true,
      projects: data.visibleSections?.projects ?? true,
      certifications: data.visibleSections?.certifications ?? false,
      awards: data.visibleSections?.awards ?? false,
    },
    summary: data.summary || '',
    experience: ensureArray(data.experience).map((exp: any, idx: number) => ({
      id: exp.id || `exp-${Date.now()}-${idx}`,
      company: exp.company || '',
      position: exp.position || '',
      startDate: exp.startDate || '',
      endDate: exp.endDate || '',
      description: ensureStringArray(exp.description)
    })),
    education: ensureArray(data.education).map((edu: any, idx: number) => ({
      id: edu.id || `edu-${Date.now()}-${idx}`,
      institution: edu.institution || '',
      degree: edu.degree || '',
      startDate: edu.startDate || '',
      endDate: edu.endDate || '',
      description: edu.description || ''
    })),
    skills: ensureStringArray(data.skills),
    projects: ensureArray(data.projects).map((proj: any, idx: number) => ({
      id: proj.id || `proj-${Date.now()}-${idx}`,
      name: proj.name || '',
      description: proj.description || '',
      technologies: ensureStringArray(proj.technologies),
      link: proj.link || ''
    })),
    certifications: ensureArray(data.certifications).map((cert: any, idx: number) => ({
      id: cert.id || `cert-${Date.now()}-${idx}`,
      name: cert.name || '',
      issuer: cert.issuer || '',
      date: cert.date || ''
    })),
    awards: ensureArray(data.awards).map((award: any, idx: number) => ({
      id: award.id || `award-${Date.now()}-${idx}`,
      title: award.title || '',
      issuer: award.issuer || '',
      date: award.date || '',
      description: award.description || ''
    })),
  };
};

// Timeout helper (45 seconds)
const withTimeout = <T>(promise: Promise<T>, ms: number = 45000): Promise<T> => {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error("AI Request timed out. The model took too long to respond.")), ms)
    )
  ]);
};

export const parseAndOptimizeResume = async (
  resumeText: string,
  jobDescription?: string
): Promise<OptimizationResult> => {
  const ai = getAI();

  const sanitizedResume = cleanText(resumeText);
  const sanitizedJobDescription = cleanText(jobDescription || "");
  const truncatedResume = sanitizedResume.slice(0, 30000);

  let prompt = `
    You are an expert ATS Resume Optimizer.
    Task 1: Parse the provided RESUME TEXT into a structured JSON format.
    Task 2: Optimize the resume content.
    
    RESUME TEXT:
    ${truncatedResume}
  `;

  if (sanitizedJobDescription) {
    prompt += `
    
    JOB DESCRIPTION:
    ${sanitizedJobDescription.slice(0, 10000)}
    `;
  }

  try {
    const call = ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: optimizeSchema,
        thinkingConfig: { thinkingBudget: 0 },
        temperature: 0.2, // Lower temperature for structure stability
      },
    });

    const response = await withTimeout(call);

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const cleanedJson = cleanJsonResponse(text);
    let parsedResult;
    try {
      parsedResult = JSON.parse(cleanedJson) as OptimizationResult;
    } catch (e) {
      console.error("JSON Parse Error on Parse:", e);
      throw new Error("Failed to parse AI response. Please try again.");
    }

    if (parsedResult) {
      // Sanitize the resume data to ensure all arrays exist
      parsedResult.optimizedResume = sanitizeResumeData(parsedResult.optimizedResume);

      // Ensure arrays for feedback/keywords
      parsedResult.feedback = Array.isArray(parsedResult.feedback) ? parsedResult.feedback : [];
      parsedResult.missingKeywords = Array.isArray(parsedResult.missingKeywords) ? parsedResult.missingKeywords : [];

      // Ensure default visibility for critical sections if missing
      const defaultVisibility = {
        summary: true,
        experience: true,
        education: true,
        skills: true,
        projects: true,
        certifications: !!(parsedResult.optimizedResume.certifications?.length > 0),
        awards: !!(parsedResult.optimizedResume.awards?.length > 0),
      };

      parsedResult.optimizedResume.visibleSections = {
        ...defaultVisibility,
        ...parsedResult.optimizedResume.visibleSections
      };
    }

    return parsedResult;
  } catch (error: any) {
    console.error("AI Error:", error);
    throw new Error(error.message || "Failed to optimize resume.");
  }
};

export const boostResumeCompatibility = async (
  currentResume: ResumeData,
  jobDescription: string,
  level: BoostLevel
): Promise<OptimizationResult> => {
  const ai = getAI();

  let strategy = "";
  switch (level) {
    case 'mild':
      strategy = "Focus on grammar and professional tone.";
      break;
    case 'moderate':
      strategy = "Use stronger action verbs and add essential skills.";
      break;
    case 'strong':
      strategy = "Aggressively optimize for ATS keywords and match the job description.";
      break;
  }

  const sanitizedJobDescription = cleanText(jobDescription);

  // Create a lightweight version of the resume to send to context to avoid token overload
  const resumePayload = {
    ...currentResume,
    // Remove UI state or unnecessary fields if any
    visibleSections: undefined
  };

  const prompt = `
    You are an expert ATS Resume Optimizer.
    OPTIMIZATION LEVEL: ${level.toUpperCase()}
    STRATEGY: ${strategy}
    
    INSTRUCTIONS:
    1. Analyze the RESUME JSON and JOB DESCRIPTION.
    2. Optimize content based on the strategy.
    3. Return valid JSON matching the schema.
    4. Be concise. Avoid repetition.
    
    CURRENT RESUME JSON:
    ${JSON.stringify(resumePayload).slice(0, 40000)}

    JOB DESCRIPTION:
    ${sanitizedJobDescription.slice(0, 10000) || "General Role"}
  `;

  try {
    const call = ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: optimizeSchema,
        thinkingConfig: { thinkingBudget: 0 },
        temperature: 0.3, // Low temperature to prevent hallucinations/loops
      },
    });

    const response = await withTimeout(call);

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const cleanedJson = cleanJsonResponse(text);
    let parsedResult;
    try {
      parsedResult = JSON.parse(cleanedJson) as OptimizationResult;
    } catch (e) {
      console.error("JSON Parse Error on Boost:", e);
      throw new Error("AI generated malformed data. Please reduce input size or try a different optimization level.");
    }

    if (parsedResult) {
      parsedResult.optimizedResume = sanitizeResumeData(parsedResult.optimizedResume);
      parsedResult.feedback = Array.isArray(parsedResult.feedback) ? parsedResult.feedback : [];
      parsedResult.missingKeywords = Array.isArray(parsedResult.missingKeywords) ? parsedResult.missingKeywords : [];

      parsedResult.optimizedResume.visibleSections = currentResume.visibleSections || {
        summary: true,
        experience: true,
        education: true,
        skills: true,
        projects: true,
        certifications: false,
        awards: false
      };
    }

    return parsedResult;
  } catch (error: any) {
    console.error("AI Boost Error:", error);
    throw new Error(error.message || "Failed to re-optimize resume.");
  }
};