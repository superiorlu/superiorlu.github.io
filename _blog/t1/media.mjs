// Explicit list of public files. Never copy the contents of a delivery folder.
const photos = ['rear', 'refusal', 'original', 'desktop', 'version', 'browser', 'store', 'handwriting', 'page1', 'page2', 'page3']
export const ASSETS = Object.fromEntries(photos.map(name => [name, '/t1/media/' + name + '.webp']))
ASSETS.pdf = '/t1/media/t1-sample.pdf'

// Gallery thumbnails use the same approved frames. Only the lightbox needs full resolution.
const reduced = ['desktop', 'rear', 'browser', 'handwriting', 'refusal', 'store', 'original']
export const PREVIEWS = Object.fromEntries(reduced.map(name => [name, '/t1/media/' + name + '-preview.webp']))
