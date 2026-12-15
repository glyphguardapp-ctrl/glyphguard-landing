(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AlertLinkGuardPrivacy = api;
})(typeof window !== 'undefined' ? window : globalThis, function (root) {
  'use strict';

  const languages = Object.freeze([
    'en',
    'ru',
    'uk',
    'bg',
    'zh',
    'es',
    'fr',
    'ar',
    'pt',
    'de',
    'hi',
    'ko',
    'ja',
    'it',
    'tr',
    'id',
    'vi',
    'th',
    'pl',
    'nl',
    'sv',
    'no',
    'da',
    'cs',
    'ro',
    'hu',
    'fa',
    'ms',
  ]);
  const labels = [
    'English',
    'Русский',
    'Українська',
    'Български',
    '中文',
    'Español',
    'Français',
    'العربية',
    'Português',
    'Deutsch',
    'हिन्दी',
    '한국어',
    '日本語',
    'Italiano',
    'Türkçe',
    'Bahasa Indonesia',
    'Tiếng Việt',
    'ไทย',
    'Polski',
    'Nederlands',
    'Svenska',
    'Norsk',
    'Dansk',
    'Čeština',
    'Română',
    'Magyar',
    'فارسی',
    'Bahasa Melayu',
  ];
  const email = 'alertlinkguard@gmail.com';
  const mounted = new WeakMap();
  const clean = (node) => node.textContent.replace(/\s+/g, ' ').trim().split(email).join('{email}');

  function normalizeLanguage(raw) {
    const base = typeof raw === 'string' ? raw.trim().toLowerCase().split(/[-_]/)[0] : '';
    return languages.includes(base) ? base : 'en';
  }

  function validateCopy(copy, reference, path = '') {
    const fail = () => {
      throw new Error(`Incomplete privacy copy: ${path || 'root'}`);
    };
    if (reference === null) {
      if (copy !== null) fail();
      return;
    }
    if (typeof reference === 'string') {
      if (typeof copy !== 'string' || !copy.trim() || copy.length > 20000) fail();
      const markers = (text) => text.match(/\{[^{}]+\}/g)?.sort() || [];
      if (JSON.stringify(markers(copy)) !== JSON.stringify(markers(reference))) fail();
      return;
    }
    if (Array.isArray(reference)) {
      if (!Array.isArray(copy) || copy.length !== reference.length) fail();
      reference.forEach((value, i) => validateCopy(copy[i], value, `${path}.${i}`));
      return;
    }
    if (!copy || typeof copy !== 'object' || Array.isArray(copy)) fail();
    const keys = Object.keys(reference).sort();
    if (JSON.stringify(Object.keys(copy).sort()) !== JSON.stringify(keys)) fail();
    keys.forEach((key) => validateCopy(copy[key], reference[key], path ? `${path}.${key}` : key));
  }

  // This is the complete original policy, not an abbreviated privacy summary.
  // Changed markup or omitted rows must fail before any language is applied.
  function readDocument(doc) {
    const sections = Array.from(doc.querySelectorAll('article.panel'));
    return {
      documentTitle: doc.title,
      description: doc.querySelector('meta[name="description"]').content,
      title: clean(doc.querySelector('h1')),
      effective: clean(doc.querySelector('.hero-meta')),
      intro: clean(doc.querySelector('.hero-copy')),
      back: clean(doc.querySelector('.back-link span:last-child')),
      iconAlt: doc.querySelector('.logo').alt,
      language: doc.querySelector('#policyLanguageLabel')?.textContent || 'Select language',
      tableLabel: doc.querySelector('.table').getAttribute('aria-label'),
      summaries: Array.from(doc.querySelectorAll('.summary-card'), (node) =>
        Array.from(node.querySelectorAll('p'), clean),
      ),
      sections: sections.map((node) => ({
        heading: clean(node.querySelector('h2')),
        paragraphs: Array.from(node.querySelectorAll(':scope > p'), clean),
        notice: node.querySelector('.notice') ? clean(node.querySelector('.notice')) : null,
        list: Array.from(node.querySelectorAll('li'), clean),
        rows: Array.from(node.querySelectorAll('tr'), (row) => Array.from(row.children, clean)),
      })),
      footer: clean(doc.querySelector('.footer p')),
      footerContact: clean(doc.querySelector('.footer a[href^="mailto:"]')),
    };
  }

  function bindingsFor(doc) {
    const bindings = [];
    const add = (node, path, attribute) => {
      if (!node) throw new Error(`Missing policy node: ${path}`);
      bindings.push({ node, path, attribute });
    };
    add(doc.querySelector('title'), 'documentTitle');
    add(doc.querySelector('meta[name="description"]'), 'description', 'content');
    add(doc.querySelector('h1'), 'title');
    add(doc.querySelector('.hero-meta'), 'effective');
    add(doc.querySelector('.hero-copy'), 'intro');
    add(doc.querySelector('.back-link span:last-child'), 'back');
    add(doc.querySelector('.back-link'), 'back', 'aria-label');
    add(doc.querySelector('.logo'), 'iconAlt', 'alt');
    add(doc.querySelector('.table'), 'tableLabel', 'aria-label');
    doc
      .querySelectorAll('.summary-card')
      .forEach((card, i) =>
        card.querySelectorAll('p').forEach((node, j) => add(node, `summaries.${i}.${j}`)),
      );
    doc.querySelectorAll('article.panel').forEach((section, i) => {
      const base = `sections.${i}`;
      add(section.querySelector('h2'), `${base}.heading`);
      section
        .querySelectorAll(':scope > p')
        .forEach((node, j) => add(node, `${base}.paragraphs.${j}`));
      if (section.querySelector('.notice')) add(section.querySelector('.notice'), `${base}.notice`);
      section.querySelectorAll('li').forEach((node, j) => add(node, `${base}.list.${j}`));
      section
        .querySelectorAll('tr')
        .forEach((row, j) =>
          Array.from(row.children).forEach((node, k) => add(node, `${base}.rows.${j}.${k}`)),
        );
    });
    add(doc.querySelector('.footer p'), 'footer');
    doc
      .querySelectorAll('.footer a')
      .forEach((node) =>
        add(node, node.getAttribute('href').startsWith('mailto:') ? 'footerContact' : 'back'),
      );
    return bindings;
  }

  function assertCoverage(doc, bindings) {
    const walker = doc.createTreeWalker(doc.body, 4);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    const uncovered = textNodes.find(
      (node) =>
        node.textContent.trim() &&
        !node.parentElement.closest('script, style, #policyLanguageSelect') &&
        !(
          node.parentElement.matches('.back-link > span:first-child') &&
          node.textContent.trim() === '←'
        ) &&
        !bindings.some((binding) => !binding.attribute && binding.node.contains(node)),
    );
    if (uncovered) throw new Error('Untranslated policy content is not bound');
  }

  function mount(options = {}) {
    const doc = options.document || root.document;
    if (mounted.has(doc)) return mounted.get(doc);
    const win = doc.defaultView;
    const copies = options.copies || root.AlertLinkGuardPrivacyCopy;
    if (!copies?.en) throw new Error('English privacy reference is required');
    Object.entries(copies).forEach(([lang, value]) => {
      if (!languages.includes(lang)) throw new Error('Unsupported privacy copy');
      validateCopy(value, copies.en);
    });
    const snapshot = readDocument(doc);
    validateCopy(snapshot, copies.en);
    if (JSON.stringify(snapshot) !== JSON.stringify(copies.en)) {
      // Compare independent of JSON property insertion order.
      const compare = (a, b) =>
        typeof b === 'string' || b === null
          ? a === b
          : Object.keys(b).every((key) => compare(a[key], b[key]));
      if (!compare(snapshot, copies.en)) throw new Error('English policy reference is stale');
    }
    const bindings = bindingsFor(doc);
    assertCoverage(doc, bindings);
    bindings.forEach(({ node }) => {
      for (const link of node.querySelectorAll('a')) {
        if (link.getAttribute('href') !== `mailto:${email}`)
          throw new Error('Unexpected link in policy text');
      }
    });
    const toolbar = doc.createElement('div');
    toolbar.className = 'policy-toolbar';
    const label = doc.createElement('label');
    label.htmlFor = 'policyLanguageSelect';
    const labelText = doc.createElement('span');
    labelText.id = 'policyLanguageLabel';
    const selector = doc.createElement('select');
    selector.id = 'policyLanguageSelect';
    languages.forEach((lang, i) => {
      const option = doc.createElement('option');
      option.value = lang;
      option.textContent = labels[i];
      // Incomplete staged translations cannot silently become English.
      option.disabled = !copies[lang];
      selector.append(option);
    });
    label.append(labelText, selector);
    toolbar.append(label);
    doc.querySelector('.back-link').after(toolbar);
    const style = doc.createElement('style');
    style.textContent =
      '.policy-toolbar{display:flex;justify-content:flex-end;margin:0 0 16px}.policy-toolbar label{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.policy-toolbar select{min-height:44px;max-width:100%;padding:8px 12px;border:1px solid #6b83a4;border-radius:12px;background:#122441;color:#fff;font:inherit}.policy-toolbar select:focus-visible{outline:3px solid #67d3ff;outline-offset:3px}.table th,.table td{text-align:start}html[dir="rtl"] .back-link>span:first-child{transform:scaleX(-1)}';
    doc.head.append(style);
    bindings.push(
      { node: labelText, path: 'language' },
      { node: selector, path: 'language', attribute: 'aria-label' },
    );
    const valueAt = (copy, path) => path.split('.').reduce((value, key) => value[key], copy);

    function applyLanguage(raw) {
      const lang = normalizeLanguage(raw);
      const copy = copies[lang];
      if (!copy) throw new Error(`Privacy translation not ready: ${lang}`);
      validateCopy(copy, copies.en);
      validateCopy(readDocument(doc), copies.en);
      assertCoverage(doc, bindings);
      // Validate every binding before mutation: no mixed-language partial state.
      const values = bindings.map((binding) => ({
        ...binding,
        value: valueAt(copy, binding.path),
      }));
      if (values.some((binding) => typeof binding.value !== 'string'))
        throw new Error('Invalid privacy binding');
      values.forEach(({ node, attribute, value }) => {
        if (!attribute && value.includes('{email}')) {
          const link = node.querySelector('a');
          if (!link || link.getAttribute('href') !== `mailto:${email}`)
            throw new Error('Missing privacy contact link');
        }
      });
      values.forEach(({ node, path, attribute, value }) => {
        if (attribute) node.setAttribute(attribute, value);
        else if (value.includes('{email}')) {
          const link = node.querySelector('a');
          if (!link || link.getAttribute('href') !== `mailto:${email}`)
            throw new Error('Missing privacy contact link');
          const [before, after] = value.split('{email}');
          node.replaceChildren(doc.createTextNode(before), link, doc.createTextNode(after));
        } else node.textContent = value;
        node.dataset.policyKey = path;
      });
      selector.value = lang;
      doc.documentElement.lang = lang;
      doc.documentElement.dir = ['ar', 'fa'].includes(lang) ? 'rtl' : 'ltr';
      const url = new URL(win.location.href);
      url.searchParams.set('lang', lang);
      win.history.replaceState({}, '', url.toString());
      const back = new URL('./index.html', url);
      back.searchParams.set('lang', lang);
      doc.querySelector('.back-link').href = back.toString();
      doc.querySelectorAll('.footer a').forEach((link) => {
        if (!link.getAttribute('href').startsWith('mailto:')) link.href = back.toString();
      });
      return lang;
    }
    selector.addEventListener('change', (event) => applyLanguage(event.target.value));
    const controller = Object.freeze({ applyLanguage });
    const requested = new URL(win.location.href).searchParams.get('lang') || win.navigator.language;
    applyLanguage(requested);
    mounted.set(doc, controller);
    return controller;
  }

  return Object.freeze({
    languages,
    normalizeLanguage,
    validateCopy,
    readDocument,
    bindingsFor,
    assertCoverage,
    mount,
  });
});
