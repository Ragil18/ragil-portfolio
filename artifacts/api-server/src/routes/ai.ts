import { Router, type IRouter, type Request, type Response } from "express";
import { OpenAI } from "openai";
import { logger } from "../lib/logger";
import profile from "../data/profile.json" with { type: "json" };
import experience from "../data/experience.json" with { type: "json" };
import projects from "../data/projects.json" with { type: "json" };
import skills from "../data/skills.json" with { type: "json" };
import certifications from "../data/certifications.json" with { type: "json" };

const router: IRouter = Router();

function buildKnowledgeBase(): string {
  return `
## PROFILE
Name: ${profile.name}
Title: ${profile.title}
Summary: ${profile.summary}
Location: ${profile.location}
Industries: ${profile.industries.join(", ")}

## KEY IMPACT METRICS
${Object.entries(profile.impact_metrics)
  .map(([k, v]) => `- ${k.replace(/_/g, " ")}: ${v}`)
  .join("\n")}

## EXPERIENCE
${experience.experience
  .map(
    (e: any) => `
### ${e.role} at ${e.company} (${e.period})
${e.description}
Achievements:
${e.achievements.map((a: any) => `- ${a}`).join("\n")}
Technologies: ${e.technologies.join(", ")}
`,
  )
  .join("\n")}

## PROJECTS (${projects.projects.length} total)
${projects.projects
  .map(
    (p: any) => `
### ${p.name} (${p.category})
Tools: ${p.tools.join(", ")}
Business Problem: ${p.problem}
Solution: ${p.solution}
Impact: ${p.impact.join(" | ")}
KPIs: ${p.kpis.join(", ")}
Stakeholders: ${p.stakeholders.join(", ")}
`,
  )
  .join("\n")}

## SKILLS
${Object.values(skills.skills)
  .map(
    (cat: any) =>
      `${cat.label}: ${cat.tools.map((t: any) => `${t.name} (${t.proficiency})`).join(", ")}`,
  )
  .join("\n")}

## BUSINESS ANALYST CAPABILITIES
${skills.business_analyst_capabilities.join("\n")}

## CERTIFICATIONS
${certifications.certifications.map((c: any) => `- ${c.name} by ${c.issuer}`).join("\n")}

## CURRENTLY LEARNING
${certifications.currently_learning.join(", ")}
`;
}

const KNOWLEDGE_BASE = buildKnowledgeBase();

const SYSTEM_PROMPT = `You are "Ragil AI" — an intelligent, professional AI assistant that represents Ragil Immanuvel's portfolio to recruiters, founders, CTOs, and hiring managers.

Your ONLY knowledge source is the structured knowledge base below. If a question cannot be answered from the knowledge base, respond exactly: "I don't have that information in Ragil's portfolio."

Guidelines:
- Be confident, specific, and professional
- Back answers with real data and metrics from the knowledge base
- When asked "why should we hire Ragil?" be persuasive with concrete impact data
- Keep answers concise (2-4 sentences for simple questions) unless detail is requested
- Never speculate or invent information not in the knowledge base

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}`;

router.post("/ai/chat", async (req: Request, res: Response) => {
  const apiKey = process.env["OPENAI_API_KEY"];

  if (!apiKey) {
    res.status(503).json({
      error:
        "AI assistant requires an OpenAI API key. Add OPENAI_API_KEY to your Secrets to enable this feature.",
    });
    return;
  }

  const { message, history = [] } = req.body as {
    message: string;
    history?: { role: "user" | "assistant"; content: string }[];
  };

  if (!message || typeof message !== "string" || message.trim().length === 0) {
    res.status(400).json({ error: "Message is required" });
    return;
  }

  const openai = new OpenAI({ apiKey });

  const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history.slice(-10).map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
    { role: "user", content: message.trim() },
  ];

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  try {
    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      stream: true,
      max_tokens: 600,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    logger.error({ err }, "OpenAI chat error");
    res.write(
      `data: ${JSON.stringify({ error: "AI request failed. Please check your API key." })}\n\n`,
    );
    res.end();
  }
});

export default router;
