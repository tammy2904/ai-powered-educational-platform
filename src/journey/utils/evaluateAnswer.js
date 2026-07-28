function normalizeText(text) {
  return String(text || '').trim().toLowerCase()
}

function includesKeyword(text, keywords) {
  const normalized = normalizeText(text)

  return (keywords || []).some((keyword) =>
    normalized.includes(keyword.toLowerCase())
  )
}

function includesExamplePhrase(text) {
  const normalized = normalizeText(text)
  const phrases = ['for example', 'example', 'for instance']

  return phrases.some((phrase) => normalized.includes(phrase))
}

function buildKeywordHint(keywords) {
  if (!keywords || keywords.length === 0) {
    return ''
  }

  return ' Try to include one key concept such as "' + keywords[0] + '".'
}

export function evaluateAnswer(activity, userAnswer) {
  const type = activity.type

  if (type === 'MultipleChoice') {
    const isCorrect = userAnswer === activity.correctAnswer

    return {
      isCorrect,
      feedback: isCorrect
        ? 'Correct! Well done.'
        : 'Not quite. Review the explanation and think about the main idea again.',
      earnedXp: isCorrect ? 10 : 0,
    }
  }

  if (type === 'TrueFalse') {
    const isCorrect = userAnswer === activity.correctAnswer

    return {
      isCorrect,
      feedback: isCorrect
        ? 'Correct! Well done.'
        : 'Not quite. Read the explanation and reconsider the statement carefully.',
      earnedXp: isCorrect ? 10 : 0,
    }
  }

  if (type === 'FillTheBlank') {
    const isCorrect =
      normalizeText(userAnswer) === normalizeText(activity.correctAnswer)

    return {
      isCorrect,
      feedback: isCorrect
        ? 'Correct! Well done.'
        : 'Not quite. Check the hint and try to recall the missing word or phrase.',
      earnedXp: isCorrect ? 10 : 0,
    }
  }

  if (type === 'FreeResponse') {
    const answer = String(userAnswer || '').trim()
    const length = answer.length
    const hasKeywords = includesKeyword(answer, activity.keywords)
    const isCorrect = length >= 40

    if (isCorrect) {
      return {
        isCorrect: true,
        feedback: hasKeywords
          ? 'Strong answer! You explained your thinking clearly and included important key concepts.'
          : 'Good answer! You gave enough detail. Including a key concept would make it even stronger.',
        earnedXp: 15,
      }
    }

    return {
      isCorrect: false,
      feedback:
        'Try to explain the idea in more detail (at least 40 characters).' +
        buildKeywordHint(activity.keywords),
      earnedXp: 0,
    }
  }

  if (type === 'TeachBack') {
    const answer = String(userAnswer || '').trim()
    const length = answer.length
    const hasKeywords = includesKeyword(answer, activity.keywords)
    const isCorrect = length >= 60 && hasKeywords

    if (isCorrect) {
      return {
        isCorrect: true,
        feedback:
          'Excellent teach-back! You explained the idea clearly, as if teaching a friend.',
        earnedXp: 15,
      }
    }

    let feedback = 'Try to explain the idea in more detail and include one key concept from the checkpoint.'

    if (length < 60) {
      feedback =
        'Your explanation needs more depth (at least 60 characters). Pretend you are teaching a friend who has never heard of this topic.'
    } else if (!hasKeywords) {
      feedback =
        'Good length, but try to include at least one key concept from this checkpoint in your explanation.'
    }

    return {
      isCorrect: false,
      feedback: feedback + buildKeywordHint(activity.keywords),
      earnedXp: 0,
    }
  }

  if (type === 'GiveYourExample') {
    const answer = String(userAnswer || '').trim()
    const length = answer.length
    const hasKeywords = includesKeyword(answer, activity.keywords)
    const hasExample = includesExamplePhrase(answer)
    const isCorrect = length >= 40 && (hasExample || hasKeywords)

    if (isCorrect) {
      return {
        isCorrect: true,
        feedback:
          'Great example! Connecting the topic to a real situation helps learning stick.',
        earnedXp: 15,
      }
    }

    let feedback =
      'Try to give a concrete example with more detail (at least 40 characters).'

    if (length >= 40 && !hasExample && !hasKeywords) {
      feedback =
        'Add a clear example phrase such as "for example" and connect it to the topic.'
    }

    return {
      isCorrect: false,
      feedback: feedback + buildKeywordHint(activity.keywords),
      earnedXp: 0,
    }
  }

  if (type === 'FixTheMisconception') {
    const answer = String(userAnswer || '').trim()
    const length = answer.length
    const hasKeywords = includesKeyword(answer, activity.keywords)
    const isCorrect = length >= 50 && hasKeywords

    if (isCorrect) {
      return {
        isCorrect: true,
        feedback:
          'Well corrected! You replaced the misconception with a stronger understanding of how learning really works.',
        earnedXp: 20,
      }
    }

    let feedback =
      'Try to explain the idea in more detail and include one key concept from the checkpoint.'

    if (length < 50) {
      feedback =
        'Your correction needs more detail (at least 50 characters). Explain why the original statement is misleading.'
    } else if (!hasKeywords) {
      feedback =
        'Good start, but include ideas like understanding, practice, or feedback to show why the misconception is wrong.'
    }

    return {
      isCorrect: false,
      feedback,
      earnedXp: 0,
    }
  }

  return {
    isCorrect: false,
    feedback: 'This activity type is not supported yet.',
    earnedXp: 0,
  }
}
