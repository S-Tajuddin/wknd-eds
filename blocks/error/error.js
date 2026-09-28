/**
 * Decorate block: error
 * Autonomous repair for DOM parity & functional interactivity
 * @param {Element} block
 */
export default function decorate(block) {
  if (!block) return;
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('error-content');
    const cols = [...row.children];
    if (cols[0]) cols[0].classList.add('error-body');
    if (cols[1]) cols[1].classList.add('error-image');
  }
  const buttons = block.querySelectorAll('a');
  buttons.forEach((btn) => btn.classList.add('button'));
  block.dataset.blockStatus = 'loaded';
}
