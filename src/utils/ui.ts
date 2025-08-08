export function showLoadingSpinner() {
  const spinner = document.createElement('div');
  spinner.className = 'loading-spinner';
  document.body.appendChild(spinner);
}

export function hideLoadingSpinner() {
  const spinner = document.querySelector('.loading-spinner');
  if (spinner) {
    spinner.remove();
  }
}
