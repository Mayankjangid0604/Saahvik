#!/usr/bin/env python3
"""Builds the three Tbilisi festive demo pages from one layout.
Edit the SITES data below, run `python3 build.py`, and the pages land in dist/."""
import html, os, shutil, urllib.parse

ICON = '<img class=ic src=wa.svg alt="">'
U = 'https://images.unsplash.com/photo-{}?auto=format&fit=crop&w={}&q=70'

# Demo contact details: replaced with the client's own on the day of the sale.
PHONE = '+995 555 00 00 00'
WA = '995555000000'

SITES = {
 'cafe': dict(
  name='Café Natvris', kind='Café & bakery', theme='cafe',
  fonts='Fraunces:opsz,wght@9..144,500;9..144,600&family=Work+Sans:wght@400;500;600',
  display="'Fraunces'", body="'Work Sans'",
  vars='--bg:#f7f1e8;--ink:#2a1d14;--accent:#a4471f;--line:#e2d5c3;--bar:rgba(247,241,232,.9);--fest:#7a1f1f',
  hero='1554118811-1e0d58224f24',
  title='Slow coffee and warm khachapuri in old Tbilisi',
  title_ka='ნელი ყავა და თბილი ხაჭაპური ძველ თბილისში',
  lead='Fresh bread from 8 in the morning, single-origin coffee and a window table that looks out on the street.',
  cta='Book a table on WhatsApp', cta_ka='დაჯავშნეთ მაგიდა WhatsApp-ით',
  wa_text='Hello! I would like to book a table.',
  list_title='Menu', list_title_ka='მენიუ',
  groups=[
   ('Breakfast', [('Adjarian khachapuri', 'Egg, butter, sulguni', ''),
                  ('Shakshuka', 'Tomatoes, peppers, two eggs', ''),
                  ('Granola bowl', 'Yoghurt, honey, berries', 'vegetarian')]),
   ('Coffee & sweets', [('Flat white', 'Ethiopian single origin', ''),
                        ('Churchkhela', 'Kakhetian walnuts and grape', 'local'),
                        ('Honey cake', 'Baked here every morning', '')]),
  ],
  fest_title='New Year menu, 25 Dec – 7 Jan', fest_title_ka='საახალწლო მენიუ, 25 დეკ – 7 იან',
  fest_text='Gozinaki, mulled wine and a festive table for families. Book your table early.',
  gallery=['1495474472287-4d71bcdd2085', '1509042239860-f550ce710b93', '1517248135467-4c7edcad34c4', '1501339847302-ac426a4a7cbb', '1559925393-8be0ec4767c8'],
  hours='Every day 08:00 – 23:00', address='12 Kote Abkhazi St, Tbilisi', map='Kote Abkhazi Street, Tbilisi'),
 'salon': dict(
  name='Tsitsinatela Beauty', kind='Hair, nails & make-up', theme='salon',
  fonts='Cormorant+Garamond:wght@500;600&family=Jost:wght@400;500;600',
  display="'Cormorant Garamond'", body="'Jost'",
  vars='--bg:#fbf6f4;--ink:#2b2226;--accent:#9b4a5c;--line:#ecdcdc;--bar:rgba(251,246,244,.9);--fest:#5b2338',
  hero='1560066984-138dadb4c035',
  title='Look your best for the New Year table',
  title_ka='იყავით ულამაზესი საახალწლო სუფრასთან',
  lead='Hair, nails and make-up by stylists who listen first. Choose a time on WhatsApp and we confirm within the hour.',
  cta='Book on WhatsApp', cta_ka='ჩაეწერეთ WhatsApp-ით',
  wa_text='Hello! I would like to book an appointment.',
  list_title='Services', list_title_ka='სერვისები',
  groups=[
   ('Hair', [('Cut & blow-dry', 'Wash, cut and styling', ''),
             ('Colour & highlights', 'With a free consultation', ''),
             ('Festive up-do', 'For parties and supras', 'holiday')]),
   ('Nails & face', [('Gel manicure', 'Long-lasting shine', ''),
                     ('Pedicure', 'Soak, shape and polish', ''),
                     ('Evening make-up', 'Lashes included', 'holiday')]),
  ],
  fest_title='Holiday glow, 20 Dec – 7 Jan', fest_title_ka='სადღესასწაულო ბრწყინვალება, 20 დეკ – 7 იან',
  fest_text='Party hair, gold nails and evening make-up. Gift cards for friends and mothers.',
  gallery=['1522337360788-8b13dee7a37e', '1487412947147-5cebf100ffc2', '1604654894610-df63bc536371', '1519699047748-de8e457a634e', '1595476108010-b4d1f102b1b1'],
  hours='Mon – Sat 10:00 – 20:00', address='45 Chavchavadze Ave, Vake, Tbilisi', map='Chavchavadze Avenue, Vake, Tbilisi'),
 'boutique': dict(
  name='Ia Boutique', kind='Clothing & gifts', theme='boutique',
  fonts='DM+Serif+Display&family=Manrope:wght@400;500;600',
  display="'DM Serif Display'", body="'Manrope'",
  vars='--bg:#f4f4f1;--ink:#1d1f1e;--accent:#2f5d50;--line:#dcdcd5;--bar:rgba(244,244,241,.9);--fest:#1f4237',
  hero='1441986300917-64674bd600d8',
  title='Gifts they will actually wear',
  title_ka='საჩუქრები, რომლებსაც ნამდვილად ჩაიცვამენ',
  lead='Knitwear, scarves and small leather goods from Georgian makers. Ask on WhatsApp and we put it aside for you.',
  cta='Ask on WhatsApp', cta_ka='მოგვწერეთ WhatsApp-ზე',
  wa_text='Hello! Is this item available?',
  list_title='In the shop', list_title_ka='მაღაზიაში',
  groups=[
   ('Clothing', [('Wool knitwear', 'Hand-knitted in Racha', 'local'),
                 ('Winter coats', 'New collection', 'new'),
                 ('Silk scarves', 'Printed in Tbilisi', '')]),
   ('Gifts', [('Leather wallets', 'Made in Kutaisi', 'local'),
              ('Gift boxes', 'Wrapped for free', 'holiday'),
              ('Gift cards', 'Any amount', '')]),
  ],
  fest_title='Free gift wrapping until 7 Jan', fest_title_ka='საჩუქრის შეფუთვა უფასოდ 7 იანვრამდე',
  fest_text='Tell us who it is for and we pick, wrap and hold it. Pick up in the shop.',
  gallery=['1483985988355-763728e1935b', '1445205170230-053b83016050', '1512436991641-6745cdb1723f', '1490481651871-ab68de25d43d', '1558769132-cb1aea458c5e'],
  hours='Every day 11:00 – 21:00', address='8 Aghmashenebeli Ave, Tbilisi', map='Davit Aghmashenebeli Avenue, Tbilisi'),
}

def e(s): return html.escape(s, quote=True)

def page(key, s):
    wa = f"https://wa.me/{WA}?text={urllib.parse.quote(s['wa_text'])}"
    groups = ''.join(
        f"<div><h3>{e(g)}</h3>" + ''.join(
            f"<div class=item><div>{e(n)}<small>{e(d)}</small></div>"
            + (f"<span class=tag>{e(t)}</span>" if t else '') + "</div>" for n, d, t in items) + "</div>"
        for g, items in s['groups'])
    gal = ''.join(f"<img loading=lazy src=\"{U.format(p, 800)}\" alt=\"\">" for p in s['gallery'])
    mapq = urllib.parse.quote(s['map'])
    return f"""<!doctype html>
<html lang=en>
<head>
<meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>{e(s['name'])} · {e(s['kind'])}</title>
<meta name=description content="{e(s['lead'])}">
<link rel=preconnect href=https://fonts.googleapis.com><link rel=preconnect href=https://fonts.gstatic.com crossorigin>
<link rel=stylesheet href="https://fonts.googleapis.com/css2?family={s['fonts']}&family=Noto+Sans+Georgian:wght@400;600&family=Noto+Serif+Georgian:wght@500;600&display=swap">
<link rel=stylesheet href=base.css>
<style>:root{{{s['vars']};--display:{s['display']};--body:{s['body']}}}</style>
<script src=festive.js></script>
</head>
<body>
<div class="holiday ribbon"><b data-ka="გილოცავთ ახალ წელს და შობას!">Happy New Year and Merry Christmas!</b> · <span data-ka="{e(s['fest_title_ka'])}">{e(s['fest_title'])}</span></div>
<header class=top><div class=wrap>
 <a class=brand href=#>{e(s['name'])}</a>
 <nav><a href=#list data-ka="{e(s['list_title_ka'])}">{e(s['list_title'])}</a><a href=#gallery data-ka="გალერეა">Gallery</a><a href=#visit data-ka="გვესტუმრეთ">Visit us</a></nav>
 <div class=lang role=group aria-label="Language"><button data-l=en>EN</button><button data-l=ka>ქარ</button></div>
</div></header>
<div class="holiday garland" aria-hidden=true></div>
<section class=hero>
 <img src="{U.format(s['hero'], 1800)}" alt="">
 <div class=wrap>
  <p class=eyebrow style="color:#fff;opacity:.85">{e(s['kind'])}</p>
  <h1 data-ka="{e(s['title_ka'])}">{e(s['title'])}</h1>
  <p>{e(s['lead'])}</p>
  <div class=btns><a class="btn wa" href="{e(wa)}">{ICON}<span data-ka="{e(s['cta_ka'])}">{e(s['cta'])}</span></a>
  <a class="btn ghost" href="tel:{PHONE.replace(' ', '')}" data-ka="დარეკეთ">Call us</a></div>
 </div>
</section>
<section id=list><div class=wrap>
 <p class=eyebrow>{e(s['kind'])}</p><h2 data-ka="{e(s['list_title_ka'])}">{e(s['list_title'])}</h2>
 <div class=grid2>{groups}</div>
 <div class="holiday offer"><div><h3 data-ka="{e(s['fest_title_ka'])}">{e(s['fest_title'])}</h3><p>{e(s['fest_text'])}</p></div>
 <a class="btn wa" href="{e(wa)}">{ICON}<span data-ka="{e(s['cta_ka'])}">{e(s['cta'])}</span></a></div>
</div></section>
<section id=gallery style="padding-top:0"><div class=wrap>
 <h2 data-ka="გალერეა">Gallery</h2><div class=gallery>{gal}</div>
</div></section>
<section id=visit style="background:var(--line)"><div class="wrap visit">
 <div><h2 data-ka="გვესტუმრეთ">Visit us</h2>
  <dl><dt data-ka="მისამართი">Address</dt><dd>{e(s['address'])}</dd>
  <dt data-ka="სამუშაო საათები">Hours</dt><dd>{e(s['hours'])}</dd>
  <dt data-ka="ტელეფონი">Phone</dt><dd><a href="tel:{PHONE.replace(' ', '')}">{PHONE}</a></dd></dl>
  <a class="btn wa" href="{e(wa)}">{ICON}<span data-ka="{e(s['cta_ka'])}">{e(s['cta'])}</span></a></div>
 <iframe title="Map" loading=lazy src="https://maps.google.com/maps?q={mapq}&z=15&output=embed"></iframe>
</div></section>
<footer><div class=wrap><span>© 2026 {e(s['name'])}</span><span>Demo website by Saahvik · saahvik.com</span></div></footer>
<a class=float href="{e(wa)}" aria-label="WhatsApp">{ICON}</a>
</body></html>"""

INDEX = """<!doctype html><html lang=en><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>Holiday website demos</title>
<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Work+Sans:wght@400;600&family=Noto+Sans+Georgian&display=swap">
<style>body{margin:0;font-family:'Work Sans','Noto Sans Georgian',sans-serif;background:#1c2a24;color:#f4efe6;padding:32px 20px}
h1{font-family:Fraunces,serif;font-size:2rem;margin:0 0 6px}p{opacity:.8;margin:0 0 24px}
a.c{display:block;margin:0 0 16px;border-radius:12px;overflow:hidden;background:#24362e;text-decoration:none;color:inherit;max-width:520px}
a.c img{width:100%;height:170px;object-fit:cover;display:block}a.c div{padding:14px 16px}a.c b{font-size:1.15rem}
small{display:block;opacity:.7;margin-top:28px;max-width:520px}</style></head><body>
<h1>Holiday website demos</h1><p>Tap a demo. Snow and the New Year banner switch off after the holidays.<br>საახალწლო ვებგვერდების ნიმუშები</p>
{cards}
<small>Each site is set up with your own name, photos, menu and WhatsApp number in one day. Made by Saahvik.</small>
</body></html>"""

if __name__ == '__main__':
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'demos', 'tbilisi')
    os.makedirs(out, exist_ok=True)
    cards = ''
    for k, s in SITES.items():
        open(os.path.join(out, f'{k}.html'), 'w').write(page(k, s))
        cards += f"<a class=c href={k}.html><img src=\"{U.format(s['hero'], 900)}\" alt=\"\"><div><b>{e(s['name'])}</b><br>{e(s['kind'])}</div></a>"
    open(os.path.join(out, 'index.html'), 'w').write(INDEX.replace('{cards}', cards))
    for f in ('base.css', 'festive.js', 'wa.svg'):
        shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)), f), out)
    print('built', sorted(os.listdir(out)))
