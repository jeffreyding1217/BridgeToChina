/* PandaPrep Initiative: digital interactive games for the 10-minute game slide.
   Everything is click / tap on the shared screen. No paper, no drawing.
   BTC_GAMES.html(topic) -> markup; BTC_GAMES.wire(rootEl, topic) -> makes it work.
   Built only from the lesson's own vocabulary and practice sentences. */
(function(){
  var EMO = {
    "dog":"🐶","cat":"🐱","bird":"🐦","fish":"🐟","rabbit":"🐰","horse":"🐴","tail":"🐾","cow":"🐄","pig":"🐷","sheep":"🐑","chicken":"🐔","duck":"🦆","monkey":"🐵","elephant":"🐘","tiger":"🐯","lion":"🦁","bear":"🐻","panda":"🐼","mouse":"🐭","snake":"🐍","turtle":"🐢","frog":"🐸","butterfly":"🦋","bee":"🐝","spider":"🕷️",
    "red":"🔴","blue":"🔵","green":"🟢","yellow":"🟡","black":"⚫","white":"⚪","orange":"🍊","purple":"🟣","brown":"🟤","circle":"⭕","square":"🟦","triangle":"🔺","star":"⭐","heart":"❤️",
    "noodles":"🍜","rice":"🍚","vegetable":"🥦","fruit":"🍎","bread":"🍞","milk":"🥛","egg":"🥚","water":"💧","cake":"🍰","pizza":"🍕","soup":"🍲","tea":"🍵","coffee":"☕","juice":"🧃","cheese":"🧀","meat":"🥩","dumplings":"🥟","hamburger":"🍔","ice cream":"🍦","snack":"🍪","breakfast":"🥞","lunch":"🍱","dinner":"🍽️",
    "apple":"🍎","banana":"🍌","grape":"🍇","tomato":"🍅","carrot":"🥕","potato":"🥔","strawberry":"🍓","watermelon":"🍉","lemon":"🍋","peach":"🍑","corn":"🌽","onion":"🧅","mushroom":"🍄",
    "math":"➕","science":"🔬","history":"📜","geography":"🗺️","music":"🎵","art":"🎨","notebook":"📓","book":"📖","books":"📚","pencil":"✏️","pen":"🖊️","ruler":"📏","scissors":"✂️","eraser":"🧽","glue":"🧴","bag":"🎒","backpack":"🎒","desk":"🪑","computer":"💻","phone":"📱","camera":"📷","clock":"🕒","watch":"⌚","key":"🔑","umbrella":"☂️","glasses":"👓","ball":"⚽","toy":"🧸","doll":"🪆","puzzle":"🧩","card game":"🃏","board game":"🎲","guitar":"🎸","piano":"🎹","violin":"🎻",
    "reading":"📖","drawing":"🎨","swimming":"🏊","singing":"🎤","dancing":"💃","cooking":"🍳","running":"🏃","hiking":"🥾","fishing":"🎣","football":"⚽","basketball":"🏀","tennis":"🎾","badminton":"🏸","skiing":"⛷️","cycling":"🚴",
    "hair":"💇","eyes":"👀","nose":"👃","mouth":"👄","ear":"👂","ears":"👂","head":"🗣️","hand":"✋","foot":"🦶","leg":"🦵","stomach":"🤢","fever":"🤒","cough":"😷","medicine":"💊","tooth":"🦷","teeth":"🦷",
    "shirt":"👕","pants":"👖","dress":"👗","shoes":"👟","jacket":"🧥","hat":"🧢","scarf":"🧣","socks":"🧦","gloves":"🧤",
    "sunny":"☀️","cloudy":"☁️","windy":"💨","rainy":"🌧️","snowy":"❄️","hot":"🔥","cold":"🧊","storm":"⛈️","rainbow":"🌈",
    "happy":"😀","sad":"😢","angry":"😠","nervous":"😬","excited":"🤩","tired":"😴","scared":"😨","bored":"🥱","surprised":"😲","hungry":"🍴","sleepy":"😴",
    "street":"🛣️","building":"🏢","park":"🌳","library":"📚","hospital":"🏥","supermarket":"🛒","restaurant":"🍽️","post office":"📮","bank":"🏦","school":"🏫","airport":"✈️","museum":"🏛️","market":"🛍️","cinema":"🎬","station":"🚉","hotel":"🏨","bridge":"🌉","church":"⛪",
    "door":"🚪","window":"🪟","roof":"🏠","stairs":"🪜","table":"🍽️","chair":"🪑","sofa":"🛋️","bed":"🛏️","kitchen":"🍳","bedroom":"🛏️","bathroom":"🛁","living room":"🛋️","fridge":"🧊","lamp":"💡","mirror":"🪞","garden":"🌷","house":"🏠",
    "bus":"🚌","train":"🚆","car":"🚗","bike":"🚲","subway":"🚇","plane":"✈️","taxi":"🚕","boat":"⛵","ship":"🚢","truck":"🚚","motorcycle":"🏍️",
    "teacher":"👩‍🏫","doctor":"🧑‍⚕️","nurse":"👩‍⚕️","driver":"🚗","farmer":"🧑‍🌾","engineer":"🧑‍🔧","cook":"🧑‍🍳","police officer":"👮","pilot":"🧑‍✈️","artist":"🧑‍🎨","singer":"🎤","student":"🧑‍🎓",
    "parents":"👨‍👩‍👧","grandmother":"👵","grandfather":"👴","mother":"👩","father":"👨","baby":"👶","brother":"👦","sister":"👧","family":"👪","friend":"🤝",
    "monday":"📅","friday":"📅","weekend":"🎉","january":"📅","june":"📅","month":"📅",
    "morning":"🌅","afternoon":"🌤️","evening":"🌆","night":"🌙",
    "get up":"⏰","brush my teeth":"🪥","take a shower":"🚿","go to school":"🏫","have lunch":"🍱","do homework":"📝","sleep":"😴",
    "sweep":"🧹","clean":"🧼","laundry":"🧺","wash dishes":"🍽️","trash":"🗑️",
    "money":"💰","gift":"🎁","flower":"🌸","flowers":"💐","tree":"🌲","mountain":"⛰️","river":"🏞️","sea":"🌊","beach":"🏖️","sun":"☀️","moon":"🌙","fire":"🔥","earth":"🌍","forest":"🌲",
    "app":"📱","download":"⬇️","password":"🔒","screen":"🖥️","post":"📤","share":"🔗","online":"🌐","email":"📧","music":"🎵","movie":"🎬","song":"🎵","sport":"🏅","team":"👥","coach":"🧑‍🏫","score":"🔢","ticket":"🎫","passport":"🛂","luggage":"🧳","menu":"📋","bill":"🧾","dessert":"🍰","traffic light":"🚦","crosswalk":"🚸","umbrella ":"☂️","energy":"⚡","plastic":"🛍️","recycle":"♻️","pollution":"🏭"
  };

  function emojiFor(w){
    var parts = String(w).toLowerCase().split(/\s*\/\s*/);
    var out = [];
    for (var i = 0; i < parts.length; i++){ var e = EMO[parts[i].trim()]; if (!e) return null; out.push(e); }
    return out.join('');
  }
  function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function plainWord(w){ return !/[\/–]/.test(w); }
  function regexEsc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /* ---------- build the four rounds from the lesson data ---------- */
  function build(topic){
    var v = topic.vocab;
    var v6 = v.slice(0, 6);
    var rounds = [];

    // Round 1: match the word to a picture (emoji) or its Chinese meaning
    var pairs = v6.map(function(x){ return { word: x[0], right: emojiFor(x[0]) || x[1], pic: !!emojiFor(x[0]) }; });
    rounds.push({ key: 'match', title: 'Match', zh: '配对', ask: 'Click a word, then click its picture or meaning. Then say the word in a sentence.', pairs: pairs });

    // Round 2: fill in the blank with a vocabulary word
    var blanks = [];
    v.forEach(function(x){
      var w = x[0], ex = x[2];
      if (!plainWord(w)) return;
      var re = new RegExp('(^|[^A-Za-z’\'])(' + regexEsc(w) + ')(?![A-Za-z])', 'i');
      if (!re.test(ex)) return;
      blanks.push({ q: ex.replace(re, function(m, a){ return a + '_____'; }), a: w });
    });
    blanks = blanks.slice(0, 6);
    var pool = v.map(function(x){ return x[0]; }).filter(plainWord);
    blanks.forEach(function(b){
      var d = shuffle(pool.filter(function(p){ return p.toLowerCase() !== b.a.toLowerCase(); })).slice(0, 3);
      b.opts = shuffle([b.a].concat(d));
    });
    if (blanks.length >= 3) rounds.push({ key: 'blank', title: 'Fill in the blank', zh: '选词填空', ask: 'Choose the word that fits. Then explain WHY in English.', items: blanks });

    // Round 3: sentence builder
    var cands = [];
    v.forEach(function(x){ cands.push(x[2]); });
    topic.practice.forEach(function(p){ if (/\s/.test(p[1]) && /[.?!]$/.test(p[1]) && p[1].split(/\s+/).length >= 3) cands.push(p[1]); });
    var seen = {}, sents = [];
    cands.forEach(function(c){
      c = c.trim(); var n = c.split(/\s+/).length;
      if (n >= 3 && n <= 10 && !seen[c]){ seen[c] = 1; sents.push(c); }
    });
    sents = shuffle(sents).slice(0, 4);
    if (sents.length >= 2) rounds.push({ key: 'build', title: 'Sentence builder', zh: '造句', ask: 'Click the words in the right order. Then read the sentence aloud.', sents: sents });

    // Round 4: grammar choice from the practice sentences
    var gram = [];
    topic.practice.forEach(function(p){
      var m = /\(([^()]*\/[^()]*)\)/.exec(p[0]);
      if (!m) return;
      var opts = m[1].split(/\s*\/\s*/).map(function(o){ return o.trim(); });
      var ans = p[1].trim();
      var hit = opts.filter(function(o){ return o.toLowerCase() === ans.toLowerCase(); })[0];
      if (!hit) return;
      gram.push({ q: p[0].replace(m[0], '').replace(/\s+([.?!,])/g, '$1').replace(/\s+/g, ' ').trim(), a: hit, opts: shuffle(opts) });
    });
    gram = shuffle(gram).slice(0, 6);
    if (gram.length >= 3) rounds.push({ key: 'gram', title: 'Grammar choice', zh: '语法选择', ask: 'Pick the correct word. Then say the whole sentence and explain the rule.', items: gram });

    return rounds;
  }

  /* ---------- markup ---------- */
  var CSS = '' +
  '.g-bar{display:flex;align-items:center;gap:0.8em;flex-wrap:wrap;margin:0 0 0.5em;}' +
  '.g-tab{border:1px solid var(--line);background:#fff;border-radius:2em;padding:0.25em 0.8em;font-size:0.82em;cursor:pointer;color:var(--ink);}' +
  '.g-tab.on{background:var(--blue-deep,#d03a27);color:#fff;border-color:var(--blue-deep,#d03a27);}' +
  '.g-tab.done{border-color:#1f8a5f;}' +
  '.g-sp{flex:1;}' +
  '.g-timer{font-family:ui-monospace,Consolas,monospace;font-weight:700;font-size:0.95em;background:#fff;border:1px solid var(--line);border-radius:0.5em;padding:0.2em 0.6em;}' +
  '.g-timer.low{color:#b3402f;border-color:#b3402f;}' +
  '.g-score{font-weight:700;color:#1f8a5f;font-size:0.95em;}' +
  '.g-mini{border:1px solid var(--line);background:#fff;border-radius:0.5em;padding:0.2em 0.7em;font-size:0.8em;cursor:pointer;}' +
  '.g-ask{font-size:0.88em;color:var(--ink-soft);margin:0 0 0.5em;}' +
  '.g-ask b{color:#d03a27;}' +
  '.g-area{flex:1;min-height:0;overflow-y:auto;}' +
  '.g-match{display:grid;grid-template-columns:1fr 1fr;gap:0.5em 2em;}' +
  '.g-item{border:2px solid var(--line);background:#fff;border-radius:0.6em;padding:0.4em 0.7em;font-size:1em;cursor:pointer;text-align:center;min-height:2.1em;display:flex;align-items:center;justify-content:center;font-family:inherit;color:var(--ink);}' +
  '.g-item.emo{font-size:1.5em;line-height:1.1;}' +
  '.g-item:hover{border-color:#d03a27;}' +
  '.g-item.sel{border-color:#d03a27;background:#fdeee9;}' +
  '.g-item.ok{border-color:#1f8a5f;background:#e3f5ec;cursor:default;color:#14694a;}' +
  '.g-item.no{animation:gshake .35s;border-color:#b3402f;background:#fbe9e6;}' +
  '@keyframes gshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}' +
  '.g-q{font-size:1.15em;margin:0.1em 0 0.6em;font-weight:600;}' +
  '.g-q .blank{display:inline-block;min-width:3em;border-bottom:2px solid #d03a27;text-align:center;color:#14694a;}' +
  '.g-opts{display:grid;grid-template-columns:1fr 1fr;gap:0.5em;max-width:32em;}' +
  '.g-count{font-size:0.78em;color:var(--ink-soft);margin-bottom:0.3em;}' +
  '.g-line{min-height:2.6em;border:2px dashed var(--line);border-radius:0.6em;padding:0.4em;display:flex;flex-wrap:wrap;gap:0.4em;margin-bottom:0.7em;}' +
  '.g-line.ok{border-color:#1f8a5f;background:#e3f5ec;}' +
  '.g-chips{display:flex;flex-wrap:wrap;gap:0.4em;}' +
  '.g-chip{border:2px solid #d03a27;background:#fff;color:#d03a27;border-radius:0.5em;padding:0.25em 0.7em;font-size:1em;cursor:pointer;font-family:inherit;}' +
  '.g-chip.used{opacity:0.25;pointer-events:none;}' +
  '.g-line .g-chip{background:#fdeee9;}' +
  '.g-fb{margin-top:0.5em;font-size:0.9em;min-height:1.3em;font-weight:600;}' +
  '.g-fb.ok{color:#14694a;}.g-fb.no{color:#b3402f;}' +
  '.g-next{margin-top:0.5em;border:none;background:#1f8a5f;color:#fff;border-radius:0.5em;padding:0.35em 1em;font-size:0.9em;cursor:pointer;font-weight:700;}' +
  '.g-end{text-align:center;padding:1.2em 0;font-size:1.1em;}';

  function html(topic){
    return '<style>' + CSS + '</style>' +
      '<div class="g-bar"><div class="g-rt"></div><span class="g-sp"></span>' +
      '<span class="g-score">Score: <span class="g-sc">0</span> / <span class="g-tot">0</span></span>' +
      '<span class="g-timer" title="10 minutes for the whole game">10:00</span>' +
      '<button class="g-mini g-go">▶ Start timer</button><button class="g-mini g-rs">↺ Restart</button></div>' +
      '<div class="g-ask"></div><div class="g-area"></div>';
  }

  /* ---------- behaviour ---------- */
  function wire(root, topic){
    var rounds = build(topic);
    if (!rounds.length) return;
    var tabsEl = root.querySelector('.g-rt'), askEl = root.querySelector('.g-ask'), area = root.querySelector('.g-area');
    var scEl = root.querySelector('.g-sc'), totEl = root.querySelector('.g-tot'), timerEl = root.querySelector('.g-timer');
    var goBtn = root.querySelector('.g-go'), rsBtn = root.querySelector('.g-rs');
    var cur = 0, score = 0, total = 0, doneRounds = {}, secs = 600, tmr = null, answered = {};

    function fmt(s){ var m = Math.floor(s / 60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }
    function setTimer(){ timerEl.textContent = fmt(secs); timerEl.classList.toggle('low', secs <= 60 && secs > 0); }
    function stopTimer(){ if (tmr){ clearInterval(tmr); tmr = null; } }
    function tick(){ secs--; setTimer(); if (secs <= 0){ stopTimer(); goBtn.textContent = '⏱ Time’s up'; } }
    goBtn.onclick = function(){
      if (tmr){ stopTimer(); goBtn.textContent = '▶ Resume'; }
      else if (secs > 0){ tmr = setInterval(tick, 1000); goBtn.textContent = '⏸ Pause'; }
    };
    // stop the timer when this slide is replaced
    var obs = new MutationObserver(function(){ if (!document.body.contains(root)){ stopTimer(); obs.disconnect(); } });
    obs.observe(document.body, { childList: true, subtree: true });

    function setScore(){ scEl.textContent = score; totEl.textContent = total; }
    function addScore(ok, key){ if (answered[key]) return; answered[key] = 1; total++; if (ok) score++; setScore(); }

    function drawTabs(){
      tabsEl.innerHTML = rounds.map(function(r, i){
        return '<button class="g-tab' + (i === cur ? ' on' : '') + (doneRounds[i] ? ' done' : '') + '" data-i="' + i + '">' + (i + 1) + '. ' + esc(r.title) + (doneRounds[i] ? ' ✓' : '') + '</button>';
      }).join(' ');
      tabsEl.querySelectorAll('.g-tab').forEach(function(b){ b.onclick = function(){ cur = +b.dataset.i; show(); }; });
    }
    function nextRoundBtn(){
      var last = cur === rounds.length - 1;
      return '<button class="g-next">' + (last ? 'Finish ✓' : 'Next round →') + '</button>';
    }
    function finishRound(){
      doneRounds[cur] = 1; drawTabs();
      var fb = area.querySelector('.g-foot');
      if (fb) fb.innerHTML = nextRoundBtn();
      var nb = area.querySelector('.g-next');
      if (nb) nb.onclick = function(){ if (cur < rounds.length - 1){ cur++; show(); } else showEnd(); };
    }
    function showEnd(){
      area.innerHTML = '<div class="g-end"><div style="font-size:2.2em;">🎉</div><b>Score: ' + score + ' / ' + total + '</b><div style="margin-top:0.5em;color:var(--ink-soft);font-size:0.9em;">Ask the student: “Which round was the easiest? Which was the hardest?”</div></div>';
      askEl.innerHTML = '';
    }

    function show(){
      var r = rounds[cur];
      drawTabs();
      askEl.innerHTML = '<b>' + esc(r.title) + ' · ' + esc(r.zh) + '.</b> ' + esc(r.ask);
      if (r.key === 'match') showMatch(r);
      else if (r.key === 'blank' || r.key === 'gram') showChoice(r);
      else if (r.key === 'build') showBuild(r);
    }

    /* Round 1 */
    function showMatch(r){
      var left = shuffle(r.pairs), right = shuffle(r.pairs);
      area.innerHTML = '<div class="g-match"><div class="g-col" data-side="l"></div><div class="g-col" data-side="r"></div></div><div class="g-fb"></div><div class="g-foot"></div>';
      var L = area.querySelector('[data-side="l"]'), Rr = area.querySelector('[data-side="r"]'), fb = area.querySelector('.g-fb');
      L.style.cssText = Rr.style.cssText = 'display:flex;flex-direction:column;gap:0.45em;';
      left.forEach(function(p){ var b = document.createElement('button'); b.className = 'g-item'; b.textContent = p.word; b.dataset.w = p.word; L.appendChild(b); });
      right.forEach(function(p){ var b = document.createElement('button'); b.className = 'g-item' + (p.pic ? ' emo' : ''); b.textContent = p.right; b.dataset.r = p.right; b.dataset.w = p.word; Rr.appendChild(b); });
      var sel = null, matched = 0;
      L.querySelectorAll('.g-item').forEach(function(b){
        b.onclick = function(){ if (b.classList.contains('ok')) return; L.querySelectorAll('.g-item').forEach(function(x){ x.classList.remove('sel'); }); b.classList.add('sel'); sel = b; fb.textContent = ''; };
      });
      Rr.querySelectorAll('.g-item').forEach(function(b){
        b.onclick = function(){
          if (b.classList.contains('ok')) return;
          if (!sel){ fb.className = 'g-fb'; fb.textContent = 'Click a word on the left first.'; return; }
          var want = r.pairs.filter(function(p){ return p.word === sel.dataset.w; })[0].right;
          var key = 'm:' + sel.dataset.w;
          if (b.dataset.r === want){
            addScore(!answered[key] ? true : false, key);
            sel.classList.remove('sel'); sel.classList.add('ok'); b.classList.add('ok'); b.dataset.w = sel.dataset.w;
            fb.className = 'g-fb ok'; fb.textContent = '✓ ' + sel.dataset.w + ' — say it in a sentence!';
            sel = null; matched++;
            if (matched === r.pairs.length) finishRound();
          } else {
            addScore(false, key);
            b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
            fb.className = 'g-fb no'; fb.textContent = 'Not quite. Try again.';
          }
        };
      });
    }

    /* Rounds 2 and 4 */
    function showChoice(r){
      var i = 0;
      area.innerHTML = '<div class="g-count"></div><div class="g-q"></div><div class="g-opts"></div><div class="g-fb"></div><div class="g-foot"></div>';
      var cnt = area.querySelector('.g-count'), q = area.querySelector('.g-q'), opts = area.querySelector('.g-opts'), fb = area.querySelector('.g-fb'), foot = area.querySelector('.g-foot');
      function one(){
        var it = r.items[i]; var key = r.key + i;
        cnt.textContent = 'Question ' + (i + 1) + ' of ' + r.items.length;
        q.innerHTML = esc(it.q).replace(/_____/, '<span class="blank">&nbsp;&nbsp;&nbsp;</span>');
        if (!/class="blank"/.test(q.innerHTML)) q.innerHTML = esc(it.q) + ' <span class="blank">&nbsp;&nbsp;&nbsp;</span>';
        opts.innerHTML = ''; fb.textContent = ''; fb.className = 'g-fb'; foot.innerHTML = '';
        it.opts.forEach(function(o){
          var b = document.createElement('button'); b.className = 'g-item'; b.textContent = o;
          b.onclick = function(){
            if (opts.classList.contains('locked')) return;
            if (o.toLowerCase() === it.a.toLowerCase()){
              addScore(true, key);
              b.classList.add('ok'); opts.classList.add('locked');
              q.querySelector('.blank').textContent = it.a;
              fb.className = 'g-fb ok'; fb.textContent = '✓ Correct! Now explain why, in English.';
              foot.innerHTML = '<button class="g-next">' + (i < r.items.length - 1 ? 'Next question →' : 'Finish round ✓') + '</button>';
              foot.querySelector('.g-next').onclick = function(){ opts.classList.remove('locked'); if (i < r.items.length - 1){ i++; one(); } else finishRound(); };
            } else {
              addScore(false, key);
              b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
              fb.className = 'g-fb no'; fb.textContent = 'Not quite. Try again.';
            }
          };
          opts.appendChild(b);
        });
      }
      one();
    }

    /* Round 3 */
    function showBuild(r){
      var i = 0;
      area.innerHTML = '<div class="g-count"></div><div class="g-line"></div><div class="g-chips"></div><div class="g-fb"></div><div class="g-foot"></div>';
      var cnt = area.querySelector('.g-count'), line = area.querySelector('.g-line'), chips = area.querySelector('.g-chips'), fb = area.querySelector('.g-fb'), foot = area.querySelector('.g-foot');
      function one(){
        var s = r.sents[i]; var words = s.split(/\s+/); var key = 'b' + i;
        var order = shuffle(words.map(function(w, k){ return k; }));
        var tries = 0; while (tries++ < 8 && order.join() === words.map(function(w, k){ return k; }).join()) order = shuffle(order);
        cnt.textContent = 'Sentence ' + (i + 1) + ' of ' + r.sents.length;
        line.innerHTML = ''; line.className = 'g-line'; chips.innerHTML = ''; fb.textContent = ''; fb.className = 'g-fb'; foot.innerHTML = '';
        var picked = [];
        function check(){
          if (picked.length !== words.length) return;
          var got = picked.map(function(k){ return words[k]; }).join(' ');
          if (got === s){
            addScore(true, key); line.classList.add('ok'); fb.className = 'g-fb ok'; fb.textContent = '✓ Read it aloud!';
            foot.innerHTML = '<button class="g-next">' + (i < r.sents.length - 1 ? 'Next sentence →' : 'Finish round ✓') + '</button>';
            foot.querySelector('.g-next').onclick = function(){ if (i < r.sents.length - 1){ i++; one(); } else finishRound(); };
            chips.querySelectorAll('.g-chip').forEach(function(c){ c.disabled = true; });
          } else { addScore(false, key); fb.className = 'g-fb no'; fb.textContent = 'Not the right order yet. Click a word in the line to remove it.'; }
        }
        order.forEach(function(k){
          var c = document.createElement('button'); c.className = 'g-chip'; c.textContent = words[k];
          c.onclick = function(){
            if (line.classList.contains('ok')) return;
            c.classList.add('used'); picked.push(k); fb.textContent = '';
            var lc = document.createElement('button'); lc.className = 'g-chip'; lc.textContent = words[k];
            lc.onclick = function(){ if (line.classList.contains('ok')) return; picked.splice(picked.indexOf(k), 1); lc.remove(); c.classList.remove('used'); fb.textContent = ''; };
            line.appendChild(lc); check();
          };
          chips.appendChild(c);
        });
      }
      one();
    }

    rsBtn.onclick = function(){
      stopTimer(); secs = 600; setTimer(); goBtn.textContent = '▶ Start timer';
      rounds = build(topic); cur = 0; score = 0; total = 0; doneRounds = {}; answered = {}; setScore(); show();
    };
    setTimer(); setScore(); show();
  }

  window.BTC_GAMES = { html: html, wire: wire, build: build, emojiFor: emojiFor };
})();
