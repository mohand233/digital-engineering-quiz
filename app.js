(function () {
  var ALL = (window.QUESTIONS || []).slice();
  var LETTERS = ["A", "B", "C", "D"];

  var pool = ALL.slice();
  var answers = [];
  var idx = 0;
  var startedAt = 0;
  var tick = null;
  var finished = false;

  function $(id) { return document.getElementById(id); }

  var elQnum = $("qnum"), elQtext = $("qtext"), elOpts = $("opts"), elFb = $("fb");
  var elCounter = $("counter"), elOk = $("chip-ok"), elBad = $("chip-bad"), elTimer = $("timer");
  var elBar = $("bar"), elGrid = $("grid"), elGridWrap = $("grid-wrap");
  var elCard = $("quiz-card"), elResults = $("results"), elTotalTop = $("total-top");
  var elPrev = $("prev"), elNext = $("next"), elFinish = $("finish");

  function start() {
    pool = ALL.slice();
    resetRun();
  }

  function resetRun() {
    answers = new Array(pool.length).fill(null);
    idx = 0;
    finished = false;
    startedAt = Date.now();
    elResults.hidden = true;
    elCard.hidden = false;
    if (tick) clearInterval(tick);
    tick = setInterval(paintTimer, 1000);
    paintTimer();
    render();
  }

  function paintTimer() {
    var s = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
    var m = Math.floor(s / 60);
    var r = s % 60;
    elTimer.textContent = (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
  }

  function answeredCount() {
    var n = 0;
    for (var i = 0; i < answers.length; i++) if (answers[i] !== null) n++;
    return n;
  }

  function correctCount() {
    var n = 0;
    for (var i = 0; i < answers.length; i++) if (answers[i] === pool[i].a) n++;
    return n;
  }

  function render() {
    var q = pool[idx];
    var picked = answers[idx];

    elQnum.textContent = String(idx + 1);
    elQtext.textContent = q.q;

    elOpts.innerHTML = "";
    q.o.forEach(function (text, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt";
      b.setAttribute("data-i", String(i));

      var k = document.createElement("span");
      k.className = "k";
      k.textContent = LETTERS[i];

      var t = document.createElement("span");
      t.className = "t";
      t.textContent = text;

      var ic = document.createElement("span");
      ic.className = "ic";

      b.appendChild(k); b.appendChild(t); b.appendChild(ic);

      if (picked !== null) {
        b.disabled = true;
        if (i === q.a) { b.classList.add("correct"); ic.textContent = "\u2713"; }
        else if (i === picked) { b.classList.add("wrong"); ic.textContent = "\u2717"; }
        else { b.classList.add("dim"); }
      } else {
        b.addEventListener("click", function () { choose(i); });
      }
      elOpts.appendChild(b);
    });

    if (picked === null) {
      elFb.hidden = true;
      elFb.className = "fb";
      elFb.innerHTML = "";
    } else {
      var good = picked === q.a;
      elFb.hidden = false;
      elFb.className = "fb " + (good ? "ok" : "bad");
      elFb.innerHTML =
        '<div class="verdict">' + (good ? "\u2713 إجابة صح" : "\u2717 إجابة غلط") + "</div>" +
        '<div class="ans"><b>Correct answer:</b> ' + escapeHtml(q.o[q.a]) + "</div>" +
        '<div class="exp">' + escapeHtml(q.e) + "</div>";
    }

    elCounter.textContent = (idx + 1) + " / " + pool.length;
    elOk.innerHTML = "<span>\u2713</span> " + correctCount();
    elBad.innerHTML = "<span>\u2717</span> " + (answeredCount() - correctCount());

    var pct = pool.length ? (answeredCount() / pool.length) * 100 : 0;
    elBar.style.width = pct.toFixed(1) + "%";

    elPrev.disabled = idx === 0;
    elNext.disabled = idx === pool.length - 1;

    paintGrid();
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function choose(i) {
    if (answers[idx] !== null) return;
    answers[idx] = i;
    render();
  }

  function go(step) {
    var n = idx + step;
    if (n < 0 || n >= pool.length) return;
    idx = n;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function paintGrid() {
    elGrid.innerHTML = "";
    for (var i = 0; i < pool.length; i++) {
      var c = document.createElement("button");
      c.type = "button";
      c.className = "cell";
      c.textContent = String(i + 1);
      if (answers[i] !== null) c.classList.add(answers[i] === pool[i].a ? "ok" : "bad");
      if (i === idx) c.classList.add("cur");
      (function (n) {
        c.addEventListener("click", function () {
          idx = n;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      })(i);
      elGrid.appendChild(c);
    }
  }

  function finish() {
    finished = true;
    if (tick) { clearInterval(tick); tick = null; }
    var total = pool.length;
    var ok = correctCount();
    var answered = answeredCount();
    var bad = answered - ok;
    var skip = total - answered;
    var pct = total ? Math.round((ok / total) * 100) : 0;

    var ring = $("ring");
    ring.style.background =
      "conic-gradient(var(--ok) 0deg, var(--ok) " + (pct * 3.6) + "deg, rgba(255,255,255,.07) " + (pct * 3.6) + "deg)";
    $("ring-num").textContent = pct + "%";

    var title, sub;
    if (pct >= 90) { title = "تمام، جاهز"; sub = "المستوى ده يكفي للامتحان."; }
    else if (pct >= 75) { title = "كويس"; sub = "راجع الغلط وهتبقى تمام."; }
    else if (pct >= 50) { title = "محتاج مراجعة"; sub = "راجع الغلط تاني، أهم حاجة الأفكار دي."; }
    else { title = "راجع الدروس تاني"; sub = "خد الجدول والمعادلات من الأول وبعدين ارجع."; }
    $("score-title").textContent = title;
    $("score-sub").textContent = sub + " (" + ok + " من " + total + ")";

    $("s-ok").textContent = ok;
    $("s-bad").textContent = bad;
    $("s-skip").textContent = skip;
    var secs = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
    $("s-time").textContent = Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0");

    var list = $("wrong-list");
    list.innerHTML = "";
    var wrongCount = 0;

    for (var i = 0; i < total; i++) {
      if (answers[i] === pool[i].a) continue;
      wrongCount++;
      var q = pool[i];
      var picked = answers[i];
      var card = document.createElement("div");
      card.className = "wq";

      var mine = picked === null
        ? '<div class="line"><b>\u2717</b> متحلّش</div>'
        : '<div class="line"><b>\u2717</b> ' + LETTERS[picked] + ". " + escapeHtml(q.o[picked]) + "</div>";

      card.innerHTML =
        '<div class="n">سؤال ' + (i + 1) + "</div>" +
        '<div class="q">' + escapeHtml(q.q) + "</div>" +
        mine +
        '<div class="line good"><b>\u2713</b> ' + LETTERS[q.a] + ". " + escapeHtml(q.o[q.a]) + "</div>" +
        '<div class="exp">' + escapeHtml(q.e) + "</div>";
      list.appendChild(card);
    }

    $("wrong-title").textContent = wrongCount
      ? "اللي غلطت فيه (" + wrongCount + ")"
      : "مفيش ولا غلطة";
    if (!wrongCount) {
      list.innerHTML = '<div class="wq"><div class="q" style="text-align:center">كل الإجابات صح.</div></div>';
    }

    $("retry-wrong").disabled = wrongCount === 0;

    elCard.hidden = true;
    elGridWrap.hidden = true;
    elResults.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function retryWrong() {
    var next = [];
    for (var i = 0; i < pool.length; i++) {
      if (answers[i] !== pool[i].a) next.push(pool[i]);
    }
    if (!next.length) return;
    pool = next;
    resetRun();
  }

  // wiring
  elPrev.addEventListener("click", function () { go(-1); });
  elNext.addEventListener("click", function () { go(1); });
  elFinish.addEventListener("click", finish);
  $("restart").addEventListener("click", start);
  $("retry-wrong").addEventListener("click", retryWrong);
  $("grid-toggle").addEventListener("click", function () {
    elGridWrap.hidden = !elGridWrap.hidden;
    if (!elGridWrap.hidden) elGridWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  $("grid-close").addEventListener("click", function () { elGridWrap.hidden = true; });

  document.addEventListener("keydown", function (e) {
    if (finished) return;
    if (e.key === "ArrowLeft") go(1);
    else if (e.key === "ArrowRight") go(-1);
    else if (/^[1-4]$/.test(e.key)) choose(parseInt(e.key, 10) - 1);
  });

  if (elTotalTop) elTotalTop.textContent = String(ALL.length);
  start();
})();
