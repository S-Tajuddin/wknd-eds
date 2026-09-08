export default function decorate(block) {
  [...block.querySelectorAll(':scope > div')].forEach((row, i) => {
    const [question, answer] = [...row.children];
    if (!question || !answer) return;
    const details = document.createElement('details');
    if (i === 0) details.open = true;
    const summary = document.createElement('summary');
    question.classList.add('accordion-question');
    answer.classList.add('accordion-answer');
    summary.append(question);
    details.append(summary, answer);
    row.replaceWith(details);
  });
}
