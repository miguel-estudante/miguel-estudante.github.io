export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = getComputedStyle(root).colorScheme === 'dark' ? 'light' : 'dark';
    // Switch every colour at once instead of letting hover transitions lag behind.
    root.classList.add('switching');
    root.style.colorScheme = next;
    void document.body.offsetHeight; // applies the new colours before transitions return
    requestAnimationFrame(() => root.classList.remove('switching'));
    localStorage.setItem('theme', next);
  };

  return (
    <button type="button" className="theme" onClick={toggle} aria-label="Switch between light and dark">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  );
}
