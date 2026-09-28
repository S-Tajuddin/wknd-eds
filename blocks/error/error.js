/**
 * Decorate error block
 * @param {Element} block
 */
export default function decorate(block) {
  if (!block) return;
  const h1 = block.querySelector('h1') || document.querySelector('main h1');
  if (h1 && !h1.classList.contains('error-title')) {
    h1.classList.add('error-title');
  }
  const buttons = block.querySelectorAll('a');
  buttons.forEach((btn) => btn.classList.add('button'));
  block.dataset.blockStatus = 'loaded';
}
