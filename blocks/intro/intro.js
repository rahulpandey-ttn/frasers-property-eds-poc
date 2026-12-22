export default function decorate(block) {
  block.classList.add('intro-v1');
  const legacyWrapper = block.querySelector('.default-content-wrapper');
  if (legacyWrapper) {
    legacyWrapper.classList.remove('default-content-wrapper');
    legacyWrapper.classList.add('intro-body');
  }
}