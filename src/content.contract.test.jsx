import { existsSync } from 'node:fs';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Biography from './pages/Biography';
import { papers } from './components/PapersPatents';

const MAIL = 'mailto:habeeb@hooshmandenterprises.com';
const profiles = [
  ['LinkedIn', 'https://www.linkedin.com/in/habeebhooshmand/'],
  ['GitHub', 'https://github.com/habeebmh'],
  ['Instagram', 'https://www.instagram.com/iamhabeebh/'],
  ['Scholar', 'https://scholar.google.com/citations?user=iP66x48AAAAJ&hl=en'],
];

const linksTo = (href, root = document.body) =>
  within(root).getAllByRole('link').filter(link => link.getAttribute('href') === href);

const expectExternal = (link) => {
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'noopener noreferrer');
};

const expectText = (text, root = document.body) => {
  const matcher = (_, element) => element.textContent.replace(/\s+/g, ' ').trim() === text;
  expect(within(root).getAllByText(matcher).length, text).toBeGreaterThan(0);
};

const expectLink = (name, href) => {
  expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
};

describe('Navigation', () => {
  test('has the signature brand, the skip link and the section links', () => {
    render(<Biography />);
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    const brand = within(nav).getByRole('link', { name: 'Habeeb Hooshmand home' });
    expect(brand).toHaveAttribute('href', '/#top');
    expect(brand.querySelector('img')).toHaveAttribute('src', '/assets/habeeb-sign-white.png');
    expect(brand.querySelector('img')).toHaveAttribute('alt', '');
    for (const [name, href] of [['Experience', '/#experience'], ['Research', '/#research'], ['Contact', '/#contact']]) {
      expect(within(nav).getByRole('link', { name })).toHaveAttribute('href', href);
    }
    expect(within(nav).queryByRole('link', { name: 'About' })).toBeNull();
    expect(nav.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(screen.getAllByRole('link')[0]).toHaveTextContent('Skip to content');
    expect(screen.getAllByRole('link')[0]).toHaveAttribute('href', '#main');
  });

  test('links Outside to /#outside, between Research and Contact', () => {
    render(<Biography />);
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(nav).getByRole('link', { name: 'Outside' })).toHaveAttribute('href', '/#outside');
    expect(within(nav).getAllByRole('link').map(link => link.textContent))
      .toEqual(['', 'Experience', 'Research', 'Outside', 'Contact']);
  });
});

describe('About', () => {
  test('keeps the name, his sentence, the four lines and the profile links', () => {
    render(<Biography />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: /^Habeeb\s*Hooshmand\.$/ })).toBeInTheDocument();
    for (const text of [
      'I build software, bring people together through music, and stay close to the game. Different worlds. The same curiosity.',
      'Texas A&M University / Class of 2019',
      'Engineering',
      'Entrepreneurship',
      'Music',
      'On the pitch',
      'Soccer referee in the NCAA, MASL & lower division pro leagues.',
    ]) expectText(text);
    const about = document.getElementById('about');
    expect(about).toHaveTextContent('Staff Software Engineer at Self');
    expect(about).toHaveTextContent('Founder of Hooshmand Enterprises');
    expect(about).toHaveTextContent('House DJ & producer.');
    expect(about).toHaveTextContent('Behind the decks');
    for (const href of ['https://www.self.inc', 'https://hooshmandenterprises.com', 'https://nightmethodagency.com/habeeb']) {
      expect(linksTo(href, about).length, href).toBeGreaterThan(0);
    }
    for (const [name, href] of profiles) {
      const [link] = linksTo(href, about);
      expect(link).toHaveTextContent(name);
      expectExternal(link);
    }
    expect(screen.getByAltText('Habeeb Hooshmand in a professional studio portrait')).toBeInTheDocument();
  });

  test('shows the role line "Staff Software Engineer at Self · Dallas, Texas"', () => {
    render(<Biography />);
    expectText('Staff Software Engineer at Self · Dallas, Texas');
  });

  test('has one "Get in touch" button that opens the mail link', () => {
    render(<Biography />);
    const buttons = screen.getAllByRole('link', { name: 'Get in touch' });
    expect(buttons).toHaveLength(1);
    expect(buttons[0]).toHaveAttribute('href', MAIL);
    expect(buttons[0]).toHaveClass('button');
  });

  test('shows the signature image, aria-hidden with empty alt', () => {
    render(<Biography />);
    const signature = document.querySelector('#about img[src="/assets/habeeb-sign-white.png"]');
    expect(signature).toHaveAttribute('alt', '');
    expect(signature).toHaveAttribute('aria-hidden', 'true');
  });

  test('captions the portrait "Habeeb Hooshmand · Dallas, Texas"', () => {
    render(<Biography />);
    const portrait = screen.getByAltText('Habeeb Hooshmand in a professional studio portrait');
    expect(portrait.closest('figure').querySelector('figcaption')).toHaveTextContent('Habeeb Hooshmand · Dallas, Texas');
    for (const width of [800, 1200, 1600, 2400]) {
      expect(portrait.getAttribute('srcset')).toContain(`/assets/portrait-${width}.webp ${width}w`);
    }
  });

  test('links the Engineering, Entrepreneurship, Music and On the pitch lines', () => {
    render(<Biography />);
    const about = document.getElementById('about');
    for (const [name, href] of [
      ['Engineering', '#experience'],
      ['Entrepreneurship', 'https://hooshmandenterprises.com'],
      ['Music', 'https://nightmethodagency.com/habeeb'],
      ['On the pitch', 'https://apps.apple.com/us/app/refclock-timer/id6476637373'],
    ]) {
      const link = within(about).getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
      if (href.startsWith('https:')) expectExternal(link);
    }
  });
});

describe('Experience, Earlier roles and Ventures', () => {
  test('keeps every organisation, role, date and line', () => {
    render(<Biography />);
    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 })[0]).toHaveTextContent('Self');
    for (const name of ['Self', 'Capital One', 'Texas A&M University (InfoLab)', 'Hooshmand Enterprises', 'Famous in Dallas']) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument();
    }
    for (const text of [
      'Feb 2022 — Present',
      'Staff Software Engineer',
      'Mar 2024 to Present',
      'Staff Engineer leading the Customer Experience team.',
      'Owner of the Self App and Web experiences.',
      'Company AI Champion.',
      'Responsible for cross-sell and up-sell initiatives and integrations with third-party vendors.',
      'Stack: React.js and React Native (front end); Python and Node.js (back end); Bitrise (builds); AWS; LaunchDarkly (experimentation); Contentful (CMS).',
      'Senior Software Engineer',
      'Feb 2022 to Mar 2024',
      'Senior Front End Engineer on the Marketplace team.',
      'Leader of projects in the front end work-stream on the App and Website.',
      'Integrating with several third parties to bring offers to customers.',
      'Aug 2019 — Feb 2022',
      'Software Engineer',
      'Jul 2020 to Feb 2022',
      'Front end lead working in Shared Tech.',
      'Subject matter expert on Web Components (using Lit).',
      'Building AI driven solution for compliance advisors to easily consume trending FTC/FDIC data.',
      'Associate Software Engineer',
      'Aug 2019 to Jul 2020',
      'Working on post-origination flow for Auto Refinance.',
      'Jan 2017 — Jun 2019',
      'Research Assistant',
      'Jan 2017 to May 2019',
      'Research Assistant for InfoLab.',
      'Advised by Dr. James Caverlee.',
      'Researched user misbehavior on social media.',
      'A&M',
      'May 2022 — Present',
      'Founder',
      'May 2022 to Present',
      'Projects & Partnerships:',
      'Logic Mosaic — A geometric block puzzle game with solo play, daily challenges, and multiplayer.',
      'RefReport — Digital reporting for sports officials.',
      'DFOA — Football official draft software.',
      'RefClock Timer — Timer app for soccer referees.',
      'June 2026 — Present',
      'Investor',
      'June 2026 to Present',
      'Investor in an independent fashion brand based in Dallas, Texas.',
    ]) expectText(text);
    expectLink('Lit', 'https://lit.dev');
    expectLink('Auto Refinance', 'https://autorefi.capitalone.com/');
    expectLink('InfoLab', 'https://infolab.tamu.edu/');
    expectLink('Dr. James Caverlee', 'https://people.engr.tamu.edu/caverlee/index.html');
    expectLink('Logic Mosaic', 'https://logicmosaic.app');
    expectLink('DFOA', 'https://www.dfoa.com/');
    const [refClock] = linksTo('https://apps.apple.com/us/app/refclock-timer/id6476637373', document.getElementById('ventures'));
    expect(refClock).toHaveTextContent('RefClock Timer');
    expectLink('View the collection', 'https://famousindallas.com');
    expectLink('self inc logo', 'https://self.inc');
    expectLink('hooshmand enterprises logo', 'https://hooshmandenterprises.com');
    expectLink('capital one logo', 'https://capitalone.com');
    for (const [alt, file] of [
      ['self inc logo', 'SelfLogo'],
      ['hooshmand enterprises logo', 'HooshmandEnterprisesLogo'],
      ['capital one logo', 'CapitalOneLogo'],
      ['Famous in Dallas logo', 'FamousInDallasLogo'],
    ]) expect(screen.getByAltText(alt)).toHaveAttribute('src', `/assets/${file}.webp`);
    expect(screen.getByAltText('Famous in Dallas logo').closest('a')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Famous in Dallas' }).closest('a')).toBeNull();
  });

  test('heads the earlier roles "Before that"', () => {
    render(<Biography />);
    const heading = screen.getByRole('heading', { level: 2, name: 'Before that' });
    const section = document.getElementById('earlier');
    expect(section).toContainElement(heading);
    expect(section).toHaveAttribute('aria-labelledby', heading.id);
    for (const name of ['Capital One', 'Texas A&M University (InfoLab)']) {
      expect(within(section).getByRole('heading', { level: 3, name })).toBeInTheDocument();
    }
  });

  test('heads the ventures "Built on the side"', () => {
    render(<Biography />);
    const heading = screen.getByRole('heading', { level: 2, name: 'Built on the side' });
    const section = document.getElementById('ventures');
    expect(section).toContainElement(heading);
    expect(section).toHaveAttribute('aria-labelledby', heading.id);
    for (const name of ['Hooshmand Enterprises', 'Famous in Dallas']) {
      expect(within(section).getByRole('heading', { level: 3, name })).toBeInTheDocument();
    }
  });

  test('orders the h3s Self, Capital One, Texas A&M, Hooshmand Enterprises, Famous in Dallas', () => {
    render(<Biography />);
    const organisations = screen.getAllByRole('heading', { level: 3 }).filter(heading => !heading.closest('#research'));
    expect(organisations.map(heading => heading.textContent)).toEqual([
      'Self', 'Capital One', 'Texas A&M University (InfoLab)', 'Hooshmand Enterprises', 'Famous in Dallas',
    ]);
  });

  test.each([
    ['Self', 'Feb 2022 — Present', [
      ['Staff Software Engineer', 'Mar 2024 to Present', [
        'Staff Engineer leading the Customer Experience team.',
        'Owner of the Self App and Web experiences.',
        'Company AI Champion.',
        'Responsible for cross-sell and up-sell initiatives and integrations with third-party vendors.',
        'Stack: React.js and React Native (front end); Python and Node.js (back end); Bitrise (builds); AWS; LaunchDarkly (experimentation); Contentful (CMS).',
      ]],
      ['Senior Software Engineer', 'Feb 2022 to Mar 2024', [
        'Senior Front End Engineer on the Marketplace team.',
        'Leader of projects in the front end work-stream on the App and Website.',
        'Integrating with several third parties to bring offers to customers.',
      ]],
    ]],
    ['Capital One', 'Aug 2019 — Feb 2022', [
      ['Software Engineer', 'Jul 2020 to Feb 2022', [
        'Front end lead working in Shared Tech.',
        'Subject matter expert on Web Components (using Lit).',
        'Building AI driven solution for compliance advisors to easily consume trending FTC/FDIC data.',
      ]],
      ['Associate Software Engineer', 'Aug 2019 to Jul 2020', ['Working on post-origination flow for Auto Refinance.']],
    ]],
    ['Texas A&M University (InfoLab)', 'Jan 2017 — Jun 2019', [
      ['Research Assistant', 'Jan 2017 to May 2019', [
        'Research Assistant for InfoLab.',
        'Advised by Dr. James Caverlee.',
        'Researched user misbehavior on social media.',
      ]],
    ]],
    ['Hooshmand Enterprises', 'May 2022 — Present', [
      ['Founder', 'May 2022 to Present', [
        'Projects & Partnerships:',
        'Logic Mosaic — A geometric block puzzle game with solo play, daily challenges, and multiplayer.',
        'RefReport — Digital reporting for sports officials.',
        'DFOA — Football official draft software.',
        'RefClock Timer — Timer app for soccer referees.',
      ]],
    ]],
    ['Famous in Dallas', 'June 2026 — Present', [
      ['Investor', 'June 2026 to Present', [
        'Investor in an independent fashion brand based in Dallas, Texas.',
        'View the collection',
      ]],
    ]],
  ])('keeps the dates, roles and lines of %s under that employer', (name, dates, roles) => {
    render(<Biography />);
    const entry = screen.getByRole('heading', { level: 3, name }).closest('article');
    expect(within(entry).getAllByRole('heading', { level: 3 })).toHaveLength(1);
    expectText(dates, entry);
    expect(within(entry).getAllByRole('heading', { level: 4 }).map(heading => heading.textContent))
      .toEqual(roles.map(([title]) => title));
    for (const [title, roleDates, lines] of roles) {
      const role = within(entry).getByRole('heading', { level: 4, name: title }).closest('section');
      for (const line of [roleDates, ...lines]) expectText(line, role);
    }
  });

  test('links RefReport to https://refreport.net and nothing to refereport.net', () => {
    render(<Biography />);
    const link = screen.getByRole('link', { name: 'RefReport' });
    expect(link).toHaveAttribute('href', 'https://refreport.net');
    expectExternal(link);
    for (const other of screen.getAllByRole('link')) expect(other.getAttribute('href')).not.toContain('refereport.net');
  });

  test('shows the Self event photo and the two linked site screenshots', () => {
    render(<Biography />);
    const photo = screen.getByAltText('Habeeb Hooshmand at an event in front of a Self backdrop');
    expect(photo).toHaveAttribute('src', '/assets/HabeebImage.webp');
    expect(photo.closest('figure')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 3, name: 'Self' }).closest('article')).toContainElement(photo);
    for (const [alt, src, href] of [
      ['Logic Mosaic website showing its geometric puzzle game and characters', '/assets/logic-mosaic-preview.jpg', 'https://logicmosaic.app'],
      ['RefReport website showing digital match reporting for sports officials', '/assets/refreport-preview.jpg', 'https://refreport.net'],
    ]) {
      const image = screen.getByAltText(alt);
      expect(image).toHaveAttribute('src', src);
      expect(image).toHaveAttribute('loading', 'lazy');
      expect(image).toHaveAttribute('width', '1200');
      expect(image).toHaveAttribute('height', '900');
      expect(image.closest('a')).toHaveAttribute('href', href);
      expectExternal(image.closest('a'));
    }
  });
});

describe('Papers and patents', () => {
  const records = [
    ['2021', 'Techniques to determine relationships of items in web-based content - US Patent 10,922,374', 'https://patents.google.com/patent/US10922374B1/en', 'H Hooshmand, G Dagley, J Hoover, S Wylie, M Price, Q Tang'],
    ['2020', 'Offering automobile recommendations from generic features learned from natural language inputs - US Patent 10,867,338', 'https://patents.google.com/patent/US10867338B2/en', 'M Price, S Wylie, H Hooshmand, J Hoover, G Dagley, Q Tang'],
    ['2020', 'Behavioral data analytics platform - US Patent App. 16/387,181', 'https://patents.google.com/patent/US20200334694A1/en', 'G Dagley, H Hooshmand, J Hoover, S Wylie, M Price, Q Tang'],
    ['2020', 'System and method for maintaining user session continuity across multiple devices and/or multiple platforms - US Patent 10,673,958', 'https://patents.google.com/patent/US10673958B1/en', 'Stephen Wylie, Qiaochu Tang, Micah Price, Jason Hoover, Geoffrey Dagley, Habeeb Hooshmand'],
    ['2018', 'An exploration of H-1B visa applications in the United States', 'https://arxiv.org/abs/1806.03368', 'Habeeb Hooshmand, Joseph Martinsen, Jonathan Arauco, Alishah Dholasaniya, Bhavik Bhatt'],
  ];

  test('keeps all five records and the Scholar link', () => {
    render(<Biography />);
    expect(screen.getByRole('heading', { level: 2, name: 'Papers & patents' })).toBeInTheDocument();
    expect(papers).toHaveLength(records.length);
    records.forEach(([year, title, url, authors], index) => {
      expect(papers[index]).toMatchObject({ year, title, url });
      expectLink(title, url);
      expectText(year);
      expectText(authors);
      expectText(papers[index].description);
    });
    expect(screen.getAllByText('Read abstract')).toHaveLength(records.length);
    const [scholar] = linksTo('https://scholar.google.com/citations?user=iP66x48AAAAJ');
    expect(scholar).toHaveTextContent('View all papers & patents on Google Scholar');
    expectExternal(scholar);
  });

  test('keeps the list role on the papers list for Safari and VoiceOver', () => {
    render(<Biography />);
    expect(document.querySelector('#research ol')).toHaveAttribute('role', 'list');
  });

  test('lists the five records in order with the owner bold in each author list', () => {
    render(<Biography />);
    const rows = within(within(document.getElementById('research')).getByRole('list')).getAllByRole('listitem');
    expect(rows).toHaveLength(records.length);
    rows.forEach((row, index) => {
      expect(within(row).getByRole('link', { name: records[index][1] })).toBeInTheDocument();
      expect([...row.querySelectorAll('strong')].some(name => name.textContent.includes('Hooshmand'))).toBe(true);
      expect(row.style.getPropertyValue('--i')).toBe(String(index));
    });
  });
});

describe('Outside engineering', () => {
  test('sits between Ventures and Contact, outside the two-column grid', () => {
    render(<Biography />);
    const section = document.getElementById('outside');
    const heading = within(section).getByRole('heading', { level: 2, name: 'Outside engineering' });
    expect(section).toHaveAttribute('aria-labelledby', heading.id);
    expect(section.parentElement).not.toContainElement(document.getElementById('ventures'));
    expect(document.getElementById('ventures').compareDocumentPosition(section)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(section.compareDocumentPosition(document.getElementById('contact'))).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  test('keeps his lines and links', () => {
    render(<Biography />);
    const section = document.getElementById('outside');
    for (const text of [
      'A little bit of everything.',
      'House DJ & producer.',
      'Soccer referee in the NCAA, MASL & lower division pro leagues.',
    ]) expectText(text, section);
    for (const [name, href] of [
      ['Behind the decks', 'https://nightmethodagency.com/habeeb'],
      ['Discover my music', 'https://nightmethodagency.com/habeeb'],
      ['RefClock Timer', 'https://apps.apple.com/us/app/refclock-timer/id6476637373'],
    ]) {
      const link = within(section).getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
      expectExternal(link);
    }
  });

  test.each([
    ['Habeeb smiling at the decks during a set', 'outside-decks', [540, 1066], '1066', '1600', '(min-width: 600px) 360px, 100vw'],
    ['A full venue seen from the balcony, with the Habeeb signature on the stage screen', 'outside-room', [800, 1280, 1920, 2560], '2560', '1440', '(min-width: 1296px) 1240px, 100vw'],
  ])('shows the photograph "%s" from derivatives that exist', (alt, name, widths, width, height, sizes) => {
    render(<Biography />);
    const photo = within(document.getElementById('outside')).getByAltText(alt);
    for (const [attribute, value] of [['width', width], ['height', height], ['sizes', sizes], ['loading', 'lazy'], ['decoding', 'async']]) {
      expect(photo).toHaveAttribute(attribute, value);
    }
    expect(photo.getAttribute('srcset')).toBe(widths.map(w => `/assets/${name}-${w}.webp ${w}w`).join(', '));
    for (const w of widths) expect(existsSync(`public/assets/${name}-${w}.webp`), `${name}-${w}`).toBe(true);
  });
});

describe('Contact and footer', () => {
  test('offers the mail link, the profile links and the footer', () => {
    render(<Biography />);
    const contact = document.getElementById('contact');
    expect(contact).toHaveAttribute('aria-labelledby', 'contact-heading');
    expect(within(contact).getByRole('heading', { level: 2, name: 'Let’s talk.' })).toHaveAttribute('id', 'contact-heading');
    expect(within(contact).getByRole('link', { name: 'Say hello' })).toHaveAttribute('href', MAIL);
    for (const [name, href] of profiles) {
      const link = within(contact).getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
      expectExternal(link);
    }
    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent(`© ${new Date().getFullYear()} Habeeb Hooshmand`);
    expect(footer).toHaveTextContent('Engineering · Music · Everything in between.');
    expect(within(footer).getByRole('link', { name: 'Back to top' })).toHaveAttribute('href', '#top');
  });

  test('has no misspelled mail address anywhere', () => {
    render(<Biography />);
    for (const link of screen.getAllByRole('link')) {
      const href = link.getAttribute('href');
      expect(href).not.toContain('hooshmandenterprsies');
      if (href.startsWith('mailto:')) expect(href).toBe(MAIL);
    }
  });
});
