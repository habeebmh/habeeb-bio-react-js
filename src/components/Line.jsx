const Line = ({ children }) => [children].flat().map(part => typeof part === 'string'
  ? part
  : <a key={part.href} href={part.href} target="_blank" rel="noopener noreferrer">{part.text}</a>);

export default Line;
