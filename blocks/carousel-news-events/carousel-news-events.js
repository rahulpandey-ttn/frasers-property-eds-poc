/**
 * EDS block: carousel-news-events
 * Copy to: blocks/carousel-news-events/carousel-news-events.js (EDS POC site)
 *
 * Expects a 3-column Doc Authoring table:
 * - Optional config rows: layout | grid ; background | pearl ; variation | news
 * - Optional header row: image | title | date | category
 * - Card rows: picture in col1, title in col2, "date | category" in col3
 */

const CONFIG_KEYS = new Set([
  'layout',
  'background',
  'variation',
  'cta-text',
  'cta-link',
  'heading',
]);

function cellText(cell) {
  if (!cell) return '';
  return (cell.textContent || '').trim();
}

function rowValues(row) {
  return [...row.children].map(cellText);
}

function isConfigRow(values) {
  const key = values[0]?.toLowerCase();
  return key && CONFIG_KEYS.has(key) && values[1];
}

function isHeaderRow(values) {
  const a = values[0]?.toLowerCase() || '';
  const b = values[1]?.toLowerCase() || '';
  return (a === 'image' || a.includes('image')) && b.includes('title');
}

function isDataRow(row, values) {
  if (isConfigRow(values) || isHeaderRow(values)) return false;
  if (values.every((v) => !v) && !row.querySelector('picture, img')) return false;
  return Boolean(row.querySelector('picture, img') || values[1]);
}

function parseDateCategory(text) {
  const parts = text.split('|').map((s) => s.trim());
  return {
    date: parts[0] || '',
    category: parts[1] || '',
  };
}

function buildCard(row) {
  const cells = [...row.children];
  const imageCell = cells[0];
  const titleCell = cells[1];
  const metaCell = cells[2];

  const cardList = document.createElement('div');
  cardList.className = 'frasernews__cardlist fade-in-tiles';

  const card = document.createElement('div');
  card.className = 'frasernews__card';

  const cardHead = document.createElement('div');
  cardHead.className = 'frasernews__cardhead';
  const media = imageCell?.querySelector('picture, img');
  if (media) {
    cardHead.append(media.tagName === 'PICTURE' ? media.cloneNode(true) : media.cloneNode(true));
  }
  card.append(cardHead);

  const cardBody = document.createElement('div');
  cardBody.className = 'frasernews__cardbody frasernews__carddesc';
  const link = titleCell?.querySelector('a');
  if (link) {
    cardBody.append(link.cloneNode(true));
  } else {
    const titleText = cellText(titleCell);
    if (titleText) {
      const a = document.createElement('a');
      a.href = '#';
      const p = document.createElement('p');
      p.textContent = titleText;
      a.append(p);
      cardBody.append(a);
    }
  }
  card.append(cardBody);
  cardList.append(card);

  const { date, category } = parseDateCategory(cellText(metaCell));
  const dateRow = document.createElement('div');
  dateRow.className = 'cardbody-date-varient-v2 news-articals-date-v2';

  const dateSpan = document.createElement('span');
  dateSpan.className = 'newlabel newlabel--variation1 frasernews__carddate';
  dateSpan.textContent = date;

  const catSpan = document.createElement('span');
  catSpan.className = 'article-category-v2';
  catSpan.textContent = category;

  dateRow.append(dateSpan, catSpan);
  cardList.append(dateRow);

  return cardList;
}

export default function decorate(block) {
  const config = {};
  const rows = [...block.children];
  const cardRows = [];

  rows.forEach((row) => {
    const values = rowValues(row);
    if (isConfigRow(values)) {
      config[values[0].toLowerCase()] = values[1];
      return;
    }
    if (isHeaderRow(values)) return;
    if (isDataRow(row, values)) cardRows.push(row);
  });

  block.classList.add('carousel-news-events-v2');
  if (config.layout?.toLowerCase() === 'grid') {
    block.classList.add('grid-news-events-v2');
  }
  if (config.variation?.toLowerCase() === 'news') {
    block.classList.add('carousel-news-events-v2-news');
  }

  const wrapper = document.createElement('div');
  wrapper.className = 'frasernews';

  const tiles = document.createElement('div');
  tiles.className = 'carousel-tiles-container';
  cardRows.forEach((row) => tiles.append(buildCard(row)));

  wrapper.append(tiles);

  if (config['cta-text'] && config['cta-link']) {
    const ctaWrap = document.createElement('div');
    ctaWrap.className = 'carousel-btn-wraper-v2';
    const cta = document.createElement('a');
    cta.href = config['cta-link'];
    cta.className = 'btn-primary-V2';
    cta.textContent = config['cta-text'];
    ctaWrap.append(cta);
    wrapper.append(ctaWrap);
  }

  block.textContent = '';
  block.append(wrapper);

  if (config.background?.toLowerCase() === 'pearl') {
    const section = block.closest('.section');
    if (section) section.classList.add('carousel-news-events--pearl');
  }
}