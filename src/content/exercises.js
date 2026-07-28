export const firstExercise = {
  id: 'mc-1',
  articleId: 'article-1',
  topicTags: ['prompt', 'structure'],
  type: 'multiple-choice',
  question: 'Which elements usually make a prompt more effective?',
  options: ['Role', 'Context', 'Random words', 'Answer format'],
  correctAnswers: ['Role', 'Context', 'Answer format'],
  multiple: true,
  explanation:
    'A strong prompt usually includes a role, context, a clear task, constraints, and the desired answer format.',
  points: 1,
}

export const secondExercise = {
  id: 'tf-1',
  articleId: 'article-1',
  topicTags: ['prompt'],
  type: 'true-false',
  question: 'A good prompt should always be as short as possible.',
  correctAnswer: false,
  explanation:
    'A prompt should be clear and specific. Sometimes a short prompt is enough, but often the AI needs role, context, constraints, and format to give a better answer.',
  points: 1,
}

export const thirdExercise = {
  id: 'blank-1',
  articleId: 'article-1',
  topicTags: ['format'],
  type: 'fill-the-blank',
  question:
    'Complete the sentence: A strong prompt should include the desired answer ______.',
  acceptedAnswers: ['format'],
  explanation:
    'The answer format tells AI how the result should look: a list, table, checklist, paragraph, JSON, plan, or another structure.',
  points: 1,
}

export const fourthExercise = {
  id: 'match-1',
  articleId: 'article-1',
  topicTags: ['prompt', 'structure'],
  type: 'match-pairs',
  question: 'Match each prompt element with its meaning.',
  pairs: [
    { left: 'Role', right: 'Who the AI should act as' },
    { left: 'Context', right: 'Background information for the task' },
    { left: 'Task', right: 'What the AI needs to do' },
    { left: 'Format', right: 'How the answer should be structured' },
  ],
  definitions: [
    'How the answer should be structured',
    'What the AI needs to do',
    'Who the AI should act as',
    'Background information for the task',
  ],
  explanation:
    'A good prompt is easier to understand when it clearly separates role, context, task, and format.',
  points: 1,
}

export const fifthExercise = {
  id: 'order-1',
  articleId: 'article-1',
  topicTags: ['prompt'],
  type: 'order-steps',
  question: 'Put the prompt-building steps in the correct order.',
  steps: [
    'Ask for the final answer format',
    'Give background context',
    'Define the AI role',
    'State the task clearly',
  ],
  correctOrder: [
    'Define the AI role',
    'Give background context',
    'State the task clearly',
    'Ask for the final answer format',
  ],
  explanation:
    'A clear prompt often starts with the role, then gives context, then states the task, and finally describes the desired format.',
  points: 1,
}

export const sixthExercise = {
  id: 'custom-1',
  articleId: 'article-1',
  topicTags: ['prompt'],
  type: 'prompt-checklist',
  question: 'Analyze this weak prompt.',
  promptText: 'Write a post about AI.',
  options: ['Role', 'Audience', 'Context', 'Task', 'Tone', 'Answer format'],
  missingElements: ['Role', 'Audience', 'Context', 'Tone', 'Answer format'],
  explanation:
    'The prompt has a basic task, but it does not say who the AI should act as, who the post is for, what context to use, what tone to follow, or what format the answer should have.',
  points: 1,
}

export const seventhExercise = {
  id: 'tf-2',
  articleId: 'article-2',
  topicTags: ['hallucination'],
  type: 'true-false',
  question: 'AI can sound confident even when the answer is wrong.',
  correctAnswer: true,
  explanation:
    'This is one of the main risks of working with AI. A model can generate a fluent and confident answer even when it contains false information.',
  points: 1,
}

export const eighthExercise = {
  id: 'mc-2',
  articleId: 'article-2',
  topicTags: ['hallucination', 'safety'],
  type: 'multiple-choice',
  question: 'Which actions can reduce the risk of hallucinations?',
  options: [
    'Ask for sources',
    'Give clear context',
    'Ask AI to guess',
    'Request uncertainty notes',
  ],
  correctAnswers: ['Ask for sources', 'Give clear context', 'Request uncertainty notes'],
  multiple: true,
  explanation:
    'Clear context, source requests, and asking the model to mention uncertainty can reduce the risk of hallucinations, although they cannot remove it completely.',
  points: 1,
}

export const ninthExercise = {
  id: 'blank-2',
  articleId: 'article-2',
  topicTags: ['hallucination'],
  type: 'fill-the-blank',
  question:
    'Complete the sentence: A false but confident AI answer is often called a ______.',
  acceptedAnswers: ['hallucination'],
  explanation:
    'A hallucination is when AI generates information that sounds plausible but is false, unsupported, or invented.',
  points: 1,
}

export const tenthExercise = {
  id: 'match-2',
  articleId: 'article-3',
  topicTags: ['tokens', 'safety'],
  type: 'match-pairs',
  question: 'Match each AI concept with its simple meaning.',
  pairs: [
    { left: 'Token', right: 'A small unit of text processed by the model' },
    { left: 'Context limit', right: 'The maximum amount of text the model can consider' },
    { left: 'Sensitive data', right: 'Private information that should be protected' },
    { left: 'Hallucination', right: 'A confident but false AI-generated answer' },
  ],
  definitions: [
    'Private information that should be protected',
    'A confident but false AI-generated answer',
    'The maximum amount of text the model can consider',
    'A small unit of text processed by the model',
  ],
  explanation:
    'These concepts help users understand both the technical and safety limits of AI systems.',
  points: 1,
}

export const eleventhExercise = {
  id: 'order-2',
  articleId: 'article-3',
  topicTags: ['safety'],
  type: 'order-steps',
  question: 'Put the safe AI workflow in the correct order.',
  steps: [
    'Check the answer for mistakes',
    'Remove private information',
    'Write a clear prompt',
    'Use the answer carefully',
  ],
  correctOrder: [
    'Remove private information',
    'Write a clear prompt',
    'Check the answer for mistakes',
    'Use the answer carefully',
  ],
  explanation:
    'A safe workflow starts with protecting private data, then writing a clear prompt, checking the answer, and only then using it.',
  points: 1,
}

export const finalTestQuestions = [
  firstExercise,
  secondExercise,
  thirdExercise,
  fourthExercise,
  fifthExercise,
  sixthExercise,
  seventhExercise,
  eighthExercise,
  ninthExercise,
  tenthExercise,
]

export const inlineExercisesByArticle = {
  'article-1': [
    firstExercise,
    secondExercise,
    thirdExercise,
    fourthExercise,
    fifthExercise,
    sixthExercise,
  ],
  'article-2': [seventhExercise, eighthExercise, ninthExercise],
  'article-3': [tenthExercise, eleventhExercise],
}
