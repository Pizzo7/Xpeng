/**
 * Keep the white page theme before paint.
 */
export function ThemeScript() {
  const code = `(function(){try{localStorage.removeItem('xpeng-ghana-theme');}catch(e){}document.documentElement.setAttribute('data-theme','light');})();`;

  return (
    <script
      id="xpeng-theme-init"
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
