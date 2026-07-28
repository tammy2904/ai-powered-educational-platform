export function generateJourney(topic) {
  const trimmedTopic = topic.trim()

  return {
    topic: trimmedTopic,
    title: 'Knowledge Journey: ' + trimmedTopic,
    aiGenerated: false,
    checkpoints: [
      {
        id: 1,
        title: 'Core idea',
        goal: 'Understand the main purpose of ' + trimmedTopic,
        explanation:
          'Start by learning what ' +
          trimmedTopic +
          ' is and why it matters. This gives you a clear foundation before going deeper.',
        estimatedMinutes: 6,
        activities: [
          {
            id: 1,
            type: 'MultipleChoice',
            question:
              'What is the best first step when learning about ' +
              trimmedTopic +
              '?',
            options: [
              'Memorize every detail immediately',
              'Understand the main idea first',
              'Skip the basics and practice advanced topics',
              'Ignore how it connects to other subjects',
            ],
            correctAnswer: 'Understand the main idea first',
            hint: 'Think about building a strong foundation.',
            explanation:
              'Starting with the core idea helps you learn ' +
              trimmedTopic +
              ' step by step instead of feeling overwhelmed.',
          },
          {
            id: 2,
            type: 'TrueFalse',
            question:
              'The core idea of ' +
              trimmedTopic +
              ' is usually easy to understand with a simple explanation.',
            correctAnswer: true,
            hint: 'Most topics become clearer when broken into simple language.',
            explanation:
              'Complex topics like ' +
              trimmedTopic +
              ' often have a simple central idea hiding behind the details.',
          },
          {
            id: 3,
            type: 'FillTheBlank',
            question:
              'Before learning details, you should first understand the _____ of ' +
              trimmedTopic +
              '.',
            correctAnswer: 'core idea',
            hint: 'This checkpoint is all about the main concept.',
            explanation:
              'Knowing the core idea gives context for everything else you will learn.',
          },
          {
            id: 4,
            type: 'FreeResponse',
            question:
              'In your own words, what do you think ' +
              trimmedTopic +
              ' is mainly about?',
            correctAnswer:
              'A clear, simple explanation of the main purpose or idea of ' +
              trimmedTopic,
            keywords: ['purpose', 'main idea', 'understanding', trimmedTopic.toLowerCase()],
            hint: 'Keep it short — one or two sentences is enough.',
            explanation:
              'Writing the idea in your own words helps you remember and understand it better.',
          },
          {
            id: 5,
            type: 'TeachBack',
            question:
              'Explain the core idea of ' +
              trimmedTopic +
              ' as if you were teaching it to a friend who has never heard of it.',
            sampleAnswer:
              'A simple, clear explanation of what ' +
              trimmedTopic +
              ' is and why it matters.',
            keywords: ['understanding', 'purpose', 'main idea', 'learn'],
            hint: 'Use plain language and focus on the big picture.',
            explanation:
              'Teaching an idea in your own words is one of the best ways to check real understanding.',
          },
        ],
      },
      {
        id: 2,
        title: 'Key concepts',
        goal: 'Learn the most important ideas related to ' + trimmedTopic,
        explanation:
          'Every topic has a few key concepts that connect everything together. Focus on these before moving on.',
        estimatedMinutes: 6,
        activities: [
          {
            id: 6,
            type: 'MultipleChoice',
            question:
              'When studying ' + trimmedTopic + ', key concepts are best described as:',
            options: [
              'Random facts with no connection',
              'The most important ideas that support the topic',
              'Only the hardest parts of the subject',
              'Details you can safely ignore',
            ],
            correctAnswer: 'The most important ideas that support the topic',
            hint: 'Key concepts are the building blocks of the subject.',
            explanation:
              'Key concepts help you organize what you learn about ' +
              trimmedTopic +
              ' into a clear mental map.',
          },
          {
            id: 7,
            type: 'TrueFalse',
            question:
              'You should try to connect new concepts in ' +
              trimmedTopic +
              ' to ideas you already know.',
            correctAnswer: true,
            hint: 'Learning is easier when you link new and old knowledge.',
            explanation:
              'Connecting concepts makes ' +
              trimmedTopic +
              ' easier to remember and use.',
          },
          {
            id: 8,
            type: 'FillTheBlank',
            question:
              'Key concepts in ' +
              trimmedTopic +
              ' are the main _____ that hold the topic together.',
            correctAnswer: 'ideas',
            hint: 'What word did we use to describe the important parts of a topic?',
            explanation:
              'These ideas are the links between the core idea and practical use.',
          },
          {
            id: 9,
            type: 'FreeResponse',
            question:
              'Name two key concepts you expect to learn about ' +
              trimmedTopic +
              '.',
            correctAnswer:
              'Any two reasonable concepts related to ' + trimmedTopic,
            keywords: ['concept', 'idea', 'connection', 'understanding'],
            hint: 'Think about the parts that seem most important or frequently mentioned.',
            explanation:
              'Listing expected concepts prepares your mind for deeper learning.',
          },
          {
            id: 10,
            type: 'GiveYourExample',
            question:
              'Give your own example of how ' +
              trimmedTopic +
              ' might appear in everyday life or study.',
            sampleAnswer:
              'A personal or realistic example that shows ' +
              trimmedTopic +
              ' in action.',
            keywords: ['example', 'real', 'practice', 'everyday'],
            hint: 'Start with "For example…" and describe a specific situation.',
            explanation:
              'Personal examples make abstract concepts easier to remember and apply.',
          },
        ],
      },
      {
        id: 3,
        title: 'Common mistakes',
        goal: 'Avoid typical errors when learning ' + trimmedTopic,
        explanation:
          'Many students struggle with the same misunderstandings. Learning them early saves time and frustration.',
        estimatedMinutes: 6,
        activities: [
          {
            id: 11,
            type: 'MultipleChoice',
            question:
              'Which habit is a common mistake when learning ' +
              trimmedTopic +
              '?',
            options: [
              'Checking your understanding with questions',
              'Reviewing concepts you find confusing',
              'Rushing through without understanding basics',
              'Connecting ideas to real examples',
            ],
            correctAnswer: 'Rushing through without understanding basics',
            hint: 'Which option skips important learning steps?',
            explanation:
              'Moving too fast is one of the most common mistakes with ' +
              trimmedTopic +
              '.',
          },
          {
            id: 12,
            type: 'TrueFalse',
            question:
              'If something in ' +
              trimmedTopic +
              ' feels confusing, it is better to ignore it and move on.',
            correctAnswer: false,
            hint: 'Confusion is often a signal to slow down and review.',
            explanation:
              'Ignoring confusion usually makes mistakes repeat later. Pause and clarify instead.',
          },
          {
            id: 13,
            type: 'FillTheBlank',
            question:
              'A common mistake is assuming you understand ' +
              trimmedTopic +
              ' without _____ your knowledge.',
            correctAnswer: 'testing',
            hint: 'How can you check if you really understand something?',
            explanation:
              'Testing yourself — even with simple questions — reveals gaps in understanding.',
          },
          {
            id: 14,
            type: 'FreeResponse',
            question:
              'What is one mistake you want to avoid while learning ' +
              trimmedTopic +
              '?',
            correctAnswer:
              'Any reasonable mistake such as rushing, skipping practice, or not asking questions',
            keywords: ['rushing', 'practice', 'testing', 'understanding'],
            hint: 'Think about habits that make learning harder.',
            explanation:
              'Being aware of your own weak spots helps you learn more effectively.',
          },
          {
            id: 15,
            type: 'FixTheMisconception',
            question:
              'Wrong statement: Learning ' +
              trimmedTopic +
              ' means only memorizing definitions. Correct this statement.',
            sampleAnswer:
              'Learning ' +
              trimmedTopic +
              ' involves understanding ideas, practicing them, and getting feedback — not just memorizing words.',
            keywords: ['understanding', 'practice', 'feedback', 'apply'],
            hint: 'Think about active learning, not passive memorization.',
            explanation:
              'Learning is stronger when the student retrieves, applies, and receives feedback.',
          },
        ],
      },
      {
        id: 4,
        title: 'Apply the knowledge',
        goal: 'Use what you learned about ' + trimmedTopic + ' in practice',
        explanation:
          'The final step is putting your knowledge to work. Application turns information into real skill.',
        estimatedMinutes: 7,
        activities: [
          {
            id: 16,
            type: 'MultipleChoice',
            question:
              'What is the best way to apply knowledge of ' +
              trimmedTopic +
              '?',
            options: [
              'Only re-read notes without doing anything',
              'Use it in a small real or practice task',
              'Wait until you know everything perfectly',
              'Memorize definitions without using them',
            ],
            correctAnswer: 'Use it in a small real or practice task',
            hint: 'Application means doing something with what you learned.',
            explanation:
              'Practice tasks help you see how ' +
              trimmedTopic +
              ' works in real situations.',
          },
          {
            id: 17,
            type: 'TrueFalse',
            question:
              'You can start applying ' +
              trimmedTopic +
              ' even if you do not know every detail yet.',
            correctAnswer: true,
            hint: 'Learning improves through practice, not perfect knowledge first.',
            explanation:
              'Small practice steps build confidence and deepen understanding over time.',
          },
          {
            id: 18,
            type: 'FillTheBlank',
            question:
              'To apply ' +
              trimmedTopic +
              ', you should try using it in a _____ situation.',
            correctAnswer: 'real',
            hint: 'Think about where this knowledge would actually be useful.',
            explanation:
              'Real or realistic practice makes learning stick much better than passive reading.',
          },
          {
            id: 19,
            type: 'FreeResponse',
            question:
              'Describe one way you could practice ' +
              trimmedTopic +
              ' this week.',
            correctAnswer:
              'Any practical activity that uses ' + trimmedTopic + ' in a real way',
            keywords: ['practice', 'apply', 'real', 'week'],
            hint: 'Keep the task small and specific.',
            explanation:
              'Planning a concrete practice step turns your journey into action.',
          },
          {
            id: 20,
            type: 'GiveYourExample',
            question:
              'Give a specific example of how you would apply ' +
              trimmedTopic +
              ' in a real task this week.',
            sampleAnswer:
              'A concrete plan showing how to use ' +
              trimmedTopic +
              ' in practice.',
            keywords: ['apply', 'practice', 'example', 'real'],
            hint: 'Describe a small, realistic action you could actually take.',
            explanation:
              'Turning knowledge into a planned action is the final step of active learning.',
          },
        ],
      },
    ],
  }
}
