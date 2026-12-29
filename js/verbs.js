/* ============================================================================
   Verb dictionary
   ----------------------------------------------------------------------------
   Structure:
     BASES     — hand-coded irregular verbs (marked stress overrides).
     TEMPLATES — non-standalone roots (e.g. -durre) used only to derive family
                 members; never exposed in the verb list.
     FAMILIES  — prefixed compounds derived from a base/template by prepending
                 an (unstressed) prefix to every marked form. This is how the
                 list scales accurately: one correct base → many compounds.
     REG       — regular verbs; the builder assigns `sstem` (stress-marked stem
                 for present-type forms), using an explicit override for
                 sdrucciole verbs (àbito, telèfono) or the last-stem-vowel
                 heuristic otherwise.

   Marking convention: one uppercase vowel = stressed; a lowercase accented
   vowel is inherently stressed.  `ortho`: care|gare|ciare|giare|sciare|iare.
   ========================================================================== */

(function (global) {
  'use strict';

  var VERBS = {};

  // ===================================================================
  //  IRREGULAR BASES
  // ===================================================================
  var BASES = {
    /* --- auxiliaries --- */
    essere: {
      inf: 'essere', tr: 'to be', group: 'ere', aux: 'essere', irregular: true,
      presente:      ['sOno', 'sEi', 'è', 'siAmo', 'siEte', 'sOno'],
      imperfetto:    ['Ero', 'Eri', 'Era', 'eravAmo', 'eravAte', 'Erano'],
      passatoRemoto: ['fUi', 'fOsti', 'fU', 'fUmmo', 'fOste', 'fUrono'],
      futuroStem:    'sar',
      congPresente:  ['sIa', 'sIa', 'sIa', 'siAmo', 'siAte', 'sIano'],
      congImperfetto:['fOssi', 'fOssi', 'fOsse', 'fOssimo', 'fOste', 'fOssero'],
      imperativo:    ['sIi', 'sIa', 'siAmo', 'siAte', 'sIano'],
      pp: 'stAto', gerundio: 'essEndo'
    },
    avere: {
      inf: 'avere', tr: 'to have', group: 'ere', stem: 'av', aux: 'avere', irregular: true,
      presente:      ['hO', 'hAi', 'hA', 'abbiAmo', 'avEte', 'hAnno'],
      passatoRemoto: ['Ebbi', 'avEsti', 'Ebbe', 'avEmmo', 'avEste', 'Ebbero'],
      futuroStem:    'avr',
      congPresente:  ['Abbia', 'Abbia', 'Abbia', 'abbiAmo', 'abbiAte', 'Abbiano'],
      imperativo:    ['Abbi', 'Abbia', 'abbiAmo', 'abbiAte', 'Abbiano']
    },

    /* --- -are irregulars --- */
    fare: {
      inf: 'fare', tr: 'to do / make', group: 'are', aux: 'avere', irregular: true,
      presente:      ['fAccio', 'fAi', 'fA', 'facciAmo', 'fAte', 'fAnno'],
      imperfStem:    'fac',
      passatoRemoto: ['fEci', 'facEsti', 'fEce', 'facEmmo', 'facEste', 'fEcero'],
      futuroStem:    'far',
      congPresente:  ['fAccia', 'fAccia', 'fAccia', 'facciAmo', 'facciAte', 'fAcciano'],
      imperativo:    ['fAi', 'fAccia', 'facciAmo', 'fAte', 'fAcciano'],
      pp: 'fAtto', gerundio: 'facEndo'
    },
    dare: {
      inf: 'dare', tr: 'to give', group: 'are', aux: 'avere', irregular: true,
      presente:      ['dO', 'dAi', 'dà', 'diAmo', 'dAte', 'dAnno'],
      passatoRemoto: ['diEdi', 'dEsti', 'diEde', 'dEmmo', 'dEste', 'diEdero'],
      futuroStem:    'dar',
      congPresente:  ['dIa', 'dIa', 'dIa', 'diAmo', 'diAte', 'dIano'],
      congImperfetto:['dEssi', 'dEssi', 'dEsse', 'dEssimo', 'dEste', 'dEssero'],
      imperativo:    ['dAi', 'dIa', 'diAmo', 'dAte', 'dIano'],
      pp: 'dAto', gerundio: 'dAndo'
    },
    stare: {
      inf: 'stare', tr: 'to stay / be', group: 'are', aux: 'essere', irregular: true,
      presente:      ['stO', 'stAi', 'stA', 'stiAmo', 'stAte', 'stAnno'],
      passatoRemoto: ['stEtti', 'stEsti', 'stEtte', 'stEmmo', 'stEste', 'stEttero'],
      futuroStem:    'star',
      congPresente:  ['stIa', 'stIa', 'stIa', 'stiAmo', 'stiAte', 'stIano'],
      congImperfetto:['stEssi', 'stEssi', 'stEsse', 'stEssimo', 'stEste', 'stEssero'],
      imperativo:    ['stAi', 'stIa', 'stiAmo', 'stAte', 'stIano'],
      pp: 'stAto', gerundio: 'stAndo'
    },
    andare: {
      inf: 'andare', tr: 'to go', group: 'are', aux: 'essere', irregular: true,
      presente:      ['vAdo', 'vAi', 'vA', 'andiAmo', 'andAte', 'vAnno'],
      futuroStem:    'andr',
      congPresente:  ['vAda', 'vAda', 'vAda', 'andiAmo', 'andiAte', 'vAdano'],
      imperativo:    ['vAi', 'vAda', 'andiAmo', 'andAte', 'vAdano'],
      pp: 'andAto', gerundio: 'andAndo'
    },

    /* --- -ere irregulars --- */
    potere: {
      inf: 'potere', tr: 'to be able / can', group: 'ere', stem: 'pot', aux: 'avere',
      irregular: true, defectiveImperative: true,
      presente:      ['pOsso', 'puOi', 'può', 'possiAmo', 'potEte', 'pOssono'],
      futuroStem:    'potr',
      congPresente:  ['pOssa', 'pOssa', 'pOssa', 'possiAmo', 'possiAte', 'pOssano']
    },
    volere: {
      inf: 'volere', tr: 'to want', group: 'ere', stem: 'vol', aux: 'avere',
      irregular: true, defectiveImperative: true,
      presente:      ['vOglio', 'vuOi', 'vuOle', 'vogliAmo', 'volEte', 'vOgliono'],
      passatoRemoto: ['vOlli', 'volEsti', 'vOlle', 'volEmmo', 'volEste', 'vOllero'],
      futuroStem:    'vorr',
      congPresente:  ['vOglia', 'vOglia', 'vOglia', 'vogliAmo', 'vogliAte', 'vOgliano'],
      pp: 'volUto'
    },
    dovere: {
      inf: 'dovere', tr: 'to have to / must', group: 'ere', stem: 'dov', aux: 'avere',
      irregular: true, defectiveImperative: true,
      presente:      ['dEvo', 'dEvi', 'dEve', 'dobbiAmo', 'dovEte', 'dEvono'],
      futuroStem:    'dovr',
      congPresente:  ['dEbba', 'dEbba', 'dEbba', 'dobbiAmo', 'dobbiAte', 'dEbbano'],
      pp: 'dovUto'
    },
    sapere: {
      inf: 'sapere', tr: 'to know', group: 'ere', stem: 'sap', aux: 'avere', irregular: true,
      presente:      ['sO', 'sAi', 'sA', 'sappiAmo', 'sapEte', 'sAnno'],
      passatoRemoto: ['sEppi', 'sapEsti', 'sEppe', 'sapEmmo', 'sapEste', 'sEppero'],
      futuroStem:    'sapr',
      congPresente:  ['sAppia', 'sAppia', 'sAppia', 'sappiAmo', 'sappiAte', 'sAppiano'],
      imperativo:    ['sAppi', 'sAppia', 'sappiAmo', 'sappiAte', 'sAppiano'],
      pp: 'sapUto'
    },
    bere: {
      inf: 'bere', tr: 'to drink', group: 'ere', stem: 'bev', aux: 'avere', irregular: true,
      presente:      ['bEvo', 'bEvi', 'bEve', 'beviAmo', 'bevEte', 'bEvono'],
      imperfStem:    'bev',
      passatoRemoto: ['bEvvi', 'bevEsti', 'bEvve', 'bevEmmo', 'bevEste', 'bEvvero'],
      futuroStem:    'berr',
      congPresente:  ['bEva', 'bEva', 'bEva', 'beviAmo', 'beviAte', 'bEvano'],
      imperativo:    ['bEvi', 'bEva', 'beviAmo', 'bevEte', 'bEvano'],
      pp: 'bevUto', gerundio: 'bevEndo'
    },
    vedere: {
      inf: 'vedere', tr: 'to see', group: 'ere', stem: 'ved', sstem: 'vEd', aux: 'avere', irregular: true,
      passatoRemoto: ['vIdi', 'vedEsti', 'vIde', 'vedEmmo', 'vedEste', 'vIdero'],
      futuroStem:    'vedr',
      pp: 'vIsto'
    },
    tenere: {
      inf: 'tenere', tr: 'to hold / keep', group: 'ere', stem: 'ten', aux: 'avere', irregular: true,
      presente:      ['tEngo', 'tiEni', 'tiEne', 'teniAmo', 'tenEte', 'tEngono'],
      passatoRemoto: ['tEnni', 'tenEsti', 'tEnne', 'tenEmmo', 'tenEste', 'tEnnero'],
      futuroStem:    'terr',
      congPresente:  ['tEnga', 'tEnga', 'tEnga', 'teniAmo', 'teniAte', 'tEngano'],
      imperativo:    ['tiEni', 'tEnga', 'teniAmo', 'tenEte', 'tEngano'],
      pp: 'tenUto'
    },
    mettere: {
      inf: 'mettere', tr: 'to put', group: 'ere', stem: 'mett', sstem: 'mEtt', aux: 'avere', irregular: true,
      passatoRemoto: ['mIsi', 'mettEsti', 'mIse', 'mettEmmo', 'mettEste', 'mIsero'],
      pp: 'mEsso'
    },
    prendere: {
      inf: 'prendere', tr: 'to take', group: 'ere', stem: 'prend', sstem: 'prEnd', aux: 'avere', irregular: true,
      passatoRemoto: ['prEsi', 'prendEsti', 'prEse', 'prendEmmo', 'prendEste', 'prEsero'],
      pp: 'prEso'
    },
    chiudere: {
      inf: 'chiudere', tr: 'to close', group: 'ere', stem: 'chiud', sstem: 'chiUd', aux: 'avere', irregular: true,
      passatoRemoto: ['chiUsi', 'chiudEsti', 'chiUse', 'chiudEmmo', 'chiudEste', 'chiUsero'],
      pp: 'chiUso'
    },
    scrivere: {
      inf: 'scrivere', tr: 'to write', group: 'ere', stem: 'scriv', sstem: 'scrIv', aux: 'avere', irregular: true,
      passatoRemoto: ['scrIssi', 'scrivEsti', 'scrIsse', 'scrivEmmo', 'scrivEste', 'scrIssero'],
      pp: 'scrItto'
    },
    leggere: {
      inf: 'leggere', tr: 'to read', group: 'ere', stem: 'legg', sstem: 'lEgg', aux: 'avere', irregular: true,
      passatoRemoto: ['lEssi', 'leggEsti', 'lEsse', 'leggEmmo', 'leggEste', 'lEssero'],
      pp: 'lEtto'
    },
    chiedere: {
      inf: 'chiedere', tr: 'to ask', group: 'ere', stem: 'chied', sstem: 'chiEd', aux: 'avere', irregular: true,
      passatoRemoto: ['chiEsi', 'chiedEsti', 'chiEse', 'chiedEmmo', 'chiedEste', 'chiEsero'],
      pp: 'chiEsto'
    },
    rispondere: {
      inf: 'rispondere', tr: 'to answer', group: 'ere', stem: 'rispond', sstem: 'rispOnd', aux: 'avere', irregular: true,
      passatoRemoto: ['rispOsi', 'rispondEsti', 'rispOse', 'rispondEmmo', 'rispondEste', 'rispOsero'],
      pp: 'rispOsto'
    },
    scendere: {
      inf: 'scendere', tr: 'to go down / get off', group: 'ere', stem: 'scend', sstem: 'scEnd', aux: 'essere', irregular: true,
      passatoRemoto: ['scEsi', 'scendEsti', 'scEse', 'scendEmmo', 'scendEste', 'scEsero'],
      pp: 'scEso'
    },
    perdere: {
      inf: 'perdere', tr: 'to lose', group: 'ere', stem: 'perd', sstem: 'pErd', aux: 'avere', irregular: true,
      passatoRemoto: ['pErsi', 'perdEsti', 'pErse', 'perdEmmo', 'perdEste', 'pErsero'],
      pp: 'pErso'
    },
    vincere: {
      inf: 'vincere', tr: 'to win', group: 'ere', stem: 'vinc', sstem: 'vInc', aux: 'avere', irregular: true,
      passatoRemoto: ['vInsi', 'vincEsti', 'vInse', 'vincEmmo', 'vincEste', 'vInsero'],
      pp: 'vInto'
    },
    correre: {
      inf: 'correre', tr: 'to run', group: 'ere', stem: 'corr', sstem: 'cOrr', aux: 'avere', irregular: true,
      passatoRemoto: ['cOrsi', 'corrEsti', 'cOrse', 'corrEmmo', 'corrEste', 'cOrsero'],
      pp: 'cOrso'
    },
    rompere: {
      inf: 'rompere', tr: 'to break', group: 'ere', stem: 'romp', sstem: 'rOmp', aux: 'avere', irregular: true,
      passatoRemoto: ['rUppi', 'rompEsti', 'rUppe', 'rompEmmo', 'rompEste', 'rUppero'],
      pp: 'rOtto'
    },
    conoscere: {
      inf: 'conoscere', tr: 'to know / meet', group: 'ere', stem: 'conosc', sstem: 'conOsc', aux: 'avere', irregular: true,
      passatoRemoto: ['conObbi', 'conoscEsti', 'conObbe', 'conoscEmmo', 'conoscEste', 'conObbero'],
      pp: 'conosciUto'
    },
    nascere: {
      inf: 'nascere', tr: 'to be born', group: 'ere', stem: 'nasc', sstem: 'nAsc', aux: 'essere', irregular: true,
      passatoRemoto: ['nAcqui', 'nascEsti', 'nAcque', 'nascEmmo', 'nascEste', 'nAcquero'],
      pp: 'nAto'
    },
    vivere: {
      inf: 'vivere', tr: 'to live', group: 'ere', stem: 'viv', sstem: 'vIv', aux: 'avere', irregular: true,
      passatoRemoto: ['vIssi', 'vivEsti', 'vIsse', 'vivEmmo', 'vivEste', 'vIssero'],
      futuroStem:    'vivr',
      pp: 'vissUto'
    },
    piacere: {
      inf: 'piacere', tr: 'to please / like', group: 'ere', stem: 'piac', aux: 'essere', irregular: true,
      presente:      ['piAccio', 'piAci', 'piAce', 'piacciAmo', 'piacEte', 'piAcciono'],
      passatoRemoto: ['piAcqui', 'piacEsti', 'piAcque', 'piacEmmo', 'piacEste', 'piAcquero'],
      congPresente:  ['piAccia', 'piAccia', 'piAccia', 'piacciAmo', 'piacciAte', 'piAcciano'],
      pp: 'piaciUto'
    },
    muovere: {
      inf: 'muovere', tr: 'to move', group: 'ere', stem: 'muov', aux: 'avere', irregular: true,
      presente:      ['muOvo', 'muOvi', 'muOve', 'muoviAmo', 'muovEte', 'muOvono'],
      passatoRemoto: ['mOssi', 'muovEsti', 'mOsse', 'muovEmmo', 'muovEste', 'mOssero'],
      congPresente:  ['muOva', 'muOva', 'muOva', 'muoviAmo', 'muoviAte', 'muOvano'],
      imperativo:    ['muOvi', 'muOva', 'muoviAmo', 'muovEte', 'muOvano'],
      pp: 'mOsso'
    },
    sedere: {
      inf: 'sedere', tr: 'to sit', group: 'ere', stem: 'sed', aux: 'essere', irregular: true,
      presente:      ['siEdo', 'siEdi', 'siEde', 'sediAmo', 'sedEte', 'siEdono'],
      congPresente:  ['siEda', 'siEda', 'siEda', 'sediAmo', 'sediAte', 'siEdano'],
      imperativo:    ['siEdi', 'siEda', 'sediAmo', 'sedEte', 'siEdano'],
      pp: 'sedUto'
    },
    spegnere: {
      inf: 'spegnere', tr: 'to switch off', group: 'ere', stem: 'spegn', aux: 'avere', irregular: true,
      presente:      ['spEngo', 'spEgni', 'spEgne', 'spegniAmo', 'spegnEte', 'spEngono'],
      passatoRemoto: ['spEnsi', 'spegnEsti', 'spEnse', 'spegnEmmo', 'spegnEste', 'spEnsero'],
      congPresente:  ['spEnga', 'spEnga', 'spEnga', 'spegniAmo', 'spegniAte', 'spEngano'],
      imperativo:    ['spEgni', 'spEnga', 'spegniAmo', 'spegnEte', 'spEngano'],
      pp: 'spEnto'
    },
    cadere: {
      inf: 'cadere', tr: 'to fall', group: 'ere', stem: 'cad', sstem: 'cAd', aux: 'essere', irregular: true,
      passatoRemoto: ['cAddi', 'cadEsti', 'cAdde', 'cadEmmo', 'cadEste', 'cAddero'],
      futuroStem:    'cadr',
      pp: 'cadUto'
    },
    rimanere: {
      inf: 'rimanere', tr: 'to remain', group: 'ere', stem: 'riman', aux: 'essere', irregular: true,
      presente:      ['rimAngo', 'rimAni', 'rimAne', 'rimaniAmo', 'rimanEte', 'rimAngono'],
      passatoRemoto: ['rimAsi', 'rimanEsti', 'rimAse', 'rimanEmmo', 'rimanEste', 'rimAsero'],
      futuroStem:    'rimarr',
      congPresente:  ['rimAnga', 'rimAnga', 'rimAnga', 'rimaniAmo', 'rimaniAte', 'rimAngano'],
      imperativo:    ['rimAni', 'rimAnga', 'rimaniAmo', 'rimanEte', 'rimAngano'],
      pp: 'rimAsto'
    },
    scegliere: {
      inf: 'scegliere', tr: 'to choose', group: 'ere', stem: 'scegli', aux: 'avere', irregular: true,
      presente:      ['scElgo', 'scEgli', 'scEglie', 'scegliAmo', 'scegliEte', 'scElgono'],
      passatoRemoto: ['scElsi', 'scegliEsti', 'scElse', 'scegliEmmo', 'scegliEste', 'scElsero'],
      congPresente:  ['scElga', 'scElga', 'scElga', 'scegliAmo', 'scegliAte', 'scElgano'],
      imperativo:    ['scEgli', 'scElga', 'scegliAmo', 'scegliEte', 'scElgano'],
      pp: 'scElto'
    },
    cogliere: {
      inf: 'cogliere', tr: 'to pick / grasp', group: 'ere', stem: 'cogli', aux: 'avere', irregular: true,
      presente:      ['cOlgo', 'cOgli', 'cOglie', 'cogliAmo', 'cogliEte', 'cOlgono'],
      passatoRemoto: ['cOlsi', 'cogliEsti', 'cOlse', 'cogliEmmo', 'cogliEste', 'cOlsero'],
      congPresente:  ['cOlga', 'cOlga', 'cOlga', 'cogliAmo', 'cogliAte', 'cOlgano'],
      imperativo:    ['cOgli', 'cOlga', 'cogliAmo', 'cogliEte', 'cOlgano'],
      pp: 'cOlto'
    },

    /* --- -ire irregulars --- */
    dire: {
      inf: 'dire', tr: 'to say / tell', group: 'ire', aux: 'avere', irregular: true,
      presente:      ['dIco', 'dIci', 'dIce', 'diciAmo', 'dIte', 'dIcono'],
      imperfStem:    'dic',
      passatoRemoto: ['dIssi', 'dicEsti', 'dIsse', 'dicEmmo', 'dicEste', 'dIssero'],
      futuroStem:    'dir',
      congPresente:  ['dIca', 'dIca', 'dIca', 'diciAmo', 'diciAte', 'dIcano'],
      imperativo:    ['dì', 'dIca', 'diciAmo', 'dIte', 'dIcano'],
      pp: 'dEtto', gerundio: 'dicEndo'
    },
    venire: {
      inf: 'venire', tr: 'to come', group: 'ire', aux: 'essere', irregular: true,
      presente:      ['vEngo', 'viEni', 'viEne', 'veniAmo', 'venIte', 'vEngono'],
      passatoRemoto: ['vEnni', 'venIsti', 'vEnne', 'venImmo', 'venIste', 'vEnnero'],
      futuroStem:    'verr',
      congPresente:  ['vEnga', 'vEnga', 'vEnga', 'veniAmo', 'veniAte', 'vEngano'],
      imperativo:    ['viEni', 'vEnga', 'veniAmo', 'venIte', 'vEngano'],
      pp: 'venUto'
    },
    uscire: {
      inf: 'uscire', tr: 'to go out', group: 'ire', aux: 'essere', irregular: true,
      presente:      ['Esco', 'Esci', 'Esce', 'usciAmo', 'uscIte', 'Escono'],
      congPresente:  ['Esca', 'Esca', 'Esca', 'usciAmo', 'usciAte', 'Escano'],
      imperativo:    ['Esci', 'Esca', 'usciAmo', 'uscIte', 'Escano']
    },
    morire: {
      inf: 'morire', tr: 'to die', group: 'ire', aux: 'essere', irregular: true,
      presente:      ['muOio', 'muOri', 'muOre', 'moriAmo', 'morIte', 'muOiono'],
      congPresente:  ['muOia', 'muOia', 'muOia', 'moriAmo', 'moriAte', 'muOiano'],
      imperativo:    ['muOri', 'muOia', 'moriAmo', 'morIte', 'muOiano'],
      pp: 'mOrto'
    },
    salire: {
      inf: 'salire', tr: 'to go up / climb', group: 'ire', aux: 'essere', irregular: true,
      presente:      ['sAlgo', 'sAli', 'sAle', 'saliAmo', 'salIte', 'sAlgono'],
      congPresente:  ['sAlga', 'sAlga', 'sAlga', 'saliAmo', 'saliAte', 'sAlgano'],
      imperativo:    ['sAli', 'sAlga', 'saliAmo', 'salIte', 'sAlgano']
    },

    /* --- porre / trarre (real bases for productive families) --- */
    porre: {
      inf: 'porre', tr: 'to put / place', group: 'ere', aux: 'avere', irregular: true,
      presente:      ['pOngo', 'pOni', 'pOne', 'poniAmo', 'ponEte', 'pOngono'],
      imperfStem:    'pon',
      passatoRemoto: ['pOsi', 'ponEsti', 'pOse', 'ponEmmo', 'ponEste', 'pOsero'],
      futuroStem:    'porr',
      congPresente:  ['pOnga', 'pOnga', 'pOnga', 'poniAmo', 'poniAte', 'pOngano'],
      imperativo:    ['pOni', 'pOnga', 'poniAmo', 'ponEte', 'pOngano'],
      pp: 'pOsto', gerundio: 'ponEndo'
    },
    trarre: {
      inf: 'trarre', tr: 'to draw / pull', group: 'ere', aux: 'avere', irregular: true,
      presente:      ['trAggo', 'trAi', 'trAe', 'traiAmo', 'traEte', 'trAggono'],
      imperfStem:    'tra',
      passatoRemoto: ['trAssi', 'traEsti', 'trAsse', 'traEmmo', 'traEste', 'trAssero'],
      futuroStem:    'trarr',
      congPresente:  ['trAgga', 'trAgga', 'trAgga', 'traiAmo', 'traiAte', 'trAggano'],
      imperativo:    ['trAi', 'trAgga', 'traiAmo', 'traEte', 'trAggano'],
      pp: 'trAtto', gerundio: 'traEndo'
    }
  };

  // ===================================================================
  //  TEMPLATES (not real standalone verbs — used only to derive family)
  // ===================================================================
  var TEMPLATES = {
    durre: {
      group: 'ere', aux: 'avere', irregular: true,
      presente:      ['dUco', 'dUci', 'dUce', 'duciAmo', 'ducEte', 'dUcono'],
      imperfStem:    'duc',
      passatoRemoto: ['dUssi', 'ducEsti', 'dUsse', 'ducEmmo', 'ducEste', 'dUssero'],
      futuroStem:    'durr',
      congPresente:  ['dUca', 'dUca', 'dUca', 'duciAmo', 'duciAte', 'dUcano'],
      imperativo:    ['dUci', 'dUca', 'duciAmo', 'ducEte', 'dUcano'],
      pp: 'dOtto', gerundio: 'ducEndo'
    }
  };

  // ===================================================================
  //  FAMILY DERIVATION
  //  Prepend an unstressed prefix to every marked form of a base.
  // ===================================================================
  var PREFIXED_FIELDS = ['presente', 'imperfetto', 'passatoRemoto', 'congPresente',
                         'congImperfetto', 'imperativo'];
  var PREFIXED_STRINGS = ['pp', 'gerundio', 'sstem', 'imperfStem', 'futuroStem', 'stem'];

  function derive(base, prefix, inf, tr, aux) {
    var v = { inf: inf, tr: tr, group: base.group, aux: aux || base.aux,
              irregular: true };
    if (base.defectiveImperative) v.defectiveImperative = true;
    PREFIXED_FIELDS.forEach(function (f) {
      if (base[f]) v[f] = base[f].map(function (form) { return prefix + form; });
    });
    PREFIXED_STRINGS.forEach(function (f) {
      if (base[f] != null) v[f] = prefix + base[f];
    });
    return v;
  }

  // family lists: [prefix, infinitive, translation, aux?]
  var FAMILIES = [
    ['prendere', [
      ['ap', 'apprendere', 'to learn'],
      ['com', 'comprendere', 'to understand / include'],
      ['ri', 'riprendere', 'to resume'],
      ['sor', 'sorprendere', 'to surprise'],
      ['intra', 'intraprendere', 'to undertake']
    ]],
    ['mettere', [
      ['am', 'ammettere', 'to admit'],
      ['com', 'commettere', 'to commit'],
      ['per', 'permettere', 'to allow'],
      ['pro', 'promettere', 'to promise'],
      ['ri', 'rimettere', 'to put back'],
      ['s', 'smettere', 'to stop / quit'],
      ['scom', 'scommettere', 'to bet'],
      ['tras', 'trasmettere', 'to transmit'],
      ['di', 'dimettere', 'to dismiss']
    ]],
    ['tenere', [
      ['appar', 'appartenere', 'to belong', 'essere'],
      ['con', 'contenere', 'to contain'],
      ['man', 'mantenere', 'to maintain'],
      ['ot', 'ottenere', 'to obtain'],
      ['ri', 'ritenere', 'to retain / believe'],
      ['sos', 'sostenere', 'to support'],
      ['trat', 'trattenere', 'to hold back']
    ]],
    ['venire', [
      ['av', 'avvenire', 'to happen', 'essere'],
      ['con', 'convenire', 'to agree / suit', 'essere'],
      ['di', 'divenire', 'to become', 'essere'],
      ['inter', 'intervenire', 'to intervene', 'essere'],
      ['pro', 'provenire', 'to come from', 'essere'],
      ['s', 'svenire', 'to faint', 'essere']
    ]],
    ['fare', [
      ['ri', 'rifare', 'to redo'],
      ['dis', 'disfare', 'to undo']
    ]],
    ['dire', [
      ['pre', 'predire', 'to predict'],
      ['contrad', 'contraddire', 'to contradict'],
      ['dis', 'disdire', 'to cancel'],
      ['bene', 'benedire', 'to bless'],
      ['male', 'maledire', 'to curse']
    ]],
    ['porre', [
      ['com', 'comporre', 'to compose'],
      ['pro', 'proporre', 'to propose'],
      ['dis', 'disporre', 'to arrange'],
      ['es', 'esporre', 'to expose'],
      ['im', 'imporre', 'to impose'],
      ['op', 'opporre', 'to oppose'],
      ['sup', 'supporre', 'to suppose'],
      ['ri', 'riporre', 'to put away'],
      ['sotto', 'sottoporre', 'to submit']
    ]],
    ['trarre', [
      ['at', 'attrarre', 'to attract'],
      ['con', 'contrarre', 'to contract'],
      ['es', 'estrarre', 'to extract'],
      ['sot', 'sottrarre', 'to subtract'],
      ['dis', 'distrarre', 'to distract'],
      ['ri', 'ritrarre', 'to portray']
    ]],
    ['scrivere', [
      ['de', 'descrivere', 'to describe'],
      ['i', 'iscrivere', 'to enrol'],
      ['pre', 'prescrivere', 'to prescribe'],
      ['tra', 'trascrivere', 'to transcribe'],
      ['sotto', 'sottoscrivere', 'to sign / subscribe']
    ]]
  ];

  var TEMPLATE_FAMILIES = [
    ['durre', [
      ['con', 'condurre', 'to lead / drive'],
      ['pro', 'produrre', 'to produce'],
      ['ri', 'ridurre', 'to reduce'],
      ['tra', 'tradurre', 'to translate'],
      ['in', 'indurre', 'to induce'],
      ['intro', 'introdurre', 'to introduce'],
      ['se', 'sedurre', 'to seduce']
    ]]
  ];

  // ===================================================================
  //  REGULAR VERBS
  //  [inf, tr] or [inf, tr, {aux, ortho, sstem}]
  //  sstem override is only needed for sdrucciole (3rd-last-syllable) stress.
  // ===================================================================
  var REG = [
    /* -are */
    ['parlare', 'to speak'],
    ['guardare', 'to watch / look at'],
    ['ascoltare', 'to listen'],
    ['lavorare', 'to work'],
    ['amare', 'to love'],
    ['aiutare', 'to help'],
    ['aspettare', 'to wait'],
    ['cantare', 'to sing'],
    ['comprare', 'to buy'],
    ['cucinare', 'to cook'],
    ['imparare', 'to learn'],
    ['incontrare', 'to meet'],
    ['insegnare', 'to teach'],
    ['pensare', 'to think'],
    ['portare', 'to bring / carry'],
    ['provare', 'to try'],
    ['ricordare', 'to remember'],
    ['trovare', 'to find'],
    ['usare', 'to use'],
    ['chiamare', 'to call'],
    ['lavare', 'to wash'],
    ['guadagnare', 'to earn'],
    ['sognare', 'to dream'],
    ['sembrare', 'to seem', { aux: 'essere' }],
    ['costare', 'to cost', { aux: 'essere' }],
    ['cambiare', 'to change', { ortho: 'iare', sstem: 'cAmbi' }],
    ['mandare', 'to send'],
    ['creare', 'to create'],
    ['firmare', 'to sign'],
    // -gliare: the i belongs to the gl+i digraph, so it survives before e
    // (taglierò, not taglerò) -> 'iare' rule, and the stress sits before it.
    ['tagliare', 'to cut', { ortho: 'iare', sstem: 'tAgli' }],
    ['sbagliare', 'to make a mistake', { ortho: 'iare', sstem: 'sbAgli' }],
    ['svegliare', 'to wake', { ortho: 'iare', sstem: 'svEgli' }],
    ['pettinare', 'to comb', { sstem: 'pEttin' }],
    ['ordinare', 'to order', { sstem: 'Ordin' }],
    ['immaginare', 'to imagine', { sstem: 'immAgin' }],
    ['considerare', 'to consider', { sstem: 'consIder' }],
    ['desiderare', 'to wish', { sstem: 'desIder' }],
    ['dimenticare', 'to forget', { ortho: 'care', sstem: 'dimEntic' }],
    ['comunicare', 'to communicate', { ortho: 'care', sstem: 'comUnic' }],
    ['dedicare', 'to dedicate', { ortho: 'care', sstem: 'dEdic' }],
    ['indicare', 'to indicate', { ortho: 'care', sstem: 'Indic' }],
    ['praticare', 'to practise', { ortho: 'care', sstem: 'prAtic' }],
    ['abitare', 'to live / reside', { sstem: 'Abit' }],
    ['telefonare', 'to phone', { sstem: 'telEfon' }],
    ['studiare', 'to study', { ortho: 'iare', sstem: 'stUdi' }],
    ['mangiare', 'to eat', { ortho: 'giare', sstem: 'mAngi' }],
    ['viaggiare', 'to travel', { ortho: 'giare', sstem: 'viAggi' }],
    ['cominciare', 'to begin', { ortho: 'ciare', sstem: 'comInci' }],
    ['lasciare', 'to leave / let', { ortho: 'sciare', sstem: 'lAsci' }],
    ['baciare', 'to kiss', { ortho: 'ciare', sstem: 'bAci' }],
    ['cercare', 'to look for', { ortho: 'care', sstem: 'cErc' }],
    ['giocare', 'to play', { ortho: 'care', sstem: 'giOc' }],
    ['pagare', 'to pay', { ortho: 'gare', sstem: 'pAg' }],
    ['pregare', 'to pray / beg', { ortho: 'gare', sstem: 'prEg' }],
    ['spiegare', 'to explain', { ortho: 'gare', sstem: 'spiEg' }],
    ['visitare', 'to visit', { sstem: 'vIsit' }],
    ['tornare', 'to return', { aux: 'essere' }],
    ['arrivare', 'to arrive', { aux: 'essere' }],
    ['entrare', 'to enter', { aux: 'essere' }],
    ['restare', 'to stay', { aux: 'essere' }],
    ['diventare', 'to become', { aux: 'essere' }],
    ['camminare', 'to walk'],
    ['nuotare', 'to swim'],
    ['ballare', 'to dance'],
    ['suonare', 'to play (instrument)'],
    ['abbracciare', 'to hug', { ortho: 'ciare', sstem: 'abbrAcci' }],
    ['pesare', 'to weigh'],
    ['salutare', 'to greet'],
    ['dimostrare', 'to demonstrate'],
    ['augurare', 'to wish', { sstem: 'Augur' }],
    ['scusare', 'to excuse'],
    ['riposare', 'to rest'],
    ['sperare', 'to hope'],
    ['votare', 'to vote'],
    ['fumare', 'to smoke'],
    ['affittare', 'to rent'],
    ['prenotare', 'to book'],
    ['controllare', 'to check'],
    ['dichiarare', 'to declare'],
    ['fermare', 'to stop'],
    ['funzionare', 'to work / function'],

    /* -ere (regular) */
    ['credere', 'to believe'],
    ['ricevere', 'to receive'],
    ['temere', 'to fear'],
    ['vendere', 'to sell'],
    ['ripetere', 'to repeat'],
    ['battere', 'to beat', { sstem: 'bAtt' }],
    ['premere', 'to press', { sstem: 'prEm' }],
    ['cedere', 'to yield'],
    ['spremere', 'to squeeze', { sstem: 'sprEm' }],

    /* -ire (non-isc) */
    ['dormire', 'to sleep'],
    ['sentire', 'to hear / feel'],
    ['seguire', 'to follow', { sstem: 'sEgu' }],
    ['servire', 'to serve'],
    ['vestire', 'to dress'],
    ['partire', 'to leave / depart', { aux: 'essere' }],
    ['aprire', 'to open', { pp: 'apErto' }],
    ['coprire', 'to cover', { pp: 'copErto', sstem: 'cOpr' }],
    ['scoprire', 'to discover', { pp: 'scopErto', sstem: 'scOpr' }],
    ['offrire', 'to offer', { pp: 'offErto' }],
    ['soffrire', 'to suffer', { pp: 'soffErto', sstem: 'sOffr' }],
    ['bollire', 'to boil'],
    ['cucire', 'to sew', { presente: ['cUcio', 'cUci', 'cUce', 'cuciAmo', 'cucIte', 'cUciono'], congPresente: ['cUcia', 'cUcia', 'cUcia', 'cuciAmo', 'cuciAte', 'cUciano'], imperativo: ['cUci', 'cUcia', 'cuciAmo', 'cucIte', 'cUciano'] }],
    ['fuggire', 'to flee', { aux: 'essere' }],
    ['mentire', 'to lie'],
    ['avvertire', 'to warn'],
    ['divertire', 'to amuse'],

    /* -ire (isc) */
    ['finire', 'to finish', { isc: true }],
    ['capire', 'to understand', { isc: true }],
    ['preferire', 'to prefer', { isc: true }],
    ['pulire', 'to clean', { isc: true }],
    ['costruire', 'to build', { isc: true }],
    ['spedire', 'to send', { isc: true }],
    ['unire', 'to unite', { isc: true }],
    ['colpire', 'to hit', { isc: true }],
    ['favorire', 'to favour', { isc: true }],
    ['fornire', 'to supply', { isc: true }],
    ['garantire', 'to guarantee', { isc: true }],
    ['gestire', 'to manage', { isc: true }],
    ['guarire', 'to heal', { isc: true, aux: 'essere' }],
    ['impedire', 'to prevent', { isc: true }],
    ['inserire', 'to insert', { isc: true }],
    ['obbedire', 'to obey', { isc: true }],
    ['proibire', 'to forbid', { isc: true }],
    ['punire', 'to punish', { isc: true }],
    ['reagire', 'to react', { isc: true }],
    ['restituire', 'to give back', { isc: true }],
    ['riferire', 'to report', { isc: true }],
    ['sostituire', 'to replace', { isc: true }],
    ['stabilire', 'to establish', { isc: true }],
    ['suggerire', 'to suggest', { isc: true }],
    ['tradire', 'to betray', { isc: true }],
    ['trasferire', 'to transfer', { isc: true }],
    ['chiarire', 'to clarify', { isc: true }],
    ['dimagrire', 'to lose weight', { isc: true, aux: 'essere' }]
  ];

  // ===================================================================
  //  BUILD
  // ===================================================================
  function computeSstem(stem) {
    var idx = -1;
    for (var i = 0; i < stem.length; i++) {
      if ('aeiouàèéìòù'.indexOf(stem.charAt(i)) !== -1) idx = i;
    }
    if (idx === -1) return stem;
    return stem.slice(0, idx) + stem.charAt(idx).toUpperCase() + stem.slice(idx + 1);
  }

  function buildReg(entry) {
    var inf = entry[0], tr = entry[1], opts = entry[2] || {};
    var group = opts.isc ? 'ire_isc' : inf.slice(-3);
    var v = { inf: inf, tr: tr, group: group, aux: opts.aux || 'avere' };
    if (opts.ortho) v.ortho = opts.ortho;
    ['pp', 'futuroStem', 'passatoRemoto', 'presente', 'congPresente', 'imperativo'].forEach(function (f) { if (opts[f] !== undefined) v[f] = opts[f]; });   // pp: false = no participle, so no compound tenses
    if (group !== 'ire_isc') {
      v.sstem = opts.sstem || computeSstem(inf.slice(0, -3));
    }
    return v;
  }

  // 1) irregular bases
  Object.keys(BASES).forEach(function (k) { VERBS[k] = BASES[k]; });

  // 2) families from real bases
  FAMILIES.forEach(function (fam) {
    var base = BASES[fam[0]];
    fam[1].forEach(function (m) {
      VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]);
    });
  });
  // 3) families from templates
  TEMPLATE_FAMILIES.forEach(function (fam) {
    var base = TEMPLATES[fam[0]];
    fam[1].forEach(function (m) {
      VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]);
    });
  });

  // 4) regular verbs (skip the placeholder)
  REG.forEach(function (entry) {
    if (entry[0].indexOf('?') !== -1) return;
    VERBS[entry[0]] = buildReg(entry);
  });

  // ===================================================================
  //  EXPANSION BATCH
  // ===================================================================

  // -- full irregular verbs added directly --
  var EXTRA_FULL = {
    tacere: {
      inf: 'tacere', tr: 'to be silent', group: 'ere', stem: 'tac', aux: 'avere', irregular: true,
      presente:      ['tAccio', 'tAci', 'tAce', 'tacciAmo', 'tacEte', 'tAcciono'],
      passatoRemoto: ['tAcqui', 'tacEsti', 'tAcque', 'tacEmmo', 'tacEste', 'tAcquero'],
      congPresente:  ['tAccia', 'tAccia', 'tAccia', 'tacciAmo', 'tacciAte', 'tAcciano'],
      pp: 'taciUto'
    }
  };
  Object.keys(EXTRA_FULL).forEach(function (k) { BASES[k] = EXTRA_FULL[k]; VERBS[k] = EXTRA_FULL[k]; });

  // -- sigmatic -ere verbs: regular present/imperfect/future, irregular
  //    passato remoto (1/3/6 = strong root) and past participle.
  //    row: [inf, tr, stem, strongRoot(marked), pp(marked), aux?, stressed stem?]
  function buildSig(r) {
    var stem = r[2], root = r[3];
    return {
      inf: r[0], tr: r[1], group: 'ere', stem: stem, aux: r[5] || 'avere', irregular: true,
      sstem: r[6] || computeSstem(stem),
      passatoRemoto: [root + 'i', stem + 'Esti', root + 'e', stem + 'Emmo', stem + 'Este', root + 'ero'],
      pp: r[4]
    };
  }
  var SIG = [
    ['nascondere', 'to hide', 'nascond', 'nascOs', 'nascOsto'],
    ['spendere', 'to spend', 'spend', 'spEs', 'spEso'],
    ['accendere', 'to switch on', 'accend', 'accEs', 'accEso'],
    ['difendere', 'to defend', 'difend', 'difEs', 'difEso'],
    ['offendere', 'to offend', 'offend', 'offEs', 'offEso'],
    ['rendere', 'to render / give back', 'rend', 'rEs', 'rEso'],
    ['tendere', 'to stretch / tend', 'tend', 'tEs', 'tEso'],
    ['fondere', 'to melt / merge', 'fond', 'fUs', 'fUso'],
    ['dividere', 'to divide', 'divid', 'divIs', 'divIso'],
    ['decidere', 'to decide', 'decid', 'decIs', 'decIso'],
    ['ridere', 'to laugh', 'rid', 'rIs', 'rIso'],
    ['uccidere', 'to kill', 'uccid', 'uccIs', 'uccIso'],
    ['spingere', 'to push', 'sping', 'spIns', 'spInto'],
    ['stringere', 'to tighten', 'string', 'strIns', 'strEtto'],
    ['dipingere', 'to paint', 'diping', 'dipIns', 'dipInto'],
    ['piangere', 'to cry', 'piang', 'piAns', 'piAnto'],
    ['fingere', 'to pretend', 'fing', 'fIns', 'fInto'],
    ['giungere', 'to arrive / reach', 'giung', 'giUns', 'giUnto', 'essere'],
    ['reggere', 'to hold / support', 'regg', 'rEss', 'rEtto'],
    ['friggere', 'to fry', 'frigg', 'frIss', 'frItto'],
    ['proteggere', 'to protect', 'protegg', 'protEss', 'protEtto'],
    ['distruggere', 'to destroy', 'distrugg', 'distrUss', 'distrUtto'],
    ['crescere', 'to grow', 'cresc', 'crEbb', 'cresciUto', 'essere'],
    ['mordere', 'to bite', 'mord', 'mOrs', 'mOrso'],
    ['concedere', 'to grant', 'conced', 'concEss', 'concEsso'],
    ['succedere', 'to happen', 'succed', 'succEss', 'succEsso', 'essere'],
    ['porgere', 'to hand / offer', 'porg', 'pOrs', 'pOrto'],
    ['sorgere', 'to rise', 'sorg', 'sOrs', 'sOrto', 'essere'],
    ['appendere', 'to hang', 'append', 'appEs', 'appEso']
  ];
  SIG.forEach(function (r) { var v = buildSig(r); BASES[r[0]] = v; VERBS[r[0]] = v; });

  // -- new template: -cludere --
  TEMPLATES.cludere = {
    group: 'ere', aux: 'avere', irregular: true, stem: 'clud', sstem: 'clUd',
    passatoRemoto: ['clUsi', 'cludEsti', 'clUse', 'cludEmmo', 'cludEste', 'clUsero'], pp: 'clUso'
  };

  // -- more families (bases now include SIG additions) --
  var EXTRA_FAMILIES = [
    ['tendere', [
      ['at', 'attendere', 'to wait for'], ['pre', 'pretendere', 'to demand'],
      ['in', 'intendere', 'to intend / mean'], ['es', 'estendere', 'to extend'],
      ['s', 'stendere', 'to lay out']
    ]],
    ['fondere', [['con', 'confondere', 'to confuse'], ['dif', 'diffondere', 'to spread']]],
    ['reggere', [['cor', 'correggere', 'to correct'], ['sor', 'sorreggere', 'to hold up']]],
    ['vincere', [['con', 'convincere', 'to convince']]],
    ['correre', [
      ['ac', 'accorrere', 'to rush', 'essere'], ['oc', 'occorrere', 'to be necessary', 'essere'],
      ['per', 'percorrere', 'to cover (distance)'], ['ri', 'ricorrere', 'to resort / recur', 'essere'],
      ['soc', 'soccorrere', 'to rescue']
    ]],
    ['vivere', [['soprav', 'sopravvivere', 'to survive', 'essere'], ['con', 'convivere', 'to live together']]],
    ['conoscere', [['ri', 'riconoscere', 'to recognize']]],
    ['chiedere', [['ri', 'richiedere', 'to require']]],
    ['scendere', [['di', 'discendere', 'to descend', 'essere']]]
  ];
  EXTRA_FAMILIES.forEach(function (fam) {
    var base = BASES[fam[0]];
    fam[1].forEach(function (m) { VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]); });
  });
  [['cludere', [
    ['in', 'includere', 'to include'], ['con', 'concludere', 'to conclude'],
    ['es', 'escludere', 'to exclude'], ['pre', 'precludere', 'to preclude']
  ]]].forEach(function (fam) {
    var base = TEMPLATES[fam[0]];
    fam[1].forEach(function (m) { VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]); });
  });

  // -- more regular verbs --
  var EXTRA_REG = [
    ['accettare', 'to accept'],
    ['alzare', 'to raise / lift'],
    ['apprezzare', 'to appreciate', { sstem: 'apprEzz' }],
    ['aumentare', 'to increase'],
    ['calcolare', 'to calculate', { sstem: 'cAlcol' }],
    ['collegare', 'to connect', { ortho: 'gare', sstem: 'collEg' }],
    ['completare', 'to complete'],
    ['confermare', 'to confirm'],
    ['conservare', 'to preserve'],
    ['consigliare', 'to advise', { ortho: 'iare', sstem: 'consIgli' }],
    ['continuare', 'to continue', { sstem: 'contInu' }],
    ['curare', 'to cure / care for'],
    ['disegnare', 'to draw'],
    ['evitare', 'to avoid', { sstem: 'Evit' }],
    ['girare', 'to turn'],
    ['iniziare', 'to begin', { ortho: 'iare', sstem: 'inIzi' }],
    ['interessare', 'to interest'],
    ['invitare', 'to invite'],
    ['mancare', 'to miss / lack', { ortho: 'care', aux: 'essere' }],
    ['migliorare', 'to improve'],
    ['misurare', 'to measure'],
    ['occupare', 'to occupy', { sstem: 'Occup' }],
    ['organizzare', 'to organize', { sstem: 'organIzz' }],
    ['osservare', 'to observe'],
    ['passare', 'to pass'],
    ['presentare', 'to present'],
    ['raccontare', 'to tell'],
    ['regalare', 'to give (as a gift)'],
    ['rispettare', 'to respect'],
    ['saltare', 'to jump'],
    ['salvare', 'to save'],
    ['significare', 'to mean', { ortho: 'care', sstem: 'signIfic' }],
    ['sistemare', 'to arrange'],
    ['superare', 'to overcome', { sstem: 'sUper' }],
    ['terminare', 'to end', { sstem: 'tErmin' }],
    ['tirare', 'to pull'],
    ['utilizzare', 'to use', { sstem: 'utilIzz' }],
    ['verificare', 'to verify', { ortho: 'care', sstem: 'verIfic' }],
    ['sposare', 'to marry'],
    ['abolire', 'to abolish', { isc: true }],
    ['agire', 'to act', { isc: true }],
    ['arricchire', 'to enrich', { isc: true }],
    ['condire', 'to season', { isc: true }],
    ['definire', 'to define', { isc: true }],
    ['digerire', 'to digest', { isc: true }],
    ['distribuire', 'to distribute', { isc: true }],
    ['esaurire', 'to exhaust', { isc: true }],
    ['fallire', 'to fail', { isc: true }],
    ['ferire', 'to wound', { isc: true }],
    ['ingrandire', 'to enlarge', { isc: true }],
    ['percepire', 'to perceive', { isc: true }],
    ['rapire', 'to kidnap', { isc: true }],
    ['scolpire', 'to sculpt', { isc: true }],
    ['sparire', 'to disappear', { isc: true, aux: 'essere' }],
    ['stupire', 'to amaze', { isc: true }],
    ['subire', 'to undergo', { isc: true }],
    ['svanire', 'to vanish', { isc: true, aux: 'essere' }],
    ['tossire', 'to cough', { isc: true }],
    ['convertire', 'to convert'],
    ['investire', 'to invest / hit'],
    ['nutrire', 'to nourish'],
    ['applaudire', 'to applaud', { sstem: 'applAud' }]
  ];
  EXTRA_REG.forEach(function (entry) { VERBS[entry[0]] = buildReg(entry); });

  // ===================================================================
  //  EXPANSION BATCH 2
  // ===================================================================

  // -- irregular-present full bases --
  var EXTRA_FULL2 = {
    togliere: {
      inf: 'togliere', tr: 'to remove', group: 'ere', stem: 'togli', aux: 'avere', irregular: true,
      presente:      ['tOlgo', 'tOgli', 'tOglie', 'togliAmo', 'togliEte', 'tOlgono'],
      passatoRemoto: ['tOlsi', 'togliEsti', 'tOlse', 'togliEmmo', 'togliEste', 'tOlsero'],
      congPresente:  ['tOlga', 'tOlga', 'tOlga', 'togliAmo', 'togliAte', 'tOlgano'],
      imperativo:    ['tOgli', 'tOlga', 'togliAmo', 'togliEte', 'tOlgano'],
      pp: 'tOlto'
    },
    valere: {
      inf: 'valere', tr: 'to be worth', group: 'ere', stem: 'val', aux: 'essere', irregular: true,
      presente:      ['vAlgo', 'vAli', 'vAle', 'valiAmo', 'valEte', 'vAlgono'],
      passatoRemoto: ['vAlsi', 'valEsti', 'vAlse', 'valEmmo', 'valEste', 'vAlsero'],
      futuroStem:    'varr',
      congPresente:  ['vAlga', 'vAlga', 'vAlga', 'valiAmo', 'valiAte', 'vAlgano'],
      imperativo:    ['vAli', 'vAlga', 'valiAmo', 'valEte', 'vAlgano'],
      pp: 'vAlso'
    },
    giacere: {
      inf: 'giacere', tr: 'to lie (down)', group: 'ere', stem: 'giac', aux: 'essere', irregular: true,
      presente:      ['giAccio', 'giAci', 'giAce', 'giacciAmo', 'giacEte', 'giAcciono'],
      passatoRemoto: ['giAcqui', 'giacEsti', 'giAcque', 'giacEmmo', 'giacEste', 'giAcquero'],
      congPresente:  ['giAccia', 'giAccia', 'giAccia', 'giacciAmo', 'giacciAte', 'giAcciano'],
      pp: 'giaciUto'
    },
    cuocere: {
      inf: 'cuocere', tr: 'to cook', group: 'ere', stem: 'cuoc', aux: 'avere', irregular: true,
      presente:      ['cuOcio', 'cuOci', 'cuOce', 'cuociAmo', 'cuocEte', 'cuOciono'],
      passatoRemoto: ['cOssi', 'cuocEsti', 'cOsse', 'cuocEmmo', 'cuocEste', 'cOssero'],
      congPresente:  ['cuOcia', 'cuOcia', 'cuOcia', 'cuociAmo', 'cuociAte', 'cuOciano'],
      imperativo:    ['cuOci', 'cuOcia', 'cuociAmo', 'cuocEte', 'cuOciano'],
      pp: 'cOtto'
    }
  };
  Object.keys(EXTRA_FULL2).forEach(function (k) { BASES[k] = EXTRA_FULL2[k]; VERBS[k] = EXTRA_FULL2[k]; });

  // -- more sigmatic -ere bases --
  var SIG2 = [
    ['cingere', 'to encircle', 'cing', 'cIns', 'cInto'],
    ['spargere', 'to scatter', 'sparg', 'spArs', 'spArso'],
    ['torcere', 'to twist', 'torc', 'tOrs', 'tOrto'],
    ['scorgere', 'to make out', 'scorg', 'scOrs', 'scOrto'],
    ['volgere', 'to turn', 'volg', 'vOls', 'vOlto'],
    ['immergere', 'to immerse', 'immerg', 'immErs', 'immErso'],
    ['emergere', 'to emerge', 'emerg', 'emErs', 'emErso', 'essere'],
    ['assumere', 'to hire / take on', 'assum', 'assUns', 'assUnto'],
    ['presumere', 'to presume', 'presum', 'presUns', 'presUnto'],
    ['esprimere', 'to express', 'esprim', 'esprEss', 'esprEsso'],
    ['comprimere', 'to compress', 'comprim', 'comprEss', 'comprEsso'],
    ['opprimere', 'to oppress', 'opprim', 'opprEss', 'opprEsso'],
    ['reprimere', 'to repress', 'reprim', 'reprEss', 'reprEsso'],
    ['imprimere', 'to imprint', 'imprim', 'imprEss', 'imprEsso'],
    ['deprimere', 'to depress', 'deprim', 'deprEss', 'deprEsso'],
    ['deludere', 'to disappoint', 'delud', 'delUs', 'delUso'],
    ['illudere', 'to delude', 'illud', 'illUs', 'illUso'],
    ['alludere', 'to allude', 'allud', 'allUs', 'allUso'],
    ['eludere', 'to elude', 'elud', 'elUs', 'elUso'],
    ['radere', 'to shave', 'rad', 'rAs', 'rAso'],
    ['invadere', 'to invade', 'invad', 'invAs', 'invAso'],
    ['evadere', 'to evade', 'evad', 'evAs', 'evAso', 'essere'],
    ['persuadere', 'to persuade', 'persuad', 'persuAs', 'persuAso'],
    ['rodere', 'to gnaw', 'rod', 'rOs', 'rOso'],
    ['esplodere', 'to explode', 'esplod', 'esplOs', 'esplOso', 'essere'],
    ['mungere', 'to milk', 'mung', 'mUns', 'mUnto'],
    ['ungere', 'to grease', 'ung', 'Uns', 'Unto'],
    ['pungere', 'to sting', 'pung', 'pUns', 'pUnto'],
    ['discutere', 'to discuss', 'discut', 'discUss', 'discUsso'],
    ['affliggere', 'to afflict', 'affligg', 'afflIss', 'afflItto'],
    ['infliggere', 'to inflict', 'infligg', 'inflIss', 'inflItto'],
    ['sconfiggere', 'to defeat', 'sconfigg', 'sconfIss', 'sconfItto'],
    ['dirigere', 'to direct', 'dirig', 'dirEss', 'dirEtto'],
    ['erigere', 'to erect', 'erig', 'erEss', 'erEtto'],
    ['redigere', 'to draft', 'redig', 'redAss', 'redAtto'],
    ['struggere', 'to consume (with longing)', 'strugg', 'strUss', 'strUtto'],
    ['assolvere', 'to absolve', 'assolv', 'assOls', 'assOlto'],
    ['risolvere', 'to resolve', 'risolv', 'risOls', 'risOlto'],
    ['scindere', 'to split', 'scind', 'scIss', 'scIsso'],
    ['rescindere', 'to rescind', 'rescind', 'rescIss', 'rescIsso'],
    ['prescindere', 'to disregard', 'prescind', 'prescIss', 'prescIsso']
  ];
  SIG2.forEach(function (r) { var v = buildSig(r); BASES[r[0]] = v; VERBS[r[0]] = v; });

  // -- new template: -cuotere (scuotere / percuotere / riscuotere) --
  TEMPLATES.cuotere = {
    group: 'ere', aux: 'avere', irregular: true, stem: 'cuot',
    presente:      ['cuOto', 'cuOti', 'cuOte', 'cuotiAmo', 'cuotEte', 'cuOtono'],
    passatoRemoto: ['cOssi', 'cuotEsti', 'cOsse', 'cuotEmmo', 'cuotEste', 'cOssero'],
    congPresente:  ['cuOta', 'cuOta', 'cuOta', 'cuotiAmo', 'cuotiAte', 'cuOtano'],
    imperativo:    ['cuOti', 'cuOta', 'cuotiAmo', 'cuotEte', 'cuOtano'],
    pp: 'cOsso'
  };

  // -- more families off existing/new bases --
  var EXTRA_FAMILIES2 = [
    ['giungere', [
      ['ag', 'aggiungere', 'to add', 'avere'], ['rag', 'raggiungere', 'to reach', 'avere'],
      ['con', 'congiungere', 'to join', 'avere'], ['sog', 'soggiungere', 'to add (say)', 'avere']
    ]],
    ['volgere', [
      ['s', 'svolgere', 'to carry out'], ['ri', 'rivolgere', 'to address'],
      ['av', 'avvolgere', 'to wrap'], ['coin', 'coinvolgere', 'to involve'],
      ['scon', 'sconvolgere', 'to upset'], ['tra', 'travolgere', 'to overwhelm']
    ]],
    ['muovere', [
      ['com', 'commuovere', 'to move (emotionally)'], ['pro', 'promuovere', 'to promote'],
      ['ri', 'rimuovere', 'to remove']
    ]],
    ['cogliere', [['rac', 'raccogliere', 'to collect'], ['ac', 'accogliere', 'to welcome']]],
    ['chiudere', [
      ['rac', 'racchiudere', 'to enclose'], ['rin', 'rinchiudere', 'to shut in'], ['s', 'schiudere', 'to open up']
    ]],
    ['crescere', [['ac', 'accrescere', 'to increase', 'avere'], ['rin', 'rincrescere', 'to regret', 'essere']]],
    ['piacere', [['dis', 'dispiacere', 'to be sorry', 'essere'], ['com', 'compiacere', 'to please', 'avere']]],
    ['sorgere', [['ri', 'risorgere', 'to rise again'], ['in', 'insorgere', 'to rise up']]],
    ['porgere', [['s', 'sporgere', 'to lean out']]],
    ['assumere', [['ri', 'riassumere', 'to summarize']]],
    ['dividere', [['con', 'condividere', 'to share'], ['sud', 'suddividere', 'to subdivide']]],
    ['ridere', [['sor', 'sorridere', 'to smile'], ['de', 'deridere', 'to mock']]]
  ];
  EXTRA_FAMILIES2.forEach(function (fam) {
    var base = BASES[fam[0]];
    fam[1].forEach(function (m) { VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]); });
  });
  [['cuotere', [
    ['s', 'scuotere', 'to shake'], ['per', 'percuotere', 'to strike'], ['ris', 'riscuotere', 'to collect (money)']
  ]]].forEach(function (fam) {
    var base = TEMPLATES[fam[0]];
    fam[1].forEach(function (m) { VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]); });
  });

  // -- more regular verbs --
  var EXTRA_REG2 = [
    ['abbandonare', 'to abandon', { sstem: 'abbandOn' }],
    ['accompagnare', 'to accompany', { sstem: 'accompAgn' }],
    ['adorare', 'to adore'],
    ['affrontare', 'to face'],
    ['allenare', 'to train'],
    ['ammirare', 'to admire'],
    ['asciugare', 'to dry', { ortho: 'gare', sstem: 'asciUg' }],
    ['attaccare', 'to attach / attack', { ortho: 'care', sstem: 'attAcc' }],
    ['avvicinare', 'to bring near', { sstem: 'avvicIn' }],
    ['bagnare', 'to wet'],
    ['bloccare', 'to block', { ortho: 'care', sstem: 'blOcc' }],
    ['bussare', 'to knock'],
    ['buttare', 'to throw'],
    ['celebrare', 'to celebrate', { sstem: 'cElebr' }],
    ['collaborare', 'to collaborate', { sstem: 'collAbor' }],
    ['consumare', 'to consume'],
    ['criticare', 'to criticize', { ortho: 'care', sstem: 'crItic' }],
    ['esagerare', 'to exaggerate', { sstem: 'esAger' }],
    ['esplorare', 'to explore'],
    ['festeggiare', 'to celebrate', { ortho: 'giare', sstem: 'festEggi' }],
    ['frequentare', 'to attend'],
    ['ignorare', 'to ignore'],
    ['illuminare', 'to illuminate', { sstem: 'illUmin' }],
    ['indossare', 'to wear'],
    ['litigare', 'to quarrel', { ortho: 'gare', sstem: 'lItig' }],
    ['odiare', 'to hate', { ortho: 'iare', sstem: 'Odi' }],
    ['ospitare', 'to host', { sstem: 'Ospit' }],
    ['pranzare', 'to have lunch'],
    ['preparare', 'to prepare'],
    ['pronunciare', 'to pronounce', { ortho: 'ciare', sstem: 'pronUnci' }],
    ['raccomandare', 'to recommend'],
    ['respirare', 'to breathe'],
    ['ringraziare', 'to thank', { ortho: 'iare', sstem: 'ringrAzi' }],
    ['rovinare', 'to ruin'],
    ['scherzare', 'to joke'],
    ['spaventare', 'to frighten'],
    ['spostare', 'to move'],
    ['tremare', 'to tremble'],
    ['versare', 'to pour'],
    ['inseguire', 'to chase', { sstem: 'insEgu' }],
    ['proseguire', 'to continue', { sstem: 'prosEgu' }],
    ['consentire', 'to consent'],
    ['ripartire', 'to set off again', { aux: 'essere' }],
    ['abbellire', 'to embellish', { isc: true }],
    ['approfondire', 'to deepen', { isc: true }],
    ['arrossire', 'to blush', { isc: true, aux: 'essere' }],
    ['attribuire', 'to attribute', { isc: true }],
    ['contribuire', 'to contribute', { isc: true }],
    ['custodire', 'to guard', { isc: true }],
    ['demolire', 'to demolish', { isc: true }],
    ['esibire', 'to exhibit', { isc: true }],
    ['fiorire', 'to bloom', { isc: true, aux: 'essere' }],
    ['gioire', 'to rejoice', { isc: true }],
    ['gradire', 'to appreciate', { isc: true }],
    ['impazzire', 'to go mad', { isc: true, aux: 'essere' }],
    ['infastidire', 'to annoy', { isc: true }],
    ['intuire', 'to sense', { isc: true }],
    ['partorire', 'to give birth', { isc: true }],
    ['riunire', 'to reunite', { isc: true }],
    ['sancire', 'to sanction', { isc: true }],
    ['smentire', 'to deny', { isc: true }],
    ['snellire', 'to slim down', { isc: true }],
    ['trasgredire', 'to break (rules)', { isc: true }],
    ['ubbidire', 'to obey', { isc: true }]
  ];
  EXTRA_REG2.forEach(function (entry) { VERBS[entry[0]] = buildReg(entry); });

  // ===================================================================
  //  EXPANSION BATCH 3
  // ===================================================================

  // -- irregular-present full bases --
  var EXTRA_FULL3 = {
    parere: {
      inf: 'parere', tr: 'to seem', group: 'ere', stem: 'par', aux: 'essere',
      irregular: true, defectiveImperative: true,
      presente:      ['pAio', 'pAri', 'pAre', 'paiAmo', 'parEte', 'pAiono'],
      passatoRemoto: ['pArvi', 'parEsti', 'pArve', 'parEmmo', 'parEste', 'pArvero'],
      futuroStem:    'parr',
      congPresente:  ['pAia', 'pAia', 'pAia', 'paiAmo', 'paiAte', 'pAiano'],
      pp: 'pArso'
    },
    dolere: {
      inf: 'dolere', tr: 'to ache / hurt', group: 'ere', stem: 'dol', aux: 'avere',
      irregular: true, defectiveImperative: true,
      presente:      ['dOlgo', 'duOli', 'duOle', 'dogliAmo', 'dolEte', 'dOlgono'],
      passatoRemoto: ['dOlsi', 'dolEsti', 'dOlse', 'dolEmmo', 'dolEste', 'dOlsero'],
      futuroStem:    'dorr',
      congPresente:  ['dOlga', 'dOlga', 'dOlga', 'dogliAmo', 'dogliAte', 'dOlgano'],
      pp: 'dolUto'
    },
    sciogliere: {
      inf: 'sciogliere', tr: 'to untie / melt', group: 'ere', stem: 'sciogli', aux: 'avere', irregular: true,
      presente:      ['sciOlgo', 'sciOgli', 'sciOglie', 'sciogliAmo', 'sciogliEte', 'sciOlgono'],
      passatoRemoto: ['sciOlsi', 'sciogliEsti', 'sciOlse', 'sciogliEmmo', 'sciogliEste', 'sciOlsero'],
      congPresente:  ['sciOlga', 'sciOlga', 'sciOlga', 'sciogliAmo', 'sciogliAte', 'sciOlgano'],
      imperativo:    ['sciOgli', 'sciOlga', 'sciogliAmo', 'sciogliEte', 'sciOlgano'],
      pp: 'sciOlto'
    }
  };
  Object.keys(EXTRA_FULL3).forEach(function (k) { BASES[k] = EXTRA_FULL3[k]; VERBS[k] = EXTRA_FULL3[k]; });

  // -- more sigmatic -ere bases --
  var SIG3 = [
    ['distinguere', 'to distinguish', 'distingu', 'distIns', 'distInto', 'avere', 'distIngu'],
    ['estinguere', 'to extinguish', 'estingu', 'estIns', 'estInto', 'avere', 'estIngu'],
    ['flettere', 'to flex', 'flett', 'flEss', 'flEsso'],
    ['espellere', 'to expel', 'espell', 'espUls', 'espUlso'],
    ['redimere', 'to redeem', 'redim', 'redEns', 'redEnto'],
    ['affiggere', 'to affix / post', 'affigg', 'affIss', 'affIsso'],
    ['trafiggere', 'to pierce', 'trafigg', 'trafIss', 'trafItto'],
    ['prediligere', 'to prefer', 'predilig', 'predilEss', 'predilEtto'],
    ['recidere', 'to cut off', 'recid', 'recIs', 'recIso'],
    ['incidere', 'to engrave / affect', 'incid', 'incIs', 'incIso'],
    ['coincidere', 'to coincide', 'coincid', 'coincIs', 'coincIso'],
    ['elidere', 'to elide', 'elid', 'elIs', 'elIso'],
    ['collidere', 'to collide', 'collid', 'collIs', 'collIso'],
    ['pervadere', 'to pervade', 'pervad', 'pervAs', 'pervAso'],
    ['ledere', 'to harm', 'led', 'lEs', 'lEso'],
    ['espandere', 'to expand', 'espand', 'espAns', 'espAnso'],
    ['piovere', 'to rain', 'piov', 'piOvv', 'piovUto', 'essere']
  ];
  SIG3.forEach(function (r) { var v = buildSig(r); BASES[r[0]] = v; VERBS[r[0]] = v; });

  // -- more families --
  var EXTRA_FAMILIES3 = [
    ['fare', [['soddis', 'soddisfare', 'to satisfy']]],
    ['sedere', [['pos', 'possedere', 'to own', 'avere']]],
    ['scegliere', [['pre', 'prescegliere', 'to select']]],
    ['sciogliere', [['di', 'disciogliere', 'to dissolve']]],
    ['flettere', [['de', 'deflettere', 'to deflect']]],
    ['porre', [
      ['ap', 'apporre', 'to affix'], ['pre', 'preporre', 'to place before'],
      ['scom', 'scomporre', 'to break down'], ['sovrap', 'sovrapporre', 'to superimpose']
    ]],
    ['trarre', [['pro', 'protrarre', 'to prolong'], ['as', 'astrarre', 'to abstract']]],
    ['correre', [
      ['tras', 'trascorrere', 'to spend (time)'], ['in', 'incorrere', 'to incur', 'essere'],
      ['de', 'decorrere', 'to elapse', 'essere']
    ]],
    ['salire', [['as', 'assalire', 'to assault', 'avere'], ['ri', 'risalire', 'to go back up', 'essere']]]
  ];
  EXTRA_FAMILIES3.forEach(function (fam) {
    var base = BASES[fam[0]];
    fam[1].forEach(function (m) { VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]); });
  });
  [['durre', [
    ['de', 'dedurre', 'to deduce'], ['ad', 'addurre', 'to adduce'], ['ricon', 'ricondurre', 'to lead back']
  ]]].forEach(function (fam) {
    var base = TEMPLATES[fam[0]];
    fam[1].forEach(function (m) { VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]); });
  });

  // -- more regular verbs --
  var EXTRA_REG3 = [
    /* -sistere group (pp in -istito) */
    ['esistere', 'to exist', { pp: 'esistIto', sstem: 'esIst', aux: 'essere' }],
    ['insistere', 'to insist', { pp: 'insistIto', sstem: 'insIst' }],
    ['resistere', 'to resist', { pp: 'resistIto', sstem: 'resIst' }],
    ['assistere', 'to assist', { pp: 'assistIto', sstem: 'assIst' }],
    ['persistere', 'to persist', { pp: 'persistIto', sstem: 'persIst' }],
    ['desistere', 'to desist', { pp: 'desistIto', sstem: 'desIst' }],
    ['coesistere', 'to coexist', { pp: 'coesistIto', sstem: 'coesIst', aux: 'essere' }],
    /* -cedere (regular, pp in -eduto) */
    ['precedere', 'to precede', { sstem: 'precEd' }],
    ['procedere', 'to proceed', { sstem: 'procEd', aux: 'essere' }],
    ['accedere', 'to access', { sstem: 'accEd', aux: 'essere' }],
    ['eccedere', 'to exceed', { sstem: 'eccEd' }],
    ['retrocedere', 'to retreat', { sstem: 'retrocEd', aux: 'essere', pp: 'retrocEsso', passatoRemoto: ['retrocEssi', 'retrocedEsti', 'retrocEsse', 'retrocedEmmo', 'retrocedEste', 'retrocEssero'] }],
    /* impersonal / weather */
    ['nevicare', 'to snow', { ortho: 'care', sstem: 'nEvic', aux: 'essere' }],
    ['grandinare', 'to hail', { sstem: 'grAndin', aux: 'essere' }],
    ['tuonare', 'to thunder', { sstem: 'tuOn' }],
    ['lampeggiare', 'to flash (lightning)', { ortho: 'giare', sstem: 'lampEggi' }],
    ['bisognare', 'to be necessary', { sstem: 'bisOgn', aux: 'essere' }],
    /* more -are */
    ['aggiustare', 'to fix'],
    ['allargare', 'to widen', { ortho: 'gare', sstem: 'allArg' }],
    ['annaffiare', 'to water', { ortho: 'iare', sstem: 'annAffi' }],
    ['appoggiare', 'to lean / support', { ortho: 'giare', sstem: 'appOggi' }],
    ['arredare', 'to furnish'],
    ['brillare', 'to shine'],
    ['calmare', 'to calm'],
    ['caricare', 'to load', { ortho: 'care', sstem: 'cAric' }],
    ['circondare', 'to surround', { sstem: 'circOnd' }],
    ['congelare', 'to freeze'],
    ['consegnare', 'to deliver', { sstem: 'consEgn' }],
    ['coltivare', 'to cultivate', { sstem: 'coltIv' }],
    ['danneggiare', 'to damage', { ortho: 'giare', sstem: 'dannEggi' }],
    ['depositare', 'to deposit', { sstem: 'depOsit' }],
    ['digitare', 'to type', { sstem: 'dIgit' }],
    ['esaminare', 'to examine', { sstem: 'esAmin' }],
    ['fabbricare', 'to manufacture', { ortho: 'care', sstem: 'fAbbric' }],
    ['fissare', 'to fix / stare at'],
    ['galleggiare', 'to float', { ortho: 'giare', sstem: 'gallEggi' }],
    ['generare', 'to generate', { sstem: 'gEner' }],
    ['gonfiare', 'to inflate', { ortho: 'iare', sstem: 'gOnfi' }],
    ['inquinare', 'to pollute', { sstem: 'inquIn' }],
    ['licenziare', 'to fire (from a job)', { ortho: 'iare', sstem: 'licEnzi' }],
    ['macchiare', 'to stain', { ortho: 'iare', sstem: 'mAcchi' }],
    ['mescolare', 'to mix', { sstem: 'mEscol' }],
    ['nominare', 'to appoint', { sstem: 'nOmin' }],
    ['ritardare', 'to delay'],
    ['rubare', 'to steal'],
    ['scaricare', 'to download / unload', { ortho: 'care', sstem: 'scAric' }],
    ['sfidare', 'to challenge'],
    ['sfruttare', 'to exploit'],
    ['sorvegliare', 'to watch over', { ortho: 'iare', sstem: 'sorvEgli' }],
    ['sottolineare', 'to underline', { sstem: 'sottolIne' }],
    ['sviluppare', 'to develop', { sstem: 'svilUpp' }],
    ['valutare', 'to evaluate', { sstem: 'valUt' }],
    /* more -isc */
    ['aderire', 'to adhere', { isc: true }],
    ['ammonire', 'to admonish', { isc: true }],
    ['assorbire', 'to absorb', { isc: true }],
    ['deperire', 'to waste away', { isc: true, aux: 'essere' }],
    ['istruire', 'to instruct', { isc: true }],
    ['scandire', 'to enunciate', { isc: true }],
    ['scaturire', 'to spring forth', { isc: true, aux: 'essere' }],
    ['seppellire', 'to bury', { isc: true, pp: 'sepOlto' }],
    ['smarrire', 'to lose / mislay', { isc: true }],
    ['spartire', 'to share out', { isc: true }],
    ['starnutire', 'to sneeze', { isc: true }]
  ];
  EXTRA_REG3.forEach(function (entry) { VERBS[entry[0]] = buildReg(entry); });

  // ===================================================================
  //  EXPANSION BATCH 4
  // ===================================================================

  // -- more sigmatic -ere bases --
  var SIG4 = [
    ['ardere', 'to burn', 'ard', 'Ars', 'Arso'],
    ['dipendere', 'to depend', 'dipend', 'dipEs', 'dipEso', 'essere'],
    ['sospendere', 'to suspend', 'sospend', 'sospEs', 'sospEso'],
    ['eccellere', 'to excel', 'eccell', 'eccEls', 'eccElso'],
    ['tingere', 'to dye', 'ting', 'tIns', 'tInto'],
    ['sommergere', 'to submerge', 'sommerg', 'sommErs', 'sommErso'],
    ['detergere', 'to cleanse', 'deterg', 'detErs', 'detErso'],
    ['dissolvere', 'to dissolve', 'dissolv', 'dissOls', 'dissOlto']
  ];
  SIG4.forEach(function (r) { var v = buildSig(r); BASES[r[0]] = v; VERBS[r[0]] = v; });

  // -- more families --
  var EXTRA_FAMILIES4 = [
    ['spingere', [['re', 'respingere', 'to reject'], ['so', 'sospingere', 'to push forward']]],
    ['torcere', [
      ['con', 'contorcere', 'to contort'], ['dis', 'distorcere', 'to distort'],
      ['s', 'storcere', 'to twist'], ['ri', 'ritorcere', 'to retort']
    ]],
    ['rodere', [['cor', 'corrodere', 'to corrode'], ['e', 'erodere', 'to erode']]],
    ['leggere', [['e', 'eleggere', 'to elect'], ['ri', 'rileggere', 'to reread']]],
    ['vincere', [['av', 'avvincere', 'to captivate']]],
    ['cingere', [['ac', 'accingere', 'to prepare (oneself)']]],
    ['tingere', [['at', 'attingere', 'to draw (from)'], ['ri', 'ritingere', 'to re-dye']]],
    ['tendere', [['con', 'contendere', 'to contend'], ['sot', 'sottendere', 'to underlie']]],
    ['nascere', [['ri', 'rinascere', 'to be reborn', 'essere']]],
    ['vedere', [['pre', 'prevedere', 'to foresee'], ['ri', 'rivedere', 'to see again']]],
    ['valere', [['pre', 'prevalere', 'to prevail', 'essere'], ['equi', 'equivalere', 'to be equivalent', 'essere']]],
    ['uscire', [['ri', 'riuscire', 'to succeed', 'essere']]],
    ['porre', [['ante', 'anteporre', 'to put before'], ['presup', 'presupporre', 'to presuppose']]]
  ];
  EXTRA_FAMILIES4.forEach(function (fam) {
    var base = BASES[fam[0]];
    fam[1].forEach(function (m) { VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]); });
  });

  // -- more regular verbs --
  var EXTRA_REG4 = [
    ['abbronzare', 'to tan'],
    ['accarezzare', 'to caress', { sstem: 'accarEzz' }],
    ['accelerare', 'to accelerate', { sstem: 'accEler' }],
    ['addormentare', 'to put to sleep', { sstem: 'addormEnt' }],
    ['allontanare', 'to move away', { sstem: 'allontAn' }],
    ['ammazzare', 'to kill'],
    ['annunciare', 'to announce', { ortho: 'ciare', sstem: 'annUnci' }],
    ['approvare', 'to approve'],
    ['assaggiare', 'to taste', { ortho: 'giare', sstem: 'assAggi' }],
    ['attraversare', 'to cross'],
    ['avvisare', 'to notify'],
    ['cacciare', 'to hunt / chase', { ortho: 'ciare', sstem: 'cAcci' }],
    ['capitare', 'to happen', { sstem: 'cApit', aux: 'essere' }],
    ['collocare', 'to place', { ortho: 'care', sstem: 'cOlloc' }],
    ['comandare', 'to command'],
    ['condannare', 'to condemn'],
    ['confrontare', 'to compare'],
    ['conquistare', 'to conquer'],
    ['dubitare', 'to doubt', { sstem: 'dUbit' }],
    ['educare', 'to educate', { ortho: 'care', sstem: 'Educ' }],
    ['eliminare', 'to eliminate', { sstem: 'elImin' }],
    ['esitare', 'to hesitate', { sstem: 'Esit' }],
    ['faticare', 'to toil', { ortho: 'care', sstem: 'fatIc' }],
    ['filmare', 'to film'],
    ['formare', 'to form'],
    ['fotografare', 'to photograph', { sstem: 'fotOgraf' }],
    ['frenare', 'to brake'],
    ['giudicare', 'to judge', { ortho: 'care', sstem: 'giUdic' }],
    ['governare', 'to govern'],
    ['gridare', 'to shout'],
    ['impegnare', 'to commit', { sstem: 'impEgn' }],
    ['indovinare', 'to guess', { sstem: 'indovIn' }],
    ['informare', 'to inform'],
    ['ingannare', 'to deceive'],
    ['interrogare', 'to interrogate', { ortho: 'gare', sstem: 'intErrog' }],
    ['legare', 'to tie', { ortho: 'gare', sstem: 'lEg' }],
    ['meritare', 'to deserve', { sstem: 'mErit' }],
    ['minacciare', 'to threaten', { ortho: 'ciare', sstem: 'minAcci' }],
    ['modificare', 'to modify', { ortho: 'care', sstem: 'modIfic' }],
    ['mostrare', 'to show'],
    ['navigare', 'to navigate', { ortho: 'gare', sstem: 'nAvig' }],
    ['negare', 'to deny', { ortho: 'gare', sstem: 'nEg' }],
    ['noleggiare', 'to rent', { ortho: 'giare', sstem: 'nolEggi' }],
    ['obbligare', 'to oblige', { ortho: 'gare', sstem: 'Obblig' }],
    ['pescare', 'to fish', { ortho: 'care', sstem: 'pEsc' }],
    ['piegare', 'to fold', { ortho: 'gare', sstem: 'piEg' }],
    ['posare', 'to lay down'],
    ['precisare', 'to specify'],
    ['procurare', 'to procure'],
    ['progettare', 'to plan'],
    ['protestare', 'to protest'],
    ['pubblicare', 'to publish', { ortho: 'care', sstem: 'pUbblic' }],
    ['raffreddare', 'to cool'],
    ['rallentare', 'to slow down'],
    ['recitare', 'to recite / act', { sstem: 'rEcit' }],
    ['regolare', 'to regulate', { sstem: 'rEgol' }],
    ['riparare', 'to repair'],
    ['rischiare', 'to risk', { ortho: 'iare', sstem: 'rIschi' }],
    ['risparmiare', 'to save', { ortho: 'iare', sstem: 'rispArmi' }],
    ['scaldare', 'to heat'],
    ['scambiare', 'to exchange', { ortho: 'iare', sstem: 'scAmbi' }],
    ['scivolare', 'to slip', { sstem: 'scIvol', aux: 'essere' }],
    ['seminare', 'to sow', { sstem: 'sEmin' }],
    ['separare', 'to separate'],
    ['soffiare', 'to blow', { ortho: 'iare', sstem: 'sOffi' }],
    ['sospettare', 'to suspect'],
    ['stampare', 'to print'],
    ['stancare', 'to tire', { ortho: 'care', sstem: 'stAnc' }],
    ['stimare', 'to esteem'],
    ['tentare', 'to attempt'],
    ['timbrare', 'to stamp'],
    ['toccare', 'to touch', { ortho: 'care', sstem: 'tOcc' }],
    ['tollerare', 'to tolerate', { sstem: 'tOller' }],
    ['tormentare', 'to torment'],
    ['trascinare', 'to drag', { sstem: 'trascIn' }],
    ['truccare', 'to make up', { ortho: 'care', sstem: 'trUcc' }],
    ['urtare', 'to bump'],
    ['vietare', 'to forbid'],
    /* isc */
    ['diminuire', 'to decrease', { isc: true, aux: 'essere' }],
    ['indebolire', 'to weaken', { isc: true }],
    ['ringiovanire', 'to rejuvenate', { isc: true, aux: 'essere' }],
    ['arrostire', 'to roast', { isc: true }],
    ['inghiottire', 'to swallow', { isc: true }],
    ['ribadire', 'to reaffirm', { isc: true }],
    ['sbalordire', 'to astonish', { isc: true }],
    ['sfinire', 'to exhaust', { isc: true }],
    ['rifinire', 'to finish off', { isc: true }]
  ];
  EXTRA_REG4.forEach(function (entry) { VERBS[entry[0]] = buildReg(entry); });

  // 5) a few common regulars needed to complete the frequency lists
  var EXTRA_REG5 = [
    ['bastare', 'to be enough', { aux: 'essere' }],
    ['contare', 'to count'],
    ['guidare', 'to drive'],
    ['rappresentare', 'to represent', { sstem: 'rappresEnt' }],
    ['trattare', 'to treat / deal with'],
    ['volare', 'to fly']
  ];
  EXTRA_REG5.forEach(function (entry) { VERBS[entry[0]] = buildReg(entry); });

  /* -- 6) vocabulary batch backing the synonym lists -------------------------
     Mostly regular; every sdrucciola carries an explicit `sstem` because the
     last-stem-vowel heuristic would stress the wrong syllable.               */
  var SIG5 = [
    ['sopprimere', 'to suppress', 'sopprim', 'sopprEss', 'sopprEsso']
  ];
  SIG5.forEach(function (r) { var v = buildSig(r); BASES[r[0]] = v; VERBS[r[0]] = v; });

  var EXTRA_FAMILIES5 = [
    ['scendere', [['a', 'ascendere', 'to ascend', 'essere']]],
    ['correre', [['dis', 'discorrere', 'to converse']]],
    ['mettere', [['o', 'omettere', 'to omit']]],
    ['venire', [['per', 'pervenire', 'to reach', 'essere']]],
    ['porre', [['tras', 'trasporre', 'to transpose'], ['predis', 'predisporre', 'to arrange']]]
  ];
  EXTRA_FAMILIES5.forEach(function (fam) {
    var base = BASES[fam[0]];
    fam[1].forEach(function (m) { VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]); });
  });

  var EXTRA_REG6 = [
    ['abbassare', 'to lower'],
    ['accertare', 'to ascertain'],
    ['acquistare', 'to purchase'],
    ['adoperare', 'to use', { sstem: 'adOper' }],
    ['affaticare', 'to tire out', { sstem: 'affatIc', ortho: 'care' }],
    ['affermare', 'to affirm'],
    ['afferrare', 'to grasp'],
    ['affrancare', 'to free', { ortho: 'care' }],
    ['aggravare', 'to worsen'],
    ['agguantare', 'to seize'],
    ['agitare', 'to shake', { sstem: 'Agit' }],
    ['agognare', 'to yearn for'],
    ['allacciare', 'to fasten', { sstem: 'allAcci', ortho: 'ciare' }],
    ['alloggiare', 'to lodge', { sstem: 'allOggi', ortho: 'giare' }],
    ['alterare', 'to alter', { sstem: 'Alter' }],
    ['amministrare', 'to administer'],
    ['ammontare', 'to amount to', { aux: 'essere' }],
    ['annientare', 'to annihilate'],
    ['annodare', 'to knot'],
    ['annotare', 'to note down'],
    ['annullare', 'to cancel / annul'],
    ['appurare', 'to verify'],
    ['argomentare', 'to argue'],
    ['arrampicare', 'to climb', { sstem: 'arrAmpic', ortho: 'care' }],
    ['arrestare', 'to arrest / stop'],
    ['assassinare', 'to murder'],
    ['attuare', 'to implement', { sstem: 'Attu' }],
    ['autorizzare', 'to authorize'],
    ['avviare', 'to start up', { ortho: 'iare' }],
    ['balzare', 'to leap', { aux: 'essere' }],
    ['bramare', 'to crave'],
    ['calare', 'to drop / lower'],
    ['cancellare', 'to erase / cancel'],
    ['celare', 'to conceal'],
    ['cessare', 'to cease', { aux: 'essere' }],
    ['chiacchierare', 'to chat', { sstem: 'chiAcchier' }],
    ['computare', 'to compute', { sstem: 'cOmput' }],
    ['concretizzare', 'to make concrete'],
    ['confidare', 'to confide'],
    ['consultare', 'to consult'],
    ['contemplare', 'to contemplate'],
    ['conversare', 'to converse'],
    ['convocare', 'to summon', { sstem: 'cOnvoc', ortho: 'care' }],
    ['crollare', 'to collapse', { aux: 'essere' }],
    ['danzare', 'to dance'],
    ['declinare', 'to decline'],
    ['denotare', 'to denote'],
    ['determinare', 'to determine', { sstem: 'detErmin' }],
    ['detestare', 'to detest'],
    ['devastare', 'to devastate'],
    ['dialogare', 'to hold a dialogue', { sstem: 'diAlog', ortho: 'gare' }],
    ['dileguare', 'to dispel', { sstem: 'dilEgu' }],
    ['dimorare', 'to dwell'],
    ['disprezzare', 'to despise'],
    ['dissimulare', 'to dissemble', { sstem: 'dissImul' }],
    ['divorare', 'to devour'],
    ['divulgare', 'to divulge', { ortho: 'gare' }],
    ['domandare', 'to ask'],
    ['donare', 'to donate'],
    ['economizzare', 'to economize'],
    ['edificare', 'to build', { sstem: 'edIfic', ortho: 'care' }],
    ['effettuare', 'to carry out', { sstem: 'effEttu' }],
    ['esclamare', 'to exclaim'],
    ['frantumare', 'to shatter'],
    ['gettare', 'to throw'],
    ['ideare', 'to conceive'],
    ['illustrare', 'to illustrate'],
    ['impiegare', 'to employ', { ortho: 'gare' }],
    ['implorare', 'to implore'],
    ['incrementare', 'to increase'],
    ['indagare', 'to investigate', { ortho: 'gare' }],
    ['individuare', 'to identify', { sstem: 'indivIdu' }],
    ['interpretare', 'to interpret', { sstem: 'intErpret' }],
    ['intonare', 'to intone'],
    ['inventare', 'to invent'],
    ['inviare', 'to send', { ortho: 'iare' }],
    ['ispezionare', 'to inspect'],
    ['lamentare', 'to lament'],
    ['lanciare', 'to throw / launch', { sstem: 'lAnci', ortho: 'ciare' }],
    ['levare', 'to remove'],
    ['liberare', 'to free', { sstem: 'lIber' }],
    ['medicare', 'to treat (a wound)', { sstem: 'mEdic', ortho: 'care' }],
    ['meditare', 'to meditate', { sstem: 'mEdit' }],
    ['memorizzare', 'to memorize'],
    ['mollare', 'to let go'],
    ['narrare', 'to narrate'],
    ['notare', 'to notice'],
    ['occultare', 'to hide'],
    ['operare', 'to operate', { sstem: 'Oper' }],
    ['optare', 'to opt'],
    ['originare', 'to originate', { sstem: 'orIgin' }],
    ['ostacolare', 'to hinder', { sstem: 'ostAcol' }],
    ['ottimizzare', 'to optimize'],
    ['palesare', 'to reveal'],
    ['passeggiare', 'to stroll', { sstem: 'passEggi', ortho: 'giare' }],
    ['paventare', 'to dread'],
    ['peggiorare', 'to worsen'],
    ['penare', 'to suffer'],
    ['penetrare', 'to penetrate', { sstem: 'pEnetr' }],
    ['perfezionare', 'to perfect'],
    ['perseverare', 'to persevere', { sstem: 'persEver' }],
    ['pianificare', 'to plan', { sstem: 'pianIfic', ortho: 'care' }],
    ['pilotare', 'to pilot'],
    ['precipitare', 'to plunge', { sstem: 'precIpit', aux: 'essere' }],
    ['preservare', 'to preserve'],
    ['rammentare', 'to recall'],
    ['realizzare', 'to achieve / realize'],
    ['recare', 'to bring', { ortho: 'care' }],
    ['reiterare', 'to reiterate', { sstem: 'reIter' }],
    ['replicare', 'to reply / replicate', { sstem: 'rEplic', ortho: 'care' }],
    ['restaurare', 'to restore', { sstem: 'restAur' }],
    ['revocare', 'to revoke', { sstem: 'rEvoc', ortho: 'care' }],
    ['ricercare', 'to research', { ortho: 'care' }],
    ['rientrare', 'to re-enter', { aux: 'essere' }],
    ['rievocare', 'to evoke', { sstem: 'riEvoc', ortho: 'care' }],
    ['rifiutare', 'to refuse'],
    ['risultare', 'to turn out', { aux: 'essere' }],
    ['ritornare', 'to return', { aux: 'essere' }],
    ['rivelare', 'to reveal'],
    ['saldare', 'to settle (a bill)'],
    ['salvaguardare', 'to safeguard'],
    ['sborsare', 'to shell out'],
    ['scagliare', 'to hurl', { sstem: 'scAgli', ortho: 'iare' }],
    ['scappare', 'to run away', { aux: 'essere' }],
    ['scavalcare', 'to climb over', { ortho: 'care' }],
    ['sciacquare', 'to rinse', { sstem: 'sciAcqu' }],
    ['scordare', 'to forget'],
    ['segnalare', 'to signal'],
    ['selezionare', 'to select'],
    ['sentenziare', 'to pronounce judgement', { sstem: 'sentEnzi', ortho: 'iare' }],
    ['serrare', 'to shut tight'],
    ['sfiorare', 'to graze'],
    ['sfogliare', 'to leaf through', { sstem: 'sfOgli', ortho: 'iare' }],
    ['sigillare', 'to seal'],
    ['singhiozzare', 'to sob'],
    ['sorseggiare', 'to sip', { sstem: 'sorsEggi', ortho: 'giare' }],
    ['sostare', 'to stop over'],
    ['spaccare', 'to split', { ortho: 'care' }],
    ['spalancare', 'to fling open', { ortho: 'care' }],
    ['sperimentare', 'to experiment'],
    ['spezzare', 'to break'],
    ['spossare', 'to exhaust'],
    ['sprecare', 'to waste', { ortho: 'care' }],
    ['strillare', 'to shriek'],
    ['supplicare', 'to beg', { sstem: 'sUpplic', ortho: 'care' }],
    ['svelare', 'to unveil'],
    ['trascurare', 'to neglect'],
    ['trasformare', 'to transform'],
    ['trasportare', 'to transport'],
    ['trionfare', 'to triumph'],
    ['tutelare', 'to protect'],
    ['ultimare', 'to finalize', { sstem: 'Ultim' }],
    ['urlare', 'to shout'],
    ['variare', 'to vary', { sstem: 'vAri', ortho: 'iare' }],
    ['vincolare', 'to bind', { sstem: 'vIncol' }],

    ['dibattere', 'to debate'],
    ['ribattere', 'to retort'],
    ['decedere', 'to pass away', { aux: 'essere' }],

    ['acconsentire', 'to consent'],
    ['conseguire', 'to attain', { sstem: 'consEgu' }],
    ['eseguire', 'to carry out', { sstem: 'esEgu' }],
    ['aborrire', 'to abhor', { isc: true }],
    ['acquisire', 'to acquire', { isc: true }],
    ['aggredire', 'to attack', { isc: true }],
    ['allestire', 'to set up', { isc: true }],
    ['ambire', 'to aspire to', { isc: true }],
    ['esordire', 'to make a debut', { isc: true }],
    ['ingerire', 'to ingest', { isc: true }],
    ['patire', 'to endure', { isc: true }],
    ['perire', 'to perish', { isc: true, aux: 'essere' }],
    ['reperire', 'to locate', { isc: true }],
    ['retribuire', 'to remunerate', { isc: true }],
    ['ripulire', 'to clean up', { isc: true }]
  ];
  EXTRA_REG6.forEach(function (entry) { VERBS[entry[0]] = buildReg(entry); });

  /* == 7) C2 expansion: -ere / -ire ======================================= */
  var SIG6 = [
    ['infrangere', 'to shatter / break (a rule)', 'infrang', 'infrAns', 'infrAnto']
  ];
  SIG6.forEach(function (r) { var v = buildSig(r); BASES[r[0]] = v; VERBS[r[0]] = v; });

  var EXTRA_FAMILIES6 = [
    ['cadere', [
      ['ac', 'accadere', 'to happen', 'essere'], ['ri', 'ricadere', 'to fall back', 'essere'],
      ['s', 'scadere', 'to expire', 'essere']
    ]],
    ['rompere', [['inter', 'interrompere', 'to interrupt'], ['cor', 'corrompere', 'to corrupt']]],
    ['mettere', [
      ['e', 'emettere', 'to emit'], ['im', 'immettere', 'to input'],
      ['sotto', 'sottomettere', 'to subdue'], ['compro', 'compromettere', 'to compromise']
    ]],
    ['tendere', [['dis', 'distendere', 'to stretch out']]],
    ['stringere', [['co', 'costringere', 'to force'], ['re', 'restringere', 'to narrow']]],
    ['correre', [
      ['s', 'scorrere', 'to flow / scroll', 'essere'], ['rin', 'rincorrere', 'to chase'],
      ['con', 'concorrere', 'to compete / contribute']
    ]],
    ['chiudere', [
      ['soc', 'socchiudere', 'to half-close'], ['dis', 'dischiudere', 'to disclose'],
      ['rin', 'rinchiudere', 'to shut in']
    ]],
    ['togliere', [['dis', 'distogliere', 'to divert']]],
    ['volgere', [
      ['capo', 'capovolgere', 'to turn upside down'], ['in', 'involgere', 'to wrap'],
      ['stra', 'stravolgere', 'to distort']
    ]],
    ['perdere', [['dis', 'disperdere', 'to disperse']]],
    ['rispondere', [['cor', 'corrispondere', 'to correspond']]],
    ['piangere', [['com', 'compiangere', 'to pity'], ['rim', 'rimpiangere', 'to regret']]],
    ['tenere', [
      ['as', 'astenere', 'to abstain'], ['at', 'attenere', 'to pertain', 'essere'],
      ['intrat', 'intrattenere', 'to entertain']
    ]],
    ['vedere', [['prov', 'provvedere', 'to provide']]],
    ['piovere', [['s', 'spiovere', 'to stop raining', 'essere']]],
    ['venire', [['pre', 'prevenire', 'to prevent', 'avere']]],
    ['porre', [['contrap', 'contrapporre', 'to counterpose'], ['pos', 'posporre', 'to postpone']]],
    ['dire', [['inter', 'interdire', 'to forbid']]]
  ];
  EXTRA_FAMILIES6.forEach(function (fam) {
    var base = BASES[fam[0]];
    fam[1].forEach(function (m) { VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]); });
  });

  [['cludere', [['ac', 'accludere', 'to enclose']]],
   ['durre', [['ripro', 'riprodurre', 'to reproduce']]]
  ].forEach(function (fam) {
    var base = TEMPLATES[fam[0]];
    fam[1].forEach(function (m) { VERBS[m[1]] = derive(base, m[0], m[1], m[2], m[3]); });
  });

  var EXTRA_REG7 = [
    // regular -ere built on battere (a regular verb, not an irregular base)
    ['abbattere', 'to knock down', { sstem: 'abbAtt' }],
    ['combattere', 'to fight', { sstem: 'combAtt' }],
    ['sbattere', 'to slam', { sstem: 'sbAtt' }],
    ['imbattere', 'to run into', { sstem: 'imbAtt' }],
    // regular -ire built on sentire / vestire / coprire / fuggire
    ['risentire', 'to feel the effects of'],
    ['rivestire', 'to cover / hold (a role)'],
    ['ricoprire', 'to cover over', { pp: 'ricopErto', sstem: 'ricOpr' }],
    ['sfuggire', 'to escape', { aux: 'essere' }],
    // regular -ere
    ['annettere', 'to annex', { pp: 'annEsso' }],
    ['connettere', 'to connect', { pp: 'connEsso' }],
    ['riflettere', 'to reflect'],   // to think: riflettei, riflettuto; the riflesso of light is another use
    ['godere', 'to enjoy', { futuroStem: 'godr' }],
    ['competere', 'to compete', { pp: false }],
    ['consistere', 'to consist', { pp: 'consistIto', aux: 'essere' }],
    ['pendere', 'to hang'],
    ['splendere', 'to shine', { pp: false }],
    ['concernere', 'to concern', { pp: false }],
    ['divergere', 'to diverge', { pp: false }],
    ['esigere', 'to demand', { pp: 'esAtto' }],
    ['presiedere', 'to preside', { sstem: 'presiEd' }],
    ['risiedere', 'to reside', { sstem: 'risiEd' }],
    // regular -ire
    ['invertire', 'to invert'],
    ['perseguire', 'to pursue', { sstem: 'persEgu' }],
    // -ire (isc)
    ['addolcire', 'to sweeten', { isc: true }],
    ['ammorbidire', 'to soften', { isc: true }],
    ['asserire', 'to assert', { isc: true }],
    ['bandire', 'to ban / announce', { isc: true }],
    ['concepire', 'to conceive', { isc: true }],
    ['costituire', 'to constitute', { isc: true }],
    ['diluire', 'to dilute', { isc: true }],
    ['esaudire', 'to grant (a wish)', { isc: true }],
    ['esperire', 'to attempt', { isc: true }],
    ['fluire', 'to flow', { isc: true, aux: 'essere' }],
    ['fruire', 'to benefit from', { isc: true }],
    ['impaurire', 'to frighten', { isc: true }],
    ['inferire', 'to infer', { isc: true }],
    ['interferire', 'to interfere', { isc: true }],
    ['intimidire', 'to intimidate', { isc: true }],
    ['inumidire', 'to dampen', { isc: true }],
    ['istituire', 'to establish', { isc: true }],
    ['largire', 'to bestow', { isc: true }],
    ['lenire', 'to soothe', { isc: true }],
    ['perquisire', 'to search (a person)', { isc: true }],
    ['progredire', 'to progress', { isc: true }],
    ['recensire', 'to review', { isc: true }],
    ['ricostruire', 'to rebuild', { isc: true }],
    ['ristabilire', 'to re-establish', { isc: true }],
    ['smaltire', 'to dispose of', { isc: true }],
    ['stordire', 'to stun', { isc: true }],
    ['usufruire', 'to make use of', { isc: true }]
  ];
  EXTRA_REG7.forEach(function (entry) { VERBS[entry[0]] = buildReg(entry); });

  /* == 8) C2 expansion: -are ============================================== */
  var EXTRA_REG8 = [
    ['abbinare', 'to match'], ['abbondare', 'to abound'], ['abusare', 'to abuse'],
    ['accantonare', 'to set aside'], ['accennare', 'to hint at'],
    ['accomodare', 'to arrange / mend', { sstem: 'accOmod' }],
    ['accontentare', 'to satisfy'],
    ['accoppiare', 'to pair', { sstem: 'accOppi', ortho: 'iare' }],
    ['accorciare', 'to shorten', { sstem: 'accOrci', ortho: 'ciare' }],
    ['accostare', 'to draw near'], ['accumulare', 'to accumulate', { sstem: 'accUmul' }],
    ['accusare', 'to accuse'], ['adattare', 'to adapt'],
    ['addebitare', 'to charge (an account)', { sstem: 'addEbit' }],
    ['addestrare', 'to train'], ['adeguare', 'to adjust', { sstem: 'adEgu' }],
    ['adottare', 'to adopt'],
    ['affacciare', 'to look out onto', { sstem: 'affAcci', ortho: 'ciare' }],
    ['affiancare', 'to flank', { ortho: 'care' }], ['affidare', 'to entrust'],
    ['affondare', 'to sink'], ['aggiornare', 'to update'], ['aggirare', 'to circumvent'],
    ['aggiudicare', 'to award', { sstem: 'aggiUdic', ortho: 'care' }],
    ['alimentare', 'to feed'], ['allegare', 'to attach', { ortho: 'gare' }],
    ['allevare', 'to raise (animals)'], ['allungare', 'to lengthen', { ortho: 'gare' }],
    ['analizzare', 'to analyse'], ['ancorare', 'to anchor', { sstem: 'Ancor' }],
    ['animare', 'to animate', { sstem: 'Anim' }],
    ['annegare', 'to drown', { ortho: 'gare' }],
    ['annoiare', 'to bore', { sstem: 'annOi', ortho: 'iare' }],
    ['anticipare', 'to anticipate', { sstem: 'antIcip' }],
    ['appassionare', 'to excite / thrill'],
    ['applicare', 'to apply', { sstem: 'Applic', ortho: 'care' }],
    ['approfittare', 'to take advantage'],
    ['archiviare', 'to archive', { sstem: 'archIvi', ortho: 'iare' }],
    ['arrotondare', 'to round off'],
    ['articolare', 'to articulate', { sstem: 'artIcol' }],
    ['aspirare', 'to aspire / inhale'], ['assecondare', 'to go along with'],
    ['assegnare', 'to assign'], ['assicurare', 'to insure / assure'],
    ['assimilare', 'to assimilate', { sstem: 'assImil' }],
    ['associare', 'to associate', { sstem: 'assOci', ortho: 'ciare' }],
    ['assomigliare', 'to resemble', { sstem: 'assomIgli', ortho: 'iare' }],
    ['attenuare', 'to lessen', { sstem: 'attEnu' }],
    ['atterrare', 'to land'], ['attestare', 'to attest'], ['attirare', 'to attract'],
    ['attivare', 'to activate'], ['avanzare', 'to advance'], ['avvelenare', 'to poison'],
    ['azzardare', 'to venture'], ['badare', 'to look after'], ['balbettare', 'to stammer'],
    ['barare', 'to cheat'], ['basare', 'to base'],
    ['beneficiare', 'to benefit', { sstem: 'benefIci', ortho: 'ciare' }],
    ['bocciare', 'to fail / reject', { sstem: 'bOcci', ortho: 'ciare' }],
    ['bombardare', 'to bombard'],
    ['bruciare', 'to burn', { sstem: 'brUci', ortho: 'ciare' }],
    ['brontolare', 'to grumble', { sstem: 'brOntol' }],
    ['calpestare', 'to trample'], ['candidare', 'to nominate', { sstem: 'cAndid' }],
    ['caratterizzare', 'to characterize'], ['catturare', 'to capture'],
    ['causare', 'to cause', { sstem: 'cAus' }],
    ['cavalcare', 'to ride', { ortho: 'care' }], ['censurare', 'to censor'],
    ['centrare', 'to hit the centre'],
    ['certificare', 'to certify', { sstem: 'certIfic', ortho: 'care' }],
    ['chinare', 'to bow (the head)'],
    ['circolare', 'to circulate', { sstem: 'cIrcol' }], ['citare', 'to quote'],
    ['classificare', 'to classify', { sstem: 'classIfic', ortho: 'care' }],
    ['cliccare', 'to click', { ortho: 'care' }], ['collezionare', 'to collect'],
    ['colmare', 'to fill up'], ['colorare', 'to colour'], ['combinare', 'to combine'],
    ['commentare', 'to comment'],
    ['commerciare', 'to trade', { sstem: 'commErci', ortho: 'ciare' }],
    ['comparare', 'to compare'], ['compensare', 'to compensate'],
    ['compilare', 'to fill in'],
    ['complicare', 'to complicate', { sstem: 'cOmplic', ortho: 'care' }],
    ['comportare', 'to entail'], ['concentrare', 'to concentrate'],
    ['conciliare', 'to reconcile', { sstem: 'concIli', ortho: 'iare' }],
    ['concordare', 'to agree on'], ['condizionare', 'to condition'],
    ['confessare', 'to confess'], ['configurare', 'to configure'],
    ['confortare', 'to comfort'],
    ['coniugare', 'to conjugate', { sstem: 'cOniug', ortho: 'gare' }],
    ['consolare', 'to console'], ['constatare', 'to ascertain'],
    ['contagiare', 'to infect', { sstem: 'contAgi', ortho: 'giare' }],
    ['contaminare', 'to contaminate', { sstem: 'contAmin' }],
    ['contattare', 'to contact'], ['contestare', 'to dispute'],
    ['convalidare', 'to validate', { sstem: 'convAlid' }],
    ['cooperare', 'to cooperate', { sstem: 'coOper' }],
    ['coordinare', 'to coordinate', { sstem: 'coOrdin' }],
    ['curiosare', 'to browse / snoop'], ['datare', 'to date'],
    ['decollare', 'to take off'], ['deformare', 'to deform'],
    ['degenerare', 'to degenerate', { sstem: 'degEner' }],
    ['delegare', 'to delegate', { sstem: 'dEleg', ortho: 'gare' }],
    ['deliberare', 'to deliberate', { sstem: 'delIber' }],
    ['delineare', 'to outline', { sstem: 'delIne' }],
    ['denunciare', 'to report / denounce', { sstem: 'denUnci', ortho: 'ciare' }],
    ['derivare', 'to derive', { aux: 'essere' }], ['designare', 'to designate'],
    ['destinare', 'to destine'], ['dettare', 'to dictate'],
    ['deviare', 'to divert', { ortho: 'iare' }], ['dilatare', 'to dilate'],
    ['disciplinare', 'to discipline'], ['disinfettare', 'to disinfect'],
    ['disputare', 'to dispute', { sstem: 'dIsput' }], ['distaccare', 'to detach', { ortho: 'care' }],
    ['disturbare', 'to disturb'],
    ['diversificare', 'to diversify', { sstem: 'diversIfic', ortho: 'care' }],
    ['divorziare', 'to divorce', { sstem: 'divOrzi', ortho: 'iare' }],
    ['documentare', 'to document'], ['dominare', 'to dominate', { sstem: 'dOmin' }],
    ['dosare', 'to measure out'], ['dotare', 'to equip'], ['durare', 'to last', { aux: 'essere' }],
    ['eccitare', 'to excite', { sstem: 'Eccit' }], ['elaborare', 'to process', { sstem: 'elAbor' }],
    ['elencare', 'to list', { ortho: 'care' }], ['elevare', 'to raise'],
    ['emanare', 'to issue'], ['emigrare', 'to emigrate', { aux: 'essere' }],
    ['emozionare', 'to move (emotionally)'], ['enfatizzare', 'to emphasize'],
    ['entusiasmare', 'to fill with enthusiasm'],
    ['ereditare', 'to inherit', { sstem: 'erEdit' }], ['esaltare', 'to exalt'],
    ['esasperare', 'to exasperate', { sstem: 'esAsper' }],
    ['esercitare', 'to exercise', { sstem: 'esErcit' }],
    ['evacuare', 'to evacuate', { sstem: 'evAcu' }],
    ['evidenziare', 'to highlight', { sstem: 'evidEnzi', ortho: 'iare' }],
    ['evocare', 'to evoke', { sstem: 'Evoc', ortho: 'care' }],
    ['facilitare', 'to facilitate', { sstem: 'facIlit' }],
    ['falsificare', 'to falsify', { sstem: 'falsIfic', ortho: 'care' }],
    ['fasciare', 'to bandage', { sstem: 'fAsci', ortho: 'sciare' }],
    ['fatturare', 'to invoice'], ['figurare', 'to figure'], ['filtrare', 'to filter'],
    ['finanziare', 'to finance', { sstem: 'finAnzi', ortho: 'iare' }],
    ['fischiare', 'to whistle', { sstem: 'fIschi', ortho: 'iare' }],
    ['fondare', 'to found'], ['forare', 'to pierce'],
    ['formulare', 'to formulate', { sstem: 'fOrmul' }], ['forzare', 'to force'],
    ['frugare', 'to rummage', { ortho: 'gare' }],
    ['gareggiare', 'to compete', { sstem: 'garEggi', ortho: 'giare' }],
    ['gelare', 'to freeze'], ['generalizzare', 'to generalize'],
    ['giurare', 'to swear'],
    ['giustificare', 'to justify', { sstem: 'giustIfic', ortho: 'care' }],
    ['graffiare', 'to scratch', { sstem: 'grAffi', ortho: 'iare' }],
    ['grattare', 'to scrape'], ['guastare', 'to spoil'], ['gustare', 'to savour'],
    ['identificare', 'to identify', { sstem: 'identIfic', ortho: 'care' }],
    ['imbarazzare', 'to embarrass'], ['imbarcare', 'to embark', { ortho: 'care' }],
    ['imbiancare', 'to whitewash', { ortho: 'care' }],
    ['imboccare', 'to enter (a road)', { ortho: 'care' }],
    ['imbrogliare', 'to cheat', { sstem: 'imbrOgli', ortho: 'iare' }],
    ['imitare', 'to imitate', { sstem: 'Imit' }],
    ['immigrare', 'to immigrate', { aux: 'essere' }], ['impastare', 'to knead'],
    ['implicare', 'to imply', { sstem: 'Implic', ortho: 'care' }],
    ['importare', 'to import / matter'], ['impostare', 'to set up'],
    ['improvvisare', 'to improvise'],
    ['inaugurare', 'to inaugurate', { sstem: 'inAugur' }],
    ['incantare', 'to enchant'],
    ['incaricare', 'to put in charge', { sstem: 'incAric', ortho: 'care' }],
    ['incassare', 'to cash in'],
    ['incendiare', 'to set fire to', { sstem: 'incEndi', ortho: 'iare' }],
    ['incitare', 'to incite'], ['inclinare', 'to tilt'], ['incollare', 'to glue'],
    ['incoraggiare', 'to encourage', { sstem: 'incorAggi', ortho: 'giare' }],
    ['incrociare', 'to cross', { sstem: 'incrOci', ortho: 'ciare' }],
    ['indirizzare', 'to address'], ['infettare', 'to infect'],
    ['infiammare', 'to inflame'], ['infilare', 'to slip on / thread'],
    ['influenzare', 'to influence'], ['ingrassare', 'to put on weight / fatten', { aux: 'essere' }],
    ['iniettare', 'to inject'], ['innamorare', 'to make fall in love'],
    ['innalzare', 'to raise up'], ['inondare', 'to flood'],
    ['inquadrare', 'to frame'], ['installare', 'to install'],
    ['insultare', 'to insult'], ['integrare', 'to integrate', { sstem: 'Integr' }],
    ['intensificare', 'to intensify', { sstem: 'intensIfic', ortho: 'care' }],
    ['intercettare', 'to intercept'], ['interpellare', 'to consult / question'],
    ['intervistare', 'to interview'],
    ['intitolare', 'to entitle', { sstem: 'intItol' }],
    ['investigare', 'to investigate', { sstem: 'invEstig', ortho: 'gare' }],
    ['invidiare', 'to envy', { sstem: 'invIdi', ortho: 'iare' }],
    ['invocare', 'to invoke', { ortho: 'care' }],
    ['isolare', 'to isolate', { sstem: 'Isol' }], ['ispirare', 'to inspire'],
    ['lacerare', 'to tear', { sstem: 'lAcer' }],
    ['legittimare', 'to legitimize', { sstem: 'legIttim' }],
    ['limitare', 'to limit', { sstem: 'lImit' }], ['liquidare', 'to liquidate', { sstem: 'lIquid' }],
    ['lodare', 'to praise'], ['lottare', 'to struggle'],
    ['lucidare', 'to polish', { sstem: 'lUcid' }],
    ['maltrattare', 'to mistreat'],
    ['maneggiare', 'to handle', { sstem: 'manEggi', ortho: 'giare' }],
    ['manifestare', 'to demonstrate / show'],
    ['manipolare', 'to manipulate', { sstem: 'manIpol' }],
    ['marcare', 'to mark', { ortho: 'care' }],
    ['mascherare', 'to mask', { sstem: 'mAscher' }],
    ['masticare', 'to chew', { sstem: 'mAstic', ortho: 'care' }],
    ['maturare', 'to ripen / mature'],
    ['meravigliare', 'to amaze', { sstem: 'meravIgli', ortho: 'iare' }],
    ['mirare', 'to aim'], ['moderare', 'to moderate', { sstem: 'mOder' }],
    ['moltiplicare', 'to multiply', { sstem: 'moltIplic', ortho: 'care' }],
    ['montare', 'to assemble'], ['mormorare', 'to murmur', { sstem: 'mOrmor' }],
    ['motivare', 'to motivate'], ['mutare', 'to change'],
    ['negoziare', 'to negotiate', { sstem: 'negOzi', ortho: 'iare' }],
    ['notificare', 'to notify', { sstem: 'notIfic', ortho: 'care' }],
    ['numerare', 'to number', { sstem: 'nUmer' }], ['onorare', 'to honour'],
    ['orientare', 'to orient'], ['ornare', 'to adorn'], ['osare', 'to dare'],
    ['oscillare', 'to oscillate'], ['oscurare', 'to obscure'],
    ['paragonare', 'to compare'], ['paralizzare', 'to paralyse'],
    ['parcheggiare', 'to park', { sstem: 'parchEggi', ortho: 'giare' }],
    ['pareggiare', 'to draw / level', { sstem: 'parEggi', ortho: 'giare' }],
    ['partecipare', 'to take part', { sstem: 'partEcip' }],
    ['pattinare', 'to skate', { sstem: 'pAttin' }], ['pelare', 'to peel'],
    ['penalizzare', 'to penalize'], ['perdonare', 'to forgive'],
    ['pernottare', 'to stay overnight'], ['personalizzare', 'to customize'],
    ['piantare', 'to plant'],
    ['picchiare', 'to hit', { sstem: 'pIcchi', ortho: 'iare' }],
    ['pizzicare', 'to pinch', { sstem: 'pIzzic', ortho: 'care' }],
    ['poggiare', 'to rest on', { sstem: 'pOggi', ortho: 'giare' }],
    ['popolare', 'to populate', { sstem: 'pOpol' }],
    ['posticipare', 'to postpone', { sstem: 'postIcip' }],
    ['potenziare', 'to strengthen', { sstem: 'potEnzi', ortho: 'iare' }],
    ['predicare', 'to preach', { sstem: 'prEdic', ortho: 'care' }],
    ['prelevare', 'to withdraw'],
    ['premiare', 'to award', { sstem: 'prEmi', ortho: 'iare' }],
    ['preoccupare', 'to worry', { sstem: 'preOccup' }], ['prestare', 'to lend'],
    ['privare', 'to deprive'], ['proclamare', 'to proclaim'],
    ['profumare', 'to perfume'], ['programmare', 'to plan / program'],
    ['proiettare', 'to project'], ['prolungare', 'to prolong', { ortho: 'gare' }],
    ['propagare', 'to propagate', { ortho: 'gare' }],
    ['provocare', 'to provoke', { ortho: 'care', sstem: 'prOvoc' }], ['puntare', 'to point / bet'],
    ['purificare', 'to purify', { sstem: 'purIfic', ortho: 'care' }],
    ['qualificare', 'to qualify', { sstem: 'qualIfic', ortho: 'care' }],
    ['quantificare', 'to quantify', { sstem: 'quantIfic', ortho: 'care' }],
    ['radunare', 'to gather'],
    ['raddoppiare', 'to double', { sstem: 'raddOppi', ortho: 'iare' }],
    ['raffigurare', 'to depict'], ['rafforzare', 'to reinforce'],
    ['ragionare', 'to reason'], ['rallegrare', 'to cheer up'],
    ['rapinare', 'to rob'], ['rasare', 'to shave'], ['rassegnare', 'to hand in'],
    ['rassicurare', 'to reassure'], ['reclamare', 'to claim'],
    ['recuperare', 'to recover', { sstem: 'recUper' }], ['registrare', 'to record'],
    ['regnare', 'to reign'], ['reputare', 'to deem', { sstem: 'rEput' }],
    ['rialzare', 'to raise again'], ['ribaltare', 'to overturn'],
    ['ribellare', 'to rebel'], ['ricamare', 'to embroider'],
    ['ricambiare', 'to reciprocate', { sstem: 'ricAmbi', ortho: 'iare' }],
    ['ricaricare', 'to recharge', { sstem: 'ricAric', ortho: 'care' }],
    ['ricavare', 'to obtain'], ['richiamare', 'to call back'],
    ['ricompensare', 'to reward'], ['ridimensionare', 'to scale down'],
    ['riformare', 'to reform'],
    ['rifugiare', 'to take refuge', { sstem: 'rifUgi', ortho: 'giare' }],
    ['rigenerare', 'to regenerate', { sstem: 'rigEner' }],
    ['riguardare', 'to concern'],
    ['rilanciare', 'to relaunch', { sstem: 'rilAnci', ortho: 'ciare' }],
    ['rilasciare', 'to release', { sstem: 'rilAsci', ortho: 'sciare' }],
    ['rilassare', 'to relax'], ['rilevare', 'to detect'],
    ['rimandare', 'to postpone'], ['rimborsare', 'to reimburse'],
    ['rimediare', 'to remedy', { sstem: 'rimEdi', ortho: 'iare' }],
    ['rimproverare', 'to scold', { sstem: 'rimprOver' }],
    ['rinforzare', 'to strengthen'],
    ['rinfrescare', 'to refresh', { ortho: 'care' }], ['rinnovare', 'to renew'],
    ['rinunciare', 'to give up', { sstem: 'rinUnci', ortho: 'ciare' }],
    ['rinviare', 'to postpone', { ortho: 'iare' }],
    ['riordinare', 'to tidy up', { sstem: 'riOrdin' }],
    ['ripiegare', 'to fold / fall back', { ortho: 'gare' }],
    ['riportare', 'to bring back'], ['riscaldare', 'to heat'],
    ['riservare', 'to reserve'], ['ristrutturare', 'to renovate'],
    ['ritagliare', 'to cut out', { sstem: 'ritAgli', ortho: 'iare' }],
    ['ritirare', 'to withdraw'],
    ['rivendicare', 'to claim', { sstem: 'rivEndic', ortho: 'care' }],
    ['rivoluzionare', 'to revolutionize'],
    ['rovesciare', 'to overturn / spill', { sstem: 'rovEsci', ortho: 'sciare' }],
    ['russare', 'to snore'],
    ['sacrificare', 'to sacrifice', { sstem: 'sacrIfic', ortho: 'care' }],
    ['salare', 'to salt'], ['sanguinare', 'to bleed', { sstem: 'sAnguin' }],
    ['sbarcare', 'to disembark', { ortho: 'care' }],
    ['sbloccare', 'to unblock', { ortho: 'care' }],
    ['sbrigare', 'to deal with quickly', { ortho: 'gare' }],
    ['sbucciare', 'to peel', { sstem: 'sbUcci', ortho: 'ciare' }],
    ['scacciare', 'to drive away', { sstem: 'scAcci', ortho: 'ciare' }],
    ['scandalizzare', 'to scandalize'], ['scartare', 'to discard'],
    ['scatenare', 'to unleash'], ['scattare', 'to go off / take (a photo)'],
    ['scavare', 'to dig'],
    ['schiacciare', 'to crush', { sstem: 'schiAcci', ortho: 'ciare' }],
    ['schierare', 'to line up'],
    ['scioperare', 'to go on strike', { sstem: 'sciOper' }],
    ['sconsigliare', 'to advise against', { sstem: 'sconsIgli', ortho: 'iare' }],
    ['scontare', 'to discount / serve (a sentence)'], ['scontrare', 'to clash'],
    ['scoraggiare', 'to discourage', { sstem: 'scorAggi', ortho: 'giare' }],
    ['sdraiare', 'to lay down', { sstem: 'sdrAi', ortho: 'iare' }],
    ['seccare', 'to dry / annoy', { ortho: 'care' }], ['segnare', 'to mark / score'],
    ['sfamare', 'to feed'], ['sfogare', 'to vent', { ortho: 'gare' }],
    ['sfondare', 'to break through'], ['sgridare', 'to scold'],
    ['simulare', 'to simulate', { sstem: 'sImul' }], ['smontare', 'to dismantle'],
    ['soffocare', 'to suffocate', { ortho: 'care', sstem: 'sOffoc' }], ['soggiornare', 'to stay'],
    ['sollecitare', 'to urge', { sstem: 'sollEcit' }], ['sollevare', 'to lift'],
    ['somigliare', 'to resemble', { sstem: 'somIgli', ortho: 'iare' }],
    ['sommare', 'to add up'], ['sopportare', 'to bear'], ['sospirare', 'to sigh'],
    ['sparare', 'to shoot'], ['spazzare', 'to sweep'],
    ['specchiare', 'to mirror', { sstem: 'spEcchi', ortho: 'iare' }],
    ['specializzare', 'to specialize'],
    ['specificare', 'to specify', { sstem: 'specIfic', ortho: 'care' }],
    ['spettare', 'to be up to (someone)', { aux: 'essere' }], ['spiare', 'to spy on', { ortho: 'iare' }],
    ['spogliare', 'to undress', { sstem: 'spOgli', ortho: 'iare' }],
    ['sporcare', 'to dirty', { ortho: 'care' }], ['spronare', 'to spur on'],
    ['spruzzare', 'to spray'], ['spuntare', 'to sprout / tick off'],
    ['sputare', 'to spit'], ['staccare', 'to detach', { ortho: 'care' }],
    ['stimolare', 'to stimulate', { sstem: 'stImol' }], ['stirare', 'to iron'],
    ['strappare', 'to tear off'],
    ['strisciare', 'to crawl / swipe', { sstem: 'strIsci', ortho: 'sciare' }],
    ['strutturare', 'to structure'], ['sudare', 'to sweat'],
    ['suscitare', 'to arouse', { sstem: 'sUscit' }], ['svalutare', 'to devalue'],
    ['svuotare', 'to empty'], ['tardare', 'to be late'], ['tassare', 'to tax'],
    ['testimoniare', 'to testify', { sstem: 'testimOni', ortho: 'iare' }],
    ['torturare', 'to torture'],
    ['tracciare', 'to trace', { sstem: 'trAcci', ortho: 'ciare' }],
    ['trainare', 'to tow', { sstem: 'trAin' }], ['tramandare', 'to hand down'],
    ['tramontare', 'to set (of the sun)', { aux: 'essere' }],
    ['tranquillizzare', 'to reassure'],
    ['traslocare', 'to move house', { ortho: 'care' }],
    ['troncare', 'to cut off', { ortho: 'care' }], ['tuffare', 'to dive'],
    ['turbare', 'to disturb'],
    ['uguagliare', 'to equal', { sstem: 'uguAgli', ortho: 'iare' }],
    ['umiliare', 'to humiliate', { sstem: 'umIli', ortho: 'iare' }],
    ['unificare', 'to unify', { sstem: 'unIfic', ortho: 'care' }],
    ['vagare', 'to wander', { ortho: 'gare' }], ['valorizzare', 'to enhance'],
    ['vantare', 'to boast'], ['vegliare', 'to keep vigil', { sstem: 'vEgli', ortho: 'iare' }],
    ['vendicare', 'to avenge', { sstem: 'vEndic', ortho: 'care' }],
    ['venerare', 'to revere', { sstem: 'vEner' }], ['vergognare', 'to be ashamed'],
    ['vibrare', 'to vibrate'], ['vigilare', 'to supervise', { sstem: 'vIgil' }],
    ['violare', 'to violate', { sstem: 'vIol' }], ['voltare', 'to turn'],
    ['vuotare', 'to empty'], ['zoppicare', 'to limp', { sstem: 'zOppic', ortho: 'care' }]
  ];
  EXTRA_REG8.forEach(function (entry) { VERBS[entry[0]] = buildReg(entry); });

  /* == what a prefix changes ============================================== */
  // the imperative of dire is short, that of its compounds isn't: di', but predici
  ['predire', 'contraddire', 'disdire', 'benedire', 'maledire', 'interdire'].forEach(function (k) {
    VERBS[k].imperativo = [k.slice(0, -4) + 'dIci'].concat(VERBS[k].imperativo.slice(1));
  });
  // fa needs no accent, rifà does: the last vowel of a longer word is stressed
  ['rifare', 'disfare', 'soddisfare'].forEach(function (k) {
    var p = VERBS[k].presente.slice(); p[2] = k.slice(0, -4) + 'fà'; VERBS[k].presente = p;
  });
  VERBS.restringere.pp = 'ristrEtto';
  VERBS.prevedere.futuroStem = 'preveder';
  VERBS.provvedere.futuroStem = 'provveder';
  VERBS.provvedere.pp = 'provvedUto';
  // a second participle, right too: ho riflettuto (thought), ha riflesso (of light); provveduto or provvisto
  VERBS.riflettere.ppAlso = 'riflEsso';
  VERBS.provvedere.ppAlso = 'provvIsto';

  // sorted infinitive list for autocomplete
  var VERB_LIST = Object.keys(VERBS).map(function (k) {
    return { inf: VERBS[k].inf, tr: VERBS[k].tr };
  }).sort(function (a, b) { return a.inf < b.inf ? -1 : 1; });

  // Frequency-ranked infinitives (rough descending frequency) for practice
  // without a prior lookup. Every entry exists in VERBS.
  var COMMON_RANKED = [
    'essere', 'avere', 'fare', 'dire', 'potere', 'volere', 'sapere', 'dare', 'stare', 'dovere',
    'vedere', 'andare', 'venire', 'parlare', 'trovare', 'sentire', 'lasciare', 'prendere', 'guardare', 'credere',
    'pensare', 'passare', 'portare', 'mettere', 'rimanere', 'tenere', 'capire', 'sembrare', 'aspettare', 'chiedere',
    'vivere', 'cercare', 'entrare', 'ricordare', 'chiamare', 'parere', 'tornare', 'conoscere', 'arrivare', 'diventare',
    'morire', 'aprire', 'scrivere', 'perdere', 'uscire', 'riuscire', 'mantenere', 'cominciare', 'correre', 'chiudere',
    'decidere', 'comprare', 'mangiare', 'leggere', 'presentare', 'considerare', 'permettere', 'continuare', 'muovere', 'seguire',
    'bastare', 'vincere', 'offrire', 'provare', 'usare', 'nascere', 'servire', 'giocare', 'dormire', 'pagare',
    'ricevere', 'spiegare', 'comprendere', 'ascoltare', 'girare', 'salire', 'scendere', 'dividere', 'rispondere', 'mostrare',
    'raggiungere', 'togliere', 'cadere', 'contare', 'esistere', 'studiare', 'insegnare', 'imparare', 'lavorare', 'amare',
    'aiutare', 'ripetere', 'incontrare', 'guidare', 'cambiare', 'aggiungere', 'evitare', 'cantare', 'ballare', 'viaggiare',
    'cucinare', 'ottenere', 'produrre', 'rappresentare', 'indicare', 'riconoscere', 'raccontare', 'discutere', 'esprimere', 'ridurre',
    'costruire', 'crescere', 'spendere', 'sperare', 'dimenticare', 'telefonare', 'comunicare', 'controllare', 'preparare', 'spingere',
    'aumentare', 'trattare', 'bere', 'scegliere', 'piacere', 'reggere', 'rompere', 'nascondere', 'accendere', 'spegnere',
    'vestire', 'pulire', 'finire', 'preferire', 'costare', 'partire', 'accettare', 'rispettare', 'dubitare', 'meritare',
    'significare', 'occupare', 'dedicare', 'sviluppare', 'concludere', 'condurre', 'tradurre', 'distruggere', 'convincere', 'descrivere',
    'dipendere', 'riflettere', 'sostenere', 'sorridere', 'piangere', 'ridere', 'baciare', 'abbracciare', 'sognare', 'nuotare',
    'saltare'
  ].filter(function (inf) { return !!VERBS[inf]; });

  global.VerbData = { VERBS: VERBS, VERB_LIST: VERB_LIST, COMMON_RANKED: COMMON_RANKED };
})(typeof window !== 'undefined' ? window : this);
