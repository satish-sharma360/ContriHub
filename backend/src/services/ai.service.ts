import axios from "axios";

class AIService {
  public static async explainCode(prompt: string) {
    const key = process.env.OPENAI_API_KEY;
    if (!key) throw new Error("OPENAI_API_KEY not configured");

    const url = "https://api.openai.com/v1/chat/completions";

    const messages = [
      {
        role: "system",
        content:
          "You are an assistant that explains code issues and suggests non-code remediation steps. Do NOT produce full code patches — instead explain the problem, root causes, and step-by-step guidance the user can follow. Keep the explanation concise and actionable.",
      },
      { role: "user", content: prompt },
    ];

    try {
      const res = await axios.post(
        url,
        {
          model: "gpt-4o-mini",
          messages,
          max_tokens: 800,
          temperature: 0.2,
        },
        {
          headers: {
            Authorization: `Bearer ${key}`,
            "Content-Type": "application/json",
          },
        }
      );

      const text = res.data.choices?.[0]?.message?.content;
      return text || null;
    } catch (err: any) {
      // normalize axios/OpenAI errors for the caller
      if (err?.response) {
        const { status, data } = err.response;
        const message = data?.error?.message || data?.message || JSON.stringify(data);
        const e: any = new Error(message || "OpenAI request failed");
        e.status = status;
        e.data = data;
        throw e;
      }
      throw err;
    }
  }
}

export default AIService;
