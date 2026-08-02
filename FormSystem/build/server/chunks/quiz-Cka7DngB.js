function scoreQuiz(def, entryData) {
  if (!def.quizMode) {
    return { score: 0, maxScore: 0, percentage: 0, passed: false, fieldResults: [], message: "" };
  }
  let totalScore = 0;
  let maxScore = def.quizMaxScore ?? 0;
  const fieldResults = [];
  for (const field of def.fields) {
    if (!field.quizPoints || !field.quizCorrectAnswer) continue;
    const points = field.quizPoints;
    const correct = field.quizCorrectAnswer;
    const userAnswer = entryData[field.name];
    let earned = 0;
    let isCorrect = false;
    if (Array.isArray(correct)) {
      const userArr = Array.isArray(userAnswer) ? userAnswer : [String(userAnswer ?? "")];
      isCorrect = correct.every((a) => userArr.includes(a)) && userArr.every((a) => correct.includes(a));
    } else {
      isCorrect = String(userAnswer ?? "").trim().toLowerCase() === String(correct).trim().toLowerCase();
    }
    if (isCorrect) earned = points;
    totalScore += earned;
    if (!def.quizMaxScore) maxScore += points;
    fieldResults.push({
      fieldName: field.name,
      label: field.label,
      points,
      earned,
      isCorrect,
      correctAnswer: correct,
      userAnswer
    });
  }
  const percentage = maxScore > 0 ? Math.round(totalScore / maxScore * 100) : 0;
  const passingScore = def.quizResultDisplay?.passingScore ?? Math.ceil(maxScore * 0.6);
  const passed = totalScore >= passingScore;
  let message = "";
  if (def.quizResultDisplay?.showFeedback) {
    message = passed ? def.quizResultDisplay.passMessage ?? `合格！${totalScore}/${maxScore}点 (${percentage}%)` : def.quizResultDisplay.failMessage ?? `不合格。${totalScore}/${maxScore}点 (${percentage}%) - 合格点: ${passingScore}点`;
  }
  return { score: totalScore, maxScore, percentage, passed, fieldResults, message };
}
async function sendQuizFeedbackEmail(to, formTitle, quizScore) {
  const { percentage, score, maxScore, passed, fieldResults, message } = quizScore;
  const incorrectFields = fieldResults.filter((f) => !f.isCorrect);
  const feedbackLines = incorrectFields.map(
    (f) => `【${f.label}】正解: ${Array.isArray(f.correctAnswer) ? f.correctAnswer.join(", ") : f.correctAnswer}`
  );
  const body = [
    `「${formTitle}」の採点結果をお知らせします。`,
    "",
    `得点: ${score} / ${maxScore} 点 (${percentage}%)`,
    `結果: ${passed ? "合格" : "不合格"}`,
    message ? `メッセージ: ${message}` : "",
    "",
    incorrectFields.length > 0 ? "--- 不正解の問題 ---" : "",
    ...feedbackLines
  ].filter((l) => l !== null).join("\n");
  try {
    const { sendEmailViaTemplate } = await import('./notification-B9eGA6_R.js').then((n) => n.n);
    if (typeof sendEmailViaTemplate === "function") {
      await sendEmailViaTemplate({ to: [to], subject: `採点結果: ${formTitle}`, body });
    }
  } catch {
    console.log("[quiz] フィードバックメール:", to, body.slice(0, 100));
  }
}

export { scoreQuiz, sendQuizFeedbackEmail };
//# sourceMappingURL=quiz-Cka7DngB.js.map
