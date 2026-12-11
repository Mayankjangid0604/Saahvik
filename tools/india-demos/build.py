#!/usr/bin/env python3
"""Builds the Indian demo sites for saahvik.com:
  public/demos/wedding/  (two looks of one wedding website: traditional Rajasthani and modern)
  public/demos/cafe/     (Sikar cafe with a table QR menu and WhatsApp ordering)
To customise for a client, edit WEDDING or CAFE below and run `python3 build.py`
(needs `pip install qrcode`)."""
import html, io, os, shutil, urllib.parse
import qrcode, qrcode.image.svg

HERE = os.path.dirname(os.path.abspath(__file__))
PUBLIC = os.path.join(HERE, '..', '..', 'public', 'demos')
U = 'https://images.unsplash.com/photo-{}?auto=format&fit=crop&w={}&q=70'
ICON = '<img class=ic src=wa.svg alt="">'


def e(s):
    return html.escape(s, quote=True)


def hi(en, hi_text, tag='span', cls=''):
    c = f' class="{cls}"' if cls else ''
    return f'<{tag}{c} data-hi="{e(hi_text)}">{e(en)}</{tag}>'


def qr_svg(url):
    img = qrcode.make(url, image_factory=qrcode.image.svg.SvgPathImage, box_size=10, border=2)
    buf = io.BytesIO()
    img.save(buf)
    svg = buf.getvalue().decode()
    return svg[svg.index('<svg'):]


LANG = '<div class=lang role=group aria-label="Language"><button data-l=en>EN</button><button data-l=hi>हिंदी</button></div>'

# ---------------------------------------------------------------- wedding
# Demo details only; replaced with the couple's own on the day of the sale.
WEDDING = dict(
    bride='Diya', groom='Aarav', bride_hi='दिया', groom_hi='आरव',
    date_iso='2027-02-07T19:30:00+05:30', date='Sunday, 7 February 2027', date_hi='रविवार, 7 फ़रवरी 2027',
    city='Sikar, Rajasthan', city_hi='सीकर, राजस्थान',
    wa='919000000000', families=[('Sharma family (bride)', 'शर्मा परिवार (वधू पक्ष)', '+91 90000 00001'),
                                 ('Agarwal family (groom)', 'अग्रवाल परिवार (वर पक्ष)', '+91 90000 00002')],
    story=('We met at a friend\'s Diwali party in Jaipur in 2021, argued about the best kachori in Sikar, '
           'and have not stopped talking since. With our families\' blessings, we are getting married, '
           'and it would mean the world to have you with us.'),
    story_hi=('हम 2021 में जयपुर में एक दोस्त की दिवाली पार्टी में मिले, सीकर की सबसे अच्छी कचौरी पर बहस की, '
              'और तब से बातें खत्म नहीं हुईं। दोनों परिवारों के आशीर्वाद से हम विवाह कर रहे हैं, '
              'और आपका साथ हमारे लिए सबसे बड़ी खुशी होगी।'),
    events=[
        ('Haldi', 'हल्दी', 'Fri, 5 Feb · 10:00 AM', 'शुक्र, 5 फ़रवरी · सुबह 10 बजे', 'Sharma Niwas, Bajaj Road', 'Bajaj Road, Sikar',
         'Wear yellow. Expect to get messy!', 'पीले कपड़े पहनें, रंग लगना तय है!'),
        ('Mehendi', 'मेहंदी', 'Fri, 5 Feb · 4:00 PM', 'शुक्र, 5 फ़रवरी · शाम 4 बजे', 'Sharma Niwas, Bajaj Road', 'Bajaj Road, Sikar',
         'Greens and pinks. Music and chaat.', 'हरा या गुलाबी। संगीत और चाट।'),
        ('Sangeet', 'संगीत', 'Sat, 6 Feb · 7:00 PM', 'शनि, 6 फ़रवरी · शाम 7 बजे', 'Hotel Lake Palace lawn', 'Piprali Road, Sikar',
         'Dance-floor ready. Indo-western.', 'नाच-गाने की तैयारी करके आएं।'),
        ('Shaadi', 'शादी', 'Sun, 7 Feb · 7:30 PM', 'रवि, 7 फ़रवरी · शाम 7:30', 'Shree Garden, Jaipur Road', 'Jaipur Road, Sikar',
         'Baraat at 7:30 PM, pheras at 11 PM.', 'बारात शाम 7:30, फेरे रात 11 बजे।'),
        ('Reception', 'रिसेप्शन', 'Mon, 8 Feb · 7:00 PM', 'सोम, 8 फ़रवरी · शाम 7 बजे', 'Shree Garden, Jaipur Road', 'Jaipur Road, Sikar',
         'Dinner with both families.', 'दोनों परिवारों के साथ भोजन।'),
    ],
    hero='1587271636175-90d58cdad458',
    story_img='1610173827043-9db50e0d8ef9',
    gallery=['1630526720753-aa4e71acf67d', '1621801306185-8c0ccf9c8eb8', '1587271407850-8d438ca9fdf2',
             '1783188223242-07c15cabbf18', '1722952934708-749c22eb2e58'],
)

LOOKS = {
    'rajasthani': dict(
        cls='raj', title='Traditional Rajasthani',
        fonts='Yatra+One&family=Mukta:wght@400;600',
        display="'Yatra One'", body="'Mukta'",
        vars=('--bg:#fff8ee;--ink:#3a1410;--accent:#8e1b2c;--gold:#d9a23b;--line:#ecd3b0;--card:#fffdf8;'
              '--soft:#fbecd6;--bar:rgba(255,248,238,.92);--veil:linear-gradient(180deg,rgba(60,5,15,.45),rgba(60,5,15,.55) 50%,rgba(40,0,10,.8))'),
        pre='Together with their families', pre_hi='परिवारों के आशीर्वाद से',
    ),
    'modern': dict(
        cls='mod', title='Modern minimal',
        fonts='Cormorant+Garamond:ital,wght@0,500;1,500&family=Jost:wght@400;500;600&family=Tiro+Devanagari+Hindi',
        display="'Cormorant Garamond'", body="'Jost'",
        vars=('--bg:#f7f5f0;--ink:#24302b;--accent:#4f6b5c;--gold:#b89a6a;--line:#dfe2d8;--card:#fff;'
              '--soft:#eef0e9;--bar:rgba(247,245,240,.92);--veil:linear-gradient(180deg,rgba(20,30,25,.35),rgba(20,30,25,.6))'),
        pre='We are getting married', pre_hi='हमारी शादी है',
    ),
}


def wedding_page(look_key, L, W):
    names = f"{W['bride']} &amp; {W['groom']}"
    names_hi = f"{W['bride_hi']} &amp; {W['groom_hi']}"
    rsvp_wa = W['wa']
    events = ''.join(
        f'<div class=ev><div class=when data-hi="{e(wh_hi)}">{e(wh)}</div>'
        f'<h3 data-hi="{e(n_hi)}">{e(n)}</h3><p>{e(venue)}</p>'
        f'<p class=dress data-hi="{e(dress_hi)}">{e(dress)}</p>'
        f'<a class=dir target=_blank rel=noopener href="https://www.google.com/maps/search/?api=1&query={urllib.parse.quote(mapq)}" data-hi="रास्ता देखें →">Directions →</a></div>'
        for n, n_hi, wh, wh_hi, venue, mapq, dress, dress_hi in W['events'])
    checks = ''.join(f'<label><input type=checkbox name=event value="{e(n)}" checked> <span data-hi="{e(n_hi)}">{e(n)}</span></label>'
                     for n, n_hi, *_ in W['events'])
    gal = ''.join(f'<img loading=lazy src="{U.format(p, 900)}" alt="">' for p in W['gallery'])
    fam = ''.join(f'<div><b data-hi="{e(h)}">{e(n)}</b><a href="tel:{p.replace(" ", "")}">{p}</a></div>' for n, h, p in W['families'])
    other = 'modern' if look_key == 'rajasthani' else 'rajasthani'
    return f"""<!doctype html>
<html lang=en>
<head>
<meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>{W['bride']} &amp; {W['groom']} · Wedding</title>
<meta name=description content="Wedding of {W['bride']} and {W['groom']}, {e(W['date'])}, {e(W['city'])}. Events, venues and RSVP.">
<meta property=og:title content="{W['bride']} &amp; {W['groom']} are getting married">
<meta property=og:image content="{U.format(W['hero'], 1200)}">
<link rel=preconnect href=https://fonts.googleapis.com><link rel=preconnect href=https://fonts.gstatic.com crossorigin>
<link rel=stylesheet href="https://fonts.googleapis.com/css2?family={L['fonts']}&family=Mukta:wght@400;600&display=swap">
<link rel=stylesheet href=wedding.css>
<style>:root{{{L['vars']};--display:{L['display']};--body:{L['body']}}}</style>
<script src=site.js></script>
</head>
<body class={L['cls']}>
<header class=top><div class=wrap>
 <a class=brand href=#top data-hi="{names_hi}">{names}</a>
 <nav><a href=#events data-hi="कार्यक्रम">Events</a><a href=#story data-hi="हमारी कहानी">Our story</a><a href=#gallery data-hi="तस्वीरें">Photos</a><a href=#rsvp>RSVP</a></nav>
 {LANG}
</div></header>
<section class=hero id=top>
 <img src="{U.format(W['hero'], 1800)}" alt="">
 <div class=wrap><div class=frame>
  <p class=pre data-hi="{e(L['pre_hi'])}">{e(L['pre'])}</p>
  <h1><span data-hi="{e(W['bride_hi'])}">{e(W['bride'])}</span><span class=amp>&amp;</span><span data-hi="{e(W['groom_hi'])}">{e(W['groom'])}</span></h1>
  <p class=date><span data-hi="{e(W['date_hi'])}">{e(W['date'])}</span> · <span data-hi="{e(W['city_hi'])}">{e(W['city'])}</span></p>
  <div class=count data-countdown data-at="{W['date_iso']}"></div>
  <a class="btn solid" href=#rsvp data-hi="आने की पुष्टि करें">Confirm you are coming</a>
 </div></div>
</section>
<div class=border></div>
<section id=events><div class=wrap>
 <h2 data-hi="कार्यक्रम">The celebrations</h2>
 <p class=sub data-hi="पाँच दिन, पाँच रस्में। हर कार्यक्रम के नीचे रास्ता देखें।">Five days, five ceremonies. Tap Directions under any event for the map.</p>
 <div class=events>{events}</div>
</div></section>
<section id=story class=alt><div class="wrap story">
 <img loading=lazy src="{U.format(W['story_img'], 900)}" alt="">
 <div><h2 data-hi="हमारी कहानी">Our story</h2><p data-hi="{e(W['story_hi'])}">{e(W['story'])}</p>
 <p data-hi="— {W['bride_hi']} और {W['groom_hi']}">— {W['bride']} and {W['groom']}</p></div>
</div></section>
<section id=gallery><div class=wrap>
 <h2 data-hi="तस्वीरें">Photos</h2>
 <div class=gallery>{gal}</div>
</div></section>
<section id=rsvp class=alt><div class=wrap>
 <h2>RSVP</h2>
 <p class=sub data-hi="नीचे भरें और भेजें दबाएं। आपका जवाब सीधे WhatsApp पर आएगा।">Fill this in and tap Send. Your reply opens in WhatsApp, ready to send to the family.</p>
 <form class=rsvp data-wa="{rsvp_wa}">
  <label><span data-hi="आपका नाम">Your name</span><input name=name required autocomplete=name></label>
  <label><span data-hi="कितने मेहमान">Number of guests</span><select name=guests><option>1</option><option selected>2</option><option>3</option><option>4</option><option>5+</option></select></label>
  <fieldset><legend data-hi="किन कार्यक्रमों में आएंगे">Which events will you attend?</legend>{checks}</fieldset>
  <label><span data-hi="संदेश या शुभकामना (वैकल्पिक)">Message or blessing (optional)</span><textarea name=note rows=2></textarea></label>
  <button class="btn wa" type=submit>{ICON}<span data-hi="WhatsApp पर भेजें">Send on WhatsApp</span></button>
 </form>
</div></section>
<section><div class=wrap>
 <h2 data-hi="संपर्क करें">Travel and stay help</h2>
 <p class=sub data-hi="रुकने, गाड़ी या रास्ते के लिए परिवार से बात करें।">For rooms, pick-up from the station or directions, call the family.</p>
 <div class=family>{fam}</div>
</div></section>
<footer><div class=wrap><p data-hi="आपके आने से हमारी खुशी दोगुनी होगी।">Your presence is our biggest gift.</p>
<p style="margin-top:6px">Wedding website demo by <a href="https://saahvik.com">Saahvik</a> · <a href="{other}.html">See the {LOOKS[other]['title'].lower()} look</a></p></div></footer>
<a class=float href="https://wa.me/{rsvp_wa}" aria-label="WhatsApp">{ICON}</a>
</body></html>"""


WEDDING_INDEX = """<!doctype html><html lang=en><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>Wedding website demos · Saahvik</title>
<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Yatra+One&family=Mukta:wght@400;600&display=swap">
<style>body{margin:0;font-family:Mukta,sans-serif;background:#3a1410;color:#fff8ee;padding:32px 20px}
h1{font-family:'Yatra One',serif;font-weight:400;font-size:2.2rem;margin:0 0 6px}p{opacity:.85;margin:0 0 24px;max-width:520px}
a.c{display:block;margin:0 0 16px;border-radius:14px;overflow:hidden;background:#52201a;text-decoration:none;color:inherit;max-width:520px}
a.c img{width:100%;height:190px;object-fit:cover;display:block}a.c div{padding:14px 16px}a.c b{font-size:1.2rem}
small{display:block;opacity:.75;margin-top:28px;max-width:520px;line-height:1.6}</style></head><body>
<h1>Wedding website demos</h1><p>One wedding website, two looks. Open on your phone and try the RSVP button.<br>शादी की वेबसाइट: दो डिज़ाइन, हिंदी और अंग्रेज़ी में।</p>
{cards}
<small>Your names, photos, events, venues and family numbers are set up in one day. Guests RSVP on WhatsApp, see every venue on Google Maps, and watch the countdown. Made by Saahvik.</small>
</body></html>"""

# ---------------------------------------------------------------- cafe
CAFE = dict(
    name='Kulhad Corner', name_hi='कुल्हड़ कॉर्नर', kind='Chai, coffee & snacks · Sikar', kind_hi='चाय, कॉफ़ी और नाश्ता · सीकर',
    wa='919000000003', phone='+91 90000 00003',
    title='Kulhad chai and hot kachori, right on Piprali Road',
    title_hi='पिपराली रोड पर कुल्हड़ चाय और गरम कचौरी',
    lead='Scan the QR on your table, pick from the menu and send your order on WhatsApp. It comes to your table in minutes.',
    lead_hi='टेबल पर लगा QR स्कैन करें, मेन्यू से चुनें और WhatsApp पर ऑर्डर भेजें। कुछ ही मिनट में आपकी टेबल पर।',
    hero='1761483281417-778013dc0177',
    menu=[
        ('Chai & coffee', 'चाय और कॉफ़ी', [
            ('Kulhad chai', 'कुल्हड़ चाय', 'Ginger and elaichi, in a clay cup', 'अदरक-इलायची, मिट्टी के कुल्हड़ में', 25, 'bestseller'),
            ('Masala chai', 'मसाला चाय', 'Strong, with our house masala', 'कड़क, हमारे खास मसाले के साथ', 20, ''),
            ('Cold coffee', 'कोल्ड कॉफ़ी', 'Thick, with ice cream', 'गाढ़ी, आइसक्रीम के साथ', 80, ''),
            ('Hot coffee', 'हॉट कॉफ़ी', 'Frothy, beaten by hand', 'हाथ से फेंटी हुई', 50, ''),
        ]),
        ('Snacks', 'नाश्ता', [
            ('Pyaaz kachori', 'प्याज़ कचौरी', 'With mint and tamarind chutney', 'पुदीना और इमली की चटनी के साथ', 25, 'Sikar special'),
            ('Mirchi bada', 'मिर्ची बड़ा', 'Big green chilli, potato filling', 'आलू भरी बड़ी हरी मिर्च', 20, ''),
            ('Paneer sandwich', 'पनीर सैंडविच', 'Grilled, with green chutney', 'ग्रिल्ड, हरी चटनी के साथ', 70, ''),
            ('Masala Maggi', 'मसाला मैगी', 'With vegetables and cheese', 'सब्ज़ियों और चीज़ के साथ', 60, ''),
        ]),
        ('Sweet', 'मीठा', [
            ('Malai ghevar', 'मलाई घेवर', 'Winter special, fresh every day', 'सर्दियों की खास, रोज़ ताज़ा', 60, 'seasonal'),
            ('Gulab jamun (2)', 'गुलाब जामुन (2)', 'Served warm', 'गरम परोसे जाते हैं', 30, ''),
        ]),
    ],
    gallery=['1619581073186-5b4ae1b0caad', '1693302050215-66ae33076745', '1636920272028-c27f1ae474c3', '1751956066306-c5684cbcf385', '1676188043163-9f16eac1f2ac'],
    hours='Every day 7:00 AM – 11:00 PM', hours_hi='रोज़ सुबह 7 से रात 11 बजे तक',
    address='Piprali Road, near Kalyan Circle, Sikar', address_hi='पिपराली रोड, कल्याण सर्किल के पास, सीकर',
    map='Piprali Road, Sikar, Rajasthan',
    url='https://saahvik.com/cafe',
)

TAG_HI = {'bestseller': 'सबसे ज़्यादा बिकने वाली', 'Sikar special': 'सीकर स्पेशल', 'seasonal': 'मौसमी'}


def cafe_page(C):
    wa_plain = f"https://wa.me/{C['wa']}?text={urllib.parse.quote('Hello! I want to order.')}"
    menu = ''
    for g, g_hi, items in C['menu']:
        rows = ''
        for i, (n, n_hi, d, d_hi, p, tag) in enumerate(items):
            k = f'{g[:3]}{i}'.replace(' ', '')
            t = f'<span class=tag data-hi="{e(TAG_HI.get(tag, tag))}">{e(tag)}</span>' if tag else ''
            rows += (f'<div class=dish><div><span data-hi="{e(n_hi)}">{e(n)}</span>{t}<small data-hi="{e(d_hi)}">{e(d)}</small></div>'
                     f'<div class=r><span class=price>₹{p}</span><div class=step>'
                     f'<button class=minus type=button data-d=-1 data-k={k} data-p={p} data-n="{e(n)}" aria-label="Remove one">−</button>'
                     f'<span class=qty data-k={k}>0</span>'
                     f'<button class=plus type=button data-d=1 data-k={k} data-p={p} data-n="{e(n)}" aria-label="Add one">+</button></div></div></div>')
        menu += f'<div><h3 data-hi="{e(g_hi)}">{e(g)}</h3>{rows}</div>'
    gal = ''.join(f'<img loading=lazy src="{U.format(p, 800)}" alt="">' for p in C['gallery'])
    mapq = urllib.parse.quote(C['map'])
    return f"""<!doctype html>
<html lang=en data-default-lang=hi>
<head>
<meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>{e(C['name'])} · {e(C['kind'])}</title>
<meta name=description content="{e(C['lead'])}">
<link rel=preconnect href=https://fonts.googleapis.com><link rel=preconnect href=https://fonts.gstatic.com crossorigin>
<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Rozha+One&family=Poppins:wght@400;600&family=Mukta:wght@400;600&display=swap">
<link rel=stylesheet href=cafe.css>
<script src=site.js></script>
</head>
<body>
<header class=top><div class=wrap>
 <a class=brand href=#top data-hi="{e(C['name_hi'])}">{e(C['name'])}</a>
 <nav><a href=#menu data-hi="मेन्यू">Menu</a><a href=#photos data-hi="तस्वीरें">Photos</a><a href=#visit data-hi="पता">Find us</a></nav>
 {LANG}
</div></header>
<div class=table-note hidden><span data-hi="आप टेबल नंबर">You are at table</span> <span class=table-no></span> · <span data-hi="नीचे से ऑर्डर करें">order below</span></div>
<section class=hero id=top>
 <img src="{U.format(C['hero'], 1800)}" alt="">
 <div class=wrap>
  <p style="opacity:.85;font-size:.85rem;letter-spacing:.12em;text-transform:uppercase" data-hi="{e(C['kind_hi'])}">{e(C['kind'])}</p>
  <h1 data-hi="{e(C['title_hi'])}">{e(C['title'])}</h1>
  <p data-hi="{e(C['lead_hi'])}">{e(C['lead'])}</p>
  <div class=btns><a class="btn wa" href=#menu>{ICON}<span data-hi="मेन्यू देखें और ऑर्डर करें">See menu and order</span></a>
  <a class="btn ghost" href="tel:{C['phone'].replace(' ', '')}" data-hi="कॉल करें">Call us</a></div>
 </div>
</section>
<section id=menu><div class=wrap data-cart data-wa="{C['wa']}">
 <h2 data-hi="मेन्यू">Menu</h2>
 <div class=menu>{menu}</div>
</div></section>
<section style="padding-top:0"><div class=wrap>
 <div class=qrbox>{qr_svg(C['url'] + '?table=1')}
 <div><h3 style="font-size:1.5rem;color:#8a3b12" data-hi="हर टेबल पर QR मेन्यू">A QR menu on every table</h3>
 <p data-hi="ग्राहक QR स्कैन करते हैं, मेन्यू खुलता है और ऑर्डर टेबल नंबर के साथ आपके WhatsApp पर आता है। वेटर को बुलाने की ज़रूरत नहीं।">Customers scan, the menu opens, and the order reaches your WhatsApp with the table number. No waiting for the waiter.</p>
 <p style="margin-top:10px"><a href="table-qr.html" style="color:#8a3b12;font-weight:600" data-hi="टेबल QR कार्ड प्रिंट करें →">Print table QR cards →</a></p></div></div>
</div></section>
<section id=photos style="padding-top:0"><div class=wrap>
 <h2 data-hi="तस्वीरें">Photos</h2><div class=gallery>{gal}</div>
</div></section>
<section id=visit style="background:#f3e6d3"><div class="wrap visit">
 <div><h2 data-hi="हमें यहाँ पाएं">Find us</h2>
  <dl><dt data-hi="पता">Address</dt><dd data-hi="{e(C['address_hi'])}">{e(C['address'])}</dd>
  <dt data-hi="समय">Hours</dt><dd data-hi="{e(C['hours_hi'])}">{e(C['hours'])}</dd>
  <dt data-hi="फ़ोन">Phone</dt><dd><a href="tel:{C['phone'].replace(' ', '')}">{C['phone']}</a></dd></dl>
  <a class="btn wa" href="{e(wa_plain)}">{ICON}<span data-hi="WhatsApp पर ऑर्डर करें">Order on WhatsApp</span></a></div>
 <iframe title="Map" loading=lazy src="https://maps.google.com/maps?q={mapq}&z=15&output=embed"></iframe>
</div></section>
<footer><div class=wrap><span>© 2026 {e(C['name'])}</span><span>Demo website by <a href="https://saahvik.com">Saahvik</a></span></div></footer>
<div class=cartbar hidden><div class=wrap><span class=count></span><a class="btn wa" href=#>{ICON}<span data-hi="WhatsApp पर ऑर्डर भेजें">Send order on WhatsApp</span></a></div></div>
<a class=float href="{e(wa_plain)}" aria-label="WhatsApp">{ICON}</a>
</body></html>"""


def table_cards(C, n=8):
    cards = ''.join(
        f'<div class=card><b>{e(C["name_hi"])}</b><div>{qr_svg(C["url"] + f"?table={t}")}</div>'
        f'<div style="font-weight:600">Table {t} · टेबल {t}</div><small>Scan to see the menu and order · स्कैन करें, मेन्यू देखें, ऑर्डर करें</small></div>'
        for t in range(1, n + 1))
    return f"""<!doctype html><html lang=en><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>Table QR cards · {e(C['name'])}</title>
<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Rozha+One&family=Poppins:wght@400;600&family=Mukta&display=swap">
<link rel=stylesheet href=cafe.css></head><body style="padding:0">
<p class=noprint style="padding:16px 24px 0">Print this page (Ctrl + P) and stick one card on each table. Each QR opens the menu with that table's number. <a href="index.html">← Back to the menu</a></p>
<div class=cards>{cards}</div></body></html>"""


# ---------------------------------------------------------------- restaurant
# The live menu comes from the owner's Google Sheet (shared "anyone with the link
# can view"); MENU_ROWS is the built-in copy shown if the sheet cannot be read.
MENU_COLS = ['Category', 'Category Hindi', 'Dish', 'Dish Hindi', 'Description', 'Description Hindi', 'Price', 'Veg', 'Photo', 'Tag', 'Available']
MENU_ROWS = [
    ['Starters', 'स्टार्टर', 'Paneer tikka', 'पनीर टिक्का', 'Tandoor-grilled paneer, peppers and onion', 'तंदूर में सिका पनीर, शिमला मिर्च और प्याज़', 240, 'veg', '1781332146569-9c5093bc2ca5', 'Chef special', 'yes'],
    ['Starters', 'स्टार्टर', 'Samosa (2)', 'समोसा (2)', 'With mint and tamarind chutney', 'पुदीना और इमली की चटनी के साथ', 40, 'veg', '1601050690597-df0568f70950', '', 'yes'],
    ['Starters', 'स्टार्टर', 'Chicken tikka', 'चिकन टिक्का', 'Charcoal-grilled, smoky and spicy', 'कोयले पर सिका, तीखा और धुएँदार', 290, 'non-veg', '1555939594-58d7cb561ad1', '', 'yes'],
    ['Main course', 'मुख्य भोजन', 'Dal makhani', 'दाल मखनी', 'Slow-cooked overnight with butter and cream', 'रात भर धीमी आँच पर, मक्खन और मलाई के साथ', 220, 'veg', '1585937421612-70a008356fbe', 'Bestseller', 'yes'],
    ['Main course', 'मुख्य भोजन', 'Palak paneer', 'पालक पनीर', 'Fresh spinach, soft paneer cubes', 'ताज़ा पालक और नरम पनीर', 230, 'veg', '1767114915936-745dd372f1d8', '', 'yes'],
    ['Main course', 'मुख्य भोजन', 'Butter chicken', 'बटर चिकन', 'Creamy tomato gravy, mild', 'मलाईदार टमाटर ग्रेवी, हल्का तीखा', 320, 'non-veg', '1772730064951-89b427965dbc', '', 'yes'],
    ['Main course', 'मुख्य भोजन', 'Rajasthani thali', 'राजस्थानी थाली', 'Dal, baati, churma, gatte, kadhi, 2 rotis, rice', 'दाल, बाटी, चूरमा, गट्टे, कढ़ी, 2 रोटी, चावल', 280, 'veg', '1767114915989-c6ab3c8fc42e', 'Sikar favourite', 'yes'],
    ['South Indian', 'दक्षिण भारतीय', 'Masala dosa', 'मसाला डोसा', 'Crispy dosa, potato masala, sambar, 3 chutneys', 'कुरकुरा डोसा, आलू मसाला, सांभर, 3 चटनी', 150, 'veg', '1668236543090-82eba5ee5976', '', 'yes'],
    ['South Indian', 'दक्षिण भारतीय', 'South Indian meal', 'साउथ इंडियन थाली', 'Served on a banana leaf', 'केले के पत्ते पर परोसी जाती है', 220, 'veg', '1625398407796-82650a8c135f', '', 'yes'],
    ['Breads and rice', 'रोटी और चावल', 'Butter naan', 'बटर नान', 'From the tandoor', 'तंदूर से', 50, 'veg', '', '', 'yes'],
    ['Breads and rice', 'रोटी और चावल', 'Jeera rice', 'जीरा राइस', 'Basmati with cumin', 'जीरे वाला बासमती चावल', 140, 'veg', '', '', 'yes'],
    ['Breads and rice', 'रोटी और चावल', 'Egg fried rice', 'एग फ्राइड राइस', 'With spring onion', 'हरे प्याज़ के साथ', 170, 'egg', '', '', 'yes'],
]
RESTAURANT = dict(
    name='Spice Haveli', name_hi='स्पाइस हवेली', kind='Family restaurant · Sikar', kind_hi='फ़ैमिली रेस्टोरेंट · सीकर',
    wa='919000000004', phone='+91 90000 00004',
    title='Rajasthani thali, tandoor and dosa under one roof', title_hi='राजस्थानी थाली, तंदूर और डोसा, एक ही छत के नीचे',
    lead='Scan the QR on your table, see every dish with its photo and order on WhatsApp.',
    lead_hi='टेबल का QR स्कैन करें, हर डिश फ़ोटो के साथ देखें और WhatsApp पर ऑर्डर करें।',
    hero='1728910156510-77488f19b152',
    sheet_id=os.environ.get('MENU_SHEET_ID', '1HA6NxzA185-pyE-ptOVZyr4GuB0o_H4Ye9B2Mn9BD68'),
    hours='Every day 11:00 AM – 11:00 PM', hours_hi='रोज़ सुबह 11 से रात 11 बजे तक',
    address='Jaipur Road, near Jat Bazar, Sikar', address_hi='जयपुर रोड, जाट बाज़ार के पास, सीकर',
    map='Jaipur Road, Sikar, Rajasthan', url='https://saahvik.com/restaurant',
)


def restaurant_page(R):
    import json
    rows = [dict(zip([c.lower() for c in MENU_COLS], [str(v) for v in r])) for r in MENU_ROWS]
    cfg = json.dumps({'sheetId': R['sheet_id'], 'sheetName': '', 'fallback': rows}, ensure_ascii=False)
    wa_plain = f"https://wa.me/{R['wa']}?text={urllib.parse.quote('Hello! I want to order.')}"
    mapq = urllib.parse.quote(R['map'])
    sheet_link = f"https://docs.google.com/spreadsheets/d/{R['sheet_id']}/edit" if R['sheet_id'] else '#'
    return f"""<!doctype html>
<html lang=en data-default-lang=hi>
<head>
<meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>{e(R['name'])} · {e(R['kind'])}</title>
<meta name=description content="{e(R['lead'])}">
<link rel=preconnect href=https://fonts.googleapis.com><link rel=preconnect href=https://fonts.gstatic.com crossorigin>
<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Rozha+One&family=Poppins:wght@400;600&family=Mukta:wght@400;600&display=swap">
<link rel=stylesheet href=cafe.css>
<script>window.MENU_CONFIG = {cfg};</script>
<script src=site.js></script>
<script src=restaurant.js></script>
</head>
<body>
<header class=top><div class=wrap>
 <a class=brand href=#top data-hi="{e(R['name_hi'])}">{e(R['name'])}</a>
 <nav><a href=#menu data-hi="मेन्यू">Menu</a><a href=#visit data-hi="पता">Find us</a></nav>
 {LANG}
</div></header>
<div class=table-note hidden><span data-hi="आप टेबल नंबर">You are at table</span> <span class=table-no></span> · <span data-hi="नीचे से ऑर्डर करें">order below</span></div>
<section class=hero id=top>
 <img src="{U.format(R['hero'], 1800)}" alt="">
 <div class=wrap>
  <p style="opacity:.85;font-size:.85rem;letter-spacing:.12em;text-transform:uppercase" data-hi="{e(R['kind_hi'])}">{e(R['kind'])}</p>
  <h1 data-hi="{e(R['title_hi'])}">{e(R['title'])}</h1>
  <p data-hi="{e(R['lead_hi'])}">{e(R['lead'])}</p>
  <div class=btns><a class="btn wa" href=#menu>{ICON}<span data-hi="मेन्यू देखें और ऑर्डर करें">See menu and order</span></a>
  <a class="btn ghost" href="tel:{R['phone'].replace(' ', '')}" data-hi="कॉल करें">Call us</a></div>
 </div>
</section>
<section id=menu style="padding-top:36px"><div class=wrap data-cart data-wa="{R['wa']}">
 <h2 data-hi="मेन्यू">Menu</h2>
 <label class=vegtoggle><input type=checkbox id=veg-only> <i class="mk veg"></i> <span data-hi="सिर्फ़ शाकाहारी">Veg only</span></label>
 <nav class=chips id=chips></nav>
 <div id=menu-list></div>
 <p id=menu-source></p>
</div></section>
<section style="padding-top:0"><div class=wrap>
 <div class=howto>
  <h3 style="font-size:1.5rem;color:#8a3b12" data-hi="मेन्यू बदलना आपके हाथ में">You change the menu yourself</h3>
  <p data-hi="पूरा मेन्यू एक Google Sheet से आता है। दाम बदलें, नई डिश जोड़ें या किसी डिश को 'Available' में 'no' लिखकर छिपाएं। वेबसाइट अपने-आप बदल जाती है।">The whole menu comes from a Google Sheet on your phone. Change a price, add a dish, or type "no" under Available to hide one. The website updates by itself, no developer needed.</p>
  <ol><li data-hi="Veg कॉलम में veg, non-veg या egg लिखें।">Write veg, non-veg or egg in the Veg column for the green or red mark.</li>
  <li data-hi="Photo कॉलम में डिश की फ़ोटो का लिंक डालें।">Paste a photo link in the Photo column to show the dish picture.</li>
  <li data-hi="हर टेबल पर अलग QR लगाएं, ऑर्डर टेबल नंबर के साथ आएगा।">Stick a QR on each table. Orders arrive on WhatsApp with the table number.</li></ol>
  <p style="margin-top:12px"><a href="{sheet_link}" target=_blank rel=noopener style="color:#8a3b12;font-weight:600" data-hi="डेमो मेन्यू शीट देखें →">See the demo menu sheet →</a> &nbsp; <a href="table-qr.html" style="color:#8a3b12;font-weight:600" data-hi="टेबल QR कार्ड →">Table QR cards →</a></p>
 </div>
</div></section>
<section id=visit style="background:#f3e6d3"><div class="wrap visit">
 <div><h2 data-hi="हमें यहाँ पाएं">Find us</h2>
  <dl><dt data-hi="पता">Address</dt><dd data-hi="{e(R['address_hi'])}">{e(R['address'])}</dd>
  <dt data-hi="समय">Hours</dt><dd data-hi="{e(R['hours_hi'])}">{e(R['hours'])}</dd>
  <dt data-hi="फ़ोन">Phone</dt><dd><a href="tel:{R['phone'].replace(' ', '')}">{R['phone']}</a></dd></dl>
  <a class="btn wa" href="{e(wa_plain)}">{ICON}<span data-hi="WhatsApp पर ऑर्डर करें">Order on WhatsApp</span></a></div>
 <iframe title="Map" loading=lazy src="https://maps.google.com/maps?q={mapq}&z=15&output=embed"></iframe>
</div></section>
<footer><div class=wrap><span>© 2026 {e(R['name'])}</span><span>Demo website by <a href="https://saahvik.com">Saahvik</a></span></div></footer>
<div class=cartbar hidden><div class=wrap><span class=count></span><a class="btn wa" href=#>{ICON}<span data-hi="WhatsApp पर ऑर्डर भेजें">Send order on WhatsApp</span></a></div></div>
<a class=float href="{e(wa_plain)}" aria-label="WhatsApp">{ICON}</a>
</body></html>"""


def menu_csv():
    import csv
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(MENU_COLS)
    w.writerows(MENU_ROWS)
    return buf.getvalue()


if __name__ == '__main__':
    wd = os.path.join(PUBLIC, 'wedding')
    os.makedirs(wd, exist_ok=True)
    cards = ''
    for k, L in LOOKS.items():
        open(os.path.join(wd, f'{k}.html'), 'w').write(wedding_page(k, L, WEDDING))
        img = WEDDING['hero'] if k == 'rajasthani' else WEDDING['gallery'][0]
        cards += f'<a class=c href={k}.html><img src="{U.format(img, 900)}" alt=""><div><b>{e(L["title"])}</b><br>{WEDDING["bride"]} &amp; {WEDDING["groom"]}</div></a>'
    open(os.path.join(wd, 'index.html'), 'w').write(WEDDING_INDEX.replace('{cards}', cards))
    cd = os.path.join(PUBLIC, 'cafe')
    os.makedirs(cd, exist_ok=True)
    open(os.path.join(cd, 'index.html'), 'w').write(cafe_page(CAFE))
    open(os.path.join(cd, 'table-qr.html'), 'w').write(table_cards(CAFE))
    rd = os.path.join(PUBLIC, 'restaurant')
    os.makedirs(rd, exist_ok=True)
    open(os.path.join(rd, 'index.html'), 'w').write(restaurant_page(RESTAURANT))
    open(os.path.join(rd, 'table-qr.html'), 'w').write(table_cards(dict(RESTAURANT, name_hi=RESTAURANT['name_hi'])))
    open(os.path.join(rd, 'menu-template.csv'), 'w').write(menu_csv())
    for d, files in ((wd, ('wedding.css', 'site.js', 'wa.svg')), (cd, ('cafe.css', 'site.js', 'wa.svg')), (rd, ('cafe.css', 'site.js', 'restaurant.js', 'wa.svg'))):
        for f in files:
            shutil.copy(os.path.join(HERE, f), d)
    print('built', sorted(os.listdir(wd)), sorted(os.listdir(cd)), sorted(os.listdir(rd)))
