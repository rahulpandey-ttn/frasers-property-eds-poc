/**
 * EDS block: home-banner-video (AEM homebannervideo / Home Banner Video 2024)
 */

const CONFIG_KEYS = new Set([
  'variation',
  'video-type',
  'youtube-url',
  'poster',
  'background',
  'supergraphic',
  'asset-video',
  'asset-poster',
  'eyebrow',
  'headline',
  'description',
  'cta-text',
  'cta-link',
  'text-position',
]);

const PLAY_ICON_SVG = `<svg class="svg-video-v2" width="36" height="42" viewBox="0 0 36 42" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M7.34391 1.29477L33.2487 17.2577C34.5079 18.074 35.3175 19.5252 35.3175 20.9764C35.3175 22.5183 34.5079 23.9695 33.2487 24.695L7.34391 40.658C5.9947 41.4743 4.28571 41.565 2.9365 40.7487C1.58729 40.0231 0.777771 38.572 0.777771 36.9394V5.01342C0.777771 3.47154 1.58729 2.02036 2.9365 1.29477C4.28571 0.478484 5.9947 0.478484 7.34391 1.29477Z" fill="white"/>
</svg>`;

function cellText(cell) {
  if (!cell) return '';
  return (cell.textContent || '').trim();
}

function cellLinkOrText(cell) {
  if (!cell) return '';
  const a = cell.querySelector('a');
  if (a?.href) return a.href.trim();
  return cellText(cell);
}

function cellHtml(cell) {
  if (!cell) return '';
  return cell.innerHTML.trim();
}

function posterFromCell(cell, fallback = '') {
  if (!cell) return fallback;
  const img = cell.querySelector('img');
  if (img?.src) return img.src;
  const picture = cell.querySelector('picture img');
  if (picture?.src) return picture.src;
  return cellLinkOrText(cell) || fallback;
}

function rowValues(row) {
  return [...row.children].map(cellText);
}

function isConfigRow(row, values) {
  const key = values[0]?.toLowerCase();
  if (!key || !CONFIG_KEYS.has(key)) return false;
  if (values[1]) return true;
  const valueCell = row.children[1];
  return Boolean(valueCell?.querySelector('img, picture, a'));
}

export function extractYouTubeId(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url, window.location.origin);
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.slice(1).split('/')[0] || null;
    }
    if (parsed.searchParams.has('v')) {
      return parsed.searchParams.get('v');
    }
    const embedMatch = parsed.pathname.match(/\/embed\/([^/?]+)/);
    if (embedMatch) return embedMatch[1];
  } catch {
    /* fall through */
  }
  const watchMatch = url.match(/[?&]v=([^&]+)/);
  if (watchMatch) return watchMatch[1];
  const shortMatch = url.match(/youtu\.be\/([^?&/]+)/);
  if (shortMatch) return shortMatch[1];
  const embedMatch = url.match(/embed\/([^?&/]+)/);
  if (embedMatch) return embedMatch[1];
  return null;
}

function createPlayButton(youtube = false) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `fraservideo__newplayicon-v2${youtube ? ' youtube-playicon-v2' : ''}`;
  btn.setAttribute('aria-label', 'Play video');
  btn.innerHTML = PLAY_ICON_SVG;
  return btn;
}

function createYoutubePlayer(youtubeUrl, posterUrl) {
  const player = document.createElement('div');
  player.className = 'fraservideo__player';
  player.dataset.youtubeUrl = youtubeUrl;
  player.setAttribute('role', 'img');
  player.setAttribute('aria-label', 'Video poster');
  if (posterUrl) {
    player.style.backgroundImage = `url("${posterUrl}")`;
    player.style.backgroundSize = 'cover';
    player.style.backgroundPosition = 'center';
    player.style.backgroundRepeat = 'no-repeat';
  }
  return player;
}

function createInternalPlayer(videoUrl, posterUrl) {
  const video = document.createElement('video');
  video.className = 'fraservideo__player asset-video-track';
  video.setAttribute('playsinline', '');
  video.setAttribute('controls', '');
  if (posterUrl) video.poster = posterUrl;
  const source = document.createElement('source');
  source.src = videoUrl;
  source.type = 'video/mp4';
  video.append(source);
  return video;
}

function buildVideoOnlyShell(config) {
  const videoType = config['video-type']?.toLowerCase() || 'youtube';
  const isYoutube = videoType === 'youtube';
  const wrapper = document.createElement('div');
  wrapper.className = [
    'fraservideo',
    'video-wrapper-v2',
    'fraservideo--newplayer',
    isYoutube ? 'youtube-video-wrapper-v2 youtube--video' : '',
  ].filter(Boolean).join(' ');

  const poster = config.poster || config['asset-poster'] || '';
  const youtubeUrl = config['youtube-url'] || '';
  const assetVideo = config['asset-video'] || '';

  if (isYoutube) {
    wrapper.append(createYoutubePlayer(youtubeUrl, poster));
    wrapper.append(createPlayButton(true));
  } else {
    wrapper.append(createInternalPlayer(assetVideo, config['asset-poster'] || poster));
    wrapper.append(createPlayButton(false));
  }
  return wrapper;
}

function buildVideoTextShell(config) {
  const videoType = config['video-type']?.toLowerCase() || 'youtube';
  const isYoutube = videoType === 'youtube';
  const textRight = config['text-position']?.toLowerCase() === 'right';

  const wrapper = document.createElement('div');
  wrapper.className = 'fraservideo video-text-wrapper-v2 youtube-video-text-wrapper-v2 fraservideo--newplayer';

  const layout = document.createElement('div');
  layout.className = `videoplustext-container-v2${textRight ? ' videoplustext-reverse' : ''}`;

  const videoCol = document.createElement('div');
  videoCol.className = 'video-container-v2';

  const poster = config.poster || '';
  if (isYoutube) {
    videoCol.append(createYoutubePlayer(config['youtube-url'] || '', poster));
    videoCol.append(createPlayButton(true));
  } else {
    videoCol.append(createInternalPlayer(
      config['asset-video'] || '',
      config['asset-poster'] || poster,
    ));
    videoCol.append(createPlayButton(false));
  }

  const textCol = document.createElement('div');
  textCol.className = 'text-container-v2';

  if (config.eyebrow) {
    const eyebrow = document.createElement('h2');
    eyebrow.className = 'text-head-v2';
    eyebrow.textContent = config.eyebrow;
    textCol.append(eyebrow);
  }

  if (config.headline) {
    const headline = document.createElement('h2');
    headline.className = 'text-subheader-v2';
    headline.innerHTML = config.headline;
    textCol.append(headline);
  }

  if (config.description) {
    const desc = document.createElement('div');
    desc.className = 'text-descrip-v2';
    desc.innerHTML = config.description;
    textCol.append(desc);
  }

  if (config['cta-text'] && config['cta-link']) {
    const ctaWrap = document.createElement('div');
    ctaWrap.className = 'text-btn-container-v2';
    const cta = document.createElement('a');
    cta.className = 'btn-primary-V2';
    cta.href = config['cta-link'];
    cta.textContent = config['cta-text'];
    ctaWrap.append(cta);
    textCol.append(ctaWrap);
  }

  layout.append(videoCol, textCol);
  wrapper.append(layout);
  return wrapper;
}

function bindVideoPlayback(block) {
  block.querySelectorAll('.fraservideo__newplayicon-v2').forEach((playBtn) => {
    playBtn.addEventListener('click', () => {
      const shell = playBtn.closest('.fraservideo');
      const player = shell?.querySelector('.fraservideo__player');
      if (!player) return;

      const youtubeUrl = player.dataset?.youtubeUrl;
      if (youtubeUrl) {
        const id = extractYouTubeId(youtubeUrl);
        if (!id || player.querySelector('iframe')) return;
        playBtn.hidden = true;
        player.style.backgroundImage = 'none';
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
        iframe.title = 'YouTube video player';
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        iframe.allowFullscreen = true;
        player.append(iframe);
        return;
      }

      if (player.tagName === 'VIDEO') {
        playBtn.hidden = true;
        player.controls = true;
        player.play().catch(() => {
          playBtn.hidden = false;
        });
      }
    });
  });
}

export default function decorate(block) {
  const config = {};
  const rows = [...block.children];

  rows.forEach((row) => {
    const values = rowValues(row);
    const key = values[0]?.toLowerCase();
    if (key === 'home-banner-video') return;
    if (!isConfigRow(row, values)) return;

    const valueCell = row.children[1];
    if (key === 'poster' || key === 'asset-poster') {
      config[key] = posterFromCell(valueCell, values[1]);
    } else if (key === 'headline' || key === 'description') {
      config[key] = cellHtml(valueCell) || values[1];
    } else if (key === 'youtube-url' || key === 'asset-video' || key === 'cta-link') {
      config[key] = cellLinkOrText(valueCell) || values[1];
    } else {
      config[key] = values[1];
    }
  });

  const variation = (config.variation || 'video-only').toLowerCase();
  const videoType = (config['video-type'] || 'youtube').toLowerCase();

  block.classList.add('home-banner-video', 'homebannervideo');
  if (variation) block.classList.add(`home-banner-video--${variation.replace(/\s+/g, '-')}`);
  if (videoType) block.classList.add(`home-banner-video--${videoType}`);

  const section = block.closest('.section');
  if (section) section.classList.add('home-banner-video-container');

  const outer = document.createElement('div');
  outer.className = 'home-banner-video-wrapper';
  if (config.background) {
    outer.classList.add(`bg--${config.background}`);
  }
  if (config.supergraphic) {
    outer.classList.add(config.supergraphic);
  }

  const videoV2 = document.createElement('div');
  videoV2.className = 'video-v2 container';

  const inner = document.createElement('div');
  inner.className = 'video-v2-inner';

  if (variation === 'video-text') {
    inner.append(buildVideoTextShell(config));
  } else {
    inner.append(buildVideoOnlyShell(config));
  }

  videoV2.append(inner);
  outer.append(videoV2);

  block.textContent = '';
  block.append(outer);

  bindVideoPlayback(block);
}