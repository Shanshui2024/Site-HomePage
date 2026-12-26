import { card, type FriendItem } from './config'

function shuffle(links: FriendItem[]) {
  const items = links.map(link => ({
    ...link,
    host: new URL(link.url).hostname.replace(/^www\./, '')
  }))
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

// Each dialog gets its own order, independent of paging and language changes.
export function loadFriendGroups() {
  return [
    { zh: '朋友', en: 'Friends', items: shuffle(card.friends) },
    { zh: '组织', en: 'Organizations', items: shuffle(card.organizations) }
  ].filter(group => group.items.length)
}
