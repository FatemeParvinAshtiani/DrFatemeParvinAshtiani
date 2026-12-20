const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
menuToggle?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.mobile-menu a').forEach((link) => link.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Contact details verified from the doctor's Nobat.ir profile.
const contactData = {
  specialty: 'متخصص سونوگرافی و رادیولوژی',
  focus: 'تصویربرداری پستان و زنان و بارداری',
  medicalLicense: 'شماره نظام پزشکی: ۱۲۱۸۴۰',
  address: 'تهران، میدان ونک، خیابان ملاصدرا، بلافاصله بعد از خیابان شاد، ساختمان پزشکان صدرا، پلاک ۸، طبقه ۵، واحد ۹',
  officePhone: '۰۲۱-۸۸۷۹۴۷۶۲',
  officePhoneHref: '02188794762',
  mobile: '۰۹۹۰-۹۲۹۶۱۸۳',
  mobileHref: '09909296183',
  hours: 'شنبه تا چهارشنبه، ساعت ۱۵:۳۰ تا ۱۹',
};

const eyebrow = document.querySelector('.hero-copy .eyebrow');
if (eyebrow) eyebrow.textContent = contactData.specialty;
const heroCopy = document.querySelector('.hero-copy');
if (heroCopy) {
  const credentials = document.createElement('div');
  credentials.className = 'hero-credentials';
  credentials.innerHTML = `<span>${contactData.focus}</span><span>${contactData.medicalLicense}</span>`;
  heroCopy.insertBefore(credentials, heroCopy.querySelector('h1'));
}

document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
  link.href = `tel:${contactData.officePhoneHref}`;
});
const footerContact = document.querySelector('.footer-contact');
if (footerContact) {
  const address = footerContact.querySelector('span');
  const phone = footerContact.querySelector('a');
  if (address) address.textContent = contactData.address;
  if (phone) {
    phone.textContent = contactData.officePhone;
    phone.href = `tel:${contactData.officePhoneHref}`;
  }
  const hours = document.createElement('span');
  hours.textContent = contactData.hours;
  footerContact.insertBefore(hours, phone);
  const mobile = document.createElement('a');
  mobile.textContent = contactData.mobile;
  mobile.href = `tel:${contactData.mobileHref}`;
  footerContact.appendChild(mobile);
}

const contactInner = document.querySelector('.contact-inner');
if (contactInner) {
  const location = document.createElement('div');
  location.className = 'contact-location';
  location.innerHTML = `<span>آدرس مطب</span><strong>${contactData.address}</strong>`;
  contactInner.appendChild(location);
}

const testimonials = [
  { quote: '«خانم دکتر با صبر و حوصله همه چیز را برایم توضیح دادند. آرامش و دقت ایشان باعث شد با خیال راحت‌تری روند درمانم را ادامه بدهم.»', name: 'نگار مرادی', service: 'مراجعه‌کننده سونوگرافی', initial: 'ن' },
  { quote: '«تجربه‌ای بسیار حرفه‌ای و محترمانه داشتم. گزارش کامل و توضیحات روشن دکتر واقعاً برایم ارزشمند بود.»', name: 'سارا احمدی', service: 'مراجعه‌کننده تصویربرداری', initial: 'س' },
  { quote: '«محیط آرام، برخورد خوب و مهم‌تر از همه دقت بالا. برای مراجعه‌های بعدی هم با خیال راحت همین‌جا را انتخاب می‌کنم.»', name: 'مریم رضایی', service: 'مراجعه‌کننده مشاوره', initial: 'م' },
];
let currentQuote = 0;
const quote = document.querySelector('#quote');
const quoteAuthor = document.querySelector('#quoteAuthor');
const quoteIndex = document.querySelector('#quoteIndex');
const authorAvatar = document.querySelector('.author-avatar');
function renderQuote(index) {
  const item = testimonials[index];
  quote.textContent = item.quote;
  quoteAuthor.textContent = item.name;
  quoteAuthor.nextElementSibling.textContent = item.service;
  authorAvatar.textContent = item.initial;
  quoteIndex.textContent = `۰${index + 1} / ۰۳`;
}
document.querySelector('#nextQuote')?.addEventListener('click', () => { currentQuote = (currentQuote + 1) % testimonials.length; renderQuote(currentQuote); });
document.querySelector('#prevQuote')?.addEventListener('click', () => { currentQuote = (currentQuote - 1 + testimonials.length) % testimonials.length; renderQuote(currentQuote); });

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) entry.target.classList.add('visible');
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
