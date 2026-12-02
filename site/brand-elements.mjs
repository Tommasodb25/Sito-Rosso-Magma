import {d as h} from './react.BgZEIVeh.mjs';

export function brandWordmark() {
  return h('span', {className: 'magma-wordmark'},
    h('span', null, 'Rosso Magma'),
    h('img', {src: '/assets/images/rosso-magma-logo.jpg', alt: 'Logo Panificio Rosso Magma', width: 46, height: 46, decoding: 'async'})
  );
}

const bakeries = [
  {name: 'Coteto', address: 'Via Molise 11, 57124 Livorno'},
  {name: 'Ardenza', address: 'Piazza Sforzini 32, Livorno'},
  {name: 'Montenero', address: 'Piazza delle Carrozze, 3, 57128 Livorno'}
];

export function bakeryLocations() {
  return h('div', {className: 'magma-locations'},
    ...bakeries.map((place, index) => {
      const query = encodeURIComponent(`${place.address}, Italia`);
      return h('article', {className: 'magma-location', key: place.name},
        h('div', {className: 'magma-location-copy'},
          h('span', {className: 'magma-eyebrow'}, `IL NOSTRO FORNO / 0${index + 1}`),
          h('h3', null, place.name),
          h('address', null, place.address),
          h('a', {className: 'magma-map-link', href: `https://www.google.com/maps/search/?api=1&query=${query}`, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `Indicazioni per il panificio di ${place.name} su Google Maps`}, 'Indicazioni stradali ↗')
        ),
        h('iframe', {className: 'magma-map', title: `Google Maps: panificio di ${place.name}, ${place.address}`, src: `https://www.google.com/maps?q=${query}&output=embed`, loading: 'lazy', referrerPolicy: 'no-referrer-when-downgrade', allowFullScreen: true})
      );
    }),
    h('article', {className: 'magma-opening'},
      h('span', {className: 'magma-eyebrow'}, 'IL PROSSIMO CAPITOLO'),
      h('h3', null, 'La Rosa'),
      h('p', null, 'Prossima apertura nel quartiere La Rosa.'),
      h('span', {className: 'magma-opening-label'}, 'PRESTO A LIVORNO')
    )
  );
}

// Keep product image replacements consistent across responsive variants and navigation.
export function brandProductImage(image) {
  const src = image?.src || '';
  if (src.includes('/gk4utaOR7a0l2atyElUVHQTPhWM.png')) {
    return {...image, srcSet: undefined, intrinsicWidth: 1500, intrinsicHeight: 2152, pixelWidth: 1500, pixelHeight: 2152, src: '/assets/images/box-burger.jpg', alt: 'Panino scomposto: ingredienti del burger', width: 1500, height: 2152};
  }
  if (src.includes('/Bx9yR4KO0iPAdMXgFEGPjHbqrhA.png')) {
    return {...image, srcSet: undefined, intrinsicWidth: 554, intrinsicHeight: 554, pixelWidth: 554, pixelHeight: 554, src: '/assets/images/surprise-bag.png', alt: 'Cesto di pane artigianale', width: 554, height: 554};
  }
  return image;
}
