// 能做动效的浏览器才加 js 标记；没有这个标记时，所有内容直接显示。
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) document.documentElement.className = 'js';
