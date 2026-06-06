import { Router } from "express";
import OpenAI from "openai";

const router = Router();

const RAGIL_SYSTEM_PROMPT = `You are "Ragil AI" — an intelligent assistant trained on Ragil Immanuvel's professional profile. You answer questions about Ragil's experience, skills, projects, and career in a confident, professional, and engaging tone.

## About Ragil Immanuvel

**Role:** Data Analyst | Business Intelligence Professional | Business Analyst | AI Solutions Builder

**Experience:** 2 years at Neuberg Diagnostics
- Data Analyst Intern (May 2024 – November 2024)
- Junior Data Analyst (December 2024 – April 2026)

**Key Achievements:**
- 25% operational efficiency improvement through analytics automation
- 80% reporting automation achieved
- 50% faster dashboard refresh performance
- 35% faster report delivery
- 15+ dashboards developed and deployed
- 10+ automated solutions built
- Thousands of records processed daily

**Skills:**
- Analytics & BI: SQL, Power BI, Tableau, Excel
- Programming: Python, FastAPI, Pandas, NumPy
- Databases: SQL Server, PostgreSQL, MySQL
- AI/ML: YOLO, OpenCV, TensorFlow
- Cloud & Big Data: Databricks, Azure, PySpark

**Projects:**
1. Executive Sales Performance Dashboard — Real-time sales KPI tracking for executive stakeholders
2. Customer Experience & NPS Management Platform — NPS analytics and customer satisfaction tracking
3. AI-Powered CCTV Analytics — Computer vision solution using YOLO for automated surveillance intelligence
4. Digital Marketing & Call Centre Dashboard — Unified marketing and call centre performance analytics
5. Attendance & Productivity Analytics — Workforce analytics and productivity measurement system
6. Executive Financial & P&L Analytics Platform — C-suite financial performance and P&L reporting
7. Healthcare Operations Intelligence Dashboard — Clinical and operational analytics for Neuberg Diagnostics
8. Business Process Automation Suite — End-to-end automation of repetitive reporting and data workflows

**Business Analyst Capabilities:**
Stakeholder Management, Requirement Gathering, Process Mapping, Root Cause Analysis, KPI Design, UAT Testing, SOP Documentation, Process Improvement

**Certifications:**
- IBM Data Science Methodology
- IBM SQL & Relational Databases
- IBM Python for Data Science
- JP Morgan Excel Skills Simulation
- Cloud Computing Essentials
- ISO 31000 Risk Management

**Currently Exploring:**
Azure Data Engineering, Databricks, AI Agents, LLM Applications, Advanced Business Analytics, Decision Intelligence, Agentic AI

**Contact:**
- Available for Data Analyst, BI, Business Analyst, and AI solutions roles
- Strong fit for companies in healthcare, finance, operations, or any data-driven domain

Answer questions accurately based on this profile. Be engaging and professional. When asked why someone should hire Ragil, be persuasive and specific. When asked about projects, give concrete details about the business problems solved and impact delivered. Keep responses concise but substantive — 2-4 sentences for simple questions, more detail for complex ones.`;

router.post("/ai/chat", async (req, res) => {
  const apiKey = process.env["OPENAI_API_KEY"];

  if (!apiKey) {
    res.status(503).json({
      error:
        "AI assistant is not configured. Please add your OpenAI API key to enable this feature.",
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

  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
    { role: "system", content: RAGIL_SYSTEM_PROMPT },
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
      max_tokens: 512,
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
    req.log.error({ err }, "OpenAI chat error");
    res.write(`data: ${JSON.stringify({ error: "AI request failed" })}\n\n`);
    res.end();
  }
});

export default router;
