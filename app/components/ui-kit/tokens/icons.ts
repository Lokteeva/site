// SVG-спрайт с иконками

export const iconsSprite = `
<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
  <symbol id="icon-arrow-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M5 12h14" />
    <path d="M12 5l7 7-7 7" />
  </symbol>

  <symbol id="icon-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </symbol>

  <symbol id="icon-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </symbol>

  <symbol id="icon-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </symbol>

  <symbol id="icon-star" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </symbol>

  <symbol id="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </symbol>

  <symbol id="icon-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </symbol>

  <symbol id="icon-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </symbol>

  <symbol id="icon-logo-small" viewBox="0 0 18 18" fill="currentColor">
    <path d="M7.59804 0V2.65836C3.40758 2.65836 0 6.06933 0 10.262H2.65697C2.65697 12.9882 4.87327 15.2072 7.59966 15.2072V17.8656C11.7901 17.8656 15.1977 14.4546 15.1977 10.2636H17.8547C17.8547 4.6061 13.2542 0.00323009 7.59966 0.00323009V0H7.59804ZM12.5391 10.2604C12.5391 12.9866 10.3228 15.204 7.59804 15.204V12.5457C6.33897 12.5457 5.31395 11.5201 5.31395 10.2604H2.65697C2.65697 7.53418 4.87327 5.31672 7.59804 5.31672V2.65836C11.7869 2.65836 15.1945 6.06772 15.1945 10.2588H12.5375L12.5391 10.2604Z" />
  </symbol>
</svg>
` as const

export const iconNames = [
  'arrow-right',
  'home',
  'search',
  'heart',
  'star',
  'check',
  'x',
  'menu',
  'logo-small',
] as const
