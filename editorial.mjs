import { millMark } from './mill.mjs';
export function photo(name, alt, extra = '') {
  const dimensions = {tavola:[1800,1200],terrazza:[1162,1550],sala:[1163,1550],pasta:[1250,834],barista:[872,1550],coppa:[1163,1550],cioccolato:[872,1550],waffel:[1163,1550],pizzaiolo:[1000,1500],vetrina:[1200,1200],caffe:[1250,833]};
  const sizes = name === 'tavola' ? '(max-width:760px) 94vw, 57vw' : ['coppa','cioccolato','waffel','vetrina'].includes(name) ? '(max-width:760px) 44vw, 27vw' : ['terrazza','pasta','caffe'].includes(name) ? `(max-width:760px) 88vw, ${name==='pasta'? '58vw':'29vw'}` : '(max-width:760px) 44vw, 29vw';
  const dim = dimensions[name];
  const responsive = dim ? `srcset="assets/photos/${name}-600.webp 600w, assets/photos/${name}.webp ${dim[0]}w" sizes="${sizes}" width="${dim[0]}" height="${dim[1]}"` : '';
  return `<img src="assets/photos/${name}.webp" ${responsive} alt="${alt}" decoding="async" ${extra}>`;
}

export const cover = `<div class="cover-photo">${photo('tavola','Gastraum des Ristorante al Mulino in Warnemünde','fetchpriority="high"')}${millMark}<a href="#galerie">Ins Ristorante schauen <span aria-hidden="true">↘</span></a></div>`;

const scenes = [
  ['terrazza','Die Terrasse','Tische vor dem Ristorante unter der Markise'],
  ['pasta','Aus der Küche','Frische Pasta auf dem Teller'],
  ['pizzaiolo','Am Pizzaofen','Ein Pizzaiolo serviert eine frisch gebackene Pizza'],
  ['sala','Im Ristorante','Ein Blick ins Ristorante al Mulino'],
  ['caffe','An der Bar','Frisch servierter Cappuccino in einer Keramiktasse']
];
const tile = ([name,label,alt]) => `<figure class="frame-${name}"><a class="photo-link" href="assets/photos/${name}.webp" data-photo="${label}" aria-label="${label} – Foto vergrößern">${photo(name,alt,'loading="lazy"')}<span aria-hidden="true">⤢</span></a><figcaption>${label}</figcaption></figure>`;

export const gallery = `<section class="album section-pad" id="galerie"><header><span class="kicker">Galleria</span><h2>Bei uns <em>am Tisch.</em></h2></header><div class="album-grid">${scenes.map(tile).join('')}</div></section>
<dialog id="photo-dialog" aria-label="Foto in Großansicht"><button type="button" aria-label="Großansicht schließen">×</button><img alt=""><p></p></dialog>`;

const selections = [
  ['spaghettieis','Spaghettieis'],
  ['fruechte','Fruchtige Eisbecher'],
  ['kinder','Eis für Kinder']
];
export const gelateria = `<section class="gelateria section-pad" id="gelato"><div class="ice-title"><span class="kicker">Eiscafé al Mulino · Warnemünde</span><h2>Gelato,<br><em>per favore.</em></h2><p>Vanille, Erdbeere oder Schokolade? In der Mühlenstraße 27 servieren wir italienisches Eis in hohen Gläsern. Wer es warm und kalt zusammen mag, findet bei uns auch Waffeln mit Eis.</p><a href="#eiskarte" class="text-link">Zur Eiskarte ↓</a></div><div class="ice-spread">${tile(['coppa','Der Eisbecher','Hoher Eisbecher mit Fruchtsauce und runder Waffel'])}${tile(['cioccolato','Mit Schokolade','Eisbecher mit dunkler Schokoladensauce'])}${tile(['waffel','Die Waffel','Warme Waffel mit Eis, Sahne und Früchten'])}${tile(['vetrina','Unsere Eistheke','Auswahl verschiedener Eissorten in der Eistheke des al Mulino'])}</div>
<div class="ice-menu" id="eiskarte"><h3>Aus der <em>Eiskarte</em></h3><div>${selections.map(([name,label])=>`<a href="assets/photos/${name}.webp" class="photo-link" data-photo="${label} – Original-Eiskarte">${label} <span aria-hidden="true">↗</span></a>`).join('')}<a href="https://www.almulino-warnemuende.de/gilato-eiscaf%C3%A9/">Vollständige Eiskarte <span aria-hidden="true">↗</span></a></div></div></section>`;

export function localSchema(restaurant, menu) {
 const base = restaurant.url;
 return {...restaurant,'@id':base+'#ristorante',description:'Italienisches Restaurant und Eiscafé in der Mühlenstraße 27 in Rostock-Warnemünde mit Steinofenpizza, Pasta und italienischen Eisbechern.',hasMenu:{
 '@type':'Menu',name:'Speisekarte des Ristorante al Mulino',inLanguage:'de',url:restaurant.hasMenu,
 hasMenuSection:menu.map(({title,items})=>({'@type':'MenuSection',name:title,hasMenuItem:items.map(([name,price,description])=>({'@type':'MenuItem',name,description,offers:{'@type':'Offer',price:price.replace(',','.'),priceCurrency:'EUR'}}))}))}};
}
