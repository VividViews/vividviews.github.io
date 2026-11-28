'use strict';
const themeButton = document.querySelector('.theme-toggle');
function updateThemeLabel() { themeButton?.setAttribute('aria-label', document.documentElement.dataset.theme === 'dark' ? 'Switch to light appearance' : 'Switch to dark appearance'); }
updateThemeLabel();
themeButton?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('vividviews-appearance', next); } catch (_) {}
  updateThemeLabel();
});
document.querySelectorAll('.mobile-nav a').forEach(link => link.addEventListener('click', () => { link.closest('details').open = false; }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.mobile-nav[open]').forEach(menu => { menu.open = false; menu.querySelector('summary').focus(); }); });
const previewTabs = [...document.querySelectorAll('[data-preview]')];
function selectPreview(tab, focus = false) {
  previewTabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
  if (focus) tab.focus();
}
previewTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectPreview(tab));
  tab.addEventListener('keydown', e => {
    const moves = {ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};
    let target;
    if (e.key in moves) target = (index + moves[e.key] + previewTabs.length) % previewTabs.length;
    if (e.key === 'Home') target = 0;
    if (e.key === 'End') target = previewTabs.length - 1;
    if (target !== undefined) { e.preventDefault(); selectPreview(previewTabs[target], true); }
  });
});
const galleryDialog = document.querySelector('.image-dialog');
document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
  const full = document.getElementById('gallery-full');
  full.src = button.dataset.gallery;
  full.alt = button.querySelector('img').alt;
  document.getElementById('image-caption').textContent = button.dataset.caption;
  galleryDialog.showModal();
}));
document.querySelector('.dialog-close')?.addEventListener('click', () => galleryDialog.close());
galleryDialog?.addEventListener('click', e => { if (e.target === galleryDialog) { const r=galleryDialog.getBoundingClientRect(); if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) galleryDialog.close(); } });
const contactForm = document.querySelector('#contact-form');
function selectInterest(value) { const select=contactForm?.elements.service; if (select && [...select.options].some(o=>o.value===value)) select.value=value; }
selectInterest(new URLSearchParams(location.search).get('interest'));
document.querySelectorAll('[data-interest]').forEach(link=>link.addEventListener('click',()=>selectInterest(link.dataset.interest)));
contactForm?.addEventListener('submit', async event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const button = contactForm.querySelector('button[type="submit"]');
  const status = document.getElementById('form-status');
  button.disabled = true; button.textContent='Sending…'; status.textContent='';
  try {
    const response = await fetch(contactForm.action, {method:'POST',body:new FormData(contactForm),headers:{Accept:'application/json'}});
    if (!response.ok) throw new Error('Could not send');
    status.textContent='Thank you. Your message has been sent.'; contactForm.reset();
  } catch (_) { status.textContent='Your message could not be sent. Please try again or email chris@vividviews.co.'; }
  finally { button.disabled=false; button.textContent='Send your message'; }
});
