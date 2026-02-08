import { XMLParser } from "fast-xml-parser";

export interface RSSFeedItem {
  title: string;
  link: string;
  pubDate: string;
  description: string;
}

export interface RSSFeed {
  title: string;
  link: string;
  description: string;
  items: RSSFeedItem[];
}

export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
  const res = await fetch(feedURL, {
    headers: { "User-Agent": "gator" },
  });
  const xml = await res.text();

  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "",
  });

  const parsed = parser.parse(xml);

  if (!parsed.rss || !parsed.rss.channel) {
    throw new Error(`Invalid RSS feed at ${feedURL}`);
  }

  const channel = parsed.rss.channel;
  const items = Array.isArray(channel.item) ? channel.item : channel.item ? [channel.item] : [];

  const feedItems = items
    .filter((i: { title: any; link: any; pubDate: any; }) => i.title && i.link && i.pubDate)
    .map((i: { title: any; link: any; pubDate: any; description: any; }) => ({
      title: i.title,
      link: i.link,
      pubDate: i.pubDate,
      description: i.description ?? "",
    }));

  return {
    title: channel.title,
    link: channel.link,
    description: channel.description,
    items: feedItems,
  };
}
