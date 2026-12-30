const series = {
  clicks: [36, 42, 39, 62, 51, 44, 50, 69, 65, 78, 74, 94, 88, 106],
  sessions: [
    180, 154, 198, 231, 206, 239, 220, 206, 256, 278, 302, 319, 294, 350,
  ],
};
const graph = document.querySelector('#trend');
const value = document.querySelector('#total');
const source = document.querySelector('#source');
const buttons = document.querySelectorAll('[data-metric]');
function display(metric) {
  const data = series[metric];
  const sum = (offset) =>
    data.slice(offset, offset + 7).reduce((a, b) => a + b, 0);
  const previous = sum(0),
    current = sum(7);
  const points = data.map((n, i) => [
    10 + 32 * i,
    164 - (142 * n) / Math.max(...data),
  ]);
  const path = 'M' + points.map((pair) => pair.join(' ')).join(' L');
  graph.querySelector('path.line').setAttribute('d', path);
  graph.querySelector('path.area').setAttribute('d', path + ' V164 H10 Z');
  graph.querySelector('circle').setAttribute('cy', points.at(-1)[1]);
  graph.setAttribute(
    'aria-label',
    'Illustrative daily ' +
      metric +
      ' over two weeks, from ' +
      data[0] +
      ' to ' +
      data.at(-1) +
      '.',
  );
  value.textContent = current.toLocaleString('en-US');
  source.textContent =
    metric === 'clicks' ? 'Search Console' : 'Google Analytics 4';
  document.querySelector('#change').textContent =
    '+' + ((current / previous - 1) * 100).toFixed(1) + '%';
  document.querySelector('#previous').textContent =
    previous.toLocaleString('en-US') + ' the week before';
  for (const b of buttons)
    b.setAttribute('aria-pressed', String(b.dataset.metric === metric));
}
for (const b of buttons)
  b.addEventListener('click', () => display(b.dataset.metric));
display('clicks');
