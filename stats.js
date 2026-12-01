// Scores use each anonymous browser identity's last saved answer for each question.
export function calculateSummary(questionVotes, correctAnswers) {
  const allUsers = new Set();
  const perQuestion = questionVotes.map((entries, i) => {
    const valid = Object.entries(entries || {}).filter(([, answer]) => Number.isInteger(answer) && answer >= 0 && answer <= 3);
    for (const [id] of valid) allUsers.add(id);
    const correct = correctAnswers?.[i];
    const configured = Number.isInteger(correct) && correct >= 0 && correct <= 3;
    const right = configured ? valid.filter(([, answer]) => answer === correct).length : null;
    return { answered: valid.length, right, percent: configured && valid.length ? Math.round(right * 100 / valid.length) : null };
  });
  const complete = Array.from({length: 5}, (_, i) => correctAnswers?.[i]).every(v => Number.isInteger(v) && v >= 0 && v <= 3);
  const scores = Array(6).fill(0);
  if (complete) for (const id of allUsers) {
    let score = 0;
    for (let i=0; i<5; i++) if (questionVotes[i]?.[id] === correctAnswers[i]) score++;
    scores[score]++;
  }
  return { participants: allUsers.size, perQuestion, complete, scores };
}
