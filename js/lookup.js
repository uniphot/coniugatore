/* ============================================================================
   Reverse lookup: conjugated form -> infinitive(s).

   Builds (lazily, once) an index of every simple-tense form, past participle
   (with agreement variants) and gerund in the dictionary, keyed
   accent-insensitively. Compound forms ("sono andata", "avrei detto") are
   resolved as auxiliary + participle. An optional leading "che" and/or
   subject pronoun ("io vado", "che tu sia") narrows the person.

   lookup(q) -> [{ inf, tr, exact, groups: [{ tense, persons, text, parts, exact }] }]
   ========================================================================== */

(function (global) {
  'use strict';

  var C = global.Conjugator;
  var VERBS = global.VerbData.VERBS;
  var RANKED = global.VerbData.COMMON_RANKED || [];

  var index = null;                    // normalized form -> [hit]
  var AUX_TO_COMPOUND = {};            // aux simple tense -> compound tense
  Object.keys(C.compoundAux).forEach(function (k) { AUX_TO_COMPOUND[C.compoundAux[k]] = k; });

  var TENSE_ORDER = {};
  C.TENSES.forEach(function (t, i) { TENSE_ORDER[t.key] = i; });
  TENSE_ORDER.participio = 100;
  TENSE_ORDER.gerundio = 101;

  var RANK = {};
  RANKED.forEach(function (inf, i) { RANK[inf] = i; });

  var PRONOUNS = { io: 0, tu: 1, lui: 2, lei: 2, noi: 3, voi: 4, loro: 5 };
  var PP_LABELS = ['', 'f. sing.', 'm. pl.', 'f. pl.'];   // parlato / -a / -i / -e

  // accent-insensitive key
  function norm(s) {
    return keep(s)
      .replace(/[àá]/g, 'a').replace(/[èé]/g, 'e').replace(/[ìí]/g, 'i')
      .replace(/[òó]/g, 'o').replace(/[ùú]/g, 'u');
  }
  // accent-preserving tidy-up (for deciding whether the match was exact)
  function keep(s) {
    return String(s).toLowerCase().replace(/[’'`]/g, '').replace(/\s+/g, ' ').trim();
  }

  function isImperative(key) { return key.indexOf('imperativo') === 0; }
  function isFinite(key) { return TENSE_ORDER[key] < 100; }

  function add(text, hit) {
    var k = norm(text);
    (index[k] || (index[k] = [])).push(hit);
  }

  // parlato / -a / -i / -e; null: competere, divergere have no participle
  function addParticiple(inf, pp) {
    if (!pp) return;
    var stem = pp.text.slice(0, -1);
    var variants = pp.text.slice(-1) === 'o'
      ? [pp.text, stem + 'a', stem + 'i', stem + 'e'] : [pp.text];
    variants.forEach(function (txt, i) {
      add(txt, { inf: inf, tense: 'participio', person: i, text: txt,
                 parts: [{ text: txt, stress: pp.stress }] });
    });
  }

  function build() {
    if (index) return index;
    index = Object.create(null);
    var simple = C.TENSES.filter(function (t) { return !C.isCompound(t.key); });
    Object.keys(VERBS).forEach(function (inf) {
      var v = VERBS[inf];
      simple.forEach(function (t) {
        var forms = C.conjugate(v, t.key, VERBS);
        if (!forms) return;
        forms.forEach(function (f, i) {
          add(f.text, { inf: inf, tense: t.key, person: i, text: f.text,
                        parts: [{ text: f.text, stress: f.stress }] });
        });
      });
      addParticiple(inf, C.participle(v));
      if (v.ppAlso) addParticiple(inf, C.participle({ pp: v.ppAlso }));
      var ger = C.gerund(v);
      add(ger.text, { inf: inf, tense: 'gerundio', person: -1, text: ger.text,
                      parts: [{ text: ger.text, stress: ger.stress }] });
    });
    // Rarer forms that are right too and that the tables don't show: morrò beside morirò.
    [['morire', { futuroStem: 'morr' }, ['futuroSemplice', 'condizionale']],
     ['prevedere', { futuroStem: 'prevedr' }, ['futuroSemplice', 'condizionale']],
     ['annettere', { passatoRemoto: ['annEssi', 'annettEsti', 'annEsse', 'annettEmmo', 'annettEste', 'annEssero'] }, ['passatoRemoto']],
     ['connettere', { passatoRemoto: ['connEssi', 'connettEsti', 'connEsse', 'connettEmmo', 'connettEste', 'connEssero'] }, ['passatoRemoto']]
    ].forEach(function (a) {
      if (!VERBS[a[0]]) return;
      a[2].forEach(function (key) {
        C.conjugate(Object.assign({}, VERBS[a[0]], a[1]), key, VERBS).forEach(function (f, i) {
          if (!(index[norm(f.text)] || []).some(function (h) { return h.inf === a[0] && h.tense === key && h.person === i; }))
            add(f.text, { inf: a[0], tense: key, person: i, text: f.text,
                          parts: [{ text: f.text, stress: f.stress }] });
        });
      });
    });
    // Apocopated tu-imperatives taught alongside vai/fai/dai/stai.
    [['va\'', 'andare'], ['fa\'', 'fare'], ['da\'', 'dare'], ['sta\'', 'stare']]
      .forEach(function (a) {
        if (!VERBS[a[1]]) return;
        add(a[0], { inf: a[1], tense: 'imperativoInformale', person: 0, text: a[0],
                    parts: [{ text: a[0], stress: a[0].length - 2 }] });
      });
    return index;
  }

  // "sono andata": last word = participle, the word before = auxiliary.
  function compoundHits(words) {
    var ppHits = (index[words[words.length - 1]] || [])
      .filter(function (h) { return h.tense === 'participio'; });
    var auxHits = (index[words[words.length - 2]] || []).filter(function (h) {
      return (h.inf === 'avere' || h.inf === 'essere') && AUX_TO_COMPOUND[h.tense];
    });
    var out = [];
    ppHits.forEach(function (p) {
      var want = VERBS[p.inf].aux || 'avere';
      var auxes = auxHits.filter(function (a) { return a.inf === want; });
      // With essere the participle agrees: andato/a -> io, tu, lui/lei;
      // andati/e -> noi, voi, loro. (Only when it actually inflects.)
      if (want === 'essere' && agrees(p.inf)) {
        var plural = p.person >= 2;
        var agreeing = auxes.filter(function (a) { return (a.person >= 3) === plural; });
        if (agreeing.length) auxes = agreeing;
      }
      // Wrong or missing auxiliary: still hand back the infinitive, but don't
      // claim a tense the sentence doesn't actually form.
      if (!auxes.length) { out.push(p); return; }
      auxes.forEach(function (a) {
        out.push({ inf: p.inf, tense: AUX_TO_COMPOUND[a.tense], person: a.person,
                   text: a.text + ' ' + p.text, parts: [a.parts[0], p.parts[0]] });
      });
    });
    return out;
  }

  function agrees(inf) { return C.participle(VERBS[inf]).text.slice(-1) === 'o'; }

  function lookup(q) {
    var words = norm(q).split(' ').filter(Boolean);
    var raw = keep(q).split(' ').filter(Boolean);
    if (!words.length) return [];
    build();

    if (words[0] === 'che' && words.length > 1) { words.shift(); raw.shift(); }
    var person = null;
    if (words.length > 1 && PRONOUNS.hasOwnProperty(words[0])) {
      person = PRONOUNS[words[0]]; words.shift(); raw.shift();
    }

    var hits = words.length === 1 ? (index[words[0]] || []).slice() : compoundHits(words);
    if (person !== null) {
      var narrowed = hits.filter(function (h) {
        return isFinite(h.tense) && !isImperative(h.tense) && h.person === person;
      });
      if (narrowed.length) hits = narrowed;   // wrong pronoun: stay lenient
    }
    return group(hits, raw.slice(-2).join(' '), raw[raw.length - 1]);
  }

  function group(hits, typedTwo, typedOne) {
    var byInf = {};
    hits.forEach(function (h) {
      var r = byInf[h.inf] || (byInf[h.inf] = {
        inf: h.inf, tr: VERBS[h.inf].tr || '', exact: false, groups: {}
      });
      var g = r.groups[h.tense] || (r.groups[h.tense] = {
        tense: h.tense, persons: [], text: h.text, parts: h.parts, exact: false
      });
      if (g.persons.indexOf(h.person) === -1) g.persons.push(h.person);
      var typed = h.parts.length > 1 ? typedTwo : typedOne;
      if (keep(h.text) === typed) { g.exact = true; r.exact = true; }
    });
    return Object.keys(byInf).map(function (inf) {
      var r = byInf[inf];
      r.groups = Object.keys(r.groups).map(function (k) { return r.groups[k]; })
        .sort(function (a, b) {
          return (b.exact - a.exact) || (TENSE_ORDER[a.tense] - TENSE_ORDER[b.tense]);
        });
      r.groups.forEach(function (g) { g.persons.sort(); });
      return r;
    }).sort(function (a, b) {
      var ra = RANK.hasOwnProperty(a.inf) ? RANK[a.inf] : 1e4;
      var rb = RANK.hasOwnProperty(b.inf) ? RANK[b.inf] : 1e4;
      return (b.exact - a.exact) || (ra - rb) || (a.inf < b.inf ? -1 : 1);
    });
  }

  // "Indicativo presente", "Imperativo informale", "Participio passato"
  function tenseName(key) {
    if (key === 'participio') return 'Participio passato';
    if (key === 'gerundio') return 'Gerundio';
    var t = C.TENSES[TENSE_ORDER[key]];
    return t.mood + ' ' + t.label.toLowerCase();
  }

  // "io, tu, lui/lei" / "tu" / "f. pl." / ""
  function personLabel(key, persons) {
    if (key === 'gerundio') return '';
    if (key === 'participio') {
      return persons.map(function (p) { return PP_LABELS[p]; }).filter(Boolean).join(', ');
    }
    var subj = isImperative(key) ? C.imperativeSubjects(key) : C.SUBJECTS;
    return persons.map(function (p) { return subj[p].replace(/[()]/g, ''); }).join(', ');
  }

  global.FormLookup = { build: build, lookup: lookup, tenseName: tenseName, personLabel: personLabel };
})(typeof window !== 'undefined' ? window : this);
