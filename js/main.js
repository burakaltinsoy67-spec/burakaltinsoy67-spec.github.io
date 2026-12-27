// Ton numéro WhatsApp, format 336… sans + ni espace. Vide : le formulaire prévient au lieu d'ouvrir WhatsApp.
const WHATSAPP = '33782450383';

document.documentElement.classList.add('js');
const id = (i) => document.getElementById(i);

// La devanture : le rideau descend, le commerce change, le rideau remonte.
const dessin = document.querySelector('.devanture');
const boutons = [...document.querySelectorAll('.choix button')];
const calme = matchMedia('(prefers-reduced-motion: reduce)');
let minuteur;
const changer = (m) => {
  dessin.dataset.metier = m;
  id('metier').textContent = m;
  id('enseigne').textContent = id('ecran').textContent = m.toUpperCase();
};
boutons.forEach((b) => b.addEventListener('click', () => {
  boutons.forEach((x) => x.setAttribute('aria-pressed', x === b));
  clearTimeout(minuteur);
  if (calme.matches) return changer(b.dataset.m);
  dessin.classList.add('baisse');
  minuteur = setTimeout(() => { changer(b.dataset.m); dessin.classList.remove('baisse'); }, 360);
}));

// La barre du téléphone disparaît quand un grand bouton est déjà à l'écran.
const vus = new Set();
const guetteur = new IntersectionObserver((es) => {
  es.forEach((e) => (e.isIntersecting ? vus.add(e.target) : vus.delete(e.target)));
  id('barre').classList.toggle('cachee', vus.size > 0);
});
document.querySelectorAll('[data-principal], #formulaire').forEach((n) => guetteur.observe(n));

// Le formulaire prépare un message WhatsApp. Rien n'est enregistré.
id('formulaire').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const nom = id('nom'), commerce = id('commerce'), message = id('message').value.trim();
  let premier;
  [nom, commerce].forEach((c) => {
    const vide = !c.value.trim();
    c.setAttribute('aria-invalid', vide);
    if (vide) premier ??= c;
  });
  if (premier) {
    id('retour').textContent = 'Il manque votre prénom ou votre commerce.';
    return premier.focus();
  }
  if (!WHATSAPP) { id('retour').textContent = 'Numéro WhatsApp à compléter.'; return; }
  id('retour').textContent = '';
  const texte = `Bonjour, je suis ${nom.value.trim()}. Je voudrais un audit gratuit pour mon commerce : ${commerce.value.trim()}.${message ? ' ' + message : ''}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texte)}`, '_blank', 'noopener');
});
