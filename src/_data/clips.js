const fs = require('node:fs');
const path = require('node:path');
const matter = require('gray-matter');
const MarkdownIt = require('markdown-it');
const sanitize = require('sanitize-html');
const markdown = new MarkdownIt({ html: false, linkify: true });
module.exports = function () {
  const dir = path.join(process.cwd(), 'content/clips');
  return fs.readdirSync(dir).filter(name => name.endsWith('.md') && !name.startsWith('_')).map(name => {
    const { data, content } = matter(fs.readFileSync(path.join(dir, name), 'utf8'));
    const date = data.date instanceof Date && !Number.isNaN(data.date.valueOf()) ? data.date.toISOString().slice(0, 10) : String(data.date || '');
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date;
    let url;
    try { url = new URL(data.url); } catch { throw new Error(`${name}: url 必须是有效的 HTTP(S) 链接`); }
    if (!['http:', 'https:'].includes(url.protocol) || !validDate || !['title', 'source', 'why'].every(key => typeof data[key] === 'string' && data[key].trim()) || !Array.isArray(data.tags) || !data.tags.every(tag => typeof tag === 'string' && tag.trim())) throw new Error(`${name}: frontmatter 需要有效的 date、title、source、HTTP(S) url、tags 列表和 why`);
    const text = content.replace(/!?\[\[([^\]]+)\]\]/g, (_, link) => link.split('|').pop());
    return { ...data, date, year: date.slice(0, 4), month: date.slice(5, 7), url: url.href, body: sanitize(markdown.render(text)) };
  }).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'zh'));
};
