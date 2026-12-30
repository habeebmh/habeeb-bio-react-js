import { Document, Font, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { company, degree, jobs, papers, person, products, stack } from '../src/facts.jsx';

Font.registerHyphenationCallback(word => [word]);

const styles = StyleSheet.create({
  page: { paddingVertical: 36, paddingHorizontal: 42, fontFamily: 'Helvetica', fontSize: 9.5, lineHeight: 1.22, color: '#000', backgroundColor: '#fff' },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 21, lineHeight: 1.2 },
  title: { fontSize: 11, marginTop: 2 },
  contacts: { flexDirection: 'row', gap: 14, marginTop: 4 },
  link: { color: '#000', textDecoration: 'none' },
  inlineLink: { color: '#000', textDecoration: 'underline' },
  heading: { fontFamily: 'Helvetica-Bold', fontSize: 10.5, textTransform: 'uppercase', borderBottomWidth: 0.75, paddingBottom: 2, marginTop: 10, marginBottom: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  employer: { fontFamily: 'Helvetica-Bold', fontSize: 10.5 },
  role: { fontFamily: 'Helvetica-BoldOblique' },
  strong: { fontFamily: 'Helvetica-Bold' },
  employerGroup: { marginTop: 7 },
  roleGroup: { marginTop: 4 },
  bullet: { flexDirection: 'row', marginTop: 1 },
  dot: { width: 11, paddingLeft: 2 },
  body: { flex: 1 },
  patent: { marginTop: 2.5 },
});

const shown = href => href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const contacts = [
  { text: person.email, href: `mailto:${person.email}` },
  ...[person.site, person.linkedin, person.github].map(href => ({ text: shown(href), href })),
];

const Section = ({ title, children }) => (
  <View>
    <Text style={styles.heading}>{title}</Text>
    {children}
  </View>
);

const Row = ({ children, dates, style }) => (
  <View style={styles.row}>
    <Text style={style}>{children}</Text>
    <Text>{dates}</Text>
  </View>
);

const Bullet = ({ children }) => (
  <View style={styles.bullet}>
    <Text style={styles.dot}>•</Text>
    <Text style={styles.body}>{children}</Text>
  </View>
);

const Line = ({ children }) => [children].flat().map(part => typeof part === 'string'
  ? part
  : <Link key={part.href} src={part.href} style={styles.inlineLink}>{part.text}</Link>);

const Resume = () => (
  <Document title={`${person.name} Resume`} author={person.name} language="en-US">
    <Page size="LETTER" style={styles.page}>
      <Text style={styles.name}>{person.name}</Text>
      <Text style={styles.title}>{`${person.title} · ${person.city}`}</Text>
      <View style={styles.contacts}>
        {contacts.map(({ text, href }) => <Link key={href} src={href} style={styles.link}>{text}</Link>)}
      </View>

      <Section title="Experience">
        {Object.values(jobs).map((job, index) => (
          <View key={job.name} style={index ? styles.employerGroup : undefined}>
            <Text style={styles.employer}>{job.name}</Text>
            {job.roles.map((role, position) => (
              <View key={role.title} style={position ? styles.roleGroup : undefined}>
                <Row dates={role.dates} style={styles.role}>{role.title}</Row>
                {role.lines.map((line, number) => <Bullet key={number}><Line>{line}</Line></Bullet>)}
              </View>
            ))}
          </View>
        ))}
      </Section>

      <Section title="Projects">
        <Row dates={company.dates} style={styles.employer}>{company.name}</Row>
        {products.map(product => (
          <Bullet key={product.name}>
            <Link src={product.href} style={[styles.inlineLink, styles.strong]}>{product.name}</Link>
            {`: ${product.line}`}
          </Bullet>
        ))}
      </Section>

      <Section title="Patents">
        {papers.filter(paper => paper.record.startsWith('US Patent')).map((patent, index) => (
          <View key={patent.record} style={index ? styles.patent : undefined}>
            <Text style={styles.strong}>{patent.title}</Text>
            <Text>
              {`${patent.record} · ${patent.year} · `}
              <Link src={patent.url} style={styles.link}>{shown(patent.url)}</Link>
            </Text>
          </View>
        ))}
      </Section>

      <Section title="Skills">
        <Text>{stack}</Text>
      </Section>

      <Section title="Education">
        <Row dates={degree.dates} style={styles.strong}>{degree.name}</Row>
        <Text>{degree.school}</Text>
      </Section>
    </Page>
  </Document>
);

export default Resume;
