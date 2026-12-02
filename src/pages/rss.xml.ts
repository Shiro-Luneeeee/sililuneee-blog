import type { APIRoute } from 'astro';
import { publishedPosts, postUrl } from '../lib/posts';

const escapeXml = (value: string) => value.replace(/[<>&"']/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[char]!));

export const GET: APIRoute = async ({ site }) => {
  const posts = await publishedPosts();
  const items = posts.map(post => {
    const url = new URL(postUrl(post.id), site).href;
    return `<item><title>${escapeXml(post.data.title)}</title><link>${escapeXml(url)}</link><guid>${escapeXml(url)}</guid><pubDate>${post.data.date.toUTCString()}</pubDate><description>${escapeXml(post.data.description)}</description></item>`;
  }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Sililuneee</title><link>${site}</link><description>Sililuneee 的文章</description><language>zh-CN</language>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
