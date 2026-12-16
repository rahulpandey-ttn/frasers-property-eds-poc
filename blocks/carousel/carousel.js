import { loadCSS, loadScript } from '../../scripts/aem.js';

export default async function decorate(block) {
  // 1. Load Owl Carousel CSS and jQuery + Owl JS
  await Promise.all([
    loadCSS('https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.carousel.min.css'),
    loadCSS('https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.theme.default.min.css'),
    loadScript('https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js'),
  ]);

  // Owl Carousel requires window.jQuery to be loaded first
  await loadScript('https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js');

  // 2. Transform AEM block rows into Owl Carousel structure
  const rows = [...block.children];
  const owlWrapper = document.createElement('div');
  owlWrapper.classList.add('owl-carousel', 'owl-theme');

  rows.forEach((row) => {
    const slide = document.createElement('div');
    slide.classList.add('item', 'carousel-slide');

    const cols = [...row.children];
    const imageCol = cols.find((col) => col.querySelector('picture, img'))
      || cols[0];
    const contentCol = cols.find((col) => col !== imageCol
      && col.querySelector('h1, h2, h3, h4, h5, h6, p, a'))
      || cols[1];

    if (imageCol) {
      imageCol.classList.add('carousel-slide-image');
      slide.append(imageCol);
    }
    if (contentCol) {
      contentCol.classList.add('carousel-slide-content');
      slide.append(contentCol);
    }

    owlWrapper.append(slide);
  });

  block.textContent = '';
  block.append(owlWrapper);

  // 3. Initialize Owl Carousel
  const $owl = window.jQuery(owlWrapper);
  const syncSlideWidths = () => {
    const outer = owlWrapper.querySelector('.owl-stage-outer');
    if (!outer) return;
    const w = outer.getBoundingClientRect().width;
    if (!w) return;
    $owl.find('.owl-item').width(w);
    $owl.trigger('refresh.owl.carousel');
  };

  $owl.owlCarousel({
    items: 1,
    loop: true,
    nav: true,
    dots: true,
    autoplay: true,
    autoplayTimeout: 5000,
    autoplayHoverPause: true,
    smartSpeed: 600,
    navText: ['&#8249;', '&#8250;'],
    onInitialized: syncSlideWidths,
    onResized: syncSlideWidths,
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(syncSlideWidths, 150);
  });
}
