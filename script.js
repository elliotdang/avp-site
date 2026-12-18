    // =====================================================
    //  EDIT YOUR NAVIGATION HERE
    //  label:     text shown in the menu
    //  doc:       Google Doc tab id with draft content (optional)
    //  tentative: true = still undecided (shows a "?" badge)
    //  note:      small extra label (optional)
    //  description: text shown on that item's page (optional)
    //  form:      true = show the quote form on this page (optional)
    //  faq:       list of { q: 'question', a: `answer` } (optional)
    //  children:  sub-items (can be nested)
    // =====================================================
    const DOC_BASE = 'https://docs.google.com/document/d/1WHUzVAgHheMTC9ZgJ_w76waKJdGd9SFUl5f-qBYgJv4/edit?tab=';

    const NAV = [
      { label: 'Our Technology', doc: 't.k8rjvqaxsnrb',
        description: `Behind every run is a production line we know inside and out. With more than 30 years of automation engineering experience, our team carefully sets up, runs and maintains each machine, so your product fills consistently and on schedule.

        Here’s what we run, what each machine can do, and what that means for your product.`,
        children: [
        { label: 'Machine 1' },
        { label: 'Machine 2' },
        { label: 'Machine 3' }
      ]},
      { label: 'Liquid Filling', doc: 't.a8p3sin9tt8d',
  description: `Reliable liquid contract filling for brands and manufacturers across spirits, specialty liquids, and chemical products. You supply your pre-blended bulk liquid and packaging–or reach out to confirm fit and specs–and our team sets up and runs the line to fill, cap, label, and pack your containers consistently and on schedule. Built on hands-on equipment knowledge rather than heavy capital overhead, we help you bring finished products to market smoothly while keeping your operational process clear and practical.`,
  sections: [
    { heading: 'How It Works',
      steps: [
        'Tell us what you need. What are you filling, and how much?',
        'Get a quote. We’ll send a clear picture.',
        'Send your product and bottles. We check them when they arrive.',
        'We fill and box your order. Then we send it to you.'
      ]}
  ],
  children: [
  { label: 'Spirits Cotract Filling', doc: 't.o1sg7llsmi57',
    summary: 'Contract filling and bottling for pre-blended spirits, focused on consistent fills, secure closures, and retail-ready packaging.',
    description: 'Our spirits co-packing and bottling service supports producers and brands with pre-blended bulk spirits ready for bottling. Clients supply their finished bulk liquid, containers, closures, and compliant labels–along with required licences, excise/import clearances, and regulatory approvals–while our team focuses on steady line setup, accurate filling, secure sealing, and clean finishing. Whether you are running a smaller batch or scaling up, we help keep your containers consistent, well-presented, and ready for your distribution channels without the cost of building your own bottling line. ' },
  { label: 'Chemicals Contract Filling',
    summary: 'Contract filling and packaging for pre-blended chemical liquids, focused on container fit, safe handling, and dependable line runs.',
    description: 'For chemical products, consistency, container compatibility, and safe handling come first. We support contract filling and co-packaging for pre-blended chemical liquids using client-supplied bulk and packaging material–or review your container and label specs upfront to confirm line fit before scheduling a run. Clients retain ownership of their formulations, regulatory/safety compliance, and product approvals, while our technical team handles machine setup, filling, and supported finishing steps so your finished containers are packed cleanly and reliably. ' },
  {
  label: 'Wine & Spirit',
  description: 'Coming soon.',
  children: [
    { label: 'Partner' ,
    description: `Coming soon.`},
    { label: 'Imported',
    description: `Coming soon.` }
  ]
}
]},

      { label: 'Food Co-Packing', doc: 't.syiun17ljigg',
      description: `Contract filling and packaging for pre-prepared liquid and food products, helping brands move finished batches into containers cleanly and consistently. Clients supply their ready-to-fill product and packaging–or reach out to confirm container and line fit–while maintaining ownership of recipes, ingredient safety, and applicable food regulations and approvals. Our team focuses on steady line setup, accurate fills, secure closures, and supported finishing steps so your products are packed reliably without the overhead of building your own time.`,
      children: [
        { label: 'Private Label', tentative: true },
        { label: 'Products', children: [
          { label: 'Imported' },
          { label: 'From Contract Filling Partner' }
        ]},
      ]},

{ label: 'About Us', doc: 't.qp4ocv1hw2q6',
  sections: [
    { heading: 'How It Started',
      text: `Founded in 1993, AVP Group has built its own automated equipment in Mississauga, Ontario. Today, we use that experience to help producers get products to market, including contract filling and reaching the right customers. You bring your products and bottles, and we handle the rest.

Our engineering background means we can adjust our line to fit your product, whether you’re launching your first batch or growing fast.`,
      italic: 'Innovation and adaptability are at the heart of everything we do.' },
    { heading: 'Our Mission',
      text: `To give food and beverage brands seamless, reliable access to professional co-packing, from filling and packaging to finished cases. Backed by a hands-on technical team that knows our equipment inside and out, we remove the high cost of building your own production line so you can focus on launching and scaling your brand.` }
  ],
  children: [
    { label: 'Compliance & Responsibility',
      summary: 'Clear roles on every run: you own your product and approvals, we run the line carefully and tell you early about any issues.',
      description: `Every successful run starts with clear responsibilities. We make them plain upfront so there are no surprises on either side.`,
      sections: [
        { heading: 'What you are responsible for',
          text: `You remain the owner of your product and your containers. You are also responsible for your recipes and formulations, product approvals, labelling that meets the rules for your category, and any licences, excise or import clearances and food safety requirements that apply to what you sell.` },
        { heading: 'What we are responsible for',
          text: `We set up and run the line with care, and we handle your materials with respect. We check your bottles, caps and containers when they arrive, and we tell you about any damaged or unsuitable items before we start. We fill pre-blended product only. We do not mix or formulate.` },
        { heading: 'Working together',
          text: `If you are unsure whether your product, container or label is a fit for our line, reach out early. A short conversation before scheduling a run keeps your project on track and helps us give you a clear quote.` }
      ] }
  ]},

{ label: 'FAQ', doc: 't.6nkq1znb72ap',
        description: `Answers to the questions we hear most often.`,
        faq: [
          { q: 'What is the difference between contract filling and co-packing?',
            a: `Contract filling means we fill your containers with your liquid product on our line, along with basic finishing steps we support, such as capping, labelling, or case packing. Co-packing (also called contract packaging) is a broader term that can cover end-to-end packaging–such as specialized secondary packaging, multi-pack assembly, kitting, or full-service production and sourcing–beyond what our line provides.` },
          { q: 'What is the difference between contract filling and contract bottling?',
            a: `Contract filling is the broad term for filling pre-blended liquids into containers. Contract bottling is a more specific term commonly used in the beverage and spirits industry for filling liquid into bottles. Since our core focus is contract filling/bottling, we fill the containers you supply with your bulk liquid and handle basic finishing steps on our line–such as capping, labelling, or case packing where supported–while full-service formulation or end-to-end co-packing typically covers broader production or packaging steps beyond our line.` },
            { q: 'Can you compound/blend our liquid from scratch, or do you only fill pre-blended bulk?',
            a: `We fill pre-blended product. We don’t mix or formulate liquids. Your products should arrive fully mixed and ready to fill.` },
          { q: 'Can I supply my own bulk product and packaging material?',
            a: `Yes, and most of our customers do. You bring your liquid and your bottles, and we fill and cap them on our line. We call this “toll filling.” If you need help finding bottles, caps or labels, please reach out to us!` },
          { q: 'Who is responsible for the products and bottles?',
            a: `You supply your products and bottles, and you remain the owner of both. We check bottles and caps when they arrive, and we’ll tell you about any damaged or unsuitable ones before we start.` }
]},

      { label: 'Contact', doc: 't.bhw685pp4aa7', children: [
        { label: 'Request a Quote', form: true, tentative: true,
          description: `Tell us about your product and we’ll get back to you with a quote.` }
      ]}
    ];

    // ---------- Build the nav ----------
    const header = document.getElementById('header');
    const navEl = document.getElementById('nav');
    const main = document.getElementById('main');

    // ---------- URL Hash Helpers (for browser Back / Forward) ----------
    function toSlug(label) {
      return String(label)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    }

    function pathToHash(path) {
      return '#' + path.map(p => toSlug(p.label)).join('/');
    }

    function findPathBySlugPath(items, slugParts, index, trail) {
      index = index || 0;
      trail = trail || [];
      const target = slugParts[index];
      for (const it of items) {
        if (toSlug(it.label) === target) {
          const p = trail.concat([it]);
          if (index === slugParts.length - 1) return p;
          if (it.children) {
            const found = findPathBySlugPath(it.children, slugParts, index + 1, p);
            if (found) return found;
          }
        }
      }
      return null;
    }

    function labelWithBadges(el, item) {
      el.textContent = item.label;
      if (item.note) addBadge(el, item.note, '#93c5fd');
      if (item.tentative) addBadge(el, '?');
    }
    function addBadge(el, text, color) {
      const b = document.createElement('span');
      b.className = 'badge';
      b.textContent = text;
      if (color) b.style.background = color;
      el.appendChild(b);
    }

    function buildMenu(items, level, trail) {
      const ul = document.createElement('ul');
      ul.className = level === 0 ? 'menu' : 'submenu level-' + level;

      items.forEach(item => {
        const li = document.createElement('li');
        const path = trail.concat([item]);
        const row = document.createElement('div');
        row.className = 'row';

        const a = document.createElement('a');
        a.href = pathToHash(path);
        labelWithBadges(a, item);
        a.addEventListener('click', e => {
          e.preventDefault();
          showPage(item, path);
          header.classList.remove('nav-open');
        });
        row.appendChild(a);
        li.appendChild(row);

        if (item.children) {
          const t = document.createElement('button');
          t.className = 'toggle';
          t.textContent = '▼';
          t.setAttribute('aria-label', 'Expand ' + item.label);
          t.addEventListener('click', e => {
            e.stopPropagation();
            li.classList.toggle('open');
          });
          row.appendChild(t);
          li.appendChild(buildMenu(item.children, level + 1, path));
        }
        ul.appendChild(li);
      });
      return ul;
    }

    navEl.appendChild(buildMenu(NAV, 0, []));

    document.getElementById('hamburger').addEventListener('click', () => {
      header.classList.toggle('nav-open');
    });

    // Close desktop dropdowns opened by click when clicking elsewhere
    document.addEventListener('click', e => {
      if (!navEl.contains(e.target)) {
        navEl.querySelectorAll('li.open').forEach(li => li.classList.remove('open'));
      }
    });

    // ---------- Page content ----------
    function showPage(item, path, fromHistory) {
      if (!fromHistory) {
        const newHash = pathToHash(path);
        if (location.hash !== newHash) {
          location.hash = newHash;
          return; // hashchange listener will render the page
        }
      }

      main.classList.remove('home-main');
      main.innerHTML = '';

      const crumbs = document.createElement('div');
      crumbs.className = 'crumbs';
      const home = document.createElement('a');
      home.href = '#';
      home.textContent = 'Home';
      home.addEventListener('click', e => { e.preventDefault(); showHome(); });
      crumbs.appendChild(home);
      path.forEach((p, i) => {
        crumbs.appendChild(document.createTextNode(' › '));
        if (i < path.length - 1) {
          const c = document.createElement('a');
          const subPath = path.slice(0, i + 1);
          c.href = pathToHash(subPath);
          c.textContent = p.label;
          c.addEventListener('click', e => { e.preventDefault(); showPage(p, subPath); });
          crumbs.appendChild(c);
        } else {
          crumbs.appendChild(document.createTextNode(p.label));
        }
      });
      main.appendChild(crumbs);

      const h1 = document.createElement('h1');
      labelWithBadges(h1, item);
      main.appendChild(h1);

      if (item.tentative) {
        const n = document.createElement('div');
        n.className = 'note';
        n.textContent = 'This page is still tentative — not yet confirmed for the final site.';
        main.appendChild(n);
      }

      if (item.description) {
        const desc = document.createElement('div');
        desc.className = 'desc';
        item.description.split(/\n\s*\n/).forEach(text => {
          const p = document.createElement('p');
          p.textContent = text.trim();
          desc.appendChild(p);
        });
        main.appendChild(desc);
      }

      if (item.sections) {
        item.sections.forEach(sec => {
          const box = document.createElement('div');
          box.className = 'section';
          if (sec.heading) {
            const h = document.createElement('h2');
            h.textContent = sec.heading;
            box.appendChild(h);
          }
          if (sec.text) {
            String(sec.text).split(/\n\s*\n/).forEach(t => {
              const p = document.createElement('p');
              p.textContent = t.trim();
              box.appendChild(p);
            });
          }
          if (sec.italic) {
            const em = document.createElement('p');
            em.style.fontStyle = 'italic';
            em.textContent = sec.italic;
            box.appendChild(em);
          }
          if (sec.steps) {
            const ol = document.createElement('ol');
            sec.steps.forEach(step => {
              const li = document.createElement('li');
              li.textContent = step;
              ol.appendChild(li);
            });
            box.appendChild(ol);
          }
          main.appendChild(box);
        });
      }

      if (item.doc) {
        const d = document.createElement('a');
        d.className = 'doc-btn';
        d.href = DOC_BASE + item.doc;
        d.target = '_blank';
        d.rel = 'noopener';
        d.textContent = 'Open draft content ↗';
        main.appendChild(d);
      }

      if (item.form) renderQuoteForm();

      if (item.faq) {
        const list = document.createElement('div');
        list.className = 'faq';
        item.faq.forEach(entry => {
          const d = document.createElement('details');
          const s = document.createElement('summary');
          s.textContent = entry.q;
          d.appendChild(s);
          const body = document.createElement('div');
          body.className = 'faq-a';
          String(entry.a).split(/\n\s*\n/).forEach(text => {
            const p = document.createElement('p');
            p.textContent = text.trim();
            body.appendChild(p);
          });
          d.appendChild(body);
          list.appendChild(d);
        });
        main.appendChild(list);
      }

      if (item.children) {
        const h = document.createElement('h3');
        h.textContent = 'Pages in this section';
        main.appendChild(h);
        const cards = document.createElement('div');
        cards.className = 'cards';
        item.children.forEach(child => {
          const c = document.createElement('div');
          c.className = 'card';
          const title = document.createElement('strong');
          labelWithBadges(title, child);
          c.appendChild(title);
          if (child.summary || child.description) {
            const s = document.createElement('div');
            s.className = 'card-desc';
            s.textContent = child.summary || child.description;
            c.appendChild(s);
          }
          c.addEventListener('click', () => showPage(child, path.concat([child])));
          cards.appendChild(c);
        });
        main.appendChild(cards);
      } else if (!item.faq && !item.form) {
        const p = document.createElement('div');
        p.className = 'placeholder';
        p.textContent = 'Page content for "' + item.label + '" will go here.';
        main.appendChild(p);
      }
      window.scrollTo(0, 0);
    }

    // =====================================================
    //  QUOTE FORM
    //  Edit the product type choices in PRODUCT_TYPES,
    //  and the other fields in the HTML below.
    // =====================================================
    const PRODUCT_TYPES = {
      'Liquid Co-Packing': ['Spirits / Liquor', 'Chemical products', 'Other specialty liquid'],
      'Food Co-Packing':   ['Sauces & dressings', 'Other pre-prepared food / liquid'],
      'Not sure':          ['Spirits / Liquor', 'Chemical products', 'Other specialty liquid',
                            'Sauces & dressings', 'Other']
    };
    const MAX_FILE_MB = 10;

    function renderQuoteForm() {
      const wrap = document.createElement('div');
      wrap.innerHTML = `
        <form id="quoteForm" class="qform" novalidate>
          <div class="qgrid">
            <label>Name <span class="req">*</span>
              <input name="name" type="text" required maxlength="100"></label>
            <label>Company or Brand Name <span class="req">*</span>
              <input name="company" type="text" required maxlength="150"></label>
            <label>Email <span class="req">*</span>
              <input name="email" type="email" required maxlength="150"></label>
            <label>Phone <span class="req">*</span>
              <input name="phone" type="tel" required maxlength="30"></label>
          </div>

          <label>What do you need? <span class="req">*</span>
            <select name="service" required>
              <option value="">Choose one…</option>
              <option>Liquid Co-Packing</option>
              <option>Food Co-Packing</option>
              <option>Not sure</option>
            </select></label>

          <div class="qgrid">
            <label>Product type <span class="req">*</span>
              <select name="productType" required disabled>
                <option value="">Choose a service first…</option>
              </select></label>
            <label>Container type & size <span class="req">*</span>
              <input name="container" type="text" required maxlength="150"
                     placeholder="e.g. 750 ml glass bottle, 250 g jar"></label>
          </div>

          <div class="qgrid">
            <label>Estimated quantity per run <span class="req">*</span>
              <select name="quantity" required>
                <option value="">Choose one…</option>
                <option>300–499 units</option>
                <option>500–1,999 units</option>
                <option>2,000–9,999 units</option>
                <option>10,000+ units</option>
                <option>Not sure</option>
              </select></label>
            <label>Will you supply the containers & labels?
              <select name="packaging">
                <option value="">Choose one…</option>
                <option>Yes, both</option>
                <option>Partly</option>
                <option>Not sure yet</option>
              </select></label>
          </div>

          <fieldset>
            <legend>Finishing needed (optional)</legend>
            <label class="check"><input type="checkbox" name="finishing" value="Capping / sealing"> Capping / sealing</label>
            <label class="check"><input type="checkbox" name="finishing" value="Labelling"> Labelling</label>
            <label class="check"><input type="checkbox" name="finishing" value="Case packing"> Case packing</label>
          </fieldset>

          <label>Timeline & notes
            <textarea name="notes" rows="4" maxlength="2000"
                      placeholder="When do you need it? Anything else we should know?"></textarea></label>

          <label>Attach a file (optional)
            <input name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.xlsx">
            <span class="hint">Spec sheet, label artwork, etc. PDF, image, Word or Excel, up to ${MAX_FILE_MB} MB.</span></label>

          <label class="check"><input type="checkbox" name="consent" required>
            <span>I agree to be contacted by AVP Group about this quote request. <span class="req">*</span></span></label>
          <label class="check"><input type="checkbox" name="updates">
            <span>Send me occasional news and updates (optional).</span></label>

          <p class="qerror" id="qError" role="alert"></p>
          <button type="submit" class="qsubmit">Request a Quote</button>
        </form>
        <div class="qdone" id="qDone" hidden>
          <h2>Thanks, we got your request!</h2>
          <p>Our team will review it and get back to you shortly.</p>
        </div>`;
      main.appendChild(wrap);

      const form = wrap.querySelector('#quoteForm');
      const err = wrap.querySelector('#qError');
      const btn = form.querySelector('.qsubmit');
      const typeSel = form.querySelector('[name=productType]');
      const f = n => form.querySelector('[name=' + n + ']');

      f('service').addEventListener('change', () => {
        const list = PRODUCT_TYPES[f('service').value] || [];
        typeSel.innerHTML = '';
        typeSel.appendChild(new Option(list.length ? 'Choose one…' : 'Choose a service first…', ''));
        list.forEach(t => typeSel.appendChild(new Option(t, t)));
        typeSel.disabled = !list.length;
      });

      const reset = () => { btn.disabled = false; btn.textContent = 'Request a Quote'; };

      form.addEventListener('submit', e => {
        e.preventDefault();
        err.textContent = '';
        if (!form.checkValidity()) {
          const bad = form.querySelector(':invalid');
          err.textContent = (bad && bad.type === 'email' && bad.value)
            ? 'Please check your email address.'
            : 'Please fill in all required fields (marked *).';
          if (bad) bad.focus();
          return;
        }
        const file = f('file').files[0];
        if (file && file.size > MAX_FILE_MB * 1024 * 1024) {
          err.textContent = 'That file is larger than ' + MAX_FILE_MB + ' MB. Please attach a smaller one.';
          return;
        }

        const data = {
          name: f('name').value.trim(),
          company: f('company').value.trim(),
          email: f('email').value.trim(),
          phone: f('phone').value.trim(),
          service: f('service').value,
          productType: typeSel.value,
          container: f('container').value.trim(),
          quantity: f('quantity').value,
          packaging: f('packaging').value,
          finishing: [...form.querySelectorAll('[name=finishing]:checked')].map(c => c.value).join(', '),
          notes: f('notes').value.trim(),
          consent: f('consent').checked,
          updates: f('updates').checked
        };

        btn.disabled = true;
        btn.textContent = 'Sending…';

        const done = () => { form.hidden = true; wrap.querySelector('#qDone').hidden = false; };
        const send = () => {
          // Outside Apps Script (e.g. opening the file directly) there is no server, so just show the thank-you.
          if (typeof google === 'undefined' || !google.script) { done(); return; }
          google.script.run
            .withSuccessHandler(done)
            .withFailureHandler(e => {
              reset();
              err.textContent = 'Sorry, something went wrong. Please try again. (' + (e && e.message ? e.message : e) + ')';
            })
            .submitQuote(data);
        };

        if (file) {
          const reader = new FileReader();
          reader.onload = () => {
            data.file = { name: file.name, type: file.type || 'application/octet-stream',
                          data: String(reader.result).split(',')[1] };
            send();
          };
          reader.onerror = () => { reset(); err.textContent = 'Could not read that file.'; };
          reader.readAsDataURL(file);
        } else {
          send();
        }
      });
    }

    // =====================================================
    //  HOME PAGE
    //  Change the text in HOME, and paste image links into HOME_IMAGES
    //  (any public image web address). Leave '' to show a plain colour.
    //  go: the menu label of the page a link or row should open.
    // =====================================================
    const HOME_IMAGES = {
      hero: '',        // large background photo at the top
      packaging: ''    // photo beside "From filled to finished"
    };

    const HOME = {
      hero: {
        title: 'Precision filling for food and beverage brands.',
        text: 'AVP is a contract filling company. We fill liquids and beverages and provide filling and packaging services for your brand.',
        primary:   { label: 'Explore our services', scroll: 'home-services' },
        secondary: { label: 'Request a quote', go: 'Request a Quote' }
      },
      services: {
        eyebrow: 'Services',
        title: 'Filling and packaging, under one roof.',
        items: [
          { num: '01', title: 'Liquid and beverage filling',
            text: 'Contract filling of liquids and beverages for food and beverage brands.', go: 'Liquid Filling' },
          { num: '02', title: 'Packaging services',
            text: 'Packaging support that takes filled product through to ready-for-market.', go: 'Food Co-Packing' }
        ]
      },
      values: [
        { num: '01', title: 'Accuracy',      text: "Every fill measured to the brand's specification." },
        { num: '02', title: 'Consistency',   text: 'Repeatable results from the first run to the last.' },
        { num: '03', title: 'Cleanliness',   text: 'Handling suited to food and beverage products.' },
        { num: '04', title: 'Communication', text: 'Clear coordination from brief to delivery.' }
      ],
      packaging: {
        title: 'From filled to finished.',
        text: 'Packaging is part of the job, not an afterthought. We help brands move filled product into the formats they need.',
        link: { label: 'Discuss your packaging', go: 'Request a Quote' }
      },
      cta: {
        title: "Tell us what you're filling.",
        text: "Share your product and your goals. We'll show you how AVP can fill and package it.",
        button: { label: 'Request a quote', go: 'Request a Quote' }
      }
    };

    // Find a menu item (and its trail) by its label
    function findPath(items, label, trail) {
      trail = trail || [];
      for (const it of items) {
        const p = trail.concat([it]);
        if (it.label === label) return p;
        if (it.children) {
          const found = findPath(it.children, label, p);
          if (found) return found;
        }
      }
      return null;
    }
    function goTo(label) {
      const p = findPath(NAV, label);
      if (p) showPage(p[p.length - 1], p);
    }

    function showHome(fromHistory) {
      if (!fromHistory && location.hash && location.hash !== '#') {
        location.hash = '';
        return; // hashchange listener will render home
      }

      main.innerHTML = '';
      main.classList.add('home-main');
      const H = HOME;
      const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const attr = o => o.go ? 'data-go="' + esc(o.go) + '"' : (o.scroll ? 'data-scroll="' + esc(o.scroll) + '"' : '');
      const bg = (img, overlay) => img
        ? 'style="background-image:' + (overlay ? 'linear-gradient(rgba(21,39,44,.72),rgba(21,39,44,.72)),' : '') + 'url(\'' + esc(img) + '\')"'
        : '';

      const root = document.createElement('div');
      root.className = 'home';
      root.innerHTML = `
        <section class="hero" ${bg(HOME_IMAGES.hero, true)}>
          <div class="wrap">
            <h1>${esc(H.hero.title)}</h1>
            <p>${esc(H.hero.text)}</p>
            <div class="btns">
              <a class="hbtn green" ${attr(H.hero.primary)}>${esc(H.hero.primary.label)} <span>→</span></a>
              <a class="hbtn outline" ${attr(H.hero.secondary)}>${esc(H.hero.secondary.label)}</a>
            </div>
            <div class="ruler"></div>
          </div>
        </section>

        <section class="services" id="home-services">
          <div class="wrap grid">
            <div>
              <p class="eyebrow">${esc(H.services.eyebrow)}</p>
              <h2>${esc(H.services.title)}</h2>
            </div>
            <div>
              ${H.services.items.map(i => `
                <div class="svc" ${i.go ? attr(i) : ''}>
                  <div class="num">${esc(i.num)}</div>
                  <div><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></div>
                </div>`).join('')}
            </div>
          </div>
        </section>

        <section class="values">
          <div class="wrap grid">
            ${H.values.map(v => `
              <div class="value">
                <div class="num">${esc(v.num)}</div>
                <h3>${esc(v.title)}</h3>
                <p>${esc(v.text)}</p>
              </div>`).join('')}
          </div>
        </section>

        <section class="pack">
          <div class="grid">
            <div class="photo" ${bg(HOME_IMAGES.packaging, false)}>${HOME_IMAGES.packaging ? '' : 'Packaging photo goes here'}</div>
            <div class="text">
              <h2>${esc(H.packaging.title)}</h2>
              <div class="ruler"></div>
              <p>${esc(H.packaging.text)}</p>
              <a class="link" ${attr(H.packaging.link)}>${esc(H.packaging.link.label)} →</a>
            </div>
          </div>
        </section>

        <section class="cta">
          <div class="wrap">
            <div>
              <h2>${esc(H.cta.title)}</h2>
              <p>${esc(H.cta.text)}</p>
            </div>
            <a class="hbtn orange" ${attr(H.cta.button)}>${esc(H.cta.button.label)} <span>→</span></a>
          </div>
        </section>`;

      root.addEventListener('click', e => {
        const t = e.target.closest('[data-go],[data-scroll]');
        if (!t) return;
        e.preventDefault();
        if (t.dataset.go) goTo(t.dataset.go);
        else document.getElementById(t.dataset.scroll).scrollIntoView({ behavior: 'smooth' });
      });
      main.appendChild(root);
      window.scrollTo(0, 0);
    }

    function buildSitemap(items, trail) {
      const ul = document.createElement('ul');
      items.forEach(item => {
        const li = document.createElement('li');
        const path = trail.concat([item]);
        const a = document.createElement('a');
        a.href = pathToHash(path);
        labelWithBadges(a, item);
        a.addEventListener('click', e => { e.preventDefault(); showPage(item, path); });
        li.appendChild(a);
        if (item.children) li.appendChild(buildSitemap(item.children, path));
        ul.appendChild(li);
      });
      return ul;
    }

    // =====================================================
    //  FOOTER (shown on every page)
    // =====================================================
    const FOOTER = {
      brand: 'AVP Group',
      tagline: 'Automated liquid filling & co-packing in Mississauga, Ontario.',
      columns: [
        {
          heading: 'Services',
          links: [
            { label: 'Our Technology', go: 'Our Technology' },
            { label: 'Liquid Filling', go: 'Liquid Filling' },
            { label: 'Food Co-Packing', go: 'Food Co-Packing' }
          ]
        },
        {
          heading: 'Company',
          links: [
            { label: 'About Us', go: 'About Us' },
            { label: 'FAQ', go: 'FAQ' },
            { label: 'Request a Quote', go: 'Request a Quote' }
          ]
        }
      ],
      copyright: '© ' + new Date().getFullYear() + ' AVP Group. All rights reserved.'
    };

    function renderFooter() {
      const footerEl = document.getElementById('footer');
      if (!footerEl) return;

      const esc = t => String(t)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

      const colsHtml = FOOTER.columns.map(col => `
        <div class="footer-col">
          <h3>${esc(col.heading)}</h3>
          <ul>
            ${col.links.map(link => {
              const p = findPath(NAV, link.label);
              const href = p ? pathToHash(p) : '#';
              return `<li><a href="${esc(href)}" data-go="${esc(link.label)}">${esc(link.label)}</a></li>`;
            }).join('')}
          </ul>
        </div>
      `).join('');

      footerEl.innerHTML = `
        <div class="wrap footer-grid">
          <div class="footer-brand">
            <strong>${esc(FOOTER.brand)}</strong>
            <p>${esc(FOOTER.tagline)}</p>
          </div>
          ${colsHtml}
        </div>
        <div class="wrap footer-bottom">
          <span>${esc(FOOTER.copyright)}</span>
        </div>
      `;

      footerEl.onclick = e => {
        const a = e.target.closest('a[data-go]');
        if (!a) return;
        e.preventDefault();
        goTo(a.dataset.go);
      };
    }

    renderFooter();


    // ---------- Router (handles initial load + browser Back / Forward) ----------
    function handleRoute() {
      const raw = location.hash.replace(/^#\/?/, '').trim();
      if (!raw) {
        showHome(true);
        return;
      }
      const slugParts = raw.split('/').filter(Boolean);
      const path = findPathBySlugPath(NAV, slugParts);
      if (path) {
        showPage(path[path.length - 1], path, true);
      } else {
        showHome(true);
      }
    }

    window.addEventListener('hashchange', handleRoute);

    document.getElementById('logo').addEventListener('click', e => {
      e.preventDefault();
      showHome();
    });

    handleRoute();
