/** Searchable article content — one chunk per paragraph for RAG indexing. */
export const articles = [
  {
    id: 'article-1',
    title: 'Structure of an Effective Prompt',
    topicTags: ['prompt', 'role', 'context', 'format', 'structure'],
    paragraphs: [
      'A prompt is not just a question. It is an instruction that helps AI understand what role it should take, what context it should use, what task it should complete, and what format the answer should have.',
      'Weak prompt: “Write about AI.” This is too broad. The AI does not know the audience, style, length, or purpose.',
      'Strong prompt: “Act as a beginner-friendly teacher. Explain what AI hallucinations are in simple language. Give three examples and a short checklist.”',
      'Another common mistake is trying to make every prompt extremely short. Short prompts can work for simple tasks, but complex tasks usually need more context and clearer instructions.',
      'The answer format is especially important. Without it, AI may give a long paragraph when you actually need a table, checklist, or step-by-step plan.',
      'To build better prompts, it helps to understand the function of each element. Role, context, task, and format each solve a different problem.',
      'The order of prompt elements also matters. A logical structure makes the instruction easier for AI to follow.',
      'Finally, it is useful to analyze weak prompts and understand what is missing. Recognizing incomplete prompt structure is a core skill.',
    ],
  },
  {
    id: 'article-2',
    title: 'Hallucinations: When AI Sounds Right but Is Wrong',
    topicTags: ['hallucination', 'safety', 'facts', 'confidence'],
    paragraphs: [
      'AI models generate text by predicting what is likely to come next. They do not check facts in the same way a human expert or a search engine might. They can create answers that sound fluent, logical, and confident, but are still false.',
      'This problem is often called a hallucination. A hallucination can be an invented source, a wrong date, a fake quote, an incorrect explanation, or a confident answer where the model lacks enough information.',
      'A good prompt can reduce the risk. You can give context, ask the model to separate facts from assumptions, request sources, or ask it to say when it is uncertain. Important answers should still be checked.',
      'The most dangerous hallucinations are not always obvious. They may be written in a professional tone and look trustworthy. Prompt engineering includes critical thinking.',
    ],
  },
  {
    id: 'article-3',
    title: 'Tokens, Context Limits, and AI Safety',
    topicTags: ['tokens', 'context limit', 'privacy', 'safety'],
    paragraphs: [
      'AI models process text in small units called tokens. A token can be a word, part of a word, punctuation mark, or symbol.',
      'Every model has a context limit — the maximum amount of text it can consider at one time. If the conversation becomes too long, older details may become less reliable.',
      'Safety is important when working with AI. Avoid sharing passwords, private documents, financial details, medical records, or other sensitive information unless you understand how the tool handles data.',
      'A safe workflow: remove private information, write a clear prompt, check the answer, and only then use it. The user is still responsible for verifying important results.',
    ],
  },
]
