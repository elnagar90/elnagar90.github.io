/* ELNagar 90 - contests (predictions) with Google/Facebook sign-in */
(function () {
  'use strict';
  var A = window.EL_API;
  if (!A) return;
  var esc = A.esc, isAr = A.isAr, pad = A.pad;
  /* The ten competitions this page covers, by their ESPN league id (the `l:` part of an
     event uid). egy.1 has no fixtures in the free feed, so it never shows up here. */
  var LEAGUES = {
    '700': 'eng.1', '740': 'esp.1', '730': 'ita.1', '720': 'ger.1', '710': 'fra.1',
    '775': 'uefa.champions', '776': 'uefa.europa', '21231': 'ksa.1', '2391': 'caf.champions'
  };
  /* ESPN answers a one-day date, and rejects a multi-day range with 400, so the round is
     built one day at a time. The `all` scoreboard returns every competition in a single
     response, which keeps it to 13 requests instead of one per league per day. */
  var ESPN_ROUND = 'https://site.api.espn.com/apis/site/v2/sports/soccer/all/scoreboard?limit=1000&dates=';
  var ROUND_DAYS = 6;
  var FB_VER = '10.12.2';

  var TX = {
    ar: {
      title: 'المسابقات', sub: 'توقّع نتيجة كل مباراة قبل ما تبدأ، وخد نقطة على كل توقع صح',
      signIn: 'سجّل دخولك عشان تشارك', google: 'الدخول بجوجل', facebook: 'الدخول بفيسبوك', out: 'تسجيل الخروج',
      tabPick: 'توقّع', tabMine: 'توقعاتي', tabBoard: 'المتصدرون',
      rules: 'كل توقع صح = 3 نقاط. التوقع يتقفل لحظة بداية المباراة. جولة جديدة كل أسبوع. نقاط بس، من غير أي جوائز مالية أو اشتراك.',
      privacy: 'الخصوصية: بنحفظ اسمك وصورتك من حساب جوجل، وتوقعاتك. مفيش بيانات تانية ومش بنشاركها مع أي حد تاني.',
      visible: 'اسمك وصورتك من حسابك هيظهروا لبقية اللاعبين في جدول المتصدرين.',
      deleteMe: 'مسح بياناتي', home: 'فوز', draw: 'تعادل', away: 'فوز',
      locked: 'اتقفل', picked: 'توقعك', noMatches: 'مفيش مباريات متاحة للتوقع دلوقتي',
      noPicks: 'لسه ماتوقعتش أي مباراة', rank: 'الترتيب', player: 'اللاعب', pts: 'نقاط', hit: 'صح',
      week: 'جولة الأسبوع', saved: 'تم حفظ توقعك', needLogin: 'سجّل دخولك الأول', err: 'حصلت مشكلة، جرّب تاني',
      loadingLb: 'جاري حساب المتصدرين', noBoard: 'لسه مفيش نتائج في الجولة دي', correct: 'صح', wrong: 'غلط', pending: 'في الانتظار',
      fbSoon: 'الدخول بفيسبوك هيتفعّل قريبًا', banner: 'مسابقات النجار 90: توقّع واكسب نقاط',
      delDone: 'تم مسح بياناتك وحسابك',
      delPartial: 'اتمسحت توقعاتك واسمك من المسابقات، بس حساب الدخول لسه موجود. سجّل دخول تاني واضغط مسح بياناتي تاني عشان يتمسح خالص.',
      delAsk: 'هيتمسح حسابك وتوقعاتك خالص. متأكد؟'
    },
    en: {
      title: 'Contests', sub: 'Predict each match before kick-off and earn a point for every right call',
      signIn: 'Sign in to play', google: 'Continue with Google', facebook: 'Continue with Facebook', out: 'Sign out',
      tabPick: 'Predict', tabMine: 'My picks', tabBoard: 'Leaderboard',
      rules: 'Each correct pick = 3 points. Picks lock at kick-off. A new round every week. Points only, no cash prizes and no entry fee.',
      privacy: 'Privacy: we store your name and photo from your Google account, plus your picks. Nothing else, and we share it with nobody else.',
      visible: 'Your name and photo from your account will be visible to other players on the leaderboard.',
      deleteMe: 'Delete my data', home: 'Win', draw: 'Draw', away: 'Win',
      locked: 'Locked', picked: 'Your pick', noMatches: 'No matches open for picks right now',
      noPicks: 'You have not made any picks yet', rank: 'Rank', player: 'Player', pts: 'Pts', hit: 'Hits',
      week: 'Weekly round', saved: 'Pick saved', needLogin: 'Sign in first', err: 'Something went wrong, try again',
      loadingLb: 'Calculating leaderboard', noBoard: 'No results in this round yet', correct: 'Correct', wrong: 'Wrong', pending: 'Pending',
      fbSoon: 'Facebook sign-in is coming soon', banner: 'ELNagar 90 Contests: predict and earn points',
      delDone: 'Your data and account were deleted',
      delPartial: 'Your picks and your name were removed, but your sign-in account still exists. Sign in again and press delete again to remove it fully.',
      delAsk: 'This deletes your account and your picks. Are you sure?'
    }
  };
  function c(k) { return TX[isAr() ? 'ar' : 'en'][k] || k; }

  var st = { user: null, ready: false, tab: 'pick', matches: null, mine: {}, fb: null, loadingFb: null, week: weekKey(new Date()) };

  function weekKey(d) {
    var x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var day = x.getUTCDay() || 7;
    x.setUTCDate(x.getUTCDate() + 4 - day);
    var y0 = new Date(Date.UTC(x.getUTCFullYear(), 0, 1));
    var wk = Math.ceil(((x - y0) / 86400000 + 1) / 7);
    return x.getUTCFullYear() + '-W' + pad(wk);
  }

  /* ---------- firebase loader ---------- */
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
  }
  function loadFirebase() {
    if (st.loadingFb) return st.loadingFb;
    var base = 'https://www.gstatic.com/firebasejs/' + FB_VER + '/';
    st.loadingFb = loadScript('firebase-config.js').then(function () { return loadScript(base + 'firebase-app-compat.js'); })
      .then(function () { return Promise.all([loadScript(base + 'firebase-auth-compat.js'), loadScript(base + 'firebase-firestore-compat.js')]); })
      .then(function () {
        firebase.initializeApp(window.FB_CONFIG);
        st.fb = { auth: firebase.auth(), db: firebase.firestore() };
        st.redirectChecked = false;
        st.fb.auth.getRedirectResult().catch(function () { return null; }).then(function () {
          st.redirectChecked = true;
          failIntentIfStillOut();
        });
        st.fb.auth.onAuthStateChanged(function (u) {
          st.user = u; st.ready = true;
          var intent = sessionStorage.getItem('el.contestIntent') === '1';
          if (u) {
            saveProfile(u);
            sessionStorage.removeItem('el.contestIntent');
            if (intent && location.hash.indexOf('#/contest') !== 0) { A.go('#/contest'); return; }
          } else {
            failIntentIfStillOut();
          }
          if (location.hash.indexOf('#/contest') === 0) render(st.tab);
        });
      });
    return st.loadingFb;
  }
  /* only report a failed sign-in once the redirect result has been checked,
     so the first (signed-out) auth callback does not show a false error */
  function failIntentIfStillOut() {
    if (st.user || !st.redirectChecked) return;
    if (sessionStorage.getItem('el.contestIntent') !== '1') return;
    sessionStorage.removeItem('el.contestIntent');
    A.toast(c('err'));
  }
  function saveProfile(u) {
    st.fb.db.collection('players').doc(u.uid).set({
      name: (u.displayName || 'Player').slice(0, 40), photo: u.photoURL || '', updated: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }).catch(function () {});
  }

  /* ---------- matches ---------- */
  function ymd(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); }
  function leagueOf(ev) {
    var m = /~l:(\d+)~/.exec((ev && ev.uid) || '');
    return m ? (LEAGUES[m[1]] || '') : '';
  }
  function toMatch(ev, slug) {
    var comp = (ev.competitions || [])[0] || {}, cs = comp.competitors || [];
    var h = cs.filter(function (x) { return x.homeAway === 'home'; })[0] || {};
    var a = cs.filter(function (x) { return x.homeAway === 'away'; })[0] || {};
    var ty = (ev.status || {}).type || {}, when = ev.date || comp.date;
    if (!when || !ev.id || !h.team || !a.team) return null;
    var res = null;
    if (ty.state === 'post' && h.score != null && a.score != null) { res = +h.score > +a.score ? 'H' : (+h.score < +a.score ? 'A' : 'D'); }
    return {
      id: slug + ':' + ev.id, slug: slug, date: when, state: ty.state || 'pre', res: res,
      hs: h.score, as: a.score,
      home: { name: h.team.displayName || '', logo: h.team.logo || '' },
      away: { name: a.team.displayName || '', logo: a.team.logo || '' }
    };
  }
  function fetchRound() {
    if (st.matches) return Promise.resolve(st.matches);
    var now = Date.now(), days = [];
    for (var i = -ROUND_DAYS; i <= ROUND_DAYS; i++) days.push(ymd(new Date(now + i * 86400000)));
    return Promise.all(days.map(function (day) {
      return fetch(ESPN_ROUND + day, { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { return (d && d.events) || []; })
        .catch(function () { return []; });
    })).then(function (lists) {
      var seen = {}, all = [];
      [].concat.apply([], lists).forEach(function (ev) {
        var slug = leagueOf(ev);
        if (!slug) return;
        var m = toMatch(ev, slug);
        if (!m || seen[m.id]) return;
        seen[m.id] = 1; all.push(m);
      });
      all.sort(function (x, y) { return new Date(x.date) - new Date(y.date); });
      st.matches = all; return all;
    });
  }
  function mWeek(m) { return weekKey(new Date(m.date)); }

  /* ---------- predictions ---------- */
  function loadMine() {
    if (!st.user) return Promise.resolve();
    return st.fb.db.collection('predictions').where('uid', '==', st.user.uid).get().then(function (qs) {
      st.mine = {}; qs.forEach(function (d) { var x = d.data(); st.mine[x.matchId] = x; });
    });
  }
  /* Picks lock on ESPN's own kick-off time. The record is rebuilt from the round data we
     fetched from ESPN, never from a kickoff value handed to us, so the lock cannot be
     moved by tampering with the page. A kickoff that could not belong to this round
     (more than KICKOFF_MAX_AHEAD away) is refused outright. */
  var KICKOFF_MAX_AHEAD = 15 * 86400000;
  function savePick(m, pick) {
    if (!st.user) { A.toast(c('needLogin')); return; }
    var official = (st.matches || []).filter(function (x) { return x.id === (m && m.id); })[0];
    if (!official) { A.toast(c('err')); return; }
    var ko = new Date(official.date);
    if (isNaN(ko.getTime()) || ko.getTime() - Date.now() > KICKOFF_MAX_AHEAD) { A.toast(c('err')); return; }
    if (ko <= new Date()) { A.toast(c('locked')); return; }
    var rec = {
      uid: st.user.uid, matchId: official.id, pick: pick, week: mWeek(official), kickoff: firebase.firestore.Timestamp.fromDate(ko),
      home: official.home.name, away: official.away.name, slug: official.slug, at: firebase.firestore.FieldValue.serverTimestamp()
    };
    st.fb.db.collection('predictions').doc(st.user.uid + '_' + official.id.replace(':', '_')).set(rec).then(function () {
      st.mine[official.id] = rec; A.toast(c('saved')); paintBody();
    }).catch(function () { A.toast(c('err')); });
  }

  /* ---------- render ---------- */
  function render(tab) {
    if (tab === 'pick' || tab === 'mine' || tab === 'board') st.tab = tab;
    var h = A.topbar() + '<div style="padding:6px 14px 0"><div class="gtitle" style="padding-top:6px">' + esc(c('title')) + '</div>' +
      '<div class="csub">' + esc(c('sub')) + '</div><div id="cbody">' + A.loading() + '</div></div>' + A.tabbar('more');
    A.view.innerHTML = h;
    setTimeout(function () {
      if (!st.ready) { st.ready = true; paintBody(); }
    }, 8000);
    loadFirebase().then(function () {
      if (!st.ready) return; // waiting for first auth callback
      return (st.user ? loadMine() : Promise.resolve()).then(function () { return fetchRound(); }).then(paintBody);
    }).catch(function () {
      var b = document.getElementById('cbody'); if (b) b.innerHTML = A.emptyBox(c('err'));
    });
  }

  function loginBox() {
    return '<div class="cbox"><div class="ct">' + esc(c('signIn')) + '</div>' +
      '<div class="cvis">' + esc(c('visible')) + '</div>' +
      '<button class="cbtn g" id="c-google"><span class="gi">G</span>' + esc(c('google')) + '</button>' +
      '<button class="cbtn f" id="c-fb"><span class="gi">f</span>' + esc(c('facebook')) + '</button>' +
      '<div class="cnote">' + esc(c('privacy')) + '</div></div>';
  }
  function userBar() {
    var u = st.user;
    return '<div class="cuser">' + (u.photoURL ? '<img src="' + esc(u.photoURL) + '" alt="">' : '<span class="cav"></span>') +
      '<div class="cun">' + esc(u.displayName || '') + '</div><button class="cout" id="c-out">' + esc(c('out')) + '</button></div>';
  }
  function tabs() {
    var t = [['pick', 'tabPick'], ['mine', 'tabMine'], ['board', 'tabBoard']], h = '<div class="chips">';
    t.forEach(function (x) { h += '<button class="chip' + (st.tab === x[0] ? ' on' : '') + '" data-ctab="' + x[0] + '">' + esc(c(x[1])) + '</button>'; });
    return h + '</div>';
  }
  function logo(x) { return x.logo ? '<img src="' + esc(x.logo) + '" alt="" loading="lazy">' : '<span class="cav"></span>'; }
  function dateLbl(m) {
    var d = new Date(m.date);
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + ' ' + A.timeStr(m.date);
  }
  function matchCard(m) {
    var mine = st.mine[m.id], locked = new Date(m.date) <= new Date();
    var h = '<div class="cm"><div class="cmh"><span>' + esc(A.leagueName(m.slug)) + '</span><span>' + esc(dateLbl(m)) + '</span></div>' +
      '<div class="cmt"><div class="cs">' + logo(m.home) + '<b>' + esc(A.teamName(m.home.name)) + '</b></div>' +
      '<div class="cv">' + (m.state === 'post' ? esc(m.hs + ' - ' + m.as) : 'VS') + '</div>' +
      '<div class="cs">' + logo(m.away) + '<b>' + esc(A.teamName(m.away.name)) + '</b></div></div>';
    h += '<div class="cpk">';
    [['H', 'home'], ['D', 'draw'], ['A', 'away']].forEach(function (p) {
      var cls = 'cp' + (mine && mine.pick === p[0] ? ' on' : '') + (locked ? ' lk' : '');
      if (m.state === 'post' && m.res === p[0]) cls += ' ok';
      h += '<button class="' + cls + '" data-pick="' + esc(m.id) + '|' + p[0] + '"' + (locked ? ' disabled' : '') + '>' + esc(c(p[1])) + '</button>';
    });
    h += '</div>';
    if (locked && !mine) h += '<div class="cfoot">' + esc(c('locked')) + '</div>';
    if (m.state === 'post' && mine) h += '<div class="cfoot ' + (mine.pick === m.res ? 'good' : 'bad') + '">' + esc(c(mine.pick === m.res ? 'correct' : 'wrong')) + '</div>';
    return h + '</div>';
  }
  function paintBody() {
    var b = document.getElementById('cbody'); if (!b) return;
    var h = '';
    if (!st.user) { b.innerHTML = loginBox() + '<div class="cnote">' + esc(c('rules')) + '</div>'; bind(); return; }
    h += userBar() + tabs();
    var list = st.matches || [];
    if (st.tab === 'pick') {
      var open = list.filter(function (m) { return m.state === 'pre' && new Date(m.date) > new Date() && mWeek(m) === st.week; });
      h += '<div class="cwk">' + esc(c('week')) + ' ' + esc(st.week) + '</div>';
      h += open.length ? open.map(matchCard).join('') : A.emptyBox(c('noMatches'));
      h += '<div class="cnote">' + esc(c('rules')) + '</div>';
    } else if (st.tab === 'mine') {
      var ids = Object.keys(st.mine), byId = {};
      list.forEach(function (m) { byId[m.id] = m; });
      var rows = ids.map(function (id) { return byId[id]; }).filter(Boolean).sort(function (x, y) { return new Date(y.date) - new Date(x.date); });
      h += rows.length ? rows.map(matchCard).join('') : A.emptyBox(c('noPicks'));
    } else {
      h += '<div id="cboard">' + A.loading() + '</div>';
    }
    h += '<div class="cnote">' + esc(c('privacy')) + ' <a href="#" id="c-del">' + esc(c('deleteMe')) + '</a></div>';
    b.innerHTML = h; bind();
    if (st.tab === 'board') loadBoard();
  }
  function loadBoard() {
    var el = document.getElementById('cboard'); if (!el) return;
    st.fb.db.collection('predictions').where('week', '==', st.week).get().then(function (qs) {
      var byMatch = {}; (st.matches || []).forEach(function (m) { byMatch[m.id] = m; });
      var sc = {};
      qs.forEach(function (d) {
        var x = d.data(), m = byMatch[x.matchId];
        if (!m || !m.res) return;
        var s = sc[x.uid] || (sc[x.uid] = { uid: x.uid, pts: 0, hit: 0 });
        if (x.pick === m.res) { s.pts += 3; s.hit++; }
      });
      var arr = Object.keys(sc).map(function (k) { return sc[k]; }).sort(function (a, b) { return b.pts - a.pts || b.hit - a.hit; }).slice(0, 30);
      if (!arr.length) { el.innerHTML = A.emptyBox(c('noBoard')); return; }
      return Promise.all(arr.map(function (r) { return st.fb.db.collection('players').doc(r.uid).get().then(function (d) { r.u = d.exists ? d.data() : {}; }).catch(function () { r.u = {}; }); })).then(function () {
        var h = '<div class="clb"><div class="clh"><span>' + esc(c('rank')) + '</span><span>' + esc(c('player')) + '</span><span>' + esc(c('hit')) + '</span><span>' + esc(c('pts')) + '</span></div>';
        arr.forEach(function (r, i) {
          h += '<div class="clr' + (st.user && r.uid === st.user.uid ? ' me' : '') + '"><span>' + (i + 1) + '</span><span class="cpl">' +
            (r.u.photo ? '<img src="' + esc(r.u.photo) + '" alt="">' : '<span class="cav"></span>') + esc(r.u.name || 'Player') + '</span><span>' + r.hit + '</span><b>' + r.pts + '</b></div>';
        });
        el.innerHTML = h + '</div>';
      });
    }).catch(function () { el.innerHTML = A.emptyBox(c('err')); });
  }

  /* Popup first on every device, including phones. The redirect flow relies on the
     Firebase auth handler storing the result on firebaseapp.com and the app reading it
     back through a cross-site iframe, which browsers with partitioned third-party
     storage block: the handler returns but the session never arrives. Popup delivers
     the credential straight to the opener, so it works. Redirect stays as a fallback
     only for browsers that refuse to open the popup. */
  function startSignIn(provider) {
    sessionStorage.setItem('el.contestIntent', '1');
    st.fb.auth.signInWithPopup(provider).catch(function (e) {
      var code = e && e.code;
      if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
        st.fb.auth.signInWithRedirect(provider).catch(function () {
          sessionStorage.removeItem('el.contestIntent');
          A.toast(c('err'));
        });
        return;
      }
      sessionStorage.removeItem('el.contestIntent');
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') A.toast(c('err'));
    });
  }
  function bind() {
    var g = document.getElementById('c-google'), f = document.getElementById('c-fb'), o = document.getElementById('c-out'), d = document.getElementById('c-del');
    if (g) g.onclick = function () { startSignIn(new firebase.auth.GoogleAuthProvider()); };
    if (f) f.onclick = function () {
      if (!window.FB_FACEBOOK) { A.toast(c('fbSoon')); return; }
      startSignIn(new firebase.auth.FacebookAuthProvider());
    };
    if (o) o.onclick = function () { st.fb.auth.signOut().then(function () { st.mine = {}; paintBody(); }); };
    if (d) d.onclick = function (e) {
      e.preventDefault();
      if (!st.user) { A.toast(c('needLogin')); return; }
      if (!window.confirm(c('delAsk'))) return;
      var uid = st.user.uid, db = st.fb.db;
      db.collection('predictions').where('uid', '==', uid).get().then(function (qs) {
        var b = db.batch();
        qs.forEach(function (x) { b.delete(x.ref); });
        b.delete(db.collection('players').doc(uid));
        return b.commit();
      }).then(function () {
        return st.user.delete().then(function () { return 'gone'; })
          .catch(function (err) { return 'kept:' + ((err && err.code) || 'unknown'); });
      }).then(function (res) {
        st.mine = {};
        if (res === 'gone') { A.toast(c('delDone')); paintBody(); return; }
        A.toast(c('delPartial'));
        if (res === 'kept:auth/requires-recent-login') {
          st.fb.auth.signOut().then(function () { st.user = null; paintBody(); });
        }
      }).catch(function () { A.toast(c('err')); });
    };
    document.querySelectorAll('[data-ctab]').forEach(function (b) { b.onclick = function () { st.tab = b.getAttribute('data-ctab'); paintBody(); }; });
    document.querySelectorAll('[data-pick]').forEach(function (b) {
      b.onclick = function () {
        var p = b.getAttribute('data-pick').split('|'), m = (st.matches || []).filter(function (x) { return x.id === p[0]; })[0];
        if (m) savePick(m, p[1]);
      };
    });
  }

  window.EL_CONTEST = { render: render };

  /* banner on the matches screen */
  var mo = new MutationObserver(function () {
    var h = location.hash || '#/matches';
    if (h.indexOf('#/matches') !== 0 && h !== '' && h !== '#') return;
    var top = A.view.querySelector('.topbar');
    if (!top || A.view.querySelector('.cbanner')) return;
    var a = document.createElement('a'); a.className = 'cbanner'; a.href = '#/contest';
    a.innerHTML = '<span>🏆</span><b>' + esc(c('banner')) + '</b><i>‹</i>';
    top.insertAdjacentElement('afterend', a);
  });
  mo.observe(A.view, { childList: true });
  if (location.hash.indexOf('#/contest') === 0 && window.EL_ROUTE) window.EL_ROUTE();
})();
