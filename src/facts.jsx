export const person = {
  name: 'Habeeb Hooshmand',
  title: 'Staff Software Engineer',
  city: 'Dallas, Texas',
  email: 'habeeb@hooshmandenterprises.com',
  site: 'https://habeeb.bio',
  linkedin: 'https://www.linkedin.com/in/habeebhooshmand/',
  github: 'https://github.com/habeebmh',
};

export const resumeFile = 'Habeeb-Hooshmand-Resume.pdf';

export const jobs = {
  self: {
    name: 'Self',
    dates: 'Feb 2022 — Present',
    roles: [
      {
        title: 'Staff Software Engineer',
        dates: 'Mar 2024 to Present',
        lines: [
          'Lead the Customer Experience team, the front end team that owns the Self app and website.',
          'Build AI agents for security (2026).',
          'Serve as company AI Champion (2026), creating AI tools and helping people across the company adopt them.',
          'Launch engineer on Self Cash (2025), a small cash advance in the Self app. More than 95,000 customers joined the waitlist before launch.',
          'Drive cross-sell and up-sell initiatives and integrations with third-party vendors.',
          'Previously led the Marketplace team.',
        ],
      },
      {
        title: 'Senior Software Engineer',
        dates: 'Feb 2022 to Mar 2024',
        lines: [
          'Worked on the Marketplace team, which matches Self customers with loans and other offers from outside financial companies.',
          'Led front end projects on the app and website.',
          'Integrated several third parties to bring offers to customers.',
          'Helped integrate RentTrack and LevelCredit, which Self acquired.',
        ],
      },
    ],
  },
  capitalOne: {
    name: 'Capital One',
    dates: 'Aug 2019 — Feb 2022',
    roles: [
      {
        title: 'Software Engineer',
        dates: 'Jul 2020 to Feb 2022',
        lines: [
          'Worked as a front end engineer in Shared Tech.',
          ['Served as subject matter expert on Web Components (using ', { text: 'Lit', href: 'https://lit.dev' }, ').'],
          'Built an AI-driven tool that helps compliance advisors follow trending FTC and FDIC data.',
        ],
      },
      {
        title: 'Associate Software Engineer',
        dates: 'Aug 2019 to Jul 2020',
        lines: [
          ['Worked on the post-origination flow for ', { text: 'Auto Refinance', href: 'https://autorefi.capitalone.com/' }, '.'],
        ],
      },
    ],
  },
  infoLab: {
    name: 'Texas A&M University (InfoLab)',
    dates: 'Jan 2017 — Jun 2019',
    roles: [
      {
        title: 'Research Assistant',
        dates: 'Jan 2017 to May 2019',
        lines: [
          [
            'Researched user misbehavior on social media at ',
            { text: 'InfoLab', href: 'https://infolab.tamu.edu/' },
            ', advised by ',
            { text: 'Dr. James Caverlee', href: 'https://people.engr.tamu.edu/caverlee/index.html' },
            '.',
          ],
        ],
      },
    ],
  },
};

export const stack = 'React.js and React Native (front end); Python and Node.js (back end); Bitrise (builds); AWS; LaunchDarkly (experimentation); Contentful (CMS).';

export const company = { name: 'Hooshmand Enterprises', dates: 'Founder, May 2022 — Present' };

export const products = [
  { name: 'RefReport', href: 'https://refreport.net', line: 'Digital reporting for sports officials. Used by the Major Arena Soccer League.' },
  { name: 'RefClock Timer', href: 'https://apps.apple.com/us/app/refclock-timer/id6476637373', line: 'Timer app for soccer referees.' },
  { name: 'DFOA', href: 'https://www.dfoa.com/', line: 'Draft software for football officials.' },
  { name: 'Logic Mosaic', href: 'https://logicmosaic.app', line: 'A geometric block puzzle game with solo play, daily challenges, and multiplayer.' },
];

export const papers = [
  {
    title:
      'Techniques to determine relationships of items in web-based content',
    record: 'US Patent 10,922,374',
    url: 'https://patents.google.com/patent/US10922374B1/en',
    description:
      'Embodiments may generally be directed components and techniques to receive and process an indication of a web-based search performed for an item of a plurality of items and determine a co-occurrence matrix comprising rows and columns having entries associated with the plurality of items. Each of the entries of the co-occurrence matrix may indicate a number of co-occurrences of two of the plurality items. Embodiments also include techniques to determine related pairs of the plurality of items based on the number of co-occurrences for each entry and a relationship threshold value indicating two of the items are related and provide an indication of each item of the plurality of items that is related to the item searched based on the related pairs determination.',
    authors:
      <><strong>H Hooshmand</strong>, G Dagley, J Hoover, S Wylie, M Price, Q Tang</>,
    year: '2021',
  },
  {
    title:
      'Offering automobile recommendations from generic features learned from natural language inputs',
    record: 'US Patent 10,867,338',
    url: 'https://patents.google.com/patent/US10867338B2/en',
    description:
      'Various embodiments are generally directed to techniques to provide specific vehicle recommendations to generic user requests. A method for providing the specific vehicle recommendation includes: receiving a generic automobile request from a user, applying a machine learning model (MLM) trained by a corpus of reviews to the received request, and generating, by the MLM, a recommendation for at least one specific automobile feature based on the generic automobile request.',
    authors:
      <>M Price, S Wylie, <strong>H Hooshmand</strong>, J Hoover, G Dagley, Q Tang</>,
    year: '2020',
  },
  {
    title: 'Behavioral data analytics platform',
    record: 'US Patent App. 16/387,181',
    url: 'https://patents.google.com/patent/US20200334694A1/en',
    description:
      'A behavioral analytics platform may obtain a first data model that has been trained based on behavior data derived from historical sales data associated with a vendor and receive, from a user device, one or more interactions that request information related to one or more financing terms. The behavioral analytics platform may determine one or more financing preferences for a user of the user device based on a second data model that has been trained based on behavior data derived from the one or more interactions. The behavioral analytics platform may determine, based on the first data model and the second data model, a probability that the user of the user device and the vendor will be able to reach an agreement for an item available to purchase from the vendor and provide intelligence data related to the probability for display.',
    authors:
      <>G Dagley, <strong>H Hooshmand</strong>, J Hoover, S Wylie, M Price, Q Tang</>,
    year: '2020',
  },

  {
    title:
      'System and method for maintaining user session continuity across multiple devices and/or multiple platforms',
    record: 'US Patent 10,673,958',
    url: 'https://patents.google.com/patent/US10673958B1/en',
    description:
      'A session continuity platform may detect a user action during a first user session associated with a first user device, wherein the first user session is associated with a first platform. The session continuity platform may determine identification information of a user associated with the user session. The session continuity platform may determine a continuity record identifier associated with the identification information. The session continuity platform may obtain, based on the continuity record identifier, activity data from a plurality of continuity records of a distributed ledger. The session continuity platform may determine, based on the activity data, activity information associated with the user action and the second user session. The session continuity platform may cause the first user device to present the activity information via a display of the user device.',
    authors:
      <>Stephen Wylie, Qiaochu Tang, Micah Price, Jason Hoover, Geoffrey Dagley, <strong>Habeeb Hooshmand</strong></>,
    year: '2020',
  },
  {
    title: 'An exploration of H-1B visa applications in the United States',
    record: 'Paper on arXiv',
    url: 'https://arxiv.org/abs/1806.03368',
    description:
      'The H-1B visa program is a very important tool for US-based businesses and educational institutes to recruit foreign talent. While the ultimate decision to certify an application lies with the United States Department of Labor, there are signals that can be used to determine whether an application is likely to be certified or denied. In this paper we first perform a data-driven exploratory analysis. We then leverage the features to train several classifiers and compare their performance. Finally, we discuss the implications of this work and future work that can be done in this area.',
    authors:
      <><strong>Habeeb Hooshmand</strong>, Joseph Martinsen, Jonathan Arauco, Alishah Dholasaniya, Bhavik Bhatt</>,
    year: '2018',
  },
];

export const degree = {
  name: 'Bachelor of Science, Computer Science',
  school: 'Texas A&M University',
  dates: 'Aug 2015 to May 2019',
};
