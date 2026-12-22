#!/usr/bin/env node
// scripts/verify-seo.mjs: checks the Bgentic brief's launch checklist against a running server.
// Usage: npm run build && npm run start, then: node scripts/verify-seo.mjs   (BASE_URL=http://localhost:3000 by default)
const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const SITE = 'https://www.bgentic.io';
const POSTS = ['ai-automation-for-mechanics-and-tradies', 'what-is-aeo', 'small-business-crm-australia'];
const PAGES = ['/', '/services', '/case-studies', '/pricing', '/contact', '/terms', '/privacy', '/about', '/blog', '/referral', ...POSTS.map((s) => `/blog/${s}`)];
const DRAFTS = [
  '/blog/ai-receptionist-handover',
  '/blog/missed-call-text-back',
  '/blog/one-record-per-customer',
  '/blog/website-enquiry-to-pipeline',
];

let failures = 0;
let warnings = 0;
const fail = (where, msg) => { failures++; console.log(`  ✗ ${where}: ${msg}`); };
const warn = (where, msg) => { warnings++; console.log(`  ! ${where}: ${msg}`); };
const ok = (where, msg) => console.log(`  ✓ ${where}: ${msg}`);

const decode = (s) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&amp;/g, '&');
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
  return m ? decode(m[2] ?? m[3] ?? '') : null;
};
const metaContent = (html, key) => {
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    if (attr(tag, 'name') === key || attr(tag, 'property') === key) return attr(tag, 'content');
  }
  return null;
};
const linkHref = (html, rel) => {
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    if ((attr(tag, 'rel') || '').split(/\s+/).includes(rel)) return attr(tag, 'href');
  }
  return null;
};
const titleOf = (html) => {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? decode(m[1]).trim() : '';
};
const jsonLd = (html) => {
  const out = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    try {
      const d = JSON.parse(m[1]);
      for (const x of Array.isArray(d) ? d : [d]) {
        if (x && x['@graph']) out.push(...x['@graph']);
        else out.push(x);
      }
    } catch (e) {
      out.push({ __parseError: e.message });
    }
  }
  return out;
};
const typesOf = (x) => [].concat(x?.['@type'] || []);
const visibleText = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<\/?(a|strong|em|b|i|span|code|abbr|time|mark|small)\b[^>]*>/gi, '')
      .replace(/<[^>]+>/g, ' ')
  ).replace(/\s+/g, ' ');
const get = async (path) => {
  try {
    const res = await fetch(BASE + path, { redirect: 'manual' });
    return { status: res.status, type: res.headers.get('content-type') || '', text: await res.text() };
  } catch (e) {
    return { status: 0, type: '', text: '', error: e.message };
  }
};
try {
  await fetch(BASE + '/');
} catch (e) {
  console.error(`Can't reach ${BASE}. Start the production server first (build, then start). ${e.message}`);
  process.exit(2);
}

const pageHtml = {};
const titles = new Map();
for (const path of PAGES) {
  console.log(`\n${path}`);
  const r = await get(path);
  if (r.status !== 200) { fail(path, `status ${r.status}`); continue; }
  const html = r.text;
  pageHtml[path] = html;

  const t = titleOf(html);
  if (titles.has(t)) fail(path, `title duplicates ${titles.get(t)}: "${t}"`);
  titles.set(t, path);
  if (t.length >= 45 && t.length <= 60) ok(path, `title ${t.length} chars`);
  else fail(path, `title ${t.length} chars: "${t}"`);
  if ((t.match(/Bgentic/g) || []).length > 1) fail(path, `"Bgentic" appears more than once in "${t}" (R14)`);

  const d = metaContent(html, 'description') || '';
  if (d && d.length < 160) ok(path, `description ${d.length} chars`);
  else fail(path, `description ${d.length} chars`);

  const want = path === '/' ? [SITE, `${SITE}/`] : [SITE + path];
  const canon = linkHref(html, 'canonical');
  if (want.includes(canon)) ok(path, `canonical ${canon}`);
  else fail(path, `canonical is ${canon}, want ${want[0]}`);

  const robots = (metaContent(html, 'robots') || '').toLowerCase();
  if (robots.includes('noindex')) fail(path, `robots meta is "${robots}"`);
  else ok(path, `robots "${robots || '(none: defaults to index)'}"`);

  for (const k of ['og:title', 'og:description', 'og:url', 'og:image', 'og:site_name', 'og:locale', 'twitter:card']) {
    if (!metaContent(html, k)) fail(path, `missing ${k}`);
  }
  const ogUrl = metaContent(html, 'og:url');
  if (ogUrl && !want.includes(ogUrl)) fail(path, `og:url is ${ogUrl}`);
  if (metaContent(html, 'og:locale') && metaContent(html, 'og:locale') !== 'en_AU') fail(path, 'og:locale should be en_AU');
  if (metaContent(html, 'twitter:card') && metaContent(html, 'twitter:card') !== 'summary_large_image') fail(path, 'twitter:card should be summary_large_image');
  const ogImage = metaContent(html, 'og:image');
  if (metaContent(html, 'og:image:width') !== '1200' || metaContent(html, 'og:image:height') !== '630') fail(path, 'og:image:width/height should be 1200 × 630');
  if (ogImage) {
    const imgPath = ogImage.replace(/^https?:\/\/[^/]+/, '');
    const ir = await get(imgPath);
    if (ir.status !== 200 || !ir.type.startsWith('image/')) fail(path, `og:image ${imgPath} returns ${ir.status} ${ir.type}`);
  }

  const lang = (html.match(/<html[^>]*\slang=["']([^"']+)/i) || [])[1];
  if (lang !== 'en-AU') fail(path, `html lang is ${lang}`);

  const ld = jsonLd(html);
  const types = ld.flatMap(typesOf);
  ld.filter((x) => x.__parseError).forEach((x) => fail(path, `JSON-LD parse error: ${x.__parseError}`));
  const orgCount = ld.filter((x) => x['@id'] === `${SITE}/#organization`).length;
  if (orgCount === 1) ok(path, 'Organization schema (once)');
  else fail(path, `Organization schema found ${orgCount} times (want exactly 1)`);
  if (path !== '/') {
    if (types.includes('BreadcrumbList')) ok(path, 'BreadcrumbList schema');
    else fail(path, 'missing BreadcrumbList schema');
  }

  if (path.startsWith('/blog/')) {
    for (const ty of ['BlogPosting', 'FAQPage']) {
      if (types.includes(ty)) ok(path, `${ty} schema`);
      else fail(path, `missing ${ty} schema`);
    }
    if (metaContent(html, 'og:type') !== 'article') fail(path, 'og:type should be article');
    for (const k of ['article:published_time', 'article:modified_time', 'article:author']) {
      if (!metaContent(html, k)) fail(path, `missing ${k}`);
    }
    if (!/<nav[^>]*aria-label=["']Breadcrumb["']/i.test(html)) fail(path, 'no visible <nav aria-label="Breadcrumb">');
    if (!/<article\b/i.test(html)) fail(path, 'no <article> element');
    if (!/<time\b[^>]*datetime=/i.test(html)) fail(path, 'no <time datetime> element');
    if (!/<table\b/i.test(html)) fail(path, 'the brief\'s tables are not rendered as <table>');
    const h1s = (html.match(/<h1\b/gi) || []).length;
    if (h1s === 1) ok(path, 'one H1');
    else fail(path, `${h1s} H1 elements`);
    const bp = ld.find((x) => typesOf(x).includes('BlogPosting'));
    if (bp) {
      for (const k of ['@id', 'mainEntityOfPage', 'headline', 'description', 'image', 'datePublished', 'dateModified', 'author', 'publisher', 'articleSection', 'keywords', 'wordCount', 'inLanguage']) {
        if (bp[k] === undefined) fail(path, `BlogPosting missing ${k}`);
      }
      if (bp.author && typesOf(bp.author)[0] !== 'Person') fail(path, 'BlogPosting author should be a Person');
      if (ogImage && bp.image !== ogImage) warn(path, `BlogPosting image (${bp.image}) differs from og:image (${ogImage})`);
    }
    const text = visibleText(html);
    const faq = ld.find((x) => typesOf(x).includes('FAQPage'));
    for (const q of faq?.mainEntity || []) {
      if (!text.includes(q.name)) fail(path, `FAQ question not visible word for word: "${q.name}"`);
      const a = q.acceptedAnswer?.text;
      if (a && !text.includes(a.replace(/\s+/g, ' '))) fail(path, `FAQ answer not visible word for word: "${a.slice(0, 70)}…"`);
    }
    if (/Internal links in this post/i.test(text)) fail(path, '"Internal links in this post" line is rendered');
    if (/Placeholder/.test(text)) fail(path, '"Placeholder" badge or text is visible');
  }

  if (path === '/about') {
    for (const ty of ['AboutPage', 'Person']) {
      if (types.includes(ty)) ok(path, `${ty} schema`);
      else fail(path, `missing ${ty} schema`);
    }
    const people = ld.filter((x) => typesOf(x).includes('Person')).length;
    if (people !== 6) warn(path, `${people} Person entries (6 team members expected)`);
    for (const id of ['team', 'bayan', 'john']) {
      if (!new RegExp(`\\sid=["']${id}["']`).test(html)) fail(path, `no element with id="${id}"`);
    }
    if (/Placeholder/.test(visibleText(html))) fail(path, '"Placeholder" text is visible');
    if (!visibleText(html).includes('in June 2026 Bgentic was born')) fail(path, 'story should say "in June 2026 Bgentic was born"');
  }
  if (path === '/blog') {
    if (types.includes('Blog')) ok(path, 'Blog schema');
    else fail(path, 'missing Blog schema');
  }

  const vis = visibleText(html);
  const ph = vis.match(/\{\{[^}]+\}\}/);
  if (ph) fail(path, `placeholder visible: ${ph[0]}`);
  if (/\{\{[^}]+\}\}/.test(JSON.stringify(ld))) fail(path, 'placeholder inside JSON-LD');
  if (/\bhello@/i.test(html)) fail(path, 'the hello@ address is still present');
  if (/0?422[\s-]?246[\s-]?085|61422246085/.test(html)) fail(path, 'the old phone number (0422 246 085) is still present');
  const orgObj = ld.find((x) => x['@id'] === `${SITE}/#organization`);
  if (orgObj && orgObj.foundingDate !== '2026-06-24') fail(path, `Organization foundingDate is ${orgObj.foundingDate}, want 2026-06-24`);
  if (orgObj && orgObj.telephone !== '+61485080943') fail(path, `Organization telephone is ${orgObj.telephone}`);
  for (const tag of html.match(/<img\b[^>]*>/gi) || []) {
    if (attr(tag, 'alt') === null) fail(path, `<img> without alt: ${(attr(tag, 'src') || '').slice(0, 70)}`);
  }
}

console.log('\n/sitemap.xml');
const sm = await get('/sitemap.xml');
if (sm.status !== 200) fail('sitemap', `status ${sm.status}`);
else {
  const urls = [...sm.text.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: (m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1],
    lastmod: (m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1],
  }));
  for (const u of urls) {
    if (!u.loc || !u.loc.startsWith(SITE)) fail('sitemap', `non-www or bad loc: ${u.loc}`);
    if (!u.lastmod) fail('sitemap', `no lastmod for ${u.loc}`);
  }
  const locPaths = urls.map((u) => (u.loc || '').replace(SITE, '') || '/');
  for (const p of PAGES) if (!locPaths.includes(p)) fail('sitemap', `missing ${p}`);
  for (const p of DRAFTS) if (locPaths.includes(p)) fail('sitemap', `draft listed: ${p}`);
  for (const p of locPaths) {
    const r = await get(p);
    if (r.status !== 200) fail('sitemap', `${p} returns ${r.status}`);
  }
  ok('sitemap', `${urls.length} URLs checked`);
}

console.log('\n/robots.txt and /llms.txt');
const rb = await get('/robots.txt');
if (rb.status === 200 && rb.text.includes('Sitemap: https://www.bgentic.io/sitemap.xml')) ok('robots.txt', 'points at the www sitemap');
else fail('robots.txt', `status ${rb.status}, or the Sitemap line is missing`);
if (/^Disallow:\s*\/\s*$/m.test(rb.text)) fail('robots.txt', 'contains "Disallow: /" (only allowed on preview deployments)');
const ll = await get('/llms.txt');
if (ll.status === 200 && ll.type.includes('text/plain') && ll.text.trimStart().startsWith('# Bgentic')) ok('llms.txt', '200 text/plain');
else fail('llms.txt', `status ${ll.status}, type ${ll.type}`);
for (const p of DRAFTS) if (ll.text.includes(p)) fail('llms.txt', `lists draft ${p}`);
if (!ll.text.includes('Founded: June 2026')) fail('llms.txt', 'should say "Founded: June 2026"');
if (!ll.text.includes('+61 485 080 943')) fail('llms.txt', 'should list +61 485 080 943');

console.log('\nRedirects');
// "Clients" became "Case Studies" (2026-12-22): the old address must answer with a permanent redirect
for (const [from, to] of [['/clients', '/case-studies']]) {
  const res = await fetch(BASE + from, { redirect: 'manual' }).catch(() => null);
  const loc = (res?.headers.get('location') || '').replace(/^https?:\/\/[^/]+/, '');
  if (res?.status === 308 && loc === to) ok(from, `308 → ${to}`);
  else fail(from, `want 308 → ${to}, got ${res?.status} → ${loc || '(none)'}`);
}

console.log('\nDrafts');
for (const p of DRAFTS) {
  const r = await get(p);
  if (r.status === 404) ok(p, '404 (draft hidden)');
  else fail(p, `status ${r.status} (R3 expects 404)`);
}

console.log('\nInternal links and anchors');
const links = new Map();
for (const [page, html] of Object.entries(pageHtml)) {
  for (const tag of html.match(/<a\b[^>]*>/gi) || []) {
    const href = attr(tag, 'href');
    if (href && href.startsWith('/') && !href.startsWith('//')) {
      if (!links.has(href)) links.set(href, new Set());
      links.get(href).add(page);
    }
  }
}
const cache = {};
for (const [href, from] of links) {
  const [p, hash] = href.split('#');
  const path = p.split('?')[0] || '/';
  if (!cache[path]) cache[path] = await get(path);
  const r = cache[path];
  if (r.status !== 200) { fail('link', `${href} → ${r.status} (from ${[...from].join(', ')})`); continue; }
  if (hash) {
    const esc = hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (!new RegExp(`\\sid=["']${esc}["']`).test(r.text)) fail('link', `${href}: no element with id="${hash}" (from ${[...from].join(', ')})`);
  }
}
ok('links', `${links.size} unique internal links checked`);

const required = [
  ['/blog/ai-automation-for-mechanics-and-tradies', '/about#bayan'],
  ['/blog/ai-automation-for-mechanics-and-tradies', '/blog/what-is-aeo'],
  ['/blog/ai-automation-for-mechanics-and-tradies', '/blog/small-business-crm-australia'],
  ['/blog/ai-automation-for-mechanics-and-tradies', '/services'],
  ['/blog/ai-automation-for-mechanics-and-tradies', '/contact'],
  ['/blog/what-is-aeo', '/about#bayan'],
  ['/blog/what-is-aeo', '/blog/ai-automation-for-mechanics-and-tradies'],
  ['/blog/what-is-aeo', '/blog/small-business-crm-australia'],
  ['/blog/what-is-aeo', '/services'],
  ['/blog/what-is-aeo', '/contact'],
  ['/blog/small-business-crm-australia', '/about'],
  ['/blog/small-business-crm-australia', '/services'],
  ['/blog/small-business-crm-australia', '/pricing'],
  ['/blog/small-business-crm-australia', '/blog/ai-automation-for-mechanics-and-tradies'],
  ['/blog/small-business-crm-australia', '/blog/what-is-aeo'],
  ['/blog/small-business-crm-australia', '/contact'],
  ['/case-studies', '/blog/ai-automation-for-mechanics-and-tradies#a-real-example-sydney-pink-slips'],
  ['/services', '/blog/ai-automation-for-mechanics-and-tradies'],
  ['/services', '/blog/what-is-aeo'],
  ['/services', '/blog/small-business-crm-australia'],
  ['/', '/about'],
  ['/', '/blog/what-is-aeo'],
];
const servicesHtml = pageHtml['/services'] || '';
const servicesAnchors = [...servicesHtml.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((m) => ({
  href: attr(`<a ${m[1]}>`, 'href'),
  text: decode(m[2].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim(),
}));
for (const [text, href, min] of [
  ['What to automate first', '/blog/ai-automation-for-mechanics-and-tradies', 1],
  ['How AI search picks who to recommend', '/blog/what-is-aeo', 2],
  ['Choosing a CRM for a small business', '/blog/small-business-crm-australia', 1],
]) {
  const n = servicesAnchors.filter((a) => a.href === href && a.text === text).length;
  if (n < min) fail('services links', `"${text}" → ${href} appears ${n} time(s) in the /services HTML; want ${min} (all tab panels must be in the HTML)`);
}
for (const [page, href] of required) {
  const has = [...(links.get(href) || [])].includes(page);
  if (!has) fail('required link', `${page} has no link to ${href}`);
}
ok('required links', `${required.length} checked`);

console.log(`\n${failures} failure(s), ${warnings} warning(s)`);
process.exit(failures ? 1 : 0);
