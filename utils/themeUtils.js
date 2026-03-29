export function applyTheme(theme) {
  if (typeof document !== 'undefined') {
    document.body.className = 'theme-' + theme;
  }
}
