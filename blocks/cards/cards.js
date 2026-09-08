export default function decorate(block) {
  const rows = [...block.querySelectorAll(':scope > div')];
  const paths = [];
  rows.forEach((row) => {
    const m = (row.textContent || '').match(/\/content\/experience-fragments\/[^\s"']+/);
    if (m) paths.push(m[0]);
  });
  if (!paths.length) {
    paths.push(...(block.textContent.match(/\/content\/experience-fragments\/[^\s"']+/g) || []));
  }
  block.textContent = '';
  paths.forEach((path) => {
    const segs = path.split('/').filter(Boolean);
    const slug = segs.length > 1 ? segs[segs.length - 2] : segs[0];
    const name = slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const card = document.createElement('div');
    card.className = 'cards-card';
    const title = document.createElement('h3');
    title.textContent = name;
    const ref = document.createElement('a');
    ref.href = path;
    ref.textContent = 'View profile';
    card.append(title, ref);
    block.append(card);
  });
}
