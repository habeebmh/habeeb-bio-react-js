import { render, screen, within } from '@testing-library/react';
import { expect, test } from 'vitest';
import userEvent from '@testing-library/user-event';
import Biography from './Biography';
import App from '../App';
import { papers } from '../facts';

test('keeps every career organization and publication available', () => {
  render(<Biography />);
  for (const name of ['Famous in Dallas', 'Hooshmand Enterprises', 'Self', 'Capital One', 'Texas A&M University (InfoLab)']) {
    expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument();
  }
  for (const paper of papers) {
    const link = screen.getByRole('link', { name: paper.title });
    expect(link).toHaveAttribute('href', paper.url);
    expect(screen.getByText(paper.description)).toBeInTheDocument();
  }
});

test('every local navigation link resolves to a section on the page', () => {
  render(<Biography />);
  const localLinks = screen.getAllByRole('link').filter(link => link.getAttribute('href').includes('#') && !link.getAttribute('href').startsWith('https:'));
  expect(localLinks.length).toBeGreaterThan(5);
  for (const link of localLinks) {
    const id = link.getAttribute('href').split('#')[1];
    expect(document.getElementById(id)).toBeInTheDocument();
  }
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
});

test('the app root renders the name heading and the current employer', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /^Habeeb\s*Hooshmand\.$/ })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: 'Self' })).toBeInTheDocument();
});

test('readers can expand and collapse publication abstracts', async () => {
  const user = userEvent.setup();
  render(<Biography />);
  const summary = screen.getAllByText('Read abstract')[0];
  const details = summary.closest('details');
  expect(details).not.toHaveAttribute('open');
  await user.click(summary);
  expect(details).toHaveAttribute('open');
  await user.click(summary);
  expect(details).not.toHaveAttribute('open');
});

test('every abstract is a native disclosure reached with Tab in reading order', async () => {
  const user = userEvent.setup();
  render(<Biography />);
  const summaries = screen.getAllByText('Read abstract');
  for (const summary of summaries) {
    for (let presses = 0; presses < 200 && document.activeElement !== summary; presses++) await user.tab();
    expect(summary).toHaveFocus();
    expect(summary.tagName).toBe('SUMMARY');
    expect(summary.parentElement.tagName).toBe('DETAILS');
    expect(summary.parentElement.firstElementChild).toBe(summary);
  }
});

test('keeps Self first and links the Famous in Dallas collection from its body', () => {
  render(<Biography />);
  expect(within(document.getElementById('experience')).getAllByRole('heading', { level: 3 })[0]).toHaveTextContent('Self');
  expect(screen.getByRole('link', { name: 'View the collection' })).toHaveAttribute('href', 'https://famousindallas.com');
  expect(screen.getByRole('heading', { name: 'Famous in Dallas' }).closest('a')).toBeNull();
});

test.each([
  ['What I did at Capital One', 'Associate Software Engineer, then Software Engineer', 'Worked as a front end engineer in Shared Tech.'],
  ['What I did at InfoLab', 'Research Assistant', 'Researched user misbehavior on social media at InfoLab, advised by Dr. James Caverlee.'],
])('"%s" is reached with Tab and opens', async (label, titles, line) => {
  const user = userEvent.setup();
  render(<Biography />);
  const summary = screen.getByText(label);
  const details = summary.closest('details');
  expect(summary.tagName).toBe('SUMMARY');
  expect(details).not.toHaveAttribute('open');
  expect([...details.querySelectorAll('li')].map(item => item.textContent)).toContain(line);
  expect(details.previousElementSibling).toHaveTextContent(titles);
  for (let presses = 0; presses < 200 && document.activeElement !== summary; presses++) await user.tab();
  expect(summary).toHaveFocus();
  await user.click(summary);
  expect(details).toHaveAttribute('open');
});
