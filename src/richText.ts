import MarkdownIt from 'markdown-it';

// Keep page headings and photos in their dedicated fields. Never pass through raw HTML.
const markdown = new MarkdownIt({ html: false }).disable(['image', 'heading', 'lheading']);
markdown.validateLink = url => /^(https:\/\/|tel:|mailto:|\/(?![\\/])|#)/i.test(url);

export function renderRichText(text: string) {
  return markdown.render(text);
}
