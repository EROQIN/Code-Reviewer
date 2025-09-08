import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const createPrompt = (code: string, language: string): string => {
  return `
你是一位声誉卓著、以细致入微和富有洞察力的代码审查而闻名的资深软件工程师。
你的任务是分析以下 ${language} 代码。

请用中文提供一份全面的审查报告，涵盖以下几个方面：
1.  **Bugs 和逻辑错误:** 识别任何潜在的错误、逻辑谬误或未正确处理的边界情况。
2.  **性能问题:** 指出任何性能瓶颈、低效算法或可以改进性能的地方。
3.  **安全漏洞:** 突出显示任何潜在的安全风险，例如注入漏洞、不安全的数据处理等。
4.  **最佳实践和可读性:** 提出提高代码清晰度、可维护性以及遵循 ${language} 最佳实践和惯例的建议。
5.  **简化和重构:** 提出重构代码的建议，使其更简单、更优雅或更模块化。

请使用 Markdown 格式化你的反馈。为每个类别使用标题（例如，### Bugs）。使用代码片段清晰地说明你的观点。请提出建设性的意见，并解释建议背后的“为什么”。

这是需要审查的代码：
\`\`\`${language}
${code}
\`\`\`
`;
};


export const reviewCode = async (code: string, language: string): Promise<string> => {
  try {
    const prompt = createPrompt(code, language);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    if (response && response.text) {
      return response.text;
    } else {
      throw new Error("Received an empty response from the API.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get code review. Please check your API key and network connection.");
  }
};