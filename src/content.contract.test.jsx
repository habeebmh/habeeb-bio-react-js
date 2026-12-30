import { render, screen, within } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Biography from './pages/Biography';
import { papers } from './facts';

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
  test('has the name as brand, the skip link and the section links', () => {
    render(<Biography />);
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    const brand = within(nav).getByRole('link', { name: /Habeeb Hooshmand/ });
    expect(brand).toHaveAttribute('href', '/#top');
    expect(brand).toHaveTextContent('Habeeb Hooshmand');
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
      .toEqual(['Habeeb Hooshmand', 'Experience', 'Research', 'Outside', 'Contact']);
  });
});

describe('Page order and story', () => {
  test('orders the sections as a story', () => {
    render(<Biography />);
    expect([...document.querySelectorAll('main section[id]')].map(section => section.id))
      .toEqual(['about', 'story', 'experience', 'earlier', 'ventures', 'research', 'outside', 'contact']);
  });

  test('tells the story in order, one year per line', () => {
    render(<Biography />);
    const section = document.getElementById('story');
    expect(within(section).getByRole('heading', { level: 2, name: 'I do a lot of different things.' })).toBeInTheDocument();
    const rows = within(within(section).getByRole('list')).getAllByRole('listitem');
    expect(rows.map(row => row.querySelector('time').textContent))
      .toEqual(['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026']);
    expect(rows.map(row => row.querySelector('p').textContent)).toEqual([
      'I started at Capital One, working on what happens after someone refinances a car loan.',
      'I moved up to Software Engineer and got my first two US patents.',
      'I got a third patent, for working out how items on a web page relate to each other.',
      'I joined Self as a Senior Software Engineer on the Marketplace team, and founded Hooshmand Enterprises.',
      'I launched RefReport, my reporting app for sports officials.',
      'I became a Staff Software Engineer, leading the Marketplace team, and released RefClock, my timer app for soccer referees.',
      'I was a launch engineer on Self Cash, a cash advance in the Self app. More than 95,000 customers had joined the waitlist.',
      'I became the front end lead at Self, running the Customer Experience team. I’m also the company AI Champion, and I’m building AI agents for security.',
    ]);
  });

  test('shows the profile links once, in contact', () => {
    render(<Biography />);
    for (const [, href] of profiles) {
      expect(linksTo(href)).toHaveLength(1);
      expect(document.getElementById('contact')).toContainElement(linksTo(href)[0]);
    }
  });
});

describe('About', () => {
  test('keeps the name, his sentence and the portrait', () => {
    render(<Biography />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: /^Habeeb\s*Hooshmand\.$/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Habeeb Hooshmand.');
    expectText('I build software, bring people together through music, and stay close to the game. Different worlds. The same curiosity.');
    const portrait = screen.getByAltText('Habeeb Hooshmand in a professional studio portrait');
    for (const width of [800, 1200, 1600, 2400]) {
      expect(portrait.getAttribute('srcset')).toContain(`/assets/portrait-${width}.webp ${width}w`);
    }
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

  test('offers the resume as a download beside "Get in touch"', () => {
    render(<Biography />);
    const links = screen.getAllByRole('link', { name: 'Download resume' });
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute('href', '/Habeeb-Hooshmand-Resume.pdf');
    expect(links[0]).toHaveAttribute('download');
    expect(links[0]).not.toHaveClass('button');
    expect(screen.getByRole('link', { name: 'Get in touch' }).nextElementSibling).toBe(links[0]);
  });
});

describe('Experience, Earlier roles and Ventures', () => {
  test('keeps every organisation, role, date and line', () => {
    render(<Biography />);
    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument();
    expect(within(document.getElementById('experience')).getAllByRole('heading', { level: 3 })[0]).toHaveTextContent('Self');
    for (const name of ['Self', 'Capital One', 'Texas A&M University (InfoLab)', 'Hooshmand Enterprises', 'Famous in Dallas']) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument();
    }
    for (const text of [
      'Feb 2022 — Present',
      'Staff Software Engineer',
      'Mar 2024 to Present',
      'Lead the Customer Experience team, the front end team that owns the Self app and website.',
      'Build AI agents for security (2026).',
      'Serve as company AI Champion (2026), creating AI tools and helping people across the company adopt them.',
      'Launch engineer on Self Cash (2025), a small cash advance in the Self app. More than 95,000 customers joined the waitlist before launch.',
      'Drive cross-sell and up-sell initiatives and integrations with third-party vendors.',
      'Previously led the Marketplace team.',
      'Stack: React.js and React Native (front end); Python and Node.js (back end); Bitrise (builds); AWS; LaunchDarkly (experimentation); Contentful (CMS).',
      'Senior Software Engineer',
      'Feb 2022 to Mar 2024',
      'Worked on the Marketplace team, which matches Self customers with loans and other offers from outside financial companies.',
      'Led front end projects on the app and website.',
      'Integrated several third parties to bring offers to customers.',
      'Helped integrate RentTrack and LevelCredit, which Self acquired.',
      'Aug 2019 — Feb 2022',
      'Software Engineer',
      'Jul 2020 to Feb 2022',
      'Worked as a front end engineer in Shared Tech.',
      'Served as subject matter expert on Web Components (using Lit).',
      'Built an AI-driven tool that helps compliance advisors follow trending FTC and FDIC data.',
      'Associate Software Engineer',
      'Aug 2019 to Jul 2020',
      'Worked on the post-origination flow for Auto Refinance.',
      'Jan 2017 — Jun 2019',
      'Research Assistant',
      'Jan 2017 to May 2019',
      'Researched user misbehavior on social media at InfoLab, advised by Dr. James Caverlee.',
      'A&M',
      'Investor in an independent fashion brand based in Dallas, Texas.',
    ]) expectText(text);
    expectLink('Lit', 'https://lit.dev');
    expectLink('Auto Refinance', 'https://autorefi.capitalone.com/');
    expectLink('InfoLab', 'https://infolab.tamu.edu/');
    expectLink('Dr. James Caverlee', 'https://people.engr.tamu.edu/caverlee/index.html');
    for (const name of ['Lit', 'Auto Refinance', 'InfoLab', 'Dr. James Caverlee']) expectExternal(screen.getByRole('link', { name }));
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

  test('gives each product its own heading, link and line', () => {
    render(<Biography />);
    const section = document.getElementById('ventures');
    const heading = within(section).getByRole('heading', { level: 2, name: 'Things I’ve made' });
    expect(section).toHaveAttribute('aria-labelledby', heading.id);
    const items = within(within(section).getByRole('list')).getAllByRole('listitem');
    const products = [
      ['RefReport', 'https://refreport.net', 'Digital reporting for sports officials. Used by the Major Arena Soccer League.'],
      ['RefClock Timer', 'https://apps.apple.com/us/app/refclock-timer/id6476637373', 'Timer app for soccer referees.'],
      ['DFOA', 'https://www.dfoa.com/', 'Draft software for football officials.'],
      ['Logic Mosaic', 'https://logicmosaic.app', 'A geometric block puzzle game with solo play, daily challenges, and multiplayer.'],
    ];
    expect(items).toHaveLength(products.length);
    products.forEach(([name, href, line], index) => {
      const link = within(within(items[index]).getByRole('heading', { level: 4, name })).getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
      expectExternal(link);
      expectText(line, items[index]);
    });
    const [company, brand] = ['Hooshmand Enterprises', 'Famous in Dallas']
      .map(name => screen.getByRole('heading', { level: 3, name }).closest('article'));
    expect(company).toContainElement(within(section).getByRole('list'));
    expectText('Founder, May 2022 — Present', company);
    expectText('Investor, June 2026 — Present', brand);
    expectText('Investor in an independent fashion brand based in Dallas, Texas.', brand);
    expect(within(brand).getByRole('link', { name: 'View the collection' })).toBeInTheDocument();
  });

  test('releases the products in order once their list is seen', () => {
    render(<Biography />);
    const list = within(document.getElementById('ventures')).getByRole('list');
    expect(list).toHaveAttribute('data-seen', 'true');
    expect(within(list).getAllByRole('listitem').map(item => item.style.getPropertyValue('--i'))).toEqual(['0', '1', '2', '3']);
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
        'Lead the Customer Experience team, the front end team that owns the Self app and website.',
        'Build AI agents for security (2026).',
        'Serve as company AI Champion (2026), creating AI tools and helping people across the company adopt them.',
        'Launch engineer on Self Cash (2025), a small cash advance in the Self app. More than 95,000 customers joined the waitlist before launch.',
        'Drive cross-sell and up-sell initiatives and integrations with third-party vendors.',
        'Previously led the Marketplace team.',
        'Stack: React.js and React Native (front end); Python and Node.js (back end); Bitrise (builds); AWS; LaunchDarkly (experimentation); Contentful (CMS).',
      ]],
      ['Senior Software Engineer', 'Feb 2022 to Mar 2024', [
        'Worked on the Marketplace team, which matches Self customers with loans and other offers from outside financial companies.',
        'Led front end projects on the app and website.',
        'Integrated several third parties to bring offers to customers.',
        'Helped integrate RentTrack and LevelCredit, which Self acquired.',
      ]],
    ]],
    ['Capital One', 'Aug 2019 — Feb 2022', [
      ['Software Engineer', 'Jul 2020 to Feb 2022', [
        'Worked as a front end engineer in Shared Tech.',
        'Served as subject matter expert on Web Components (using Lit).',
        'Built an AI-driven tool that helps compliance advisors follow trending FTC and FDIC data.',
      ]],
      ['Associate Software Engineer', 'Aug 2019 to Jul 2020', ['Worked on the post-origination flow for Auto Refinance.']],
    ]],
    ['Texas A&M University (InfoLab)', 'Jan 2017 — Jun 2019', [
      ['Research Assistant', 'Jan 2017 to May 2019', [
        'Researched user misbehavior on social media at InfoLab, advised by Dr. James Caverlee.',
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
      expectText(roleDates, role);
      expect(within(role).getAllByRole('listitem').map(item => item.textContent)).toEqual(lines);
    }
  });

  test('links RefReport to https://refreport.net and nothing to refereport.net', () => {
    render(<Biography />);
    const link = screen.getByRole('link', { name: 'RefReport' });
    expect(link).toHaveAttribute('href', 'https://refreport.net');
    expectExternal(link);
    for (const other of screen.getAllByRole('link')) expect(other.getAttribute('href')).not.toContain('refereport.net');
  });
});

describe('Papers and patents', () => {
  const records = [
    ['2021', 'US Patent 10,922,374', 'Techniques to determine relationships of items in web-based content', 'https://patents.google.com/patent/US10922374B1/en', 'H Hooshmand, G Dagley, J Hoover, S Wylie, M Price, Q Tang'],
    ['2020', 'US Patent 10,867,338', 'Offering automobile recommendations from generic features learned from natural language inputs', 'https://patents.google.com/patent/US10867338B2/en', 'M Price, S Wylie, H Hooshmand, J Hoover, G Dagley, Q Tang'],
    ['2020', 'US Patent App. 16/387,181', 'Behavioral data analytics platform', 'https://patents.google.com/patent/US20200334694A1/en', 'G Dagley, H Hooshmand, J Hoover, S Wylie, M Price, Q Tang'],
    ['2020', 'US Patent 10,673,958', 'System and method for maintaining user session continuity across multiple devices and/or multiple platforms', 'https://patents.google.com/patent/US10673958B1/en', 'Stephen Wylie, Qiaochu Tang, Micah Price, Jason Hoover, Geoffrey Dagley, Habeeb Hooshmand'],
    ['2018', 'Paper on arXiv', 'An exploration of H-1B visa applications in the United States', 'https://arxiv.org/abs/1806.03368', 'Habeeb Hooshmand, Joseph Martinsen, Jonathan Arauco, Alishah Dholasaniya, Bhavik Bhatt'],
  ];

  test('keeps all five records and the Scholar link', () => {
    render(<Biography />);
    expect(screen.getByRole('heading', { level: 2, name: 'Papers & patents' })).toBeInTheDocument();
    expect(papers).toHaveLength(records.length);
    records.forEach(([year, record, title, url, authors], index) => {
      expect(papers[index]).toMatchObject({ year, record, title, url });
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

  test('names each abstract toggle after its paper', () => {
    render(<Biography />);
    const summaries = [...document.querySelectorAll('#research summary')];
    expect(summaries).toHaveLength(5);
    summaries.forEach((summary, index) => {
      expect(summary).toHaveAccessibleName(`Read abstract: ${papers[index].title}`);
      expect(summary.textContent).toBe('Read abstract');
    });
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
      expect(within(row).getByRole('link', { name: records[index][2] })).toBeInTheDocument();
      expectText(records[index][1], row);
      expect([...row.querySelectorAll('strong')].some(name => name.textContent.includes('Hooshmand'))).toBe(true);
      expect(row.style.getPropertyValue('--i')).toBe(String(index));
    });
  });
});

describe('Outside engineering', () => {
  test('sits between Papers & patents and Contact', () => {
    render(<Biography />);
    const section = document.getElementById('outside');
    const heading = within(section).getByRole('heading', { level: 2, name: 'Outside engineering' });
    expect(section).toHaveAttribute('aria-labelledby', heading.id);
    expect(document.getElementById('research').compareDocumentPosition(section)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(section.compareDocumentPosition(document.getElementById('contact'))).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  test('tells the music and the refereeing once, here', () => {
    render(<Biography />);
    const section = document.getElementById('outside');
    expectText('A little bit of everything.', section);
    for (const line of [
      'House DJ & producer.',
      'I’ve played Breakaway in Dallas and Houston.',
      'Soccer referee in the NCAA, MASL & lower division pro leagues.',
    ]) {
      expect(screen.getAllByText(line)).toHaveLength(1);
      expect(section).toContainElement(screen.getByText(line));
    }
    const music = within(section).getByRole('link', { name: 'Discover my music' });
    expect(music).toHaveAttribute('href', 'https://nightmethodagency.com/habeeb');
    expectExternal(music);
    expect(within(section).getByRole('link', { name: 'See the tools I made for referees' })).toHaveAttribute('href', '#ventures');
    expect(within(section).getAllByRole('link')).toHaveLength(2);
  });

  test('lists the two pursuits as a list of two', () => {
    render(<Biography />);
    const items = within(within(document.getElementById('outside')).getByRole('list')).getAllByRole('listitem');
    expect(items).toHaveLength(2);
  });
});

describe('Photographs', () => {
  test('shows no signature, logo mark or nightlife image', () => {
    render(<Biography />);
    const banned = /sign|habeeb-logo|outside-/;
    for (const image of document.querySelectorAll('img')) {
      expect(image.getAttribute('src')).not.toMatch(banned);
    }
    for (const element of document.querySelectorAll('img[srcset], source[srcset]')) {
      expect(element.getAttribute('srcset')).not.toMatch(banned);
    }
  });

  test('shows only the portrait and the organisation logos', () => {
    render(<Biography />);
    const families = [...document.querySelectorAll('img')]
      .map(image => image.getAttribute('src').replace(/^\/assets\/|(-\d+)?\.\w+$/g, ''));
    expect([...new Set(families)].sort()).toEqual([
      'CapitalOneLogo', 'FamousInDallasLogo', 'HooshmandEnterprisesLogo', 'SelfLogo', 'portrait',
    ]);
  });

  test('shows no event photograph or site screenshot', () => {
    render(<Biography />);
    for (const element of document.querySelectorAll('img, source')) {
      for (const attribute of ['src', 'srcset']) {
        expect(element.getAttribute(attribute) ?? '').not.toMatch(/HabeebImage|preview/);
      }
    }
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
