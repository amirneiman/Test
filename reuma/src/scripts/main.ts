/**
 * The only client JS: accordion, sticky bar, form, and draft-mode helpers.
 * No libraries. Budget < 15 KB.
 */

/* Draft: inert links/forms explain themselves in an in-page notice (alert() is
   blocked in sandboxed previews and some webviews). Only ever triggered in draft mode. */
let toastTimer: number | undefined;
function devNotice(msg: string) {
  let t = document.getElementById('dev-notice');
  if (!t) {
    t = document.createElement('div');
    t.id = 'dev-notice';
    t.setAttribute('role', 'status');
    t.style.cssText =
      'position:fixed;inset-inline:12px;top:12px;z-index:70;max-width:440px;margin-inline:auto;' +
      'padding:14px 16px;background:#fffdf8;border:1px dashed var(--clay);color:var(--ink);' +
      'font:15px/1.5 var(--font-body);box-shadow:0 6px 24px rgb(46 38 32/.14)';
    document.body.append(t);
  }
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => (t!.hidden = true), 4500);
}

document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-dev-alert]');
  if (!a) return;
  e.preventDefault();
  devNotice(a.dataset.devAlert!);
});

const store = {
  get: (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch { /* unavailable */ } },
};

const badge = document.querySelector<HTMLElement>('[data-draft-badge]');
if (badge) {
  if (store.get('draft-badge') === 'off') badge.hidden = true;
  badge.querySelector('[data-draft-dismiss]')?.addEventListener('click', () => {
    badge.hidden = true;
    store.set('draft-badge', 'off');
  });
}

/* Accordion — closed by default, aria-expanded kept in sync. */
document.querySelectorAll<HTMLElement>('[data-accordion]').forEach((acc) => {
  const buttons = [...acc.querySelectorAll<HTMLButtonElement>('button[aria-controls]')];
  const panelOf = (b: HTMLButtonElement) => document.getElementById(b.getAttribute('aria-controls')!)!;
  const set = (b: HTMLButtonElement, open: boolean) => {
    b.setAttribute('aria-expanded', String(open));
    const p = panelOf(b);
    p.classList.toggle('is-open', open);
    p.inert = !open;
  };
  buttons.forEach((b) => {
    set(b, false);
    b.addEventListener('click', () => set(b, b.getAttribute('aria-expanded') !== 'true'));
    b.addEventListener('keydown', (e) => {
      const i = buttons.indexOf(b);
      const go = (j: number) => { e.preventDefault(); buttons[(j + buttons.length) % buttons.length].focus(); };
      if (e.key === 'ArrowDown') go(i + 1);
      else if (e.key === 'ArrowUp') go(i - 1);
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(buttons.length - 1);
    });
  });
});

/* Sticky bar — only after S3 has scrolled past, hidden again over S8's own buttons. */
const bar = document.querySelector<HTMLElement>('[data-sticky]');
const marker = document.getElementById('after-category');
const contact = document.querySelector('[data-contact]');
if (bar && marker && 'IntersectionObserver' in window) {
  let past = false;
  let atContact = false;
  const render = () => {
    const show = past && !atContact;
    bar.classList.toggle('is-visible', show);
    bar.setAttribute('aria-hidden', String(!show));
  };
  new IntersectionObserver(([en]) => {
    past = !en.isIntersecting && en.boundingClientRect.top < 0;
    render();
  }).observe(marker);
  if (contact) {
    new IntersectionObserver(([en]) => {
      atContact = en.isIntersecting;
      render();
    }, { rootMargin: '0px 0px -20% 0px' }).observe(contact);
  }
}

/* Form — inline validation in the brand voice, fetch POST, inline success. */
const form = document.querySelector<HTMLFormElement>('[data-form]');
if (form) {
  form.noValidate = true;
  const d = form.dataset;
  const success = document.querySelector<HTMLElement>('[data-form-success]')!;
  const formErr = form.querySelector<HTMLElement>('[data-form-error]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const name = form.elements.namedItem('name') as HTMLInputElement;
  const phone = form.elements.namedItem('phone') as HTMLInputElement;

  const setErr = (el: HTMLInputElement, msg: string) => {
    el.setAttribute('aria-invalid', String(!!msg));
    document.getElementById(`${el.id}-err`)!.textContent = msg;
  };
  const check = () => {
    const errs: [HTMLInputElement, string][] = [
      [name, name.value.trim() ? '' : d.msgName!],
      [
        phone,
        !phone.value.trim()
          ? d.msgPhone!
          : phone.value.replace(/\D/g, '').length < 9 ? d.msgPhoneInvalid! : '',
      ],
    ];
    errs.forEach(([el, m]) => setErr(el, m));
    return errs.find(([, m]) => m)?.[0];
  };
  [name, phone].forEach((el) =>
    el.addEventListener('blur', () => { if (el.getAttribute('aria-invalid') === 'true') check(); }),
  );

  const done = () => {
    form.hidden = true;
    success.hidden = false;
    success.focus();
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formErr.textContent = '';
    const bad = check();
    if (bad) { bad.focus(); return; }
    if (d.devAlert) { devNotice(d.devAlert); done(); return; }

    const label = submit.textContent;
    submit.disabled = true;
    submit.textContent = d.sending!;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(String(res.status));
      done();
    } catch {
      formErr.textContent = d.msgNetwork!;
      submit.disabled = false;
      submit.textContent = label;
    }
  });
}
