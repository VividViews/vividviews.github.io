'use strict';
try { const saved = localStorage.getItem('vividviews-appearance'); if (saved === 'dark' || saved === 'light') document.documentElement.dataset.theme = saved; } catch (_) { /* Private browsing may disable storage. */ }
