/* ELNagar 90 - app */
(function () {
  'use strict';

  var L = window.EL.LEAGUES, LBID = window.EL.LEAGUE_BY_ID, TAR = window.EL.TEAM_AR;
  var BY_SLUG = {};
  L.forEach(function (l) { BY_SLUG[l.slug] = l; });

  var AR = {
    matches: 'المباريات', news: 'الأخبار', comp: 'المسابقة', table: 'الترتيب', more: 'المزيد',
    all: 'كل المباريات', live: 'جارية الآن', done: 'انتهت', soon: 'لم تبدأ',
    today: 'مباريات اليوم', sub: 'نتائج ومواعيد المباريات بتوقيت القاهرة',
    noMatches: 'لا توجد مباريات في هذا اليوم', loadErr: 'تعذر تحميل البيانات', retry: 'إعادة',
    details: 'التفاصيل', lineup: 'التشكيلة المتوقعة', scorers: 'الهدافون',
    matchInfo: 'معلومات اللقاء', compName: 'البطولة', round: 'الجولة', stadium: 'ملعب المباراة',
    channel: 'القناة الناقلة', matchTime: 'وقت المباراة', matchDate: 'تاريخ المباراة',
    attendance: 'الحضور', last5: 'آخر 5 لقاءات لكل فريق', form: 'الحالة',
    team: 'الفريق', played: 'لعب', win: 'ف', draw: 'ت', loss: 'خ', goals: 'أهداف', diff: 'الفرق', pts: 'نقاط',
    pos: 'ت', player: 'اللاعب', goalShort: 'هدف', assists: 'صناعة',
    noData: 'البيانات غير متاحة لهذه المباراة', noLineup: 'التشكيلة لم تُعلن بعد',
    filter: 'تصفية', status: 'الحالة', leagues: 'البطولات', apply: 'تطبيق', clear: 'مسح',
    lang: 'اللغة', theme: 'المظهر', dark: 'ليلي', light: 'نهاري', install: 'تثبيت التطبيق',
    installSub: 'أضف الموقع كتطبيق على شاشتك', installHint: 'من قائمة المتصفح اختر "إضافة إلى الشاشة الرئيسية"',
    share: 'مشاركة الموقع', shareSub: 'ابعت لينك الموقع لأصحابك', about: 'عن الموقع',
    aboutTxt: 'النجار 90 - نتائج ومواعيد المباريات لحظة بلحظة، بالعربي والإنجليزي. البيانات من ESPN.',
    madeBy: 'Made by Youssef Elnagar', back: 'رجوع', allLeagues: 'كل البطولات',
    zoneUcl: 'أبطال أوروبا', zoneUel: 'الدوري الأوروبي', zoneRel: 'هبوط',
    kickoff: 'انطلاق المباراة', searchPh: 'ابحث عن فريق أو بطولة', search: 'بحث', noResults: 'لا نتائج',
    count: 'مباراة', liveNow: 'مباشر', updated: 'تحديث', error: 'خطأ', nextMatch: 'المباراة القادمة',
    standingsFor: 'ترتيب', topScorers: 'هدافو', latestNews: 'آخر الأخبار', moreNews: 'المزيد من الأخبار',
    pos1: 'حارس', posD: 'دفاع', posM: 'وسط', posF: 'هجوم', captain: 'القائد', num: 'الرقم', contests: 'المسابقات', contestsSub: 'توقّع نتائج المباريات واجمع نقاط'
  };
  var EN = {
    matches: 'Matches', news: 'News', comp: 'Competitions', table: 'Standings', more: 'More',
    all: 'All matches', live: 'Live now', done: 'Finished', soon: 'Not started',
    today: "Today's matches", sub: 'Fixtures and results, Cairo time',
    noMatches: 'No matches on this day', loadErr: 'Could not load data', retry: 'Retry',
    details: 'Details', lineup: 'Expected line-up', scorers: 'Top scorers',
    matchInfo: 'Match info', compName: 'Competition', round: 'Round', stadium: 'Stadium',
    channel: 'Broadcast', matchTime: 'Kick-off', matchDate: 'Date',
    attendance: 'Attendance', last5: 'Last 5 matches per team', form: 'Form',
    team: 'Team', played: 'P', win: 'W', draw: 'D', loss: 'L', goals: 'Goals', diff: 'GD', pts: 'Pts',
    pos: '#', player: 'Player', goalShort: 'goals', assists: 'assists',
    noData: 'No data available for this match', noLineup: 'Line-up not announced yet',
    filter: 'Filter', status: 'Status', leagues: 'Competitions', apply: 'Apply', clear: 'Clear',
    lang: 'Language', theme: 'Theme', dark: 'Dark', light: 'Light', install: 'Install app',
    installSub: 'Add the site to your home screen', installHint: 'Use your browser menu > Add to Home screen',
    share: 'Share the site', shareSub: 'Send the link to your friends', about: 'About',
    aboutTxt: 'ELNagar 90 - live football scores and fixtures in Arabic and English. Data from ESPN.',
    madeBy: 'Made by Youssef Elnagar', back: 'Back', allLeagues: 'All competitions',
    zoneUcl: 'Champions League', zoneUel: 'Europa League', zoneRel: 'Relegation',
    kickoff: 'Kick-off', searchPh: 'Search team or competition', search: 'Search', noResults: 'No results',
    count: 'matches', liveNow: 'LIVE', updated: 'updated', error: 'Error', nextMatch: 'Next match',
    standingsFor: 'Standings', topScorers: 'Top scorers', latestNews: 'Latest news', moreNews: 'More news',
    pos1: 'GK', posD: 'DEF', posM: 'MID', posF: 'ATT', captain: 'Captain', num: 'Number', contests: 'Contests', contestsSub: 'Predict match results and earn points'
  };
  var DAYS = {
    ar: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };
  var MONTHS = {
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };

  var S = {
    lang: localStorage.getItem('el.lang') || 'ar',
    theme: localStorage.getItem('el.theme') || 'dark',
    date: null,
    status: 'all',
    leagueFilter: null,
    tab: 'details',
    side: 0,
    data: {},
    loading: {},
    errors: {},
    liveTimer: null,
    countTimer: null
  };

  function t(k) { return (S.lang === 'ar' ? AR : EN)[k] || k; }
  function isAr() { return S.lang === 'ar'; }

  function todayISO() {
    var d = new Date();
    return isoOf(d);
  }
  function isoOf(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function compact(iso) { return iso.replace(/-/g, ''); }
  function addDays(iso, n) {
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + n);
    return isoOf(d);
  }
  function dateParts(iso) {
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    return { d: d, day: DAYS[S.lang][d.getDay()], num: pad(p[2]) + '/' + pad(p[1]) + '/' + p[0], dd: pad(p[2]), mm: MONTHS[S.lang][p[1] - 1] };
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function teamName(en, ar) {
    if (!isAr()) return en || ar || '';
    if (ar) return ar;
    var v = TAR[en] || TAR[normalizeName(en)];
    return v || en || '';
  }
  function normalizeName(s) {
    if (!s) return '';
    var d = s.normalize ? s.normalize('NFD') : s;
    return d.replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function leagueName(slug) {
    var l = BY_SLUG[slug];
    if (!l) return slug || '';
    return isAr() ? l.ar : l.en;
  }
  function timeStr(d) {
    var dt = new Date(d);
    var h = dt.getHours(), m = dt.getMinutes();
    var ap = h < 12 ? (isAr() ? 'ص' : 'AM') : (isAr() ? 'م' : 'PM');
    var hh = h % 12; if (hh === 0) hh = 12;
    return hh + ':' + pad(m) + ' ' + ap;
  }
  function clockText(sec) {
    sec = Math.max(0, Math.floor(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return pad(h) + ' : ' + pad(m) + ' : ' + pad(s);
  }

  /* ---------------- data layer ---------------- */
  var memCache = {};

  function cacheGet(key, ttl) {
    var m = memCache[key];
    if (m && Date.now() - m.at < ttl) return Promise.resolve(m.val);
    try {
      var raw = sessionStorage.getItem('el.' + key);
      if (raw) {
        var o = JSON.parse(raw);
        if (Date.now() - o.at < ttl) { memCache[key] = o; return Promise.resolve(o.val); }
      }
    } catch (e) {}
    return null;
  }
  function cachePut(key, val) {
    var o = { at: Date.now(), val: val };
    memCache[key] = o;
    try { sessionStorage.setItem('el.' + key, JSON.stringify(o)); } catch (e) {}
  }
  function getJSON(url, ttl) {
    ttl = ttl || 20000;
    var key = url;
    var hit = cacheGet(key, ttl);
    if (hit) return hit;
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) { cachePut(key, j); return j; });
  }
  function espnScoreboard(dateISO) {
    return getJSON('https://site.api.espn.com/apis/site/v2/sports/soccer/all/scoreboard?dates=' + compact(dateISO), 15000);
  }
  function espnSummary(slug, id) {
    return getJSON('https://site.api.espn.com/apis/site/v2/sports/soccer/' + (slug || 'all') + '/summary?event=' + id, 20000);
  }
  function espnStandings(slug) {
    return getJSON('https://site.api.espn.com/apis/v2/sports/soccer/' + slug + '/standings', 300000);
  }
  function espnStats(slug) {
    return getJSON('https://site.web.api.espn.com/apis/site/v2/sports/soccer/' + slug + '/statistics', 300000);
  }
  function espnNews(slug) {
    return getJSON('https://site.api.espn.com/apis/site/v2/sports/soccer/' + (slug || 'all') + '/news', 180000);
  }
  function tsdbDay(dateISO) {
    return getJSON('https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d=' + dateISO + '&s=Soccer', 60000);
  }

  /* ---------------- normalise ---------------- */
  function leagueIdOf(ev) {
    var m = /~l:(\d+)~/.exec(ev.uid || '');
    if (m) return m[1];
    var c = (ev.competitions || [{}])[0];
    var m2 = /~l:(\d+)~/.exec(c.uid || '');
    return m2 ? m2[1] : null;
  }
  function sideOf(comp, ha) {
    var list = comp.competitors || [];
    for (var i = 0; i < list.length; i++) if (list[i].homeAway === ha) return list[i];
    return list[ha === 'home' ? 0 : 1] || {};
  }
  function cardsOf(comp) {
    var out = { home: { y: 0, r: 0 }, away: { y: 0, r: 0 } };
    (comp.details || []).forEach(function (d) {
      var red = d.redCard || (d.type && /red/i.test(d.type.text || ''));
      var yellow = d.yellowCard || (d.type && /yellow/i.test(d.type.text || ''));
      if (!red && !yellow) return;
      var tm = d.team ? d.team.id : null;
      var ha = null;
      (comp.competitors || []).forEach(function (c) { if (c.team && c.team.id === tm) ha = c.homeAway; });
      if (!ha) return;
      if (red) out[ha].r++; else out[ha].y++;
    });
    return out;
  }
  function normMatch(ev) {
    var comp = (ev.competitions || [{}])[0];
    var st = comp.status || ev.status || {};
    var ty = st.type || {};
    var lid = leagueIdOf(ev);
    var slug = LBID[lid] || null;
    var h = sideOf(comp, 'home'), a = sideOf(comp, 'away');
    var cards = cardsOf(comp);
    var bcast = ((comp.broadcasts || [])[0] || {}).names || [];
    var round = '';
    (comp.notes || []).some(function (n) { if (n.type === 'event' || n.headline) { round = n.headline || ''; return true; } return false; });
    return {
      id: ev.id, slug: slug, leagueId: lid,
      leagueAr: slug && BY_SLUG[slug] ? BY_SLUG[slug].ar : '',
      leagueEn: slug && BY_SLUG[slug] ? BY_SLUG[slug].en : '',
      leagueLogo: slug && BY_SLUG[slug] ? BY_SLUG[slug].logo : '',
      date: ev.date || comp.date,
      state: ty.state || 'pre',
      statusText: ty.shortDetail || ty.detail || '',
      detail: ty.detail || '',
      clock: st.displayClock || '',
      minute: liveMinute(st, ty),
      home: {
        id: h.team ? h.team.id : '', name: h.team ? h.team.displayName : '',
        short: h.team ? (h.team.shortDisplayName || h.team.name) : '',
        logo: h.team ? h.team.logo : '', score: h.score, winner: !!h.winner,
        form: h.form || '', red: cards.home.r
      },
      away: {
        id: a.team ? a.team.id : '', name: a.team ? a.team.displayName : '',
        short: a.team ? (a.team.shortDisplayName || a.team.name) : '',
        logo: a.team ? a.team.logo : '', score: a.score, winner: !!a.winner,
        form: a.form || '', red: cards.away.r
      },
      venue: (comp.venue || {}).fullName || '',
      city: ((comp.venue || {}).address || {}).city || '',
      round: round, broadcast: bcast.join(', ')
    };
  }
  function liveMinute(st, ty) {
    if (!ty || ty.state !== 'in') return '';
    var c = st.clock || 0;
    var m = Math.floor(c / 60);
    var p = st.period || 1;
    if (p === 1) return Math.min(m, 45) + "'";
    if (p === 2) return Math.max(45, Math.min(m, 90)) + "'";
    return st.displayClock || '';
  }
  function normTsdb(ev) {
    var st = (ev.strStatus || '').toUpperCase();
    var state = st === 'FT' || st === 'AET' || st === 'PEN' ? 'post' : (st && st !== 'NS' ? 'in' : 'pre');
    var hs = ev.intHomeScore, as = ev.intAwayScore;
    return {
      id: 'tsdb-' + ev.idEvent, slug: 'egy.1', leagueId: '4829',
      leagueAr: 'الدوري المصري', leagueEn: 'Egyptian Premier League',
      leagueLogo: (BY_SLUG['egy.1'] || {}).logo || '',
      date: ev.strTimestamp ? ev.strTimestamp + 'Z' : ev.dateEvent + 'T' + (ev.strTime || '00:00:00') + 'Z',
      state: state, statusText: st === 'FT' ? 'FT' : (st || 'NS'), detail: st, clock: '', minute: '',
      home: { id: ev.idHomeTeam, name: ev.strHomeTeam, short: ev.strHomeTeam, logo: ev.strHomeTeamBadge || '', score: hs, winner: hs != null && as != null && +hs > +as, form: '', red: 0 },
      away: { id: ev.idAwayTeam, name: ev.strAwayTeam, short: ev.strAwayTeam, logo: ev.strAwayTeamBadge || '', score: as, winner: hs != null && as != null && +as > +hs, form: '', red: 0 },
      venue: ev.strVenue || '', city: ev.strCountry || '', round: ev.intRound ? String(ev.intRound) : '', broadcast: '', tsdb: true
    };
  }

  /* ---------------- router ---------------- */
  var view = document.getElementById('view');
  function go(hash) { location.hash = hash; }
  function parseHash() {
    var h = (location.hash || '#/matches').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    return { name: parts[0] || 'matches', a: parts[1] || '', b: parts[2] || '' };
  }
  function route() {
    var r = parseHash();
    clearTimers();
    if (r.name === 'match') { renderMatch(r.a, r.b); return; }
    if (r.name === 'standings') { renderStandings(r.a); return; }
    if (r.name === 'scorers') { renderScorers(r.a); return; }
    if (r.name === 'news') { renderNews(r.a); return; }
    if (r.name === 'comp') { renderComp(); return; }
    if (r.name === 'more') { renderMore(); return; }
    if (r.name === 'contest' && window.EL_CONTEST) { window.EL_CONTEST.render(r.a, r.b); return; }
    if (r.name === 'league') { renderLeague(r.a); return; }
    renderMatches();
  }
  function clearTimers() {
    if (S.liveTimer) { clearInterval(S.liveTimer); S.liveTimer = null; }
    if (S.countTimer) { clearInterval(S.countTimer); S.countTimer = null; }
  }

  /* ---------------- shell bits ---------------- */
  function tabbar(active) {
    var items = [
      { k: 'matches', h: '#/matches', label: t('matches'), d: 'M4 7h16M4 12h16M4 17h10' },
      { k: 'news', h: '#/news', label: t('news'), d: 'M5 4h11a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2V4zM18 8h2v9a2 2 0 0 1-2 2M8 8h6M8 12h6M8 16h4' },
      { k: 'comp', h: '#/comp', label: t('comp'), d: 'M8 4h8v4a4 4 0 0 1-8 0V4zM8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M10 16h4M9 20h6M12 13v3' },
      { k: 'table', h: '#/standings/' + defaultLeague(), label: t('table'), d: 'M4 20V10M10 20V4M16 20v-7M22 20H2' },
      { k: 'more', h: '#/more', label: t('more'), d: 'M6 8h14M6 8a2 2 0 1 0 0-.001M18 16H4M18 16a2 2 0 1 0 0-.001' }
    ];
    var h = '<nav class="tabbar">';
    items.forEach(function (it) {
      h += '<a href="' + it.h + '" class="' + (active === it.k ? 'on' : '') + '">' +
        '<svg viewBox="0 0 24 24"><path d="' + it.d + '"/></svg><span>' + esc(it.label) + '</span></a>';
    });
    return h + '</nav>';
  }
  function defaultLeague() {
    return localStorage.getItem('el.league') || 'eng.1';
  }
  function topbar(extra) {
    var h = '<header class="topbar"><a class="brand" href="#/matches">' +
      '<img class="brand-mark" src="favicon.svg" alt=""><span class="brand-txt">ELNagar 90<small>LIVE SCORES</small></span></a>' +
      '<div class="tb-actions">';
    if (extra) h += extra;
    h += '<button class="chip-btn accent" id="btn-install"><svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/></svg>' + esc(t('install')) + '</button>' +
      '<button class="chip-btn" id="btn-lang">' + (isAr() ? 'EN' : 'ع') + '</button></div></header>';
    return h;
  }
  function errBar(key) {
    if (!S.errors[key]) return '';
    return '<div class="errbar"><span>' + esc(t('loadErr')) + '</span><button data-retry="' + esc(key) + '">' + esc(t('retry')) + '</button></div>';
  }
  function loading() { return '<div class="skel"></div><div class="skel"></div><div class="skel"></div>'; }
  function emptyBox(msg) {
    return '<div class="empty"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><div>' + esc(msg) + '</div></div>';
  }
  function toast(msg) {
    var el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('on');
    setTimeout(function () { el.classList.remove('on'); }, 1800);
  }

  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', boot);

  function boot() {
    document.documentElement.setAttribute('data-theme', S.theme);
    document.documentElement.setAttribute('dir', isAr() ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', S.lang);
    if (!location.hash) location.hash = '#/matches';
    route();
    document.body.addEventListener('click', onDocClick);
    setupInstall();
  }

  function onDocClick(e) {
    var el = e.target.closest('[data-retry]');
    if (el) { S.errors[el.getAttribute('data-retry')] = false; route(); return; }
    var lang = e.target.closest('#btn-lang');
    if (lang) { setLang(isAr() ? 'en' : 'ar'); return; }
    var inst = e.target.closest('#btn-install');
    if (inst) { doInstall(); return; }
    var nav = e.target.closest('[data-nav]');
    if (nav) { S.date = addDays(S.date || todayISO(), +nav.getAttribute('data-nav')); renderMatches(); return; }
    var day = e.target.closest('[data-day]');
    if (day) { S.date = day.getAttribute('data-day'); renderMatches(); return; }
    var close = e.target.closest('[data-close]');
    if (close) { var bg = close.closest('.sheet-bg'); if (bg) bg.remove(); return; }
    var st = e.target.closest('[data-status]');
    if (st) { S.status = st.getAttribute('data-status'); renderMatches(); return; }
    var cl = e.target.closest('[data-clear-league]');
    if (cl) { S.leagueFilter = null; renderMatches(); return; }
    var dh = e.target.closest('[data-href]');
    if (dh) { go(dh.getAttribute('data-href')); return; }
  }

  function setLang(lang) {
    S.lang = lang; localStorage.setItem('el.lang', lang);
    document.documentElement.setAttribute('dir', isAr() ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    route();
  }
  function setTheme(th) {
    S.theme = th; localStorage.setItem('el.theme', th);
    document.documentElement.setAttribute('data-theme', th);
    route();
  }

  var deferredPrompt = null;
  function setupInstall() {
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredPrompt = e; });
  }
  function doInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () { deferredPrompt = null; });
    } else {
      toast(t('installHint'));
    }
  }

  /* views appended below */
  /* ---------------- matches list ---------------- */
  var PRIORITY = ['egy.1', 'ksa.1', 'uefa.champions', 'eng.1', 'esp.1', 'ita.1', 'ger.1', 'fra.1',
    'caf.champions', 'uefa.europa', 'por.1', 'ned.1', 'tur.1', 'eng.2', 'esp.2', 'ita.2', 'ger.2'];

  function scorePill(m) {
    if (m.state === 'pre') return '<div class="mscore soon">' + esc(timeStr(m.date)) + '</div>';
    var hs = m.home.score == null ? '-' : m.home.score;
    var as = m.away.score == null ? '-' : m.away.score;
    var cls = m.state === 'in' ? 'mscore live' : 'mscore';
    var h = '<div class="' + cls + '"><b>' + esc(hs) + '</b><i>-</i><b>' + esc(as) + '</b></div>';
    if (m.state === 'in') h += '<div class="mmin">' + esc(m.minute || m.statusText || '') + '</div>';
    else h += '<div class="mmin ft">' + esc(m.statusText || '') + '</div>';
    return h;
  }
  function teamCell(side, m, align) {
    var nm = teamName(side.name);
    var lose = m.state === 'post' && side.score != null && !side.winner && String(m.home.score) !== String(m.away.score);
    var h = '<div class="side ' + align + '">';
    var name = '<span class="mname' + (lose ? ' lose' : '') + '">' + esc(nm) + '</span>';
    var img = side.logo ? '<img class="mlogo" src="' + esc(side.logo) + '" alt="" loading="lazy">' : '';
    var red = side.red ? '<span class="redcard"></span>' : '';
    if (align === 'away') h += red + name + img;
    else h += img + red + name;
    return h + '</div>';
  }
  function matchRow(m) {
    return '<div class="mrow" data-href="#/match/' + esc(m.slug || 'all') + '/' + esc(m.id) + '">' +
      teamCell(m.home, m, 'home') + '<div class="mid">' + scorePill(m) + '</div>' + teamCell(m.away, m, 'away') + '</div>';
  }
  function ringHtml(m) {
    var min = parseInt(String(m.minute || '0'), 10) || 0;
    var frac = Math.max(0.05, Math.min(1, min / 90));
    var C = 2 * Math.PI * 26;
    return '<div class="ring"><svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="26" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="4"/>' +
      '<circle cx="31" cy="31" r="26" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" ' +
      'stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - frac)).toFixed(1) + '"/></svg>' +
      '<span class="rv">' + esc(m.minute || m.statusText || '') + '</span></div>';
  }
  function featured(m) {
    var h = '<div class="feat" data-href="#/match/' + esc(m.slug || 'all') + '/' + esc(m.id) + '">';
    h += '<div class="fteam">' + (m.home.logo ? '<img src="' + esc(m.home.logo) + '" alt="" loading="lazy">' : '') + '<span>' + esc(teamName(m.home.name)) + '</span></div>';
    h += '<div class="fmid">';
    if (m.state === 'in') {
      h += '<div class="fscore">' + esc(m.home.score == null ? '-' : m.home.score) + ' - ' + esc(m.away.score == null ? '-' : m.away.score) + '</div>' + ringHtml(m);
    } else if (m.state === 'post') {
      h += '<div class="fscore">' + esc(m.home.score == null ? '-' : m.home.score) + ' - ' + esc(m.away.score == null ? '-' : m.away.score) + '</div><div class="mmin ft">' + esc(m.statusText || '') + '</div>';
    } else {
      h += '<div class="fscore" style="font-size:16px">' + esc(timeStr(m.date)) + '</div><div class="mmin ft">' + esc(t('soon')) + '</div>';
    }
    h += '</div>';
    h += '<div class="fteam">' + (m.away.logo ? '<img src="' + esc(m.away.logo) + '" alt="" loading="lazy">' : '') + '<span>' + esc(teamName(m.away.name)) + '</span></div>';
    return h + '</div>';
  }
  function pickFeatured(list) {
    var live = list.filter(function (m) { return m.state === 'in'; });
    if (live.length) return live[0];
    var pre = list.filter(function (m) { return m.state === 'pre'; }).sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
    if (pre.length) return pre[0];
    return list[list.length - 1];
  }
  function groupBlock(slug, list) {
    var l = BY_SLUG[slug];
    var logo = (l && l.logo) || (list[0] && list[0].leagueLogo) || '';
    var nm = l ? leagueName(slug) : ((list[0] && (isAr() ? list[0].leagueAr : list[0].leagueEn)) || t('allLeagues'));
    var h = '<div class="group"><div class="ghead" data-href="#/league/' + esc(slug) + '">' +
      (logo ? '<img class="glogo" src="' + esc(logo) + '" alt="" loading="lazy">' : '') +
      '<div class="gname">' + esc(nm) + '</div><div class="gcount">' + list.length + '</div><div class="gdots">•••</div></div>';
    var feat = pickFeatured(list);
    var rest = list.filter(function (m) { return m !== feat; });
    if (feat) h += featured(feat);
    rest.forEach(function (m) { h += matchRow(m); });
    return h + '</div>';
  }
  function orderGroups(slugs) {
    return slugs.sort(function (a, b) {
      var ia = PRIORITY.indexOf(a), ib = PRIORITY.indexOf(b);
      if (ia < 0) ia = 99 + L.findIndex(function (x) { return x.slug === a; });
      if (ib < 0) ib = 99 + L.findIndex(function (x) { return x.slug === b; });
      return ia - ib;
    });
  }

  function renderMatches() {
    S.date = S.date || todayISO();
    var d = dateParts(S.date);
    var strip = '';
    for (var i = -4; i <= 4; i++) {
      var iso = addDays(S.date, i), p = dateParts(iso);
      strip += '<button class="day' + (iso === S.date ? ' on' : '') + '" data-day="' + iso + '"><span>' + esc(p.day) + '</span><b>' + esc(p.dd) + '</b></button>';
    }
    var chips = '<div class="chips">';
    ['all', 'live', 'pre', 'post'].forEach(function (k) {
      chips += '<button class="chip' + (S.status === k ? ' on' : '') + '" data-status="' + k + '">' + esc(t(k === 'post' ? 'done' : k === 'pre' ? 'soon' : k)) + '</button>';
    });
    if (S.leagueFilter) chips += '<button class="chip on" data-clear-league="1">' + esc(leagueName(S.leagueFilter)) + ' ✕</button>';
    chips += '</div>';

    view.innerHTML = topbar() +
      '<div class="datenav">' +
      '<button class="icon-btn" data-nav="-1" aria-label="prev"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<button class="date-pill" id="date-pill"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>' +
      esc(d.day + '، ' + d.num) + '</button>' +
      '<button class="icon-btn" data-nav="1" aria-label="next"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<button class="icon-btn" id="btn-search" aria-label="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></button>' +
      '<button class="icon-btn dot-red" id="btn-filter" aria-label="filter"><svg viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4"/></svg></button>' +
      '</div>' +
      '<div class="daystrip">' + strip + '</div>' + chips +
      '<div id="list">' + loading() + '</div>' +
      tabbar('matches');
    bindMatches();
    loadMatches();
  }

  function bindMatches() {
    var sf = document.getElementById('btn-search'); if (sf) sf.onclick = openSearch;
    var ff = document.getElementById('btn-filter'); if (ff) ff.onclick = openFilter;
  }

  function loadMatches() {
    var date = S.date;
    S.errors.matches = false;
    Promise.all([
      espnScoreboard(date).then(function (j) { return (j.events || []).map(normMatch); }).catch(function () { S.errors.matches = true; return []; }),
      tsdbDay(date).then(function (j) {
        return ((j && j.events) || []).filter(function (e) { return String(e.idLeague) === '4829'; }).map(normTsdb);
      }).catch(function () { return []; })
    ]).then(function (res) {
      if (S.date !== date) return;
      var all = res[0].concat(res[1]);
      S.all = all;
      S.tsdb = res[1];
      paintList(all);
      var hasLive = all.some(function (m) { return m.state === 'in'; });
      if (hasLive && !S.liveTimer) {
        S.liveTimer = setInterval(function () {
          espnScoreboard(date).then(function (j) {
            var fresh = (j.events || []).map(normMatch).concat(S.tsdb || []);
            S.all = fresh; paintList(fresh);
          }).catch(function () {});
        }, 20000);
      }
    });
  }

  function paintList(all) {
    var list = document.getElementById('list');
    if (!list) return;
    var out = all;
    if (S.status !== 'all') out = out.filter(function (m) { return m.state === S.status; });
    if (S.leagueFilter) out = out.filter(function (m) { return m.slug === S.leagueFilter; });
    if (!out.length) {
      list.innerHTML = errBar('matches') + emptyBox(t('noMatches'));
      return;
    }
    var groups = {};
    out.forEach(function (m) { var k = m.slug || 'other'; (groups[k] = groups[k] || []).push(m); });
    var slugs = orderGroups(Object.keys(groups));
    var html = '';
    slugs.forEach(function (s) {
      groups[s].sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
      html += groupBlock(s, groups[s]);
    });
    list.innerHTML = errBar('matches') + html;
  }

  function openSearch() {
    var bg = document.createElement('div');
    bg.className = 'sheet-bg';
    bg.innerHTML = '<div class="sheet"><div class="grab"></div><h3>' + esc(t('search')) + '</h3>' +
      '<input id="q" placeholder="' + esc(t('searchPh')) + '" style="width:100%;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--txt);padding:0 12px;font-size:14px;font-weight:700">' +
      '<div id="qres" style="margin-top:10px"></div></div>';
    document.body.appendChild(bg);
    bg.addEventListener('click', function (e) {
      if (e.target === bg) { bg.remove(); return; }
      var row = e.target.closest('[data-href]');
      if (row) { bg.remove(); go(row.getAttribute('data-href')); }
    });
    var q = bg.querySelector('#q'), res = bg.querySelector('#qres');
    function draw() {
      var v = normalizeName(q.value);
      if (!v) { res.innerHTML = ''; return; }
      var hits = (S.all || []).filter(function (m) {
        return normalizeName(m.home.name).indexOf(v) >= 0 || normalizeName(m.away.name).indexOf(v) >= 0 ||
          normalizeName(teamName(m.home.name)).indexOf(v) >= 0 || normalizeName(teamName(m.away.name)).indexOf(v) >= 0 ||
          normalizeName(leagueName(m.slug)).indexOf(v) >= 0;
      }).slice(0, 30);
      res.innerHTML = hits.length ? hits.map(matchRow).join('') : emptyBox(t('noResults'));
    }
    q.addEventListener('input', draw);
    setTimeout(function () { q.focus(); }, 60);
  }

  function openFilter() {
    var bg = document.createElement('div');
    bg.className = 'sheet-bg';
    var leagues = {};
    (S.all || []).forEach(function (m) { if (m.slug) leagues[m.slug] = true; });
    var slugs = orderGroups(Object.keys(leagues));
    var h = '<div class="sheet"><div class="grab"></div><h3>' + esc(t('filter')) + '</h3><div class="chips" style="flex-wrap:wrap">';
    ['all', 'live', 'pre', 'post'].forEach(function (k) {
      h += '<button class="chip' + (S.status === k ? ' on' : '') + '" data-fs="' + k + '">' + esc(t(k === 'post' ? 'done' : k === 'pre' ? 'soon' : k)) + '</button>';
    });
    h += '</div><div class="gtitle">' + esc(t('leagues')) + '</div><div class="lgrid">';
    h += '<div class="lopt' + (!S.leagueFilter ? ' on' : '') + '" data-fl="">' + esc(t('allLeagues')) + '</div>';
    slugs.forEach(function (s) {
      var l = BY_SLUG[s];
      h += '<div class="lopt' + (S.leagueFilter === s ? ' on' : '') + '" data-fl="' + esc(s) + '">' +
        (l && l.logo ? '<img src="' + esc(l.logo) + '" alt="">' : '') + '<span>' + esc(leagueName(s)) + '</span></div>';
    });
    h += '</div><div class="btnrow"><button class="btn" data-close="1">' + esc(t('clear')) + '</button>' +
      '<button class="btn primary" data-close="1">' + esc(t('apply')) + '</button></div></div>';
    bg.innerHTML = h;
    document.body.appendChild(bg);
    bg.addEventListener('click', function (e) {
      if (e.target === bg) { bg.remove(); return; }
      var fs = e.target.closest('[data-fs]');
      if (fs) { S.status = fs.getAttribute('data-fs'); bg.remove(); renderMatches(); return; }
      var fl = e.target.closest('[data-fl]');
      if (fl) { S.leagueFilter = fl.getAttribute('data-fl') || null; bg.remove(); renderMatches(); return; }
      var cl = e.target.closest('[data-close]');
      if (cl) { bg.remove(); }
    });
  }
  /* ---------------- match page ---------------- */
  function getStandingsEntries(st) {
    if (!st) return [];
    var groups = st.groups || (st.children || []).map(function (c) { return c; });
    var out = [];
    (groups || []).forEach(function (g) {
      var s = g.standings || g;
      var entries = s.entries || [];
      entries.forEach(function (e) { out.push(e); });
    });
    if (!out.length && st.standings && st.standings.entries) out = st.standings.entries;
    return out;
  }
  function statVal(e, name) {
    var v = '';
    (e.stats || []).forEach(function (s) { if (s.name === name) v = s.displayValue != null ? s.displayValue : s.value; });
    return v;
  }
  function standingsTable(entries, opts) {
    opts = opts || {};
    var h = '<div class="tblwrap"><table class="tbl"><thead><tr>' +
      '<th>' + esc(t('pos')) + '</th><th class="tm">' + esc(t('team')) + '</th>' +
      '<th>' + esc(t('played')) + '</th><th>' + esc(t('win')) + '</th><th>' + esc(t('draw')) + '</th><th>' + esc(t('loss')) + '</th>' +
      '<th>' + esc(t('goals')) + '</th><th>' + esc(t('diff')) + '</th><th>' + esc(t('pts')) + '</th></tr></thead><tbody>';
    entries.slice(0, opts.limit || 40).forEach(function (e, i) {
      var rank = statVal(e, 'rank') || (i + 1);
      var gf = statVal(e, 'pointsFor'), ga = statVal(e, 'pointsAgainst');
      var zone = '';
      var rk = parseInt(rank, 10);
      if (rk <= 4) zone = 'zone1'; else if (rk === 5 || rk === 6) zone = 'zone2';
      var total = entries.length;
      if (total > 10 && rk > total - 3) zone = 'zone4';
      h += '<tr class="' + zone + '"><td class="rank">' + esc(rank) + '</td>' +
        '<td class="tm"><div class="tt">' + (e.team && e.team.logos && e.team.logos[0] ? '<img src="' + esc(e.team.logos[0].href) + '" alt="" loading="lazy">' : '') +
        '<span>' + esc(teamName(e.team ? e.team.displayName : '')) + '</span></div></td>' +
        '<td>' + esc(statVal(e, 'gamesPlayed')) + '</td><td>' + esc(statVal(e, 'wins')) + '</td>' +
        '<td>' + esc(statVal(e, 'ties')) + '</td><td>' + esc(statVal(e, 'losses')) + '</td>' +
        '<td>' + esc(gf) + ':' + esc(ga) + '</td><td>' + esc(statVal(e, 'pointDifferential')) + '</td>' +
        '<td class="pts">' + esc(statVal(e, 'points')) + '</td></tr>';
    });
    h += '</tbody></table></div>';
    if (!opts.noLegend) {
      h += '<div class="legend"><span><i style="background:var(--blue)"></i>' + esc(t('zoneUcl')) + '</span>' +
        '<span><i style="background:#e8710a"></i>' + esc(t('zoneUel')) + '</span>' +
        '<span><i style="background:var(--red)"></i>' + esc(t('zoneRel')) + '</span></div>';
    }
    return h;
  }

  function formationLines(f) {
    return String(f || '').split('-').map(function (x) { return parseInt(x, 10); }).filter(function (n) { return n > 0; });
  }
  function initials(name) {
    var parts = String(name || '').trim().split(/\s+/);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2);
    return (parts[0][0] || '') + (parts[parts.length - 1][0] || '');
  }
  function pitchHtml(roster, formation) {
    var starters = (roster || []).filter(function (r) { return r.starter; });
    if (!starters.length) return '<div class="empty">' + esc(t('noLineup')) + '</div>';
    var lines = formationLines(formation);
    var byPlace = {};
    starters.forEach(function (r) { var p = parseInt(r.formationPlace, 10); if (p) byPlace[p] = r; });
    var placed = [];
    var yOf = [88, 72, 55, 36, 15];
    if (lines.length && Object.keys(byPlace).length >= 8) {
      var idx = 2;
      lines.forEach(function (count, li) {
        for (var i = 0; i < count; i++) {
          var p = byPlace[idx + i];
          if (p) placed.push({ p: p, x: (i + 0.5) / count * 100, y: yOf[Math.min(li + 1, 4)] });
        }
        idx += count;
      });
      if (byPlace[1]) placed.push({ p: byPlace[1], x: 50, y: 96 });
    } else {
      var groups = { G: [], D: [], M: [], F: [] };
      starters.forEach(function (r) {
        var ab = ((r.position || {}).abbreviation || 'M').toUpperCase();
        var k = ab.indexOf('G') === 0 ? 'G' : (ab.indexOf('D') === 0 ? 'D' : (ab.indexOf('F') === 0 || ab.indexOf('S') === 0 ? 'F' : 'M'));
        groups[k].push(r);
      });
      [['G', 96], ['D', 74], ['M', 48], ['F', 18]].forEach(function (g) {
        var arr = groups[g[0]];
        arr.forEach(function (r, i) { placed.push({ p: r, x: (i + 0.5) / arr.length * 100, y: g[1] }); });
      });
    }
    var h = '<div class="pitch"><div class="mark box-top"></div><div class="mark box-bot"></div>' +
      '<div class="mark box-top2"></div><div class="mark box-bot2"></div><div class="mark half"></div><div class="mark circle"></div>';
    placed.forEach(function (it) {
      var a = it.p.athlete || {};
      var nm = a.displayName || a.shortName || '';
      var short = nm.split(' ').slice(-1)[0] || nm;
      h += '<div class="pl" style="left:' + it.x.toFixed(1) + '%;top:' + it.y.toFixed(1) + '%">' +
        '<div class="av">' + esc(initials(nm)) + (it.p.jersey ? '<span class="num">' + esc(it.p.jersey) + '</span>' : '') + '</div>' +
        '<div class="pn">' + esc(short) + '</div></div>';
    });
    if (formation) h += '<div class="fname">' + esc(formation) + '</div>';
    return h + '</div>';
  }

  function renderMatch(slug, id) {
    S.matchSlug = slug; S.matchId = id; S.tab = 'details'; S.side = 0;
    var isTsdb = String(id).indexOf('tsdb-') === 0;
    view.innerHTML = topbar() + '<div class="mhead"><button class="icon-btn" onclick="history.back()">' +
      '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<div class="lp"><span>' + esc(leagueName(slug)) + '</span></div>' +
      '<button class="icon-btn" id="btn-share"><svg viewBox="0 0 24 24"><path d="M8 12l8-4M8 12l8 4M6 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM22 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM22 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"/></svg></button></div>' +
      '<div id="mbody">' + loading() + '</div>' + tabbar('matches');

    if (isTsdb) {
      loadTsdbMatch(id.replace('tsdb-', ''));
      return;
    }
    espnSummary(slug, id).then(function (d) {
      S.summary = d;
      paintMatch(d);
    }).catch(function () {
      var box = document.getElementById('mbody');
      if (box) box.innerHTML = emptyBox(t('noData'));
    });
  }

  function loadTsdbMatch(eid) {
    getJSON('https://www.thesportsdb.com/api/v1/json/123/lookupevent.php?id=' + eid, 60000).then(function (j) {
      var ev = (j.events || [])[0];
      if (!ev) throw new Error('none');
      var m = normTsdb(ev);
      var box = document.getElementById('mbody');
      var rows = '<div class="info">' +
        row('compName', leagueName('egy.1')) +
        (m.round ? row('round', m.round) : '') +
        (m.venue ? row('stadium', m.venue) : '') +
        row('matchTime', timeStr(m.date)) +
        row('matchDate', dateStr(m.date)) + '</div>';
      box.innerHTML = heroHtml(m) + '<div class="sect">' + esc(t('matchInfo')) + '</div>' + rows +
        '<div class="mrow-note">' + esc(t('noData')) + '</div>';
    }).catch(function () {
      var box = document.getElementById('mbody');
      if (box) box.innerHTML = emptyBox(t('noData'));
    });
  }
  function row(k, v) {
    if (!v) return '';
    return '<div class="irow"><span class="k">' + esc(t(k)) + '</span><span class="v">' + esc(v) + '</span></div>';
  }
  function dateStr(d) {
    var p = dateParts(new Date(d).getFullYear() + '-' + pad(new Date(d).getMonth() + 1) + '-' + pad(new Date(d).getDate()));
    return p.day + ' ( ' + p.num + ' )';
  }
  function gmtOffset() {
    var off = -new Date().getTimezoneOffset() / 60;
    return 'GMT ' + (off >= 0 ? '+' : '') + off;
  }

  function heroHtml(m) {
    var h = '<div class="mhero">';
    h += '<div class="ht">' + (m.home.logo ? '<img src="' + esc(m.home.logo) + '" alt="">' : '') + '<span>' + esc(teamName(m.home.name)) + '</span></div>';
    h += '<div class="hm">';
    if (m.state === 'pre') {
      h += '<div class="ko">' + esc(timeStr(m.date)) + '</div><div class="cd" id="countdown">-- : -- : --</div>';
    } else {
      h += '<div class="bigscore">' + esc(m.home.score == null ? '-' : m.home.score) + ' - ' + esc(m.away.score == null ? '-' : m.away.score) + '</div>' +
        '<div class="st' + (m.state === 'post' ? ' ft' : '') + '">' + esc(m.state === 'in' ? (m.minute || m.statusText || t('live')) : (m.statusText || 'FT')) + '</div>';
    }
    h += '</div>';
    h += '<div class="ht">' + (m.away.logo ? '<img src="' + esc(m.away.logo) + '" alt="">' : '') + '<span>' + esc(teamName(m.away.name)) + '</span></div>';
    return h + '</div>';
  }

  function paintMatch(d) {
    var comp = ((d.header || {}).competitions || [{}])[0];
    var st = comp.status || {};
    var ty = st.type || {};
    var hc = {}, ac = {};
    (comp.competitors || []).forEach(function (c) { if (c.homeAway === 'home') hc = c; else ac = c; });
    var m = {
      id: S.matchId, slug: S.matchSlug,
      date: comp.date || new Date().toISOString(),
      state: ty.state || 'pre', statusText: ty.shortDetail || ty.detail || '', detail: ty.detail || '',
      minute: liveMinute(st, ty),
      home: { name: hc.team ? hc.team.displayName : '', logo: hc.team ? (hc.team.logo || (hc.team.logos || [{}])[0].href) : '', score: hc.score, winner: !!hc.winner, form: hc.form || '' },
      away: { name: ac.team ? ac.team.displayName : '', logo: ac.team ? (ac.team.logo || (ac.team.logos || [{}])[0].href) : '', score: ac.score, winner: !!ac.winner, form: ac.form || '' }
    };
    S.match = m;
    var gi = d.gameInfo || {};
    var venue = (gi.venue || {}).fullName || '';
    var bcast = (d.broadcasts || []).map(function (b) { return (b.media || {}).name || (b.media || {}).callLetters; }).filter(Boolean).join(', ');
    var round = ((comp.notes || [])[0] || {}).headline || '';
    var tabs = [['details', t('details')], ['lineup', t('lineup')], ['standings', t('table')], ['scorers', t('scorers')], ['news', t('news')]];
    var tabHtml = '<div class="tabs">' + tabs.map(function (x) {
      return '<button class="tab' + (S.tab === x[0] ? ' on' : '') + '" data-tab="' + x[0] + '">' + esc(x[1]) + '</button>';
    }).join('') + '</div>';

    view.innerHTML = topbar() + '<div class="mhead"><button class="icon-btn" onclick="history.back()">' +
      '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<div class="lp">' + (BY_SLUG[S.matchSlug] && BY_SLUG[S.matchSlug].logo ? '<img src="' + esc(BY_SLUG[S.matchSlug].logo) + '" alt="">' : '') +
      '<span>' + esc(leagueName(S.matchSlug)) + '</span></div>' +
      '<button class="icon-btn" id="btn-share"><svg viewBox="0 0 24 24"><path d="M8 12l8-4M8 12l8 4"/></svg></button></div>' +
      heroHtml(m) + tabHtml + '<div id="tabbody"></div>' + tabbar('matches');

    var share = document.getElementById('btn-share');
    if (share) share.onclick = function () {
      var url = location.href;
      if (navigator.share) { navigator.share({ title: 'ELNagar 90', url: url }).catch(function () {}); }
      else if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { toast('✓'); }); }
    };
    document.querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { S.tab = b.getAttribute('data-tab'); document.querySelectorAll('[data-tab]').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); paintTab(d, { venue: venue, bcast: bcast, round: round }); };
    });
    paintTab(d, { venue: venue, bcast: bcast, round: round });
    startCountdown(m);
  }

  function startCountdown(m) {
    if (S.countTimer) { clearInterval(S.countTimer); S.countTimer = null; }
    if (m.state !== 'pre') return;
    var el = document.getElementById('countdown');
    if (!el) return;
    function tick() {
      var diff = (new Date(m.date) - new Date()) / 1000;
      if (diff <= 0) { el.textContent = t('liveNow'); return; }
      el.textContent = clockText(diff);
    }
    tick();
    S.countTimer = setInterval(tick, 1000);
  }

  function paintTab(d, extra) {
    var body = document.getElementById('tabbody');
    if (!body) return;
    if (S.tab === 'details') body.innerHTML = detailsTab(d, extra);
    else if (S.tab === 'lineup') body.innerHTML = lineupTab(d);
    else if (S.tab === 'standings') body.innerHTML = standingsTab();
    else if (S.tab === 'scorers') body.innerHTML = scorersTab();
    else body.innerHTML = newsTab();
    if (S.tab === 'lineup') {
      document.querySelectorAll('[data-side]').forEach(function (b) {
        b.onclick = function () { S.side = +b.getAttribute('data-side'); paintTab(d, extra); };
      });
    }
    if (S.tab === 'news') {
      document.querySelectorAll('[data-ext]').forEach(function (a) {
        a.onclick = function () { window.open(a.getAttribute('data-ext'), '_blank'); };
      });
    }
  }

  function formChips(f) {
    if (!f) return '';
    return '<div class="form">' + String(f).split('').map(function (c) {
      return '<i class="' + (c === 'W' ? 'W' : c === 'D' ? 'D' : 'L') + '">' + (c === 'W' ? (isAr() ? 'ف' : 'W') : c === 'D' ? (isAr() ? 'ت' : 'D') : (isAr() ? 'خ' : 'L')) + '</i>';
    }).join('') + '</div>';
  }
  function detailsTab(d, extra) {
    var m = S.match;
    var h = '<div class="sect">' + esc(t('matchInfo')) + '</div><div class="info">';
    h += row('compName', leagueName(S.matchSlug));
    if (extra.round) h += row('round', extra.round);
    if (extra.venue) h += row('stadium', extra.venue);
    if (extra.bcast) h += row('channel', extra.bcast);
    h += row('matchTime', timeStr(m.date) + ' ( ' + gmtOffset() + ' )');
    h += row('matchDate', dateStr(m.date));
    var att = ((d.gameInfo || {}).attendance);
    if (att) h += row('attendance', String(att));
    h += '</div>';
    h += '<div class="sect">' + esc(t('last5')) + '</div><div class="last5">';
    [[m.home, m.home.form], [m.away, m.away.form]].forEach(function (pair) {
      var tm = pair[0];
      h += '<div><div class="l5t">' + (tm.logo ? '<img src="' + esc(tm.logo) + '" alt="">' : '') + '<b>' + esc(teamName(tm.name)) + '</b></div>' +
        '<div style="margin-top:8px">' + (formChips(pair[1]) || '<span style="font-size:12px;color:var(--dim)">' + esc(t('noData')) + '</span>') + '</div></div>';
    });
    h += '</div>';
    return h;
  }

  function lineupTab(d) {
    var rosters = d.rosters || [];
    if (rosters.length < 2) return '<div class="empty">' + esc(t('noLineup')) + '</div>';
    var idx = Math.min(S.side, rosters.length - 1);
    var r = rosters[idx];
    var home = r.homeAway === 'home';
    var other = rosters[1 - idx];
    var h = '<div class="switch">';
    h += '<button data-side="0" class="' + (idx === 0 ? 'on' : '') + '">' + esc(teamName((rosters[0].team || {}).displayName)) + '</button>';
    h += '<button data-side="1" class="' + (idx === 1 ? 'on' : '') + '">' + esc(teamName((rosters[1].team || {}).displayName)) + '</button>';
    h += '</div><div class="pitchwrap">' + pitchHtml(r.roster, r.formation) + '</div>';
    var subs = (r.roster || []).filter(function (x) { return !x.starter; });
    if (subs.length) {
      h += '<div class="sect">' + esc(isAr() ? 'البدلاء' : 'Substitutes') + '</div><div class="slist">';
      subs.forEach(function (x) {
        var a = x.athlete || {};
        h += '<div class="srow"><div class="r">' + esc(x.jersey || '') + '</div><div class="pn">' + esc(teamName(a.displayName || '')) +
          '<small>' + esc(((x.position || {}).displayName) || '') + '</small></div></div>';
      });
      h += '</div>';
    }
    return h;
  }

  function standingsTab() {
    var slug = S.matchSlug;
    var el = 'std-' + slug;
    var st = S.data[el];
    if (st === undefined) {
      espnStandings(slug).then(function (j) { S.data[el] = j; paintTab(S.summary, S.extra || {}); }).catch(function () { S.data[el] = null; paintTab(S.summary, S.extra || {}); });
      return loading();
    }
    if (!st) return '<div class="empty">' + esc(t('noData')) + '</div>';
    var entries = getStandingsEntries(st.children ? { children: st.children } : st);
    if (!entries.length) return '<div class="empty">' + esc(t('noData')) + '</div>';
    return '<div class="sect">' + esc(t('standingsFor') + ' ' + leagueName(slug)) + '</div>' + standingsTable(entries, { limit: 24 });
  }

  function scorersTab() {
    var slug = S.matchSlug;
    var key = 'stats-' + slug;
    var st = S.data[key];
    if (st === undefined) {
      espnStats(slug).then(function (j) { S.data[key] = j; paintTab(S.summary, S.extra || {}); }).catch(function () { S.data[key] = null; paintTab(S.summary, S.extra || {}); });
      return loading();
    }
    if (!st) return '<div class="empty">' + esc(t('noData')) + '</div>';
    var groups = st.stats || [];
    var goal = groups.filter(function (g) { return /goal/i.test(g.name || ''); })[0] || groups[0];
    var assist = groups.filter(function (g) { return /assist/i.test(g.name || ''); })[0];
    var h = '';
    if (goal) h += scorersList(goal, t('scorers'));
    if (assist) h += scorersList(assist, t('assists'));
    return h || '<div class="empty">' + esc(t('noData')) + '</div>';
  }
  function scorersList(group, title) {
    var h = '<div class="sect">' + esc(title) + '</div><div class="slist">';
    (group.leaders || []).slice(0, 20).forEach(function (l, i) {
      var a = l.athlete || {};
      var tm = (a.team || {}).displayName || '';
      var logo = (a.team || {}).logo || ((a.team || {}).logos || [{}])[0].href || '';
      h += '<div class="srow"><div class="r">' + (i + 1) + '</div><div class="pn">' + esc(teamName(a.displayName || '')) +
        '<small>' + esc(teamName(tm)) + '</small></div>' + (logo ? '<img src="' + esc(logo) + '" alt="" loading="lazy">' : '') +
        '<div class="val">' + esc(l.value != null ? Math.round(l.value) : '') + '</div></div>';
    });
    return h + '</div>';
  }

  function newsTab() {
    var slug = S.matchSlug;
    var key = 'news-' + slug;
    var st = S.data[key];
    if (st === undefined) {
      espnNews(slug).then(function (j) { S.data[key] = j; paintTab(S.summary, S.extra || {}); }).catch(function () { S.data[key] = null; paintTab(S.summary, S.extra || {}); });
      return loading();
    }
    var arts = ((st || {}).articles || []);
    var matchArts = ((S.summary || {}).news || {}).articles || [];
    var all = matchArts.concat(arts).slice(0, 15);
    if (!all.length) return '<div class="empty">' + esc(t('noData')) + '</div>';
    return '<div class="nlist" style="margin-top:12px">' + all.map(newsCard).join('') + '</div>';
  }
  function newsCard(a) {
    var img = ((a.images || [])[0] || {}).url || '';
    var url = ((a.links || {}).web || {}).href || ((a.links || {}).mobile || {}).href || '';
    return '<div class="ncard"' + (url ? ' data-ext="' + esc(url) + '"' : '') + '>' +
      (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : '') +
      '<div class="nt"><h4>' + esc(a.headline || '') + '</h4><p>' + esc(a.description || '') + '</p>' +
      '<div class="src">' + esc(a.byline || 'ESPN') + '</div></div></div>';
  }
  /* ---------------- standings / scorers / news / comps / more ---------------- */
  function leaguePicker(current, onPick) {
    var bg = document.createElement('div');
    bg.className = 'sheet-bg';
    var groups = { ar: [], eu: [], af: [], as: [], am: [], world: [] };
    L.forEach(function (l) { (groups[l.group] = groups[l.group] || []).push(l); });
    var titles = { ar: isAr() ? 'عربي' : 'Arab', eu: isAr() ? 'أوروبا' : 'Europe', af: isAr() ? 'أفريقيا' : 'Africa', as: isAr() ? 'آسيا' : 'Asia', am: isAr() ? 'الأمريكتان' : 'Americas', world: isAr() ? 'عالمي' : 'World' };
    var h = '<div class="sheet"><div class="grab"></div><h3>' + esc(t('leagues')) + '</h3>';
    ['ar', 'eu', 'af', 'as', 'am', 'world'].forEach(function (g) {
      if (!groups[g] || !groups[g].length) return;
      h += '<div class="gtitle">' + esc(titles[g]) + '</div><div class="lgrid">';
      groups[g].forEach(function (l) {
        h += '<div class="lopt' + (current === l.slug ? ' on' : '') + '" data-lp="' + esc(l.slug) + '">' +
          (l.logo ? '<img src="' + esc(l.logo) + '" alt="" loading="lazy">' : '') + '<span>' + esc(isAr() ? l.ar : l.en) + '</span></div>';
      });
      h += '</div>';
    });
    bg.innerHTML = h + '</div>';
    document.body.appendChild(bg);
    bg.addEventListener('click', function (e) {
      if (e.target === bg) { bg.remove(); return; }
      var it = e.target.closest('[data-lp]');
      if (it) { bg.remove(); onPick(it.getAttribute('data-lp')); }
    });
  }
  function leagueChipsBar(current, kind) {
    var l = BY_SLUG[current];
    var h = '<div class="chips">';
    h += '<button class="chip on" data-pick="1">' + (l && l.logo ? '<img src="' + esc(l.logo) + '" alt="">' : '') + esc(leagueName(current)) + ' ▾</button>';
    h += '<a class="chip" href="#/scorers/' + esc(current) + '">' + esc(t('scorers')) + '</a>';
    h += '<a class="chip" href="#/standings/' + esc(current) + '">' + esc(t('table')) + '</a>';
    h += '<a class="chip" href="#/news/' + esc(current) + '">' + esc(t('news')) + '</a>';
    h += '</div>';
    return h;
  }

  function renderStandings(slug) {
    slug = slug || defaultLeague();
    localStorage.setItem('el.league', slug);
    view.innerHTML = topbar() + '<div style="padding:6px 14px 0"><div class="gtitle" style="padding-top:6px">' + esc(t('table')) + '</div>' +
      leagueChipsBar(slug) + '<div id="sbody">' + loading() + '</div></div>' + tabbar('table');
    document.querySelector('[data-pick]').onclick = function () {
      leaguePicker(slug, function (s) { go('#/standings/' + s); });
    };
    var key = 'std-' + slug;
    var done = S.data[key];
    if (done) { paintStandings(done, slug); return; }
    espnStandings(slug).then(function (j) { S.data[key] = j; paintStandings(j, slug); })
      .catch(function () { var b = document.getElementById('sbody'); if (b) b.innerHTML = emptyBox(t('noData')); });
  }
  function paintStandings(j, slug) {
    var b = document.getElementById('sbody');
    if (!b) return;
    var entries = getStandingsEntries(j);
    if (!entries.length) { b.innerHTML = emptyBox(t('noData')); return; }
    b.innerHTML = standingsTable(entries, { limit: 40 });
  }

  function renderScorers(slug) {
    slug = slug || defaultLeague();
    localStorage.setItem('el.league', slug);
    view.innerHTML = topbar() + '<div style="padding:6px 14px 0"><div class="gtitle" style="padding-top:6px">' + esc(t('scorers')) + '</div>' +
      leagueChipsBar(slug) + '<div id="sbody">' + loading() + '</div></div>' + tabbar('table');
    document.querySelector('[data-pick]').onclick = function () { leaguePicker(slug, function (s) { go('#/scorers/' + s); }); };
    var key = 'stats-' + slug;
    var done = S.data[key];
    function paint(st) {
      var b = document.getElementById('sbody');
      if (!b) return;
      if (!st) { b.innerHTML = emptyBox(t('noData')); return; }
      var groups = st.stats || [];
      var goal = groups.filter(function (g) { return /goal/i.test(g.name || ''); })[0] || groups[0];
      var assist = groups.filter(function (g) { return /assist/i.test(g.name || ''); })[0];
      var h = '';
      if (goal) h += scorersList(goal, t('scorers'));
      if (assist) h += scorersList(assist, t('assists'));
      b.innerHTML = h || emptyBox(t('noData'));
    }
    if (done) { paint(done); return; }
    espnStats(slug).then(function (j) { S.data[key] = j; paint(j); }).catch(function () { paint(null); });
  }

  function renderNews(slug) {
    slug = slug || '';
    view.innerHTML = topbar() + '<div style="padding:6px 14px 0"><div class="gtitle" style="padding-top:6px">' +
      esc(slug ? t('latestNews') + ' ' + leagueName(slug) : t('news')) + '</div>' +
      (slug ? leagueChipsBar(slug) : '<div class="chips"><button class="chip" data-pick="1">' + esc(t('allLeagues')) + ' ▾</button></div>') +
      '<div id="nbody">' + loading() + '</div></div>' + tabbar('news');
    var pick = document.querySelector('[data-pick]');
    if (pick) pick.onclick = function () { leaguePicker(slug, function (s) { go('#/news/' + s); }); };
    var key = 'news-' + (slug || 'all');
    function paint(st) {
      var b = document.getElementById('nbody');
      if (!b) return;
      var arts = ((st || {}).articles || []);
      if (!arts.length) { b.innerHTML = emptyBox(t('noData')); return; }
      b.innerHTML = '<div class="nlist">' + arts.slice(0, 30).map(newsCard).join('') + '</div>';
      document.querySelectorAll('[data-ext]').forEach(function (a) {
        a.onclick = function () { window.open(a.getAttribute('data-ext'), '_blank'); };
      });
    }
    if (S.data[key]) { paint(S.data[key]); return; }
    espnNews(slug).then(function (j) { S.data[key] = j; paint(j); }).catch(function () { paint(null); });
  }

  function renderComp() {
    var groups = { ar: [], eu: [], af: [], as: [], am: [], world: [] };
    L.forEach(function (l) { (groups[l.group] = groups[l.group] || []).push(l); });
    var titles = { ar: isAr() ? 'البطولات العربية' : 'Arab competitions', eu: isAr() ? 'أوروبا' : 'Europe', af: isAr() ? 'أفريقيا' : 'Africa', as: isAr() ? 'آسيا وأستراليا' : 'Asia & Australia', am: isAr() ? 'الأمريكتان' : 'Americas', world: isAr() ? 'بطولات عالمية' : 'World' };
    var h = topbar() + '<div style="padding:0 14px"><div class="gtitle" style="padding-top:6px">' + esc(t('comp')) + '</div>';
    ['ar', 'eu', 'af', 'as', 'am', 'world'].forEach(function (g) {
      if (!groups[g] || !groups[g].length) return;
      h += '<div class="gtitle">' + esc(titles[g]) + '</div><div class="clist">';
      groups[g].forEach(function (l) {
        h += '<a class="crow" href="#/league/' + esc(l.slug) + '">' +
          (l.logo ? '<img src="' + esc(l.logo) + '" alt="" loading="lazy">' : '') +
          '<div class="cn">' + esc(isAr() ? l.ar : l.en) + '</div><div class="chev">‹</div></a>';
      });
      h += '</div>';
    });
    view.innerHTML = h + '</div>' + tabbar('comp');
  }

  function renderLeague(slug) {
    var l = BY_SLUG[slug];
    if (!l) { renderComp(); return; }
    localStorage.setItem('el.league', slug);
    view.innerHTML = topbar() + '<div style="padding:6px 14px 0">' +
      '<div class="ghead" style="margin-bottom:10px">' + (l.logo ? '<img class="glogo" src="' + esc(l.logo) + '" alt="">' : '') +
      '<div class="gname">' + esc(leagueName(slug)) + '</div></div>' +
      '<div class="chips"><a class="chip" href="#/standings/' + esc(slug) + '">' + esc(t('table')) + '</a>' +
      '<a class="chip" href="#/scorers/' + esc(slug) + '">' + esc(t('scorers')) + '</a>' +
      '<a class="chip" href="#/news/' + esc(slug) + '">' + esc(t('news')) + '</a>' +
      '<a class="chip" href="#/matches">' + esc(t('matches')) + '</a></div>' +
      '<div id="lbody">' + loading() + '</div></div>' + tabbar('comp');
    function paint(j) {
      var b = document.getElementById('lbody');
      if (!b) return;
      var entries = getStandingsEntries(j);
      b.innerHTML = entries.length ? standingsTable(entries, { limit: 20 }) : emptyBox(t('noData'));
    }
    if (S.data['std-' + slug]) { paint(S.data['std-' + slug]); return; }
    espnStandings(slug).then(function (j) { S.data['std-' + slug] = j; paint(j); }).catch(function () { paint(null); });
  }

  function renderMore() {
    var h = topbar() + '<div style="padding:6px 14px 0"><div class="gtitle" style="padding-top:6px">' + esc(t('more')) + '</div>' +
      '<div class="info">' +
      '<div class="setrow"><div><div class="sk">' + esc(t('lang')) + '</div><div class="sd">' + (isAr() ? 'العربية' : 'English') + '</div></div>' +
      '<div class="seg"><button class="' + (isAr() ? 'on' : '') + '" data-lang="ar">عربي</button><button class="' + (!isAr() ? 'on' : '') + '" data-lang="en">EN</button></div></div>' +
      '<div class="setrow"><div><div class="sk">' + esc(t('theme')) + '</div><div class="sd">' + esc(t(S.theme === 'dark' ? 'dark' : 'light')) + '</div></div>' +
      '<div class="seg"><button class="' + (S.theme === 'dark' ? 'on' : '') + '" data-theme="dark">' + esc(t('dark')) + '</button><button class="' + (S.theme === 'light' ? 'on' : '') + '" data-theme="light">' + esc(t('light')) + '</button></div></div>' +
      '<a class="setrow" href="#/contest" style="color:inherit"><div><div class="sk">' + esc(t('contests')) + '</div><div class="sd">' + esc(t('contestsSub')) + '</div></div><div class="chev" style="color:var(--dim2)">‹</div></a>' +
      '<div class="setrow" id="row-install"><div><div class="sk">' + esc(t('install')) + '</div><div class="sd">' + esc(t('installSub')) + '</div></div>' +
      '<div class="chev" style="color:var(--dim2)">‹</div></div>' +
      '<div class="setrow" id="row-share"><div><div class="sk">' + esc(t('share')) + '</div><div class="sd">' + esc(t('shareSub')) + '</div></div>' +
      '<div class="chev" style="color:var(--dim2)">‹</div></div>' +
      '</div>' +
      '<div class="gtitle">' + esc(t('about')) + '</div><div class="about">' + esc(t('aboutTxt')) + '</div>' +
      '<span class="sig">' + esc(t('madeBy')) + '</span>' +
      '</div>' + tabbar('more');
    view.innerHTML = h;
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.onclick = function () { setLang(b.getAttribute('data-lang')); }; });
    document.querySelectorAll('[data-theme]').forEach(function (b) { b.onclick = function () { setTheme(b.getAttribute('data-theme')); }; });
    document.getElementById('row-install').onclick = doInstall;
    document.getElementById('row-share').onclick = function () {
      var url = location.origin + location.pathname;
      if (navigator.share) navigator.share({ title: 'ELNagar 90', url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('✓ ' + url); });
    };
  }
  window.EL_API = { S: S, t: t, esc: esc, isAr: isAr, teamName: teamName, topbar: topbar, tabbar: tabbar, toast: toast, go: go, loading: loading, emptyBox: emptyBox, view: view, isoOf: isoOf, timeStr: timeStr, leagueName: leagueName, pad: pad };
  window.EL_ROUTE = route;
})();
/* ELNagar 90 - app */
(function () {
  'use strict';

  var L = window.EL.LEAGUES, LBID = window.EL.LEAGUE_BY_ID, TAR = window.EL.TEAM_AR;
  var BY_SLUG = {};
  L.forEach(function (l) { BY_SLUG[l.slug] = l; });

  var AR = {
    matches: 'المباريات', news: 'الأخبار', comp: 'المسابقة', table: 'الترتيب', more: 'المزيد',
    all: 'كل المباريات', live: 'جارية الآن', done: 'انتهت', soon: 'لم تبدأ',
    today: 'مباريات اليوم', sub: 'نتائج ومواعيد المباريات بتوقيت القاهرة',
    noMatches: 'لا توجد مباريات في هذا اليوم', loadErr: 'تعذر تحميل البيانات', retry: 'إعادة',
    details: 'التفاصيل', lineup: 'التشكيلة المتوقعة', scorers: 'الهدافون',
    matchInfo: 'معلومات اللقاء', compName: 'البطولة', round: 'الجولة', stadium: 'ملعب المباراة',
    channel: 'القناة الناقلة', matchTime: 'وقت المباراة', matchDate: 'تاريخ المباراة',
    attendance: 'الحضور', last5: 'آخر 5 لقاءات لكل فريق', form: 'الحالة',
    team: 'الفريق', played: 'لعب', win: 'ف', draw: 'ت', loss: 'خ', goals: 'أهداف', diff: 'الفرق', pts: 'نقاط',
    pos: 'ت', player: 'اللاعب', goalShort: 'هدف', assists: 'صناعة',
    noData: 'البيانات غير متاحة لهذه المباراة', noLineup: 'التشكيلة لم تُعلن بعد',
    filter: 'تصفية', status: 'الحالة', leagues: 'البطولات', apply: 'تطبيق', clear: 'مسح',
    lang: 'اللغة', theme: 'المظهر', dark: 'ليلي', light: 'نهاري', install: 'تثبيت التطبيق',
    installSub: 'أضف الموقع كتطبيق على شاشتك', installHint: 'من قائمة المتصفح اختر "إضافة إلى الشاشة الرئيسية"',
    share: 'مشاركة الموقع', shareSub: 'ابعت لينك الموقع لأصحابك', about: 'عن الموقع',
    aboutTxt: 'النجار 90 - نتائج ومواعيد المباريات لحظة بلحظة، بالعربي والإنجليزي. البيانات من ESPN.',
    madeBy: 'Made by Youssef Elnagar', back: 'رجوع', allLeagues: 'كل البطولات',
    zoneUcl: 'أبطال أوروبا', zoneUel: 'الدوري الأوروبي', zoneRel: 'هبوط',
    kickoff: 'انطلاق المباراة', searchPh: 'ابحث عن فريق أو بطولة', search: 'بحث', noResults: 'لا نتائج',
    count: 'مباراة', liveNow: 'مباشر', updated: 'تحديث', error: 'خطأ', nextMatch: 'المباراة القادمة',
    standingsFor: 'ترتيب', topScorers: 'هدافو', latestNews: 'آخر الأخبار', moreNews: 'المزيد من الأخبار',
    pos1: 'حارس', posD: 'دفاع', posM: 'وسط', posF: 'هجوم', captain: 'القائد', num: 'الرقم'
  };
  var EN = {
    matches: 'Matches', news: 'News', comp: 'Competitions', table: 'Standings', more: 'More',
    all: 'All matches', live: 'Live now', done: 'Finished', soon: 'Not started',
    today: "Today's matches", sub: 'Fixtures and results, Cairo time',
    noMatches: 'No matches on this day', loadErr: 'Could not load data', retry: 'Retry',
    details: 'Details', lineup: 'Expected line-up', scorers: 'Top scorers',
    matchInfo: 'Match info', compName: 'Competition', round: 'Round', stadium: 'Stadium',
    channel: 'Broadcast', matchTime: 'Kick-off', matchDate: 'Date',
    attendance: 'Attendance', last5: 'Last 5 matches per team', form: 'Form',
    team: 'Team', played: 'P', win: 'W', draw: 'D', loss: 'L', goals: 'Goals', diff: 'GD', pts: 'Pts',
    pos: '#', player: 'Player', goalShort: 'goals', assists: 'assists',
    noData: 'No data available for this match', noLineup: 'Line-up not announced yet',
    filter: 'Filter', status: 'Status', leagues: 'Competitions', apply: 'Apply', clear: 'Clear',
    lang: 'Language', theme: 'Theme', dark: 'Dark', light: 'Light', install: 'Install app',
    installSub: 'Add the site to your home screen', installHint: 'Use your browser menu > Add to Home screen',
    share: 'Share the site', shareSub: 'Send the link to your friends', about: 'About',
    aboutTxt: 'ELNagar 90 - live football scores and fixtures in Arabic and English. Data from ESPN.',
    madeBy: 'Made by Youssef Elnagar', back: 'Back', allLeagues: 'All competitions',
    zoneUcl: 'Champions League', zoneUel: 'Europa League', zoneRel: 'Relegation',
    kickoff: 'Kick-off', searchPh: 'Search team or competition', search: 'Search', noResults: 'No results',
    count: 'matches', liveNow: 'LIVE', updated: 'updated', error: 'Error', nextMatch: 'Next match',
    standingsFor: 'Standings', topScorers: 'Top scorers', latestNews: 'Latest news', moreNews: 'More news',
    pos1: 'GK', posD: 'DEF', posM: 'MID', posF: 'ATT', captain: 'Captain', num: 'Number'
  };
  var DAYS = {
    ar: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };
  var MONTHS = {
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };

  var S = {
    lang: localStorage.getItem('el.lang') || 'ar',
    theme: localStorage.getItem('el.theme') || 'dark',
    date: null,
    status: 'all',
    leagueFilter: null,
    tab: 'details',
    side: 0,
    data: {},
    loading: {},
    errors: {},
    liveTimer: null,
    countTimer: null
  };

  function t(k) { return (S.lang === 'ar' ? AR : EN)[k] || k; }
  function isAr() { return S.lang === 'ar'; }

  function todayISO() {
    var d = new Date();
    return isoOf(d);
  }
  function isoOf(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function compact(iso) { return iso.replace(/-/g, ''); }
  function addDays(iso, n) {
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + n);
    return isoOf(d);
  }
  function dateParts(iso) {
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    return { d: d, day: DAYS[S.lang][d.getDay()], num: pad(p[2]) + '/' + pad(p[1]) + '/' + p[0], dd: pad(p[2]), mm: MONTHS[S.lang][p[1] - 1] };
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function teamName(en, ar) {
    if (!isAr()) return en || ar || '';
    if (ar) return ar;
    var v = TAR[en] || TAR[normalizeName(en)];
    return v || en || '';
  }
  function normalizeName(s) {
    if (!s) return '';
    var d = s.normalize ? s.normalize('NFD') : s;
    return d.replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function leagueName(slug) {
    var l = BY_SLUG[slug];
    if (!l) return slug || '';
    return isAr() ? l.ar : l.en;
  }
  function timeStr(d) {
    var dt = new Date(d);
    var h = dt.getHours(), m = dt.getMinutes();
    var ap = h < 12 ? (isAr() ? 'ص' : 'AM') : (isAr() ? 'م' : 'PM');
    var hh = h % 12; if (hh === 0) hh = 12;
    return hh + ':' + pad(m) + ' ' + ap;
  }
  function clockText(sec) {
    sec = Math.max(0, Math.floor(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return pad(h) + ' : ' + pad(m) + ' : ' + pad(s);
  }

  /* ---------------- data layer ---------------- */
  var memCache = {};

  function cacheGet(key, ttl) {
    var m = memCache[key];
    if (m && Date.now() - m.at < ttl) return Promise.resolve(m.val);
    try {
      var raw = sessionStorage.getItem('el.' + key);
      if (raw) {
        var o = JSON.parse(raw);
        if (Date.now() - o.at < ttl) { memCache[key] = o; return Promise.resolve(o.val); }
      }
    } catch (e) {}
    return null;
  }
  function cachePut(key, val) {
    var o = { at: Date.now(), val: val };
    memCache[key] = o;
    try { sessionStorage.setItem('el.' + key, JSON.stringify(o)); } catch (e) {}
  }
  function getJSON(url, ttl) {
    ttl = ttl || 20000;
    var key = url;
    var hit = cacheGet(key, ttl);
    if (hit) return hit;
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) { cachePut(key, j); return j; });
  }
  function espnScoreboard(dateISO) {
    return getJSON('https://site.api.espn.com/apis/site/v2/sports/soccer/all/scoreboard?dates=' + compact(dateISO), 15000);
  }
  function espnSummary(slug, id) {
    return getJSON('https://site.api.espn.com/apis/site/v2/sports/soccer/' + (slug || 'all') + '/summary?event=' + id, 20000);
  }
  function espnStandings(slug) {
    return getJSON('https://site.api.espn.com/apis/v2/sports/soccer/' + slug + '/standings', 300000);
  }
  function espnStats(slug) {
    return getJSON('https://site.web.api.espn.com/apis/site/v2/sports/soccer/' + slug + '/statistics', 300000);
  }
  function espnNews(slug) {
    return getJSON('https://site.api.espn.com/apis/site/v2/sports/soccer/' + (slug || 'all') + '/news', 180000);
  }
  function tsdbDay(dateISO) {
    return getJSON('https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d=' + dateISO + '&s=Soccer', 60000);
  }

  /* ---------------- normalise ---------------- */
  function leagueIdOf(ev) {
    var m = /~l:(\d+)~/.exec(ev.uid || '');
    if (m) return m[1];
    var c = (ev.competitions || [{}])[0];
    var m2 = /~l:(\d+)~/.exec(c.uid || '');
    return m2 ? m2[1] : null;
  }
  function sideOf(comp, ha) {
    var list = comp.competitors || [];
    for (var i = 0; i < list.length; i++) if (list[i].homeAway === ha) return list[i];
    return list[ha === 'home' ? 0 : 1] || {};
  }
  function cardsOf(comp) {
    var out = { home: { y: 0, r: 0 }, away: { y: 0, r: 0 } };
    (comp.details || []).forEach(function (d) {
      var red = d.redCard || (d.type && /red/i.test(d.type.text || ''));
      var yellow = d.yellowCard || (d.type && /yellow/i.test(d.type.text || ''));
      if (!red && !yellow) return;
      var tm = d.team ? d.team.id : null;
      var ha = null;
      (comp.competitors || []).forEach(function (c) { if (c.team && c.team.id === tm) ha = c.homeAway; });
      if (!ha) return;
      if (red) out[ha].r++; else out[ha].y++;
    });
    return out;
  }
  function normMatch(ev) {
    var comp = (ev.competitions || [{}])[0];
    var st = comp.status || ev.status || {};
    var ty = st.type || {};
    var lid = leagueIdOf(ev);
    var slug = LBID[lid] || null;
    var h = sideOf(comp, 'home'), a = sideOf(comp, 'away');
    var cards = cardsOf(comp);
    var bcast = ((comp.broadcasts || [])[0] || {}).names || [];
    var round = '';
    (comp.notes || []).some(function (n) { if (n.type === 'event' || n.headline) { round = n.headline || ''; return true; } return false; });
    return {
      id: ev.id, slug: slug, leagueId: lid,
      leagueAr: slug && BY_SLUG[slug] ? BY_SLUG[slug].ar : '',
      leagueEn: slug && BY_SLUG[slug] ? BY_SLUG[slug].en : '',
      leagueLogo: slug && BY_SLUG[slug] ? BY_SLUG[slug].logo : '',
      date: ev.date || comp.date,
      state: ty.state || 'pre',
      statusText: ty.shortDetail || ty.detail || '',
      detail: ty.detail || '',
      clock: st.displayClock || '',
      minute: liveMinute(st, ty),
      home: {
        id: h.team ? h.team.id : '', name: h.team ? h.team.displayName : '',
        short: h.team ? (h.team.shortDisplayName || h.team.name) : '',
        logo: h.team ? h.team.logo : '', score: h.score, winner: !!h.winner,
        form: h.form || '', red: cards.home.r
      },
      away: {
        id: a.team ? a.team.id : '', name: a.team ? a.team.displayName : '',
        short: a.team ? (a.team.shortDisplayName || a.team.name) : '',
        logo: a.team ? a.team.logo : '', score: a.score, winner: !!a.winner,
        form: a.form || '', red: cards.away.r
      },
      venue: (comp.venue || {}).fullName || '',
      city: ((comp.venue || {}).address || {}).city || '',
      round: round, broadcast: bcast.join(', ')
    };
  }
  function liveMinute(st, ty) {
    if (!ty || ty.state !== 'in') return '';
    var c = st.clock || 0;
    var m = Math.floor(c / 60);
    var p = st.period || 1;
    if (p === 1) return Math.min(m, 45) + "'";
    if (p === 2) return Math.max(45, Math.min(m, 90)) + "'";
    return st.displayClock || '';
  }
  function normTsdb(ev) {
    var st = (ev.strStatus || '').toUpperCase();
    var state = st === 'FT' || st === 'AET' || st === 'PEN' ? 'post' : (st && st !== 'NS' ? 'in' : 'pre');
    var hs = ev.intHomeScore, as = ev.intAwayScore;
    return {
      id: 'tsdb-' + ev.idEvent, slug: 'egy.1', leagueId: '4829',
      leagueAr: 'الدوري المصري', leagueEn: 'Egyptian Premier League',
      leagueLogo: (BY_SLUG['egy.1'] || {}).logo || '',
      date: ev.strTimestamp ? ev.strTimestamp + 'Z' : ev.dateEvent + 'T' + (ev.strTime || '00:00:00') + 'Z',
      state: state, statusText: st === 'FT' ? 'FT' : (st || 'NS'), detail: st, clock: '', minute: '',
      home: { id: ev.idHomeTeam, name: ev.strHomeTeam, short: ev.strHomeTeam, logo: ev.strHomeTeamBadge || '', score: hs, winner: hs != null && as != null && +hs > +as, form: '', red: 0 },
      away: { id: ev.idAwayTeam, name: ev.strAwayTeam, short: ev.strAwayTeam, logo: ev.strAwayTeamBadge || '', score: as, winner: hs != null && as != null && +as > +hs, form: '', red: 0 },
      venue: ev.strVenue || '', city: ev.strCountry || '', round: ev.intRound ? String(ev.intRound) : '', broadcast: '', tsdb: true
    };
  }

  /* ---------------- router ---------------- */
  var view = document.getElementById('view');
  function go(hash) { location.hash = hash; }
  function parseHash() {
    var h = (location.hash || '#/matches').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    return { name: parts[0] || 'matches', a: parts[1] || '', b: parts[2] || '' };
  }
  function route() {
    var r = parseHash();
    clearTimers();
    if (r.name === 'match') { renderMatch(r.a, r.b); return; }
    if (r.name === 'standings') { renderStandings(r.a); return; }
    if (r.name === 'scorers') { renderScorers(r.a); return; }
    if (r.name === 'news') { renderNews(r.a); return; }
    if (r.name === 'comp') { renderComp(); return; }
    if (r.name === 'more') { renderMore(); return; }
    if (r.name === 'league') { renderLeague(r.a); return; }
    renderMatches();
  }
  function clearTimers() {
    if (S.liveTimer) { clearInterval(S.liveTimer); S.liveTimer = null; }
    if (S.countTimer) { clearInterval(S.countTimer); S.countTimer = null; }
  }

  /* ---------------- shell bits ---------------- */
  function tabbar(active) {
    var items = [
      { k: 'matches', h: '#/matches', label: t('matches'), d: 'M4 7h16M4 12h16M4 17h10' },
      { k: 'news', h: '#/news', label: t('news'), d: 'M5 4h11a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2V4zM18 8h2v9a2 2 0 0 1-2 2M8 8h6M8 12h6M8 16h4' },
      { k: 'comp', h: '#/comp', label: t('comp'), d: 'M8 4h8v4a4 4 0 0 1-8 0V4zM8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M10 16h4M9 20h6M12 13v3' },
      { k: 'table', h: '#/standings/' + defaultLeague(), label: t('table'), d: 'M4 20V10M10 20V4M16 20v-7M22 20H2' },
      { k: 'more', h: '#/more', label: t('more'), d: 'M6 8h14M6 8a2 2 0 1 0 0-.001M18 16H4M18 16a2 2 0 1 0 0-.001' }
    ];
    var h = '<nav class="tabbar">';
    items.forEach(function (it) {
      h += '<a href="' + it.h + '" class="' + (active === it.k ? 'on' : '') + '">' +
        '<svg viewBox="0 0 24 24"><path d="' + it.d + '"/></svg><span>' + esc(it.label) + '</span></a>';
    });
    return h + '</nav>';
  }
  function defaultLeague() {
    return localStorage.getItem('el.league') || 'eng.1';
  }
  function topbar(extra) {
    var h = '<header class="topbar"><a class="brand" href="#/matches">' +
      '<img class="brand-mark" src="favicon.svg" alt=""><span class="brand-txt">ELNagar 90<small>LIVE SCORES</small></span></a>' +
      '<div class="tb-actions">';
    if (extra) h += extra;
    h += '<button class="chip-btn accent" id="btn-install"><svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/></svg>' + esc(t('install')) + '</button>' +
      '<button class="chip-btn" id="btn-lang">' + (isAr() ? 'EN' : 'ع') + '</button></div></header>';
    return h;
  }
  function errBar(key) {
    if (!S.errors[key]) return '';
    return '<div class="errbar"><span>' + esc(t('loadErr')) + '</span><button data-retry="' + esc(key) + '">' + esc(t('retry')) + '</button></div>';
  }
  function loading() { return '<div class="skel"></div><div class="skel"></div><div class="skel"></div>'; }
  function emptyBox(msg) {
    return '<div class="empty"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><div>' + esc(msg) + '</div></div>';
  }
  function toast(msg) {
    var el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('on');
    setTimeout(function () { el.classList.remove('on'); }, 1800);
  }

  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', boot);

  function boot() {
    document.documentElement.setAttribute('data-theme', S.theme);
    document.documentElement.setAttribute('dir', isAr() ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', S.lang);
    if (!location.hash) location.hash = '#/matches';
    route();
    document.body.addEventListener('click', onDocClick);
    setupInstall();
  }

  function onDocClick(e) {
    var el = e.target.closest('[data-retry]');
    if (el) { S.errors[el.getAttribute('data-retry')] = false; route(); return; }
    var lang = e.target.closest('#btn-lang');
    if (lang) { setLang(isAr() ? 'en' : 'ar'); return; }
    var inst = e.target.closest('#btn-install');
    if (inst) { doInstall(); return; }
    var nav = e.target.closest('[data-nav]');
    if (nav) { S.date = addDays(S.date || todayISO(), +nav.getAttribute('data-nav')); renderMatches(); return; }
    var day = e.target.closest('[data-day]');
    if (day) { S.date = day.getAttribute('data-day'); renderMatches(); return; }
    var close = e.target.closest('[data-close]');
    if (close) { var bg = close.closest('.sheet-bg'); if (bg) bg.remove(); return; }
    var st = e.target.closest('[data-status]');
    if (st) { S.status = st.getAttribute('data-status'); renderMatches(); return; }
    var cl = e.target.closest('[data-clear-league]');
    if (cl) { S.leagueFilter = null; renderMatches(); return; }
    var dh = e.target.closest('[data-href]');
    if (dh) { go(dh.getAttribute('data-href')); return; }
  }

  function setLang(lang) {
    S.lang = lang; localStorage.setItem('el.lang', lang);
    document.documentElement.setAttribute('dir', isAr() ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    route();
  }
  function setTheme(th) {
    S.theme = th; localStorage.setItem('el.theme', th);
    document.documentElement.setAttribute('data-theme', th);
    route();
  }

  var deferredPrompt = null;
  function setupInstall() {
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredPrompt = e; });
  }
  function doInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () { deferredPrompt = null; });
    } else {
      toast(t('installHint'));
    }
  }

  /* views appended below */
  /* ---------------- matches list ---------------- */
  var PRIORITY = ['egy.1', 'ksa.1', 'uefa.champions', 'eng.1', 'esp.1', 'ita.1', 'ger.1', 'fra.1',
    'caf.champions', 'uefa.europa', 'por.1', 'ned.1', 'tur.1', 'eng.2', 'esp.2', 'ita.2', 'ger.2'];

  function scorePill(m) {
    if (m.state === 'pre') return '<div class="mscore soon">' + esc(timeStr(m.date)) + '</div>';
    var hs = m.home.score == null ? '-' : m.home.score;
    var as = m.away.score == null ? '-' : m.away.score;
    var cls = m.state === 'in' ? 'mscore live' : 'mscore';
    var h = '<div class="' + cls + '"><b>' + esc(hs) + '</b><i>-</i><b>' + esc(as) + '</b></div>';
    if (m.state === 'in') h += '<div class="mmin">' + esc(m.minute || m.statusText || '') + '</div>';
    else h += '<div class="mmin ft">' + esc(m.statusText || '') + '</div>';
    return h;
  }
  function teamCell(side, m, align) {
    var nm = teamName(side.name);
    var lose = m.state === 'post' && side.score != null && !side.winner && String(m.home.score) !== String(m.away.score);
    var h = '<div class="side ' + align + '">';
    var name = '<span class="mname' + (lose ? ' lose' : '') + '">' + esc(nm) + '</span>';
    var img = side.logo ? '<img class="mlogo" src="' + esc(side.logo) + '" alt="" loading="lazy">' : '';
    var red = side.red ? '<span class="redcard"></span>' : '';
    if (align === 'away') h += red + name + img;
    else h += img + red + name;
    return h + '</div>';
  }
  function matchRow(m) {
    return '<div class="mrow" data-href="#/match/' + esc(m.slug || 'all') + '/' + esc(m.id) + '">' +
      teamCell(m.home, m, 'home') + '<div class="mid">' + scorePill(m) + '</div>' + teamCell(m.away, m, 'away') + '</div>';
  }
  function ringHtml(m) {
    var min = parseInt(String(m.minute || '0'), 10) || 0;
    var frac = Math.max(0.05, Math.min(1, min / 90));
    var C = 2 * Math.PI * 26;
    return '<div class="ring"><svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="26" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="4"/>' +
      '<circle cx="31" cy="31" r="26" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" ' +
      'stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - frac)).toFixed(1) + '"/></svg>' +
      '<span class="rv">' + esc(m.minute || m.statusText || '') + '</span></div>';
  }
  function featured(m) {
    var h = '<div class="feat" data-href="#/match/' + esc(m.slug || 'all') + '/' + esc(m.id) + '">';
    h += '<div class="fteam">' + (m.home.logo ? '<img src="' + esc(m.home.logo) + '" alt="" loading="lazy">' : '') + '<span>' + esc(teamName(m.home.name)) + '</span></div>';
    h += '<div class="fmid">';
    if (m.state === 'in') {
      h += '<div class="fscore">' + esc(m.home.score == null ? '-' : m.home.score) + ' - ' + esc(m.away.score == null ? '-' : m.away.score) + '</div>' + ringHtml(m);
    } else if (m.state === 'post') {
      h += '<div class="fscore">' + esc(m.home.score == null ? '-' : m.home.score) + ' - ' + esc(m.away.score == null ? '-' : m.away.score) + '</div><div class="mmin ft">' + esc(m.statusText || '') + '</div>';
    } else {
      h += '<div class="fscore" style="font-size:16px">' + esc(timeStr(m.date)) + '</div><div class="mmin ft">' + esc(t('soon')) + '</div>';
    }
    h += '</div>';
    h += '<div class="fteam">' + (m.away.logo ? '<img src="' + esc(m.away.logo) + '" alt="" loading="lazy">' : '') + '<span>' + esc(teamName(m.away.name)) + '</span></div>';
    return h + '</div>';
  }
  function pickFeatured(list) {
    var live = list.filter(function (m) { return m.state === 'in'; });
    if (live.length) return live[0];
    var pre = list.filter(function (m) { return m.state === 'pre'; }).sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
    if (pre.length) return pre[0];
    return list[list.length - 1];
  }
  function groupBlock(slug, list) {
    var l = BY_SLUG[slug];
    var logo = (l && l.logo) || (list[0] && list[0].leagueLogo) || '';
    var nm = l ? leagueName(slug) : ((list[0] && (isAr() ? list[0].leagueAr : list[0].leagueEn)) || t('allLeagues'));
    var h = '<div class="group"><div class="ghead" data-href="#/league/' + esc(slug) + '">' +
      (logo ? '<img class="glogo" src="' + esc(logo) + '" alt="" loading="lazy">' : '') +
      '<div class="gname">' + esc(nm) + '</div><div class="gcount">' + list.length + '</div><div class="gdots">•••</div></div>';
    var feat = pickFeatured(list);
    var rest = list.filter(function (m) { return m !== feat; });
    if (feat) h += featured(feat);
    rest.forEach(function (m) { h += matchRow(m); });
    return h + '</div>';
  }
  function orderGroups(slugs) {
    return slugs.sort(function (a, b) {
      var ia = PRIORITY.indexOf(a), ib = PRIORITY.indexOf(b);
      if (ia < 0) ia = 99 + L.findIndex(function (x) { return x.slug === a; });
      if (ib < 0) ib = 99 + L.findIndex(function (x) { return x.slug === b; });
      return ia - ib;
    });
  }

  function renderMatches() {
    S.date = S.date || todayISO();
    var d = dateParts(S.date);
    var strip = '';
    for (var i = -4; i <= 4; i++) {
      var iso = addDays(S.date, i), p = dateParts(iso);
      strip += '<button class="day' + (iso === S.date ? ' on' : '') + '" data-day="' + iso + '"><span>' + esc(p.day) + '</span><b>' + esc(p.dd) + '</b></button>';
    }
    var chips = '<div class="chips">';
    ['all', 'live', 'pre', 'post'].forEach(function (k) {
      chips += '<button class="chip' + (S.status === k ? ' on' : '') + '" data-status="' + k + '">' + esc(t(k === 'post' ? 'done' : k === 'pre' ? 'soon' : k)) + '</button>';
    });
    if (S.leagueFilter) chips += '<button class="chip on" data-clear-league="1">' + esc(leagueName(S.leagueFilter)) + ' ✕</button>';
    chips += '</div>';

    view.innerHTML = topbar() +
      '<div class="datenav">' +
      '<button class="icon-btn" data-nav="-1" aria-label="prev"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<button class="date-pill" id="date-pill"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>' +
      esc(d.day + '، ' + d.num) + '</button>' +
      '<button class="icon-btn" data-nav="1" aria-label="next"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<button class="icon-btn" id="btn-search" aria-label="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></button>' +
      '<button class="icon-btn dot-red" id="btn-filter" aria-label="filter"><svg viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4"/></svg></button>' +
      '</div>' +
      '<div class="daystrip">' + strip + '</div>' + chips +
      '<div id="list">' + loading() + '</div>' +
      tabbar('matches');
    bindMatches();
    loadMatches();
  }

  function bindMatches() {
    var sf = document.getElementById('btn-search'); if (sf) sf.onclick = openSearch;
    var ff = document.getElementById('btn-filter'); if (ff) ff.onclick = openFilter;
  }

  function loadMatches() {
    var date = S.date;
    S.errors.matches = false;
    Promise.all([
      espnScoreboard(date).then(function (j) { return (j.events || []).map(normMatch); }).catch(function () { S.errors.matches = true; return []; }),
      tsdbDay(date).then(function (j) {
        return ((j && j.events) || []).filter(function (e) { return String(e.idLeague) === '4829'; }).map(normTsdb);
      }).catch(function () { return []; })
    ]).then(function (res) {
      if (S.date !== date) return;
      var all = res[0].concat(res[1]);
      S.all = all;
      S.tsdb = res[1];
      paintList(all);
      var hasLive = all.some(function (m) { return m.state === 'in'; });
      if (hasLive && !S.liveTimer) {
        S.liveTimer = setInterval(function () {
          espnScoreboard(date).then(function (j) {
            var fresh = (j.events || []).map(normMatch).concat(S.tsdb || []);
            S.all = fresh; paintList(fresh);
          }).catch(function () {});
        }, 20000);
      }
    });
  }

  function paintList(all) {
    var list = document.getElementById('list');
    if (!list) return;
    var out = all;
    if (S.status !== 'all') out = out.filter(function (m) { return m.state === S.status; });
    if (S.leagueFilter) out = out.filter(function (m) { return m.slug === S.leagueFilter; });
    if (!out.length) {
      list.innerHTML = errBar('matches') + emptyBox(t('noMatches'));
      return;
    }
    var groups = {};
    out.forEach(function (m) { var k = m.slug || 'other'; (groups[k] = groups[k] || []).push(m); });
    var slugs = orderGroups(Object.keys(groups));
    var html = '';
    slugs.forEach(function (s) {
      groups[s].sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
      html += groupBlock(s, groups[s]);
    });
    list.innerHTML = errBar('matches') + html;
  }

  function openSearch() {
    var bg = document.createElement('div');
    bg.className = 'sheet-bg';
    bg.innerHTML = '<div class="sheet"><div class="grab"></div><h3>' + esc(t('search')) + '</h3>' +
      '<input id="q" placeholder="' + esc(t('searchPh')) + '" style="width:100%;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--txt);padding:0 12px;font-size:14px;font-weight:700">' +
      '<div id="qres" style="margin-top:10px"></div></div>';
    document.body.appendChild(bg);
    bg.addEventListener('click', function (e) {
      if (e.target === bg) { bg.remove(); return; }
      var row = e.target.closest('[data-href]');
      if (row) { bg.remove(); go(row.getAttribute('data-href')); }
    });
    var q = bg.querySelector('#q'), res = bg.querySelector('#qres');
    function draw() {
      var v = normalizeName(q.value);
      if (!v) { res.innerHTML = ''; return; }
      var hits = (S.all || []).filter(function (m) {
        return normalizeName(m.home.name).indexOf(v) >= 0 || normalizeName(m.away.name).indexOf(v) >= 0 ||
          normalizeName(teamName(m.home.name)).indexOf(v) >= 0 || normalizeName(teamName(m.away.name)).indexOf(v) >= 0 ||
          normalizeName(leagueName(m.slug)).indexOf(v) >= 0;
      }).slice(0, 30);
      res.innerHTML = hits.length ? hits.map(matchRow).join('') : emptyBox(t('noResults'));
    }
    q.addEventListener('input', draw);
    setTimeout(function () { q.focus(); }, 60);
  }

  function openFilter() {
    var bg = document.createElement('div');
    bg.className = 'sheet-bg';
    var leagues = {};
    (S.all || []).forEach(function (m) { if (m.slug) leagues[m.slug] = true; });
    var slugs = orderGroups(Object.keys(leagues));
    var h = '<div class="sheet"><div class="grab"></div><h3>' + esc(t('filter')) + '</h3><div class="chips" style="flex-wrap:wrap">';
    ['all', 'live', 'pre', 'post'].forEach(function (k) {
      h += '<button class="chip' + (S.status === k ? ' on' : '') + '" data-fs="' + k + '">' + esc(t(k === 'post' ? 'done' : k === 'pre' ? 'soon' : k)) + '</button>';
    });
    h += '</div><div class="gtitle">' + esc(t('leagues')) + '</div><div class="lgrid">';
    h += '<div class="lopt' + (!S.leagueFilter ? ' on' : '') + '" data-fl="">' + esc(t('allLeagues')) + '</div>';
    slugs.forEach(function (s) {
      var l = BY_SLUG[s];
      h += '<div class="lopt' + (S.leagueFilter === s ? ' on' : '') + '" data-fl="' + esc(s) + '">' +
        (l && l.logo ? '<img src="' + esc(l.logo) + '" alt="">' : '') + '<span>' + esc(leagueName(s)) + '</span></div>';
    });
    h += '</div><div class="btnrow"><button class="btn" data-close="1">' + esc(t('clear')) + '</button>' +
      '<button class="btn primary" data-close="1">' + esc(t('apply')) + '</button></div></div>';
    bg.innerHTML = h;
    document.body.appendChild(bg);
    bg.addEventListener('click', function (e) {
      if (e.target === bg) { bg.remove(); return; }
      var fs = e.target.closest('[data-fs]');
      if (fs) { S.status = fs.getAttribute('data-fs'); bg.remove(); renderMatches(); return; }
      var fl = e.target.closest('[data-fl]');
      if (fl) { S.leagueFilter = fl.getAttribute('data-fl') || null; bg.remove(); renderMatches(); return; }
      var cl = e.target.closest('[data-close]');
      if (cl) { bg.remove(); }
    });
  }
  /* ---------------- match page ---------------- */
  function getStandingsEntries(st) {
    if (!st) return [];
    var groups = st.groups || (st.children || []).map(function (c) { return c; });
    var out = [];
    (groups || []).forEach(function (g) {
      var s = g.standings || g;
      var entries = s.entries || [];
      entries.forEach(function (e) { out.push(e); });
    });
    if (!out.length && st.standings && st.standings.entries) out = st.standings.entries;
    return out;
  }
  function statVal(e, name) {
    var v = '';
    (e.stats || []).forEach(function (s) { if (s.name === name) v = s.displayValue != null ? s.displayValue : s.value; });
    return v;
  }
  function standingsTable(entries, opts) {
    opts = opts || {};
    var h = '<div class="tblwrap"><table class="tbl"><thead><tr>' +
      '<th>' + esc(t('pos')) + '</th><th class="tm">' + esc(t('team')) + '</th>' +
      '<th>' + esc(t('played')) + '</th><th>' + esc(t('win')) + '</th><th>' + esc(t('draw')) + '</th><th>' + esc(t('loss')) + '</th>' +
      '<th>' + esc(t('goals')) + '</th><th>' + esc(t('diff')) + '</th><th>' + esc(t('pts')) + '</th></tr></thead><tbody>';
    entries.slice(0, opts.limit || 40).forEach(function (e, i) {
      var rank = statVal(e, 'rank') || (i + 1);
      var gf = statVal(e, 'pointsFor'), ga = statVal(e, 'pointsAgainst');
      var zone = '';
      var rk = parseInt(rank, 10);
      if (rk <= 4) zone = 'zone1'; else if (rk === 5 || rk === 6) zone = 'zone2';
      var total = entries.length;
      if (total > 10 && rk > total - 3) zone = 'zone4';
      h += '<tr class="' + zone + '"><td class="rank">' + esc(rank) + '</td>' +
        '<td class="tm"><div class="tt">' + (e.team && e.team.logos && e.team.logos[0] ? '<img src="' + esc(e.team.logos[0].href) + '" alt="" loading="lazy">' : '') +
        '<span>' + esc(teamName(e.team ? e.team.displayName : '')) + '</span></div></td>' +
        '<td>' + esc(statVal(e, 'gamesPlayed')) + '</td><td>' + esc(statVal(e, 'wins')) + '</td>' +
        '<td>' + esc(statVal(e, 'ties')) + '</td><td>' + esc(statVal(e, 'losses')) + '</td>' +
        '<td>' + esc(gf) + ':' + esc(ga) + '</td><td>' + esc(statVal(e, 'pointDifferential')) + '</td>' +
        '<td class="pts">' + esc(statVal(e, 'points')) + '</td></tr>';
    });
    h += '</tbody></table></div>';
    if (!opts.noLegend) {
      h += '<div class="legend"><span><i style="background:var(--blue)"></i>' + esc(t('zoneUcl')) + '</span>' +
        '<span><i style="background:#e8710a"></i>' + esc(t('zoneUel')) + '</span>' +
        '<span><i style="background:var(--red)"></i>' + esc(t('zoneRel')) + '</span></div>';
    }
    return h;
  }

  function formationLines(f) {
    return String(f || '').split('-').map(function (x) { return parseInt(x, 10); }).filter(function (n) { return n > 0; });
  }
  function initials(name) {
    var parts = String(name || '').trim().split(/\s+/);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2);
    return (parts[0][0] || '') + (parts[parts.length - 1][0] || '');
  }
  function pitchHtml(roster, formation) {
    var starters = (roster || []).filter(function (r) { return r.starter; });
    if (!starters.length) return '<div class="empty">' + esc(t('noLineup')) + '</div>';
    var lines = formationLines(formation);
    var byPlace = {};
    starters.forEach(function (r) { var p = parseInt(r.formationPlace, 10); if (p) byPlace[p] = r; });
    var placed = [];
    var yOf = [88, 72, 55, 36, 15];
    if (lines.length && Object.keys(byPlace).length >= 8) {
      var idx = 2;
      lines.forEach(function (count, li) {
        for (var i = 0; i < count; i++) {
          var p = byPlace[idx + i];
          if (p) placed.push({ p: p, x: (i + 0.5) / count * 100, y: yOf[Math.min(li + 1, 4)] });
        }
        idx += count;
      });
      if (byPlace[1]) placed.push({ p: byPlace[1], x: 50, y: 96 });
    } else {
      var groups = { G: [], D: [], M: [], F: [] };
      starters.forEach(function (r) {
        var ab = ((r.position || {}).abbreviation || 'M').toUpperCase();
        var k = ab.indexOf('G') === 0 ? 'G' : (ab.indexOf('D') === 0 ? 'D' : (ab.indexOf('F') === 0 || ab.indexOf('S') === 0 ? 'F' : 'M'));
        groups[k].push(r);
      });
      [['G', 96], ['D', 74], ['M', 48], ['F', 18]].forEach(function (g) {
        var arr = groups[g[0]];
        arr.forEach(function (r, i) { placed.push({ p: r, x: (i + 0.5) / arr.length * 100, y: g[1] }); });
      });
    }
    var h = '<div class="pitch"><div class="mark box-top"></div><div class="mark box-bot"></div>' +
      '<div class="mark box-top2"></div><div class="mark box-bot2"></div><div class="mark half"></div><div class="mark circle"></div>';
    placed.forEach(function (it) {
      var a = it.p.athlete || {};
      var nm = a.displayName || a.shortName || '';
      var short = nm.split(' ').slice(-1)[0] || nm;
      h += '<div class="pl" style="left:' + it.x.toFixed(1) + '%;top:' + it.y.toFixed(1) + '%">' +
        '<div class="av">' + esc(initials(nm)) + (it.p.jersey ? '<span class="num">' + esc(it.p.jersey) + '</span>' : '') + '</div>' +
        '<div class="pn">' + esc(short) + '</div></div>';
    });
    if (formation) h += '<div class="fname">' + esc(formation) + '</div>';
    return h + '</div>';
  }

  function renderMatch(slug, id) {
    S.matchSlug = slug; S.matchId = id; S.tab = 'details'; S.side = 0;
    var isTsdb = String(id).indexOf('tsdb-') === 0;
    view.innerHTML = topbar() + '<div class="mhead"><button class="icon-btn" onclick="history.back()">' +
      '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<div class="lp"><span>' + esc(leagueName(slug)) + '</span></div>' +
      '<button class="icon-btn" id="btn-share"><svg viewBox="0 0 24 24"><path d="M8 12l8-4M8 12l8 4M6 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM22 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM22 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"/></svg></button></div>' +
      '<div id="mbody">' + loading() + '</div>' + tabbar('matches');

    if (isTsdb) {
      loadTsdbMatch(id.replace('tsdb-', ''));
      return;
    }
    espnSummary(slug, id).then(function (d) {
      S.summary = d;
      paintMatch(d);
    }).catch(function () {
      var box = document.getElementById('mbody');
      if (box) box.innerHTML = emptyBox(t('noData'));
    });
  }

  function loadTsdbMatch(eid) {
    getJSON('https://www.thesportsdb.com/api/v1/json/123/lookupevent.php?id=' + eid, 60000).then(function (j) {
      var ev = (j.events || [])[0];
      if (!ev) throw new Error('none');
      var m = normTsdb(ev);
      var box = document.getElementById('mbody');
      var rows = '<div class="info">' +
        row('compName', leagueName('egy.1')) +
        (m.round ? row('round', m.round) : '') +
        (m.venue ? row('stadium', m.venue) : '') +
        row('matchTime', timeStr(m.date)) +
        row('matchDate', dateStr(m.date)) + '</div>';
      box.innerHTML = heroHtml(m) + '<div class="sect">' + esc(t('matchInfo')) + '</div>' + rows +
        '<div class="mrow-note">' + esc(t('noData')) + '</div>';
    }).catch(function () {
      var box = document.getElementById('mbody');
      if (box) box.innerHTML = emptyBox(t('noData'));
    });
  }
  function row(k, v) {
    if (!v) return '';
    return '<div class="irow"><span class="k">' + esc(t(k)) + '</span><span class="v">' + esc(v) + '</span></div>';
  }
  function dateStr(d) {
    var p = dateParts(new Date(d).getFullYear() + '-' + pad(new Date(d).getMonth() + 1) + '-' + pad(new Date(d).getDate()));
    return p.day + ' ( ' + p.num + ' )';
  }
  function gmtOffset() {
    var off = -new Date().getTimezoneOffset() / 60;
    return 'GMT ' + (off >= 0 ? '+' : '') + off;
  }

  function heroHtml(m) {
    var h = '<div class="mhero">';
    h += '<div class="ht">' + (m.home.logo ? '<img src="' + esc(m.home.logo) + '" alt="">' : '') + '<span>' + esc(teamName(m.home.name)) + '</span></div>';
    h += '<div class="hm">';
    if (m.state === 'pre') {
      h += '<div class="ko">' + esc(timeStr(m.date)) + '</div><div class="cd" id="countdown">-- : -- : --</div>';
    } else {
      h += '<div class="bigscore">' + esc(m.home.score == null ? '-' : m.home.score) + ' - ' + esc(m.away.score == null ? '-' : m.away.score) + '</div>' +
        '<div class="st' + (m.state === 'post' ? ' ft' : '') + '">' + esc(m.state === 'in' ? (m.minute || m.statusText || t('live')) : (m.statusText || 'FT')) + '</div>';
    }
    h += '</div>';
    h += '<div class="ht">' + (m.away.logo ? '<img src="' + esc(m.away.logo) + '" alt="">' : '') + '<span>' + esc(teamName(m.away.name)) + '</span></div>';
    return h + '</div>';
  }

  function paintMatch(d) {
    var comp = ((d.header || {}).competitions || [{}])[0];
    var st = comp.status || {};
    var ty = st.type || {};
    var hc = {}, ac = {};
    (comp.competitors || []).forEach(function (c) { if (c.homeAway === 'home') hc = c; else ac = c; });
    var m = {
      id: S.matchId, slug: S.matchSlug,
      date: comp.date || new Date().toISOString(),
      state: ty.state || 'pre', statusText: ty.shortDetail || ty.detail || '', detail: ty.detail || '',
      minute: liveMinute(st, ty),
      home: { name: hc.team ? hc.team.displayName : '', logo: hc.team ? (hc.team.logo || (hc.team.logos || [{}])[0].href) : '', score: hc.score, winner: !!hc.winner, form: hc.form || '' },
      away: { name: ac.team ? ac.team.displayName : '', logo: ac.team ? (ac.team.logo || (ac.team.logos || [{}])[0].href) : '', score: ac.score, winner: !!ac.winner, form: ac.form || '' }
    };
    S.match = m;
    var gi = d.gameInfo || {};
    var venue = (gi.venue || {}).fullName || '';
    var bcast = (d.broadcasts || []).map(function (b) { return (b.media || {}).name || (b.media || {}).callLetters; }).filter(Boolean).join(', ');
    var round = ((comp.notes || [])[0] || {}).headline || '';
    var tabs = [['details', t('details')], ['lineup', t('lineup')], ['standings', t('table')], ['scorers', t('scorers')], ['news', t('news')]];
    var tabHtml = '<div class="tabs">' + tabs.map(function (x) {
      return '<button class="tab' + (S.tab === x[0] ? ' on' : '') + '" data-tab="' + x[0] + '">' + esc(x[1]) + '</button>';
    }).join('') + '</div>';

    view.innerHTML = topbar() + '<div class="mhead"><button class="icon-btn" onclick="history.back()">' +
      '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<div class="lp">' + (BY_SLUG[S.matchSlug] && BY_SLUG[S.matchSlug].logo ? '<img src="' + esc(BY_SLUG[S.matchSlug].logo) + '" alt="">' : '') +
      '<span>' + esc(leagueName(S.matchSlug)) + '</span></div>' +
      '<button class="icon-btn" id="btn-share"><svg viewBox="0 0 24 24"><path d="M8 12l8-4M8 12l8 4"/></svg></button></div>' +
      heroHtml(m) + tabHtml + '<div id="tabbody"></div>' + tabbar('matches');

    var share = document.getElementById('btn-share');
    if (share) share.onclick = function () {
      var url = location.href;
      if (navigator.share) { navigator.share({ title: 'ELNagar 90', url: url }).catch(function () {}); }
      else if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { toast('✓'); }); }
    };
    document.querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { S.tab = b.getAttribute('data-tab'); document.querySelectorAll('[data-tab]').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); paintTab(d, { venue: venue, bcast: bcast, round: round }); };
    });
    paintTab(d, { venue: venue, bcast: bcast, round: round });
    startCountdown(m);
  }

  function startCountdown(m) {
    if (S.countTimer) { clearInterval(S.countTimer); S.countTimer = null; }
    if (m.state !== 'pre') return;
    var el = document.getElementById('countdown');
    if (!el) return;
    function tick() {
      var diff = (new Date(m.date) - new Date()) / 1000;
      if (diff <= 0) { el.textContent = t('liveNow'); return; }
      el.textContent = clockText(diff);
    }
    tick();
    S.countTimer = setInterval(tick, 1000);
  }

  function paintTab(d, extra) {
    var body = document.getElementById('tabbody');
    if (!body) return;
    if (S.tab === 'details') body.innerHTML = detailsTab(d, extra);
    else if (S.tab === 'lineup') body.innerHTML = lineupTab(d);
    else if (S.tab === 'standings') body.innerHTML = standingsTab();
    else if (S.tab === 'scorers') body.innerHTML = scorersTab();
    else body.innerHTML = newsTab();
    if (S.tab === 'lineup') {
      document.querySelectorAll('[data-side]').forEach(function (b) {
        b.onclick = function () { S.side = +b.getAttribute('data-side'); paintTab(d, extra); };
      });
    }
    if (S.tab === 'news') {
      document.querySelectorAll('[data-ext]').forEach(function (a) {
        a.onclick = function () { window.open(a.getAttribute('data-ext'), '_blank'); };
      });
    }
  }

  function formChips(f) {
    if (!f) return '';
    return '<div class="form">' + String(f).split('').map(function (c) {
      return '<i class="' + (c === 'W' ? 'W' : c === 'D' ? 'D' : 'L') + '">' + (c === 'W' ? (isAr() ? 'ف' : 'W') : c === 'D' ? (isAr() ? 'ت' : 'D') : (isAr() ? 'خ' : 'L')) + '</i>';
    }).join('') + '</div>';
  }
  function detailsTab(d, extra) {
    var m = S.match;
    var h = '<div class="sect">' + esc(t('matchInfo')) + '</div><div class="info">';
    h += row('compName', leagueName(S.matchSlug));
    if (extra.round) h += row('round', extra.round);
    if (extra.venue) h += row('stadium', extra.venue);
    if (extra.bcast) h += row('channel', extra.bcast);
    h += row('matchTime', timeStr(m.date) + ' ( ' + gmtOffset() + ' )');
    h += row('matchDate', dateStr(m.date));
    var att = ((d.gameInfo || {}).attendance);
    if (att) h += row('attendance', String(att));
    h += '</div>';
    h += '<div class="sect">' + esc(t('last5')) + '</div><div class="last5">';
    [[m.home, m.home.form], [m.away, m.away.form]].forEach(function (pair) {
      var tm = pair[0];
      h += '<div><div class="l5t">' + (tm.logo ? '<img src="' + esc(tm.logo) + '" alt="">' : '') + '<b>' + esc(teamName(tm.name)) + '</b></div>' +
        '<div style="margin-top:8px">' + (formChips(pair[1]) || '<span style="font-size:12px;color:var(--dim)">' + esc(t('noData')) + '</span>') + '</div></div>';
    });
    h += '</div>';
    return h;
  }

  function lineupTab(d) {
    var rosters = d.rosters || [];
    if (rosters.length < 2) return '<div class="empty">' + esc(t('noLineup')) + '</div>';
    var idx = Math.min(S.side, rosters.length - 1);
    var r = rosters[idx];
    var home = r.homeAway === 'home';
    var other = rosters[1 - idx];
    var h = '<div class="switch">';
    h += '<button data-side="0" class="' + (idx === 0 ? 'on' : '') + '">' + esc(teamName((rosters[0].team || {}).displayName)) + '</button>';
    h += '<button data-side="1" class="' + (idx === 1 ? 'on' : '') + '">' + esc(teamName((rosters[1].team || {}).displayName)) + '</button>';
    h += '</div><div class="pitchwrap">' + pitchHtml(r.roster, r.formation) + '</div>';
    var subs = (r.roster || []).filter(function (x) { return !x.starter; });
    if (subs.length) {
      h += '<div class="sect">' + esc(isAr() ? 'البدلاء' : 'Substitutes') + '</div><div class="slist">';
      subs.forEach(function (x) {
        var a = x.athlete || {};
        h += '<div class="srow"><div class="r">' + esc(x.jersey || '') + '</div><div class="pn">' + esc(teamName(a.displayName || '')) +
          '<small>' + esc(((x.position || {}).displayName) || '') + '</small></div></div>';
      });
      h += '</div>';
    }
    return h;
  }

  function standingsTab() {
    var slug = S.matchSlug;
    var el = 'std-' + slug;
    var st = S.data[el];
    if (st === undefined) {
      espnStandings(slug).then(function (j) { S.data[el] = j; paintTab(S.summary, S.extra || {}); }).catch(function () { S.data[el] = null; paintTab(S.summary, S.extra || {}); });
      return loading();
    }
    if (!st) return '<div class="empty">' + esc(t('noData')) + '</div>';
    var entries = getStandingsEntries(st.children ? { children: st.children } : st);
    if (!entries.length) return '<div class="empty">' + esc(t('noData')) + '</div>';
    return '<div class="sect">' + esc(t('standingsFor') + ' ' + leagueName(slug)) + '</div>' + standingsTable(entries, { limit: 24 });
  }

  function scorersTab() {
    var slug = S.matchSlug;
    var key = 'stats-' + slug;
    var st = S.data[key];
    if (st === undefined) {
      espnStats(slug).then(function (j) { S.data[key] = j; paintTab(S.summary, S.extra || {}); }).catch(function () { S.data[key] = null; paintTab(S.summary, S.extra || {}); });
      return loading();
    }
    if (!st) return '<div class="empty">' + esc(t('noData')) + '</div>';
    var groups = st.stats || [];
    var goal = groups.filter(function (g) { return /goal/i.test(g.name || ''); })[0] || groups[0];
    var assist = groups.filter(function (g) { return /assist/i.test(g.name || ''); })[0];
    var h = '';
    if (goal) h += scorersList(goal, t('scorers'));
    if (assist) h += scorersList(assist, t('assists'));
    return h || '<div class="empty">' + esc(t('noData')) + '</div>';
  }
  function scorersList(group, title) {
    var h = '<div class="sect">' + esc(title) + '</div><div class="slist">';
    (group.leaders || []).slice(0, 20).forEach(function (l, i) {
      var a = l.athlete || {};
      var tm = (a.team || {}).displayName || '';
      var logo = (a.team || {}).logo || ((a.team || {}).logos || [{}])[0].href || '';
      h += '<div class="srow"><div class="r">' + (i + 1) + '</div><div class="pn">' + esc(teamName(a.displayName || '')) +
        '<small>' + esc(teamName(tm)) + '</small></div>' + (logo ? '<img src="' + esc(logo) + '" alt="" loading="lazy">' : '') +
        '<div class="val">' + esc(l.value != null ? Math.round(l.value) : '') + '</div></div>';
    });
    return h + '</div>';
  }

  function newsTab() {
    var slug = S.matchSlug;
    var key = 'news-' + slug;
    var st = S.data[key];
    if (st === undefined) {
      espnNews(slug).then(function (j) { S.data[key] = j; paintTab(S.summary, S.extra || {}); }).catch(function () { S.data[key] = null; paintTab(S.summary, S.extra || {}); });
      return loading();
    }
    var arts = ((st || {}).articles || []);
    var matchArts = ((S.summary || {}).news || {}).articles || [];
    var all = matchArts.concat(arts).slice(0, 15);
    if (!all.length) return '<div class="empty">' + esc(t('noData')) + '</div>';
    return '<div class="nlist" style="margin-top:12px">' + all.map(newsCard).join('') + '</div>';
  }
  function newsCard(a) {
    var img = ((a.images || [])[0] || {}).url || '';
    var url = ((a.links || {}).web || {}).href || ((a.links || {}).mobile || {}).href || '';
    return '<div class="ncard"' + (url ? ' data-ext="' + esc(url) + '"' : '') + '>' +
      (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : '') +
      '<div class="nt"><h4>' + esc(a.headline || '') + '</h4><p>' + esc(a.description || '') + '</p>' +
      '<div class="src">' + esc(a.byline || 'ESPN') + '</div></div></div>';
  }
  /* ---------------- standings / scorers / news / comps / more ---------------- */
  function leaguePicker(current, onPick) {
    var bg = document.createElement('div');
    bg.className = 'sheet-bg';
    var groups = { ar: [], eu: [], af: [], as: [], am: [], world: [] };
    L.forEach(function (l) { (groups[l.group] = groups[l.group] || []).push(l); });
    var titles = { ar: isAr() ? 'عربي' : 'Arab', eu: isAr() ? 'أوروبا' : 'Europe', af: isAr() ? 'أفريقيا' : 'Africa', as: isAr() ? 'آسيا' : 'Asia', am: isAr() ? 'الأمريكتان' : 'Americas', world: isAr() ? 'عالمي' : 'World' };
    var h = '<div class="sheet"><div class="grab"></div><h3>' + esc(t('leagues')) + '</h3>';
    ['ar', 'eu', 'af', 'as', 'am', 'world'].forEach(function (g) {
      if (!groups[g] || !groups[g].length) return;
      h += '<div class="gtitle">' + esc(titles[g]) + '</div><div class="lgrid">';
      groups[g].forEach(function (l) {
        h += '<div class="lopt' + (current === l.slug ? ' on' : '') + '" data-lp="' + esc(l.slug) + '">' +
          (l.logo ? '<img src="' + esc(l.logo) + '" alt="" loading="lazy">' : '') + '<span>' + esc(isAr() ? l.ar : l.en) + '</span></div>';
      });
      h += '</div>';
    });
    bg.innerHTML = h + '</div>';
    document.body.appendChild(bg);
    bg.addEventListener('click', function (e) {
      if (e.target === bg) { bg.remove(); return; }
      var it = e.target.closest('[data-lp]');
      if (it) { bg.remove(); onPick(it.getAttribute('data-lp')); }
    });
  }
  function leagueChipsBar(current, kind) {
    var l = BY_SLUG[current];
    var h = '<div class="chips">';
    h += '<button class="chip on" data-pick="1">' + (l && l.logo ? '<img src="' + esc(l.logo) + '" alt="">' : '') + esc(leagueName(current)) + ' ▾</button>';
    h += '<a class="chip" href="#/scorers/' + esc(current) + '">' + esc(t('scorers')) + '</a>';
    h += '<a class="chip" href="#/standings/' + esc(current) + '">' + esc(t('table')) + '</a>';
    h += '<a class="chip" href="#/news/' + esc(current) + '">' + esc(t('news')) + '</a>';
    h += '</div>';
    return h;
  }

  function renderStandings(slug) {
    slug = slug || defaultLeague();
    localStorage.setItem('el.league', slug);
    view.innerHTML = topbar() + '<div style="padding:6px 14px 0"><div class="gtitle" style="padding-top:6px">' + esc(t('table')) + '</div>' +
      leagueChipsBar(slug) + '<div id="sbody">' + loading() + '</div></div>' + tabbar('table');
    document.querySelector('[data-pick]').onclick = function () {
      leaguePicker(slug, function (s) { go('#/standings/' + s); });
    };
    var key = 'std-' + slug;
    var done = S.data[key];
    if (done) { paintStandings(done, slug); return; }
    espnStandings(slug).then(function (j) { S.data[key] = j; paintStandings(j, slug); })
      .catch(function () { var b = document.getElementById('sbody'); if (b) b.innerHTML = emptyBox(t('noData')); });
  }
  function paintStandings(j, slug) {
    var b = document.getElementById('sbody');
    if (!b) return;
    var entries = getStandingsEntries(j);
    if (!entries.length) { b.innerHTML = emptyBox(t('noData')); return; }
    b.innerHTML = standingsTable(entries, { limit: 40 });
  }

  function renderScorers(slug) {
    slug = slug || defaultLeague();
    localStorage.setItem('el.league', slug);
    view.innerHTML = topbar() + '<div style="padding:6px 14px 0"><div class="gtitle" style="padding-top:6px">' + esc(t('scorers')) + '</div>' +
      leagueChipsBar(slug) + '<div id="sbody">' + loading() + '</div></div>' + tabbar('table');
    document.querySelector('[data-pick]').onclick = function () { leaguePicker(slug, function (s) { go('#/scorers/' + s); }); };
    var key = 'stats-' + slug;
    var done = S.data[key];
    function paint(st) {
      var b = document.getElementById('sbody');
      if (!b) return;
      if (!st) { b.innerHTML = emptyBox(t('noData')); return; }
      var groups = st.stats || [];
      var goal = groups.filter(function (g) { return /goal/i.test(g.name || ''); })[0] || groups[0];
      var assist = groups.filter(function (g) { return /assist/i.test(g.name || ''); })[0];
      var h = '';
      if (goal) h += scorersList(goal, t('scorers'));
      if (assist) h += scorersList(assist, t('assists'));
      b.innerHTML = h || emptyBox(t('noData'));
    }
    if (done) { paint(done); return; }
    espnStats(slug).then(function (j) { S.data[key] = j; paint(j); }).catch(function () { paint(null); });
  }

  function renderNews(slug) {
    slug = slug || '';
    view.innerHTML = topbar() + '<div style="padding:6px 14px 0"><div class="gtitle" style="padding-top:6px">' +
      esc(slug ? t('latestNews') + ' ' + leagueName(slug) : t('news')) + '</div>' +
      (slug ? leagueChipsBar(slug) : '<div class="chips"><button class="chip" data-pick="1">' + esc(t('allLeagues')) + ' ▾</button></div>') +
      '<div id="nbody">' + loading() + '</div></div>' + tabbar('news');
    var pick = document.querySelector('[data-pick]');
    if (pick) pick.onclick = function () { leaguePicker(slug, function (s) { go('#/news/' + s); }); };
    var key = 'news-' + (slug || 'all');
    function paint(st) {
      var b = document.getElementById('nbody');
      if (!b) return;
      var arts = ((st || {}).articles || []);
      if (!arts.length) { b.innerHTML = emptyBox(t('noData')); return; }
      b.innerHTML = '<div class="nlist">' + arts.slice(0, 30).map(newsCard).join('') + '</div>';
      document.querySelectorAll('[data-ext]').forEach(function (a) {
        a.onclick = function () { window.open(a.getAttribute('data-ext'), '_blank'); };
      });
    }
    if (S.data[key]) { paint(S.data[key]); return; }
    espnNews(slug).then(function (j) { S.data[key] = j; paint(j); }).catch(function () { paint(null); });
  }

  function renderComp() {
    var groups = { ar: [], eu: [], af: [], as: [], am: [], world: [] };
    L.forEach(function (l) { (groups[l.group] = groups[l.group] || []).push(l); });
    var titles = { ar: isAr() ? 'البطولات العربية' : 'Arab competitions', eu: isAr() ? 'أوروبا' : 'Europe', af: isAr() ? 'أفريقيا' : 'Africa', as: isAr() ? 'آسيا وأستراليا' : 'Asia & Australia', am: isAr() ? 'الأمريكتان' : 'Americas', world: isAr() ? 'بطولات عالمية' : 'World' };
    var h = topbar() + '<div style="padding:0 14px"><div class="gtitle" style="padding-top:6px">' + esc(t('comp')) + '</div>';
    ['ar', 'eu', 'af', 'as', 'am', 'world'].forEach(function (g) {
      if (!groups[g] || !groups[g].length) return;
      h += '<div class="gtitle">' + esc(titles[g]) + '</div><div class="clist">';
      groups[g].forEach(function (l) {
        h += '<a class="crow" href="#/league/' + esc(l.slug) + '">' +
          (l.logo ? '<img src="' + esc(l.logo) + '" alt="" loading="lazy">' : '') +
          '<div class="cn">' + esc(isAr() ? l.ar : l.en) + '</div><div class="chev">‹</div></a>';
      });
      h += '</div>';
    });
    view.innerHTML = h + '</div>' + tabbar('comp');
  }

  function renderLeague(slug) {
    var l = BY_SLUG[slug];
    if (!l) { renderComp(); return; }
    localStorage.setItem('el.league', slug);
    view.innerHTML = topbar() + '<div style="padding:6px 14px 0">' +
      '<div class="ghead" style="margin-bottom:10px">' + (l.logo ? '<img class="glogo" src="' + esc(l.logo) + '" alt="">' : '') +
      '<div class="gname">' + esc(leagueName(slug)) + '</div></div>' +
      '<div class="chips"><a class="chip" href="#/standings/' + esc(slug) + '">' + esc(t('table')) + '</a>' +
      '<a class="chip" href="#/scorers/' + esc(slug) + '">' + esc(t('scorers')) + '</a>' +
      '<a class="chip" href="#/news/' + esc(slug) + '">' + esc(t('news')) + '</a>' +
      '<a class="chip" href="#/matches">' + esc(t('matches')) + '</a></div>' +
      '<div id="lbody">' + loading() + '</div></div>' + tabbar('comp');
    function paint(j) {
      var b = document.getElementById('lbody');
      if (!b) return;
      var entries = getStandingsEntries(j);
      b.innerHTML = entries.length ? standingsTable(entries, { limit: 20 }) : emptyBox(t('noData'));
    }
    if (S.data['std-' + slug]) { paint(S.data['std-' + slug]); return; }
    espnStandings(slug).then(function (j) { S.data['std-' + slug] = j; paint(j); }).catch(function () { paint(null); });
  }

  function renderMore() {
    var h = topbar() + '<div style="padding:6px 14px 0"><div class="gtitle" style="padding-top:6px">' + esc(t('more')) + '</div>' +
      '<div class="info">' +
      '<div class="setrow"><div><div class="sk">' + esc(t('lang')) + '</div><div class="sd">' + (isAr() ? 'العربية' : 'English') + '</div></div>' +
      '<div class="seg"><button class="' + (isAr() ? 'on' : '') + '" data-lang="ar">عربي</button><button class="' + (!isAr() ? 'on' : '') + '" data-lang="en">EN</button></div></div>' +
      '<div class="setrow"><div><div class="sk">' + esc(t('theme')) + '</div><div class="sd">' + esc(t(S.theme === 'dark' ? 'dark' : 'light')) + '</div></div>' +
      '<div class="seg"><button class="' + (S.theme === 'dark' ? 'on' : '') + '" data-theme="dark">' + esc(t('dark')) + '</button><button class="' + (S.theme === 'light' ? 'on' : '') + '" data-theme="light">' + esc(t('light')) + '</button></div></div>' +
      '<div class="setrow" id="row-install"><div><div class="sk">' + esc(t('install')) + '</div><div class="sd">' + esc(t('installSub')) + '</div></div>' +
      '<div class="chev" style="color:var(--dim2)">‹</div></div>' +
      '<div class="setrow" id="row-share"><div><div class="sk">' + esc(t('share')) + '</div><div class="sd">' + esc(t('shareSub')) + '</div></div>' +
      '<div class="chev" style="color:var(--dim2)">‹</div></div>' +
      '</div>' +
      '<div class="gtitle">' + esc(t('about')) + '</div><div class="about">' + esc(t('aboutTxt')) + '</div>' +
      '<span class="sig">' + esc(t('madeBy')) + '</span>' +
      '</div>' + tabbar('more');
    view.innerHTML = h;
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.onclick = function () { setLang(b.getAttribute('data-lang')); }; });
    document.querySelectorAll('[data-theme]').forEach(function (b) { b.onclick = function () { setTheme(b.getAttribute('data-theme')); }; });
    document.getElementById('row-install').onclick = doInstall;
    document.getElementById('row-share').onclick = function () {
      var url = location.origin + location.pathname;
      if (navigator.share) navigator.share({ title: 'ELNagar 90', url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('✓ ' + url); });
    };
  }
})();
