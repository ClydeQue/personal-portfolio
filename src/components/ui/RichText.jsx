export default function RichText({ paragraph }) {
  return paragraph.segments.map(({ text, emphasis }) => (emphasis ? <strong key={text}>{text}</strong> : text))
}
