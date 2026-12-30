// @vitest-environment node
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { Document, Page, Text } from '@react-pdf/renderer';
import { extractLinks, extractText, getMeta } from 'unpdf';
import { beforeAll, expect, test } from 'vitest';
import { company, degree, jobs, papers, person, products, resumeFile, stack } from '../src/facts.jsx';
import { renderResume } from './render.jsx';

const collapse = text => text.replace(/\s+/g, ' ').trim();
const joined = line => [line].flat().map(part => typeof part === 'string' ? part : part.text).join('');
const roles = Object.values(jobs).flatMap(job => job.roles);
const patents = papers.filter(paper => paper.record.startsWith('US Patent'));

let pdf;
let pages;
let text;
let lines;

beforeAll(async () => {
  pdf = await renderResume();
  const extracted = await extractText(new Uint8Array(pdf), { mergePages: true });
  pages = extracted.totalPages;
  text = collapse(extracted.text);
  lines = extracted.text.split('\n').map(line => collapse(line).toLowerCase());
});

test('fits on one page', () => {
  expect(pages).toBe(1);
});

test('reads in resume order', () => {
  const headings = [person.name, 'Experience', 'Projects', 'Patents', 'Skills', 'Education'];
  const indexes = headings.map(heading => lines.indexOf(heading.toLowerCase()));
  expect(indexes).not.toContain(-1);
  expect(indexes).toEqual([...indexes].sort((a, b) => a - b));
});

test('carries every line of every role', () => {
  const facts = [
    ...roles.flatMap(role => [role.title, role.dates, ...role.lines.map(joined)]),
    ...Object.values(jobs).map(job => job.name),
    stack,
    company.name,
    company.dates.replace(' — ', ' to '),
    ...products.flatMap(product => [product.name, product.line]),
    degree.name,
    degree.school,
    degree.dates,
  ];
  for (const fact of facts) expect(text).toContain(fact);
});

test('keeps each title and its dates on one line', () => {
  const dated = [
    ...roles.map(role => `${role.title} · ${role.dates}`),
    `${company.name} · ${company.dates.replace(' — ', ' to ')}`,
    `${degree.name} · ${degree.dates}`,
  ];
  for (const line of dated) expect(lines).toContain(line.toLowerCase());
});

test('keeps the contacts on one header line', () => {
  const contacts = `${person.email} · habeeb.bio · linkedin.com/in/habeebhooshmand · github.com/habeebmh`;
  expect(lines).toContain(contacts.toLowerCase());
});

test('lists the patents and not the paper', () => {
  for (const number of ['10,922,374', '10,867,338', '16/387,181', '10,673,958']) {
    expect(text).toContain(number);
  }
  for (const patent of patents) {
    expect(text).toContain(`${patent.title}, ${patent.record}, ${patent.year}`);
  }
  expect(text).not.toContain('H-1B');
});

test('writes every date range with "to"', () => {
  expect(text).toContain('Founder, May 2022 to Present');
  expect(text).not.toContain('—');
});

test('links the patents without printing their addresses', () => {
  expect(text).not.toContain('patents.google.com');
});

test('never splits a word across lines', async () => {
  const words = ['internationalization', 'responsibilities', 'characterization', 'telecommunications', 'administration', 'interoperability'];
  const column = createElement(Document, null, createElement(Page, { size: 'LETTER' },
    createElement(Text, { style: { width: 130, fontSize: 10 } }, words.join(' '))));
  const extracted = await extractText(new Uint8Array(await renderResume(column)), { mergePages: true });
  expect(collapse(extracted.text).split(' ')).toEqual(words);
});

test('adds no hyphen where a bullet wraps at a link', async () => {
  const line = jobs.infoLab.roles[0].lines[0];
  const original = line[0];
  line[0] = 'for telecommunications performance internationalization organization organization performance infrastructure ';
  try {
    const extracted = await extractText(new Uint8Array(await renderResume()), { mergePages: true });
    expect(collapse(extracted.text)).toContain('infrastructure InfoLab, advised by');
  } finally {
    line[0] = original;
  }
});

test('keeps site-only facts off the resume', () => {
  expect(text).not.toMatch(/Famous in Dallas|referee in the NCAA|DJ|\(\d{3}\) \d{3}/);
});

test('keeps every link clickable', async () => {
  const { links } = await extractLinks(new Uint8Array(pdf));
  const expected = [
    `mailto:${person.email}`,
    person.site,
    person.linkedin,
    person.github,
    ...roles.flatMap(role => role.lines.flat().flatMap(part => part.href ? [part.href] : [])),
    ...products.map(product => product.href),
    ...patents.map(patent => patent.url),
  ];
  expect(links.flat().map(link => new URL(link).href)).toEqual(expect.arrayContaining(expected.map(link => new URL(link).href)));
});

test('names the document for readers and application systems', async () => {
  const { info } = await getMeta(new Uint8Array(pdf));
  expect(info.Title).toBe(`${person.name} Resume`);
  expect(info.Author).toBe(person.name);
  expect(info.Language).toBe('en-US');
});

test('refuses a second page', async () => {
  const twoPages = createElement(Document, null, createElement(Page), createElement(Page));
  await expect(renderResume(twoPages)).rejects.toThrow(/must be one page, got 2/);
});

test('is never served from an old copy', () => {
  const { hosting } = JSON.parse(readFileSync(new URL('../firebase.json', import.meta.url), 'utf8'));
  const rule = hosting.headers.find(entry => entry.source === `/${resumeFile}`);
  expect(rule?.headers).toContainEqual({ key: 'Cache-Control', value: 'no-cache' });
});
