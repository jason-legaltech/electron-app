const versions = window.electronAPI && window.electronAPI.versions;

if (versions) {
  document.querySelector('#electron-version').textContent = versions.electron;
  document.querySelector('#chrome-version').textContent = versions.chrome;
  document.querySelector('#node-version').textContent = versions.node;
}

const counterButton = document.querySelector('#counter');
const status = document.querySelector('#status');
let count = 0;

counterButton.addEventListener('click', () => {
  count += 1;
  counterButton.textContent = `Clicks: ${count}`;
  status.textContent = count === 1 ? 'It works.' : 'Still working.';
});
