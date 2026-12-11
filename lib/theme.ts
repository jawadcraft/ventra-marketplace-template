export const themeInitScript = `(function(){try{var t=localStorage.getItem("ventra-theme");if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){}})();`;

export const THEME_STORAGE_KEY = "ventra-theme";
