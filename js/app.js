/* ==========================================================================
   Cholo Bangladesh! — Main Application Controller
   ========================================================================== */
(function () {
  var App = window.BanglaApp;
  var Storage = App.Storage;
  var AudioEng = App.Audio;

  /* -------------------- App State -------------------- */
  var currentScreen = 'profiles';
  var homeMode = 'explore'; // 'explore' | 'quiz'
  var exploreState = {
    categoryId: null,
    words: [],
    index: 0,
    isSpeaking: false,
    speechToken: 0,
    isFirstTime: true,
    requiresKnowledgeChoice: false,
    knowledgeChoice: null,
    pictureHidden: false,
    usedPictureHint: false
  };
  var quizState = {
    categoryId: null,
    rounds: [],
    roundIndex: 0,
    roundStars: 0,
    roundXp: 0,
    leveledUpDuringQuiz: null,
    locked: false,
    hadMistakeThisRound: false
  };
  var recordingWordId = null;
  var recordingStartedAt = 0;
  var recordingTimerInterval = null;
  var stickerRevealQueue = [];

  /* -------------------- DOM Helpers -------------------- */
  function $(id) { return document.getElementById(id); }

  function showScreen(name) {
    AudioEng.stopSpeaking();
    currentScreen = name;
    ['profiles', 'home', 'explore', 'quiz', 'passport'].forEach(function (s) {
      var el = $('screen-' + s);
      if (el) el.classList.toggle('screen--active', s === name);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function enqueueStickerReveals(awardedList) {
    if (!awardedList || !awardedList.length) return;
    stickerRevealQueue = stickerRevealQueue.concat(awardedList);
    var dlg = $('dialog-sticker-reveal');
    if (dlg && !dlg.open) {
      showNextStickerReveal();
    }
  }

  function showNextStickerReveal() {
    var dlg = $('dialog-sticker-reveal');
    if (!dlg || stickerRevealQueue.length === 0) return;

    var item = stickerRevealQueue.shift();
    var st = item.sticker;
    var theme = item.theme;
    var card = $('sticker-reveal-card');

    card.className = 'celebration-content sticker-reveal-content' +
      (st.rarity === 'rare' ? ' sticker-reveal-content--rare' : (st.rarity === 'special' ? ' sticker-reveal-content--special' : ''));

    if (st.rarity === 'special') {
      $('sticker-reveal-rarity').textContent = '👑 EXTRA SPECIAL SET COMPLETE!';
      $('sticker-reveal-title').textContent = st.name + '!';
      $('sticker-reveal-subtitle').textContent = 'You collected every sticker in ' + theme.title + '!';
      AudioEng.sfx.fanfare();
      launchConfetti(100);
    } else if (st.rarity === 'rare') {
      $('sticker-reveal-rarity').textContent = '💎 RARE Level-Up Sticker!';
      $('sticker-reveal-title').textContent = st.name + '!';
      $('sticker-reveal-subtitle').textContent = 'Level Up reward from ' + theme.icon + ' ' + theme.title + '!';
      AudioEng.sfx.fanfare();
      launchConfetti(75);
    } else {
      $('sticker-reveal-rarity').textContent = '🌟 Common Daily Goal Sticker';
      $('sticker-reveal-title').textContent = st.name + '!';
      $('sticker-reveal-subtitle').textContent = 'Daily Goal reward from ' + theme.icon + ' ' + theme.title + '!';
      AudioEng.sfx.star();
      launchConfetti(55);
    }

    $('sticker-reveal-art').innerHTML = App.getStickerArt(st.art);
    dlg.showModal();
  }

  function showXpToast(xpAmount, tier, levelUpInfo, dailyGoalReached, awardedStickers) {
    var layer = $('xp-float-layer');
    if (layer && xpAmount) {
      var toast = document.createElement('div');
      toast.className = 'xp-toast xp-toast--' + (tier || 'new');
      var tag = tier === 'new' ? ' ✨ NEW WORD!' : (tier === 'learning' ? ' 🌱 Learning' : ' ⭐ Review');
      toast.textContent = '+' + xpAmount + ' XP' + tag;
      layer.appendChild(toast);
      setTimeout(function () { toast.remove(); }, 1500);

      if (dailyGoalReached) {
        AudioEng.sfx.fanfare();
        launchConfetti(65);
        var goalToast = document.createElement('div');
        goalToast.className = 'xp-toast xp-toast--levelup';
        goalToast.textContent = '🎯 Daily XP Goal Complete! Shabash! 🎉';
        layer.appendChild(goalToast);
        setTimeout(function () { goalToast.remove(); }, 2300);
      }

      if (levelUpInfo) {
        AudioEng.sfx.fanfare();
        launchConfetti(60);
        var lvToast = document.createElement('div');
        lvToast.className = 'xp-toast xp-toast--levelup';
        lvToast.textContent = '🎉 LEVEL UP! ' + levelUpInfo.icon + ' Level ' + levelUpInfo.level + ': ' + levelUpInfo.title;
        layer.appendChild(lvToast);
        setTimeout(function () { lvToast.remove(); }, 2200);
      }
    }

    if (awardedStickers && awardedStickers.length > 0) {
      setTimeout(function () {
        enqueueStickerReveals(awardedStickers);
      }, 450);
    }
  }

  /* -------------------- Confetti Celebration -------------------- */
  var confettiParticles = [];
  var confettiRunning = false;

  function launchConfetti(count) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var canvas = $('confetti-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    var colors = ['#FFB703', '#0F9D8A', '#FF6B57', '#8B5CF6', '#2EB872', '#38BDF8'];
    for (var i = 0; i < (count || 48); i++) {
      confettiParticles.push({
        x: canvas.width * (0.2 + Math.random() * 0.6),
        y: canvas.height * 0.35,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 12 - 4,
        size: 7 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 85 + Math.random() * 35
      });
    }

    if (confettiRunning) return;
    confettiRunning = true;

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiParticles = confettiParticles.filter(function (p) { return p.life > 0; });
      confettiParticles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.rot += p.vrot;
        p.life -= 1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      if (confettiParticles.length > 0) {
        requestAnimationFrame(tick);
      } else {
        confettiRunning = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  /* -------------------- Grown-Up Hold-to-Open Gate -------------------- */
  function attachGrownUpHold(btnEl, onUnlock) {
    var timer = null;
    function startHold(e) {
      if (e.type === 'mousedown' && e.button !== 0) return;
      btnEl.classList.add('is-holding');
      clearTimeout(timer);
      timer = setTimeout(function () {
        btnEl.classList.remove('is-holding');
        AudioEng.sfx.pop();
        onUnlock();
      }, 1100);
    }
    function cancelHold() {
      btnEl.classList.remove('is-holding');
      clearTimeout(timer);
    }
    btnEl.addEventListener('mousedown', startHold);
    btnEl.addEventListener('touchstart', startHold, { passive: true });
    btnEl.addEventListener('mouseup', cancelHold);
    btnEl.addEventListener('mouseleave', cancelHold);
    btnEl.addEventListener('touchend', cancelHold);
    btnEl.addEventListener('touchcancel', cancelHold);
    btnEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onUnlock();
      }
    });
  }

  /* ==========================================================================
     SCREEN 1: PROFILE PICKER
     ========================================================================== */
  function renderProfilesScreen() {
    var grid = $('profiles-grid');
    var profiles = Storage.getProfiles();
    grid.innerHTML = '';

    profiles.forEach(function (prof) {
      var stats = Storage.getProfileStats(prof.id);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'profile-card';
      btn.style.setProperty('--card-accent', prof.color || '#0F9D8A');
      btn.setAttribute('role', 'listitem');
      btn.setAttribute('aria-label', 'Play as ' + prof.name);
      btn.innerHTML =
        '<div class="profile-card__avatar">' + App.getIllustration(prof.avatar) + '</div>' +
        '<div class="profile-card__name"></div>' +
        '<div class="profile-card__xp">' + stats.levelInfo.icon + ' Lv ' + stats.levelInfo.level + ' • ⚡ ' + stats.xp + ' XP</div>' +
        '<div class="profile-card__stars">⭐ ' + stats.totalStars + '</div>';
      btn.querySelector('.profile-card__name').textContent = prof.name;
      btn.addEventListener('click', function () {
        AudioEng.sfx.pop();
        Storage.setActiveProfile(prof.id);
        renderHomeScreen();
        showScreen('home');
      });
      grid.appendChild(btn);
    });

    var addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'profile-card profile-card--add';
    addBtn.setAttribute('aria-label', 'Add a new child profile');
    addBtn.innerHTML =
      '<div class="add-plus">+</div>' +
      '<div class="profile-card__name">Add Child</div>';
    addBtn.addEventListener('click', function () {
      AudioEng.sfx.pop();
      openProfileEditor(null);
    });
    grid.appendChild(addBtn);
  }

  /* ==========================================================================
     SCREEN 2: KID HOME / CATEGORY MAP
     ========================================================================== */
  function renderHomeScreen() {
    var prof = Storage.getActiveProfile();
    if (!prof) {
      renderProfilesScreen();
      showScreen('profiles');
      return;
    }

    var stats = Storage.getProfileStats(prof.id);
    var daily = Storage.getDailyGoalProgress(prof.id);
    $('active-avatar-slot').innerHTML = App.getIllustration(prof.avatar);
    $('active-name-label').textContent = prof.name;
    $('home-star-count').textContent = stats.totalStars;
    $('home-level-icon').textContent = stats.levelInfo.icon;
    $('home-level-label').textContent = 'Lv ' + stats.levelInfo.level;
    $('home-xp-count').textContent = stats.xp;
    $('home-xp-fill').style.width = stats.levelInfo.progressPct + '%';

    var banner = $('home-daily-goal');
    if (banner) {
      banner.classList.toggle('daily-goal-banner--reached', daily.reached);
      $('home-daily-goal-icon').textContent = daily.reached ? '🏆' : '🎯';
      $('home-daily-goal-text').textContent = "Today's Goal: " + daily.todayXp + ' / ' + daily.goal + ' XP';
      $('home-daily-goal-badge').textContent = daily.reached ? '✅ Goal Reached!' : (daily.remaining + ' XP to go!');
      $('home-daily-goal-fill').style.width = daily.pct + '%';
    }

    $('mode-btn-explore').classList.toggle('mode-tab--active', homeMode === 'explore');
    $('mode-btn-explore').setAttribute('aria-selected', homeMode === 'explore');
    $('mode-btn-quiz').classList.toggle('mode-tab--active', homeMode === 'quiz');
    $('mode-btn-quiz').setAttribute('aria-selected', homeMode === 'quiz');

    var grid = $('categories-grid');
    grid.innerHTML = '';

    App.CATEGORIES.forEach(function (cat) {
      var mastery = Storage.getCategoryMastery(prof.id, cat.id);
      var tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'category-tile';
      tile.style.setProperty('--cat-color', cat.color);
      tile.style.setProperty('--cat-bg', cat.softBg);

      var starsHtml = '';
      for (var i = 0; i < mastery.total; i++) {
        starsHtml += '<span class="mini-star ' + (i < mastery.mastered ? 'mini-star--earned' : '') + '">⭐</span>';
      }

      tile.innerHTML =
        '<div class="category-tile__art">' + App.getIllustration(cat.icon) + '</div>' +
        '<h2 class="category-tile__title">' + cat.title + '</h2>' +
        '<div class="category-tile__bn" lang="bn">' + cat.bengali + '</div>' +
        '<div class="category-tile__stars" aria-label="' + mastery.mastered + ' of ' + mastery.total + ' learned">' + starsHtml + '</div>';

      tile.addEventListener('click', function () {
        AudioEng.sfx.pop();
        if (homeMode === 'explore') {
          startExplore(cat.id);
        } else {
          startQuiz(cat.id);
        }
      });

      grid.appendChild(tile);
    });
  }

  /* ==========================================================================
     SCREEN 3: EXPLORE FLASHCARDS MODE
     ========================================================================== */
  function startExplore(categoryId) {
    var words = App.getWordsByCategory(categoryId);
    if (!words.length) {
      alert('No words in this category yet! Add some in Grown-Up Corner → Manage Words.');
      return;
    }
    exploreState.categoryId = categoryId;
    exploreState.words = words;
    exploreState.index = 0;
    showScreen('explore');
    renderFlashcard(true);
  }

  function canAdvanceExplore() {
    if (exploreState.isSpeaking) return false;
    if (exploreState.requiresKnowledgeChoice && !exploreState.knowledgeChoice) return false;
    return true;
  }

  function updateExploreGateUI() {
    var canAdvance = canAdvanceExplore();
    var prevBtn = $('btn-card-prev');
    var nextBtn = $('btn-card-next');
    if (prevBtn) prevBtn.disabled = !canAdvance;
    if (nextBtn) nextBtn.disabled = !canAdvance;

    var box = $('flashcard-knowledge-box');
    var hint = $('flashcard-gate-hint');
    var yesBtn = $('btn-knew-yes');
    var noBtn = $('btn-knew-no');

    var needsChoiceNow = !exploreState.isSpeaking && exploreState.requiresKnowledgeChoice && !exploreState.knowledgeChoice;
    if (box) box.classList.toggle('knowledge-check-box--prompt', needsChoiceNow);
    if (yesBtn) yesBtn.classList.toggle('is-selected', exploreState.knowledgeChoice === 'yes');
    if (noBtn) noBtn.classList.toggle('is-selected', exploreState.knowledgeChoice === 'no');

    if (hint) {
      if (exploreState.isSpeaking) {
        hint.textContent = '🔊 Listening... wait for the sound to finish!';
      } else if (needsChoiceNow) {
        hint.textContent = '👆 Did you know this word? Tap ⭐ or 🌱 to continue!';
      } else if (exploreState.knowledgeChoice === 'yes') {
        hint.textContent = '⭐ Awesome! Tap ▶ for the next card!';
      } else if (exploreState.knowledgeChoice === 'no') {
        hint.textContent = '🌱 Great practice! Tap ▶ for the next card!';
      } else {
        hint.textContent = '✨ First time hearing this word! Tap ▶ when ready!';
      }
    }
  }

  function renderFlashcard(shouldAutoSpeak, skipViewXp) {
    var prof = Storage.getActiveProfile();
    var cat = App.getCategoryById(exploreState.categoryId);
    var word = exploreState.words[exploreState.index];
    if (!prof || !cat || !word) return;

    if (!skipViewXp) {
      var prevEntry = Storage.getWordEntry(prof.id, word.id);
      var viewsBefore = prevEntry ? (prevEntry.views || 0) : 0;
      exploreState.isFirstTime = viewsBefore === 0;
      exploreState.requiresKnowledgeChoice = !exploreState.isFirstTime;
      exploreState.knowledgeChoice = null;
      exploreState.isSpeaking = false;
      // Hide picture on EVERY repeat card (any time after the first time)
      exploreState.pictureHidden = !exploreState.isFirstTime;
      exploreState.usedPictureHint = false;

      var viewRes = Storage.recordWordView(prof.id, word.id);
      if (viewRes && viewRes.xpGained > 0) {
        showXpToast(viewRes.xpGained, viewRes.tier, viewRes.leveledUp ? viewRes.levelInfo : null, viewRes.dailyGoalJustReached, viewRes.awardedStickers);
      }
    }
    var entry = Storage.getWordEntry(prof.id, word.id);
    var fam = Storage.getWordFamiliarity(prof.id, word.id);
    var isMastered = !!(entry && entry.mastered);
    var settings = Storage.getSettings();

    var fullXp = (isMastered || (entry && entry.masteryXpAwarded)) ? 10 : fam.master;
    var hintXp = (isMastered || (entry && entry.masteryXpAwarded)) ? 4 : (fam.masterWithHint || 10);

    var showPicHint = $('show-picture-xp-hint');
    if (showPicHint) {
      showPicHint.textContent = '(+' + hintXp + ' XP instead of +' + fullXp + ' XP)';
    }

    var famBadge = $('flashcard-familiarity');
    if (famBadge) {
      famBadge.className = 'familiarity-badge familiarity-badge--' + fam.tier;
      var rewardHint;
      if (!exploreState.isFirstTime && exploreState.usedPictureHint) {
        rewardHint = '👁️ +' + hintXp + ' XP (picture used)';
      } else if (!exploreState.isFirstTime) {
        rewardHint = '+' + fullXp + ' XP (no picture!)';
      } else {
        rewardHint = '+' + fullXp + ' XP';
      }
      famBadge.textContent = fam.badgeIcon + ' ' + fam.label + ' • ' + rewardHint;
    }

    $('explore-category-badge').textContent = cat.title + ' • ' + cat.bengali;

    var dotsEl = $('explore-dots');
    dotsEl.innerHTML = '';
    exploreState.words.forEach(function (w, idx) {
      var we = Storage.getWordEntry(prof.id, w.id);
      var dot = document.createElement('span');
      dot.className = 'progress-dot';
      if (idx === exploreState.index) dot.classList.add('progress-dot--current');
      else if (we && we.mastered) dot.classList.add('progress-dot--done');
      dotsEl.appendChild(dot);
    });

    var card = $('flashcard');
    card.style.setProperty('--card-accent', cat.color);
    card.style.setProperty('--card-soft-bg', cat.softBg);
    card.classList.remove('pop-anim');
    void card.offsetWidth;
    card.classList.add('pop-anim');

    var svgBox = $('flashcard-svg');
    var hiddenCover = $('flashcard-hidden-cover');
    svgBox.innerHTML = App.getWordVisualHtml(word);
    svgBox.hidden = !!exploreState.pictureHidden;
    if (hiddenCover) hiddenCover.hidden = !exploreState.pictureHidden;

    $('word-bengali').textContent = word.bengali;
    $('word-phonetic').textContent = word.phonetic;
    $('word-english').textContent = word.english;
    $('word-tip').textContent = word.tip || '';

    $('flashcard-parent-bar').classList.toggle('is-hidden', !settings.showParentLabels);
    $('btn-toggle-parent-text').classList.toggle('is-active', !!settings.showParentLabels);

    updateExploreGateUI();

    if (shouldAutoSpeak && settings.autoPlay) {
      triggerFlashcardSpeech(false);
    }
  }

  function triggerFlashcardSpeech(slow) {
    var word = exploreState.words[exploreState.index];
    if (!word) return;
    var myToken = ++exploreState.speechToken;
    exploreState.isSpeaking = true;
    updateExploreGateUI();

    var visual = $('flashcard-visual-area');
    visual.classList.remove('is-speaking');
    void visual.offsetWidth;
    visual.classList.add('is-speaking');
    AudioEng.speakWord(word, { slow: slow }).then(function () {
      if (exploreState.speechToken !== myToken) return;
      visual.classList.remove('is-speaking');
      exploreState.isSpeaking = false;
      updateExploreGateUI();
    });
  }

  function stepFlashcard(delta) {
    if (!canAdvanceExplore()) {
      var box = $('flashcard-knowledge-box');
      if (box) {
        box.classList.remove('is-nudged');
        void box.offsetWidth;
        box.classList.add('is-nudged');
      }
      return;
    }
    AudioEng.sfx.pop();
    var len = exploreState.words.length;
    exploreState.index = (exploreState.index + delta + len) % len;
    renderFlashcard(true);
  }

  /* ==========================================================================
     SCREEN 4: LISTEN & FIND QUIZ MODE (Pre-literate audio game)
     ========================================================================== */
  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function startQuiz(categoryId) {
    var words = App.getWordsByCategory(categoryId);
    if (!words.length) {
      alert('No words in this category yet! Add some in Grown-Up Corner → Manage Words.');
      return;
    }
    var shuffled = shuffle(words);
    var roundCount = Math.min(5, shuffled.length);

    quizState = {
      categoryId: categoryId,
      rounds: shuffled.slice(0, roundCount),
      roundIndex: 0,
      roundStars: 0,
      roundXp: 0,
      leveledUpDuringQuiz: null,
      locked: false,
      hadMistakeThisRound: false
    };

    showScreen('quiz');
    renderQuizRound();
  }

  function renderQuizRound() {
    var cat = App.getCategoryById(quizState.categoryId);
    var target = quizState.rounds[quizState.roundIndex];
    if (!cat || !target) return;

    quizState.locked = false;
    quizState.hadMistakeThisRound = false;

    $('quiz-category-badge').textContent = '🎧 ' + cat.title;
    $('quiz-round-stars').textContent = quizState.roundStars;
    $('quiz-round-xp').textContent = quizState.roundXp;
    $('quiz-feedback').textContent = '';

    var settings = Storage.getSettings();
    var prof = Storage.getActiveProfile();
    var fam = prof ? Storage.getWordFamiliarity(prof.id, target.id) : null;
    $('quiz-parent-hint').textContent = settings.showParentLabels
      ? ('Find: ' + target.phonetic + ' (' + target.english + ')' + (fam ? ' • ' + fam.badgeIcon + ' +' + fam.quiz + ' XP' : ''))
      : (fam ? (fam.badgeIcon + ' +' + fam.quiz + ' XP') : '');

    var dotsEl = $('quiz-dots');
    dotsEl.innerHTML = '';
    for (var i = 0; i < quizState.rounds.length; i++) {
      var dot = document.createElement('span');
      dot.className = 'progress-dot';
      if (i < quizState.roundIndex) dot.classList.add('progress-dot--done');
      else if (i === quizState.roundIndex) dot.classList.add('progress-dot--current');
      dotsEl.appendChild(dot);
    }

    var pool = App.getWordsByCategory(quizState.categoryId).filter(function (w) {
      return w.id !== target.id;
    });
    if (pool.length < 2) {
      var extraPool = App.getActiveWords().filter(function (w) {
        return w.id !== target.id && pool.every(function (p) { return p.id !== w.id; });
      });
      pool = pool.concat(shuffle(extraPool));
    }
    var distractors = shuffle(pool).slice(0, 2);
    var choices = shuffle([target].concat(distractors));

    var choicesEl = $('quiz-choices');
    choicesEl.innerHTML = '';

    choices.forEach(function (choice) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-card';
      btn.setAttribute('aria-label', choice.english);
      btn.innerHTML = App.getWordVisualHtml(choice);
      btn.addEventListener('click', function () {
        handleQuizPick(btn, choice, target);
      });
      choicesEl.appendChild(btn);
    });

    playQuizPrompt(false);
  }

  function playQuizPrompt(slow) {
    var target = quizState.rounds[quizState.roundIndex];
    if (!target) return;
    var speaker = $('btn-quiz-replay');
    speaker.classList.add('is-pulsing');
    AudioEng.speakWord(target, { slow: slow }).then(function () {
      speaker.classList.remove('is-pulsing');
    });
  }

  function handleQuizPick(cardBtn, picked, target) {
    if (quizState.locked) return;
    var prof = Storage.getActiveProfile();
    if (!prof) return;

    if (picked.id === target.id) {
      quizState.locked = true;
      cardBtn.classList.add('is-correct');
      AudioEng.sfx.correct();
      launchConfetti(32);

      quizState.roundStars += 1;
      var qRes = Storage.recordQuizAttempt(prof.id, target.id, true);
      quizState.roundXp += qRes.xpGained;
      if (qRes.leveledUp) {
        quizState.leveledUpDuringQuiz = qRes.levelInfo;
      }
      showXpToast(qRes.xpGained, qRes.tier, qRes.leveledUp ? qRes.levelInfo : null, qRes.dailyGoalJustReached, qRes.awardedStickers);

      $('quiz-round-stars').textContent = quizState.roundStars;
      $('quiz-round-xp').textContent = quizState.roundXp;
      $('quiz-feedback').textContent = '⭐ Shabash! ' + target.phonetic + '! (+' + qRes.xpGained + ' XP)';

      setTimeout(function () {
        quizState.roundIndex += 1;
        if (quizState.roundIndex >= quizState.rounds.length) {
          finishQuiz();
        } else {
          renderQuizRound();
        }
      }, 1150);
    } else {
      quizState.hadMistakeThisRound = true;
      Storage.recordQuizAttempt(prof.id, target.id, false);
      cardBtn.classList.remove('is-wrong');
      void cardBtn.offsetWidth;
      cardBtn.classList.add('is-wrong');
      AudioEng.sfx.tryAgain();
      $('quiz-feedback').textContent = 'Almost! Tap 🔊 and try again!';
    }
  }

  function finishQuiz() {
    var prof = Storage.getActiveProfile();
    if (prof) {
      Storage.logSession(prof.id, 'quiz', quizState.categoryId, quizState.roundStars, quizState.rounds.length, quizState.roundXp);
    }
    AudioEng.sfx.fanfare();
    launchConfetti(85);
    $('celebration-subtitle').textContent = 'সাবাশ! You earned ' + quizState.roundStars + ' stars!';
    $('celebration-xp-badge').textContent = '⚡ +' + quizState.roundXp + ' XP Earned!';
    var lvBox = $('celebration-levelup');
    if (quizState.leveledUpDuringQuiz) {
      lvBox.hidden = false;
      lvBox.textContent = '🎉 Level Up! ' + quizState.leveledUpDuringQuiz.icon + ' Level ' + quizState.leveledUpDuringQuiz.level + ': ' + quizState.leveledUpDuringQuiz.title;
    } else {
      lvBox.hidden = true;
    }
    $('celebration-stars').textContent = '⭐'.repeat(Math.max(1, quizState.roundStars));
    $('dialog-celebration').showModal();
  }

  /* ==========================================================================
     SCREEN 5: BANGLADESH TRIP PASSPORT & STICKER ALBUM
     ========================================================================== */
  function renderPassportScreen() {
    var prof = Storage.getActiveProfile();
    if (!prof) return;
    var stats = Storage.getProfileStats(prof.id);

    $('passport-total-stars').textContent = stats.totalStars;
    $('passport-avatar').innerHTML = App.getIllustration(prof.avatar);
    $('passport-child-name').textContent = prof.name + '\'s Passport';
    $('passport-rank-badge').textContent = stats.levelInfo.icon + ' Level ' + stats.levelInfo.level + ' • ' + stats.levelInfo.title + ' • ⚡ ' + stats.xp + ' XP';
    $('passport-xp-fill').style.width = stats.levelInfo.progressPct + '%';
    $('passport-xp-next').textContent = stats.levelInfo.nextMinXp
      ? (stats.levelInfo.xpToNext + ' XP to next level — try NEW words for bonus XP!')
      : '🏆 Max Explorer Level reached!';
    $('passport-summary-stats').textContent = stats.masteredCount + ' / ' + stats.totalWords + ' Bengali words learned';
    var pct = stats.totalWords > 0 ? Math.round((stats.masteredCount / stats.totalWords) * 100) : 0;
    $('passport-progress-fill').style.width = pct + '%';

    renderStickerAlbum(prof.id);

    var grid = $('passport-stamps-grid');
    grid.innerHTML = '';

    App.CATEGORIES.forEach(function (cat) {
      var mastery = Storage.getCategoryMastery(prof.id, cat.id);
      var unlocked = mastery.mastered >= Math.ceil(mastery.total / 2);
      var card = document.createElement('div');
      card.className = 'stamp-card' + (unlocked ? ' stamp-card--unlocked' : '');
      card.innerHTML =
        '<div class="stamp-card__art">' + App.getIllustration(cat.icon) + '</div>' +
        '<div class="stamp-card__title">' + (unlocked ? '✅ ' : '🔒 ') + cat.stampTitle + '</div>' +
        '<div class="stamp-card__meta">' + mastery.mastered + ' / ' + mastery.total + ' words</div>';
      grid.appendChild(card);
    });
  }

  function renderStickerAlbum(profileId) {
    var owned = Storage.getOwnedStickers(profileId);
    var activeThemeId = Storage.getStickerThemeId(profileId);
    var activeTheme = App.getStickerTheme(activeThemeId);

    var picker = $('sticker-theme-picker');
    picker.innerHTML = '';
    App.STICKER_THEMES.forEach(function (theme) {
      var collectedInTheme = theme.stickers.filter(function (s) { return owned.indexOf(s.id) !== -1; }).length;
      var hasSpecial = owned.indexOf(theme.special.id) !== -1;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-pill-btn' + (theme.id === activeThemeId ? ' theme-pill-btn--active' : '');
      btn.style.setProperty('--theme-accent', theme.color);
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', theme.id === activeThemeId);
      btn.innerHTML =
        '<span class="theme-pill-btn__icon" aria-hidden="true">' + theme.icon + '</span>' +
        '<span>' + theme.title + '</span>' +
        '<span class="theme-pill-btn__count">' + collectedInTheme + '/6' + (hasSpecial ? ' + 👑' : '') + (theme.id === activeThemeId ? ' • Active ✓' : '') + '</span>';
      btn.addEventListener('click', function () {
        AudioEng.sfx.pop();
        Storage.setStickerTheme(profileId, theme.id);
        renderStickerAlbum(profileId);
      });
      picker.appendChild(btn);
    });

    var specialEl = $('sticker-special-slot');
    var sp = activeTheme.special;
    var spUnlocked = owned.indexOf(sp.id) !== -1;
    var collectedCount = activeTheme.stickers.filter(function (s) { return owned.indexOf(s.id) !== -1; }).length;
    specialEl.className = 'sticker-special-slot' + (spUnlocked ? ' sticker-special-slot--unlocked' : '');
    specialEl.innerHTML =
      '<div class="sticker-special-slot__art">' + App.getStickerArt(sp.art) + '</div>' +
      '<div class="sticker-special-slot__info">' +
        '<span class="sticker-rarity-tag sticker-rarity-tag--special">👑 EXTRA SPECIAL SET BONUS</span>' +
        '<div style="font-size:1.18rem;font-weight:700;margin:4px 0 2px">' + (spUnlocked ? sp.name + ' ✨' : 'Mystery Crown Sticker') + '</div>' +
        '<div style="font-size:0.9rem;color:#5A6B7C">' +
          (spUnlocked
            ? 'Unlocked for completing all 6 stickers in ' + activeTheme.title + '!'
            : 'Collect all 6 stickers in ' + activeTheme.title + ' (' + collectedCount + '/6) to unlock!') +
        '</div>' +
      '</div>';
    if (spUnlocked) {
      specialEl.querySelector('.sticker-special-slot__art').addEventListener('click', function () {
        AudioEng.sfx.fanfare();
        launchConfetti(40);
      });
    }

    var albumGrid = $('sticker-album-grid');
    albumGrid.innerHTML = '';
    activeTheme.stickers.forEach(function (st) {
      var isOwned = owned.indexOf(st.id) !== -1;
      var slot = document.createElement('div');
      slot.className = 'sticker-slot sticker-slot--' + st.rarity + (isOwned ? ' sticker-slot--owned' : '');
      var tagLabel = st.rarity === 'rare'
        ? (isOwned ? '💎 RARE' : '⬆️ Level Up')
        : (isOwned ? '🌟 Common' : '🎯 Daily Goal');
      slot.innerHTML =
        '<div class="sticker-slot__art">' + App.getStickerArt(st.art) + '</div>' +
        '<div class="sticker-slot__name">' + (isOwned ? st.name : '???') + '</div>' +
        '<span class="sticker-rarity-tag sticker-rarity-tag--' + st.rarity + '">' + tagLabel + '</span>';
      if (isOwned) {
        slot.addEventListener('click', function () {
          AudioEng.sfx.star();
        });
      }
      albumGrid.appendChild(slot);
    });
  }

  /* ==========================================================================
     PARENT CORNER MODAL
     ========================================================================== */
  function openParentCorner(initialTab) {
    AudioEng.stopSpeaking();
    switchParentTab(initialTab || 'progress');
    renderParentProgressTab();
    renderParentProfilesTab();
    renderManageWordsTab();
    renderVoiceStudioTab();
    renderSettingsTab();
    $('dialog-parent').showModal();
  }

  function switchParentTab(tabName) {
    document.querySelectorAll('.parent-tab').forEach(function (t) {
      var active = t.dataset.tab === tabName;
      t.classList.toggle('parent-tab--active', active);
      t.setAttribute('aria-selected', active);
    });
    document.querySelectorAll('.parent-panel').forEach(function (p) {
      p.classList.toggle('parent-panel--active', p.id === 'parent-tab-' + tabName);
    });
  }

  function renderParentProgressTab() {
    var select = $('progress-profile-select');
    var profiles = Storage.getProfiles();
    var active = Storage.getActiveProfile();
    var selectedId = select.value && Storage.getProfile(select.value)
      ? select.value
      : (active ? active.id : (profiles[0] ? profiles[0].id : ''));

    select.innerHTML = '';
    profiles.forEach(function (p) {
      var opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.name;
      if (p.id === selectedId) opt.selected = true;
      select.appendChild(opt);
    });

    if (!selectedId) {
      $('progress-overview-cards').innerHTML = '<p>No child profiles yet.</p>';
      $('progress-category-bars').innerHTML = '';
      $('progress-session-log').innerHTML = '';
      return;
    }

    var prof = Storage.getProfile(selectedId);
    var stats = Storage.getProfileStats(selectedId);
    var daily = Storage.getDailyGoalProgress(selectedId);
    var ownedStickers = Storage.getOwnedStickers(selectedId);

    $('progress-overview-cards').innerHTML =
      '<div class="stat-box"><div class="stat-box__val">⚡ ' + stats.xp + ' XP</div><div class="stat-box__label">' + stats.levelInfo.icon + ' Lv ' + stats.levelInfo.level + ' ' + stats.levelInfo.title + '</div></div>' +
      '<div class="stat-box"><div class="stat-box__val">🌟 ' + ownedStickers.length + '</div><div class="stat-box__label">Stickers Earned</div></div>' +
      '<div class="stat-box"><div class="stat-box__val">' + stats.masteredCount + '/' + stats.totalWords + '</div><div class="stat-box__label">Words Learned</div></div>' +
      '<div class="stat-box"><div class="stat-box__val">' + stats.quizAccuracy + '%</div><div class="stat-box__label">Quiz Accuracy</div></div>';

    var goalInput = $('input-daily-xp-goal');
    if (goalInput) {
      goalInput.value = daily.goal;
      $('parent-daily-goal-status').textContent = 'Today: ' + daily.todayXp + ' / ' + daily.goal + ' XP (' + daily.pct + '%)' + (daily.reached ? ' — ✅ Goal reached!' : '');
      $('daily-goal-saved-msg').textContent = '';
      document.querySelectorAll('.goal-preset-btn').forEach(function (btn) {
        btn.classList.toggle('goal-preset-btn--active', Number(btn.dataset.goal) === daily.goal);
      });
    }

    var barsEl = $('progress-category-bars');
    barsEl.innerHTML = '';
    App.CATEGORIES.forEach(function (cat) {
      var m = Storage.getCategoryMastery(selectedId, cat.id);
      var pct = m.total > 0 ? Math.round((m.mastered / m.total) * 100) : 0;
      var row = document.createElement('div');
      row.className = 'cat-bar-row';
      row.innerHTML =
        '<span>' + cat.title + '</span>' +
        '<div class="cat-bar-track"><div class="cat-bar-fill" style="width:' + pct + '%;background:' + cat.color + '"></div></div>' +
        '<span>' + m.mastered + '/' + m.total + '</span>';
      barsEl.appendChild(row);
    });

    var logEl = $('progress-session-log');
    var sessions = (prof.progress && prof.progress.sessions) || [];
    if (sessions.length === 0) {
      logEl.innerHTML = '<p class="setting-hint">No Listen &amp; Find games logged yet. Play a game to see session history here!</p>';
    } else {
      logEl.innerHTML = '';
      sessions.slice(0, 10).forEach(function (s) {
        var cat = App.getCategoryById(s.categoryId);
        var d = new Date(s.date);
        var item = document.createElement('div');
        item.className = 'session-item';
        item.innerHTML =
          '<span>🎧 <strong>' + (cat ? cat.title : s.categoryId) + '</strong> — ⭐ ' + s.score + '/' + s.total + (s.xpEarned ? ' • ⚡ +' + s.xpEarned + ' XP' : '') + '</span>' +
          '<span style="color:#5A6B7C;font-size:0.84rem">' + d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + '</span>';
        logEl.appendChild(item);
      });
    }
  }

  function renderParentProfilesTab() {
    var list = $('parent-profiles-list');
    var profiles = Storage.getProfiles();
    list.innerHTML = '';

    profiles.forEach(function (prof) {
      var stats = Storage.getProfileStats(prof.id);
      var row = document.createElement('div');
      row.className = 'parent-profile-row';
      row.innerHTML =
        '<div class="parent-profile-row__left">' +
          '<div class="parent-profile-row__avatar">' + App.getIllustration(prof.avatar) + '</div>' +
          '<div><strong class="p-name"></strong><div style="font-size:0.85rem;color:#5A6B7C">' + stats.levelInfo.icon + ' Lv ' + stats.levelInfo.level + ' • ⚡ ' + stats.xp + ' XP • ⭐ ' + stats.totalStars + '</div></div>' +
        '</div>' +
        '<div class="parent-profile-row__actions">' +
          '<button type="button" class="btn-small-secondary btn-edit">Edit</button>' +
          '<button type="button" class="btn-small-danger btn-del">Delete</button>' +
        '</div>';
      row.querySelector('.p-name').textContent = prof.name;

      row.querySelector('.btn-edit').addEventListener('click', function () {
        openProfileEditor(prof);
      });
      row.querySelector('.btn-del').addEventListener('click', function () {
        if (profiles.length <= 1) {
          alert('Please keep at least one child profile.');
          return;
        }
        if (confirm('Delete ' + prof.name + '\'s profile and progress?')) {
          Storage.deleteProfile(prof.id);
          renderParentProfilesTab();
          renderParentProgressTab();
          renderProfilesScreen();
          if (currentScreen !== 'profiles' && !Storage.getActiveProfile()) {
            showScreen('profiles');
          }
        }
      });

      list.appendChild(row);
    });
  }

  /* -------------------- Manage Words Tab & Word Editor -------------------- */
  var WORD_ICON_KEYS = [
    'amma', 'abba', 'dadu', 'dadi', 'nanu', 'nani', 'apu', 'bhaiya',
    'salam', 'bhalo', 'dhonnobad', 'pani', 'bhat', 'aam', 'kola', 'mishti',
    'dudh', 'ruti', 'machh', 'biman', 'rickshaw', 'nouka', 'gari', 'bari',
    'brishti', 'bagh', 'biral', 'kukur', 'pakhi', 'shapla', 'gach', 'chad',
    'khushi', 'khela', 'bhalobashi', 'elephant', 'star'
  ];
  var wordEditorSelectedSvg = 'star';
  var wordEditorPendingPhoto = null; // dataUrl string if uploaded, '' if removed, null if unchanged

  function populateCategorySelect(selectEl, includeAll) {
    var prev = selectEl.value;
    selectEl.innerHTML = '';
    if (includeAll) {
      var allOpt = document.createElement('option');
      allOpt.value = 'all';
      allOpt.textContent = 'All Categories';
      selectEl.appendChild(allOpt);
    }
    App.CATEGORIES.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.title + ' (' + c.bengali + ')';
      selectEl.appendChild(opt);
    });
    if (prev && Array.from(selectEl.options).some(function (o) { return o.value === prev; })) {
      selectEl.value = prev;
    }
  }

  function renderManageWordsTab() {
    var filter = $('words-category-filter');
    if (filter.options.length === 0) {
      populateCategorySelect(filter, true);
    }

    var catId = filter.value || 'all';
    var words = catId === 'all' ? App.getActiveWords() : App.getWordsByCategory(catId);
    var list = $('manage-words-list');
    list.innerHTML = '<p class="setting-hint">Loading words...</p>';

    AudioEng.listRecordedWordIds().then(function (recordedIds) {
      var recSet = new Set(recordedIds);
      list.innerHTML = '';

      if (words.length === 0) {
        list.innerHTML = '<p class="setting-hint">No words in this category yet. Click <strong>+ Add Word</strong> to create one!</p>';
        return;
      }

      words.forEach(function (w) {
        var hasRec = recSet.has(w.id);
        var hasPhoto = App.Photos && App.Photos.hasPhoto(w.id);
        var cat = App.getCategoryById(w.category);
        var row = document.createElement('div');
        row.className = 'manage-word-row';
        row.innerHTML =
          '<div class="manage-word-row__left">' +
            '<div class="manage-word-row__thumb">' + App.getWordVisualHtml(w) + '</div>' +
            '<div class="manage-word-row__meta">' +
              '<div>' +
                '<span class="voice-row__bn" lang="bn"></span> ' +
                '<strong class="mw-phonetic"></strong> ' +
                '<span class="mw-english" style="color:#5A6B7C"></span>' +
              '</div>' +
              '<div class="manage-word-row__badges">' +
                '<span style="font-size:0.78rem;color:#5A6B7C">' + (cat ? cat.title : w.category) + '</span>' +
                (hasRec ? '<span class="badge-recorded">🎙️ Recorded ✓</span>' : '<span class="badge-unrecorded">🔇 No Recording</span>') +
                (hasPhoto ? '<span class="badge-photo">📷 Custom Photo</span>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="manage-word-row__actions">' +
            '<button type="button" class="btn-small-secondary btn-edit-word">✏️ Edit</button>' +
            '<button type="button" class="btn-small-danger btn-del-word" title="Remove word">🗑️ Remove</button>' +
          '</div>';

        row.querySelector('.voice-row__bn').textContent = w.bengali;
        row.querySelector('.mw-phonetic').textContent = w.phonetic;
        row.querySelector('.mw-english').textContent = '(' + w.english + ')';

        row.querySelector('.btn-edit-word').addEventListener('click', function () {
          openWordEditor(w);
        });

        row.querySelector('.btn-del-word').addEventListener('click', function () {
          if (confirm('Remove "' + w.english + '" (' + w.phonetic + ') from the flashcards?')) {
            Storage.deleteWord(w.id);
            renderManageWordsTab();
            renderVoiceStudioTab();
            renderParentProgressTab();
          }
        });

        list.appendChild(row);
      });
    });
  }

  function renderWordEditorPreview() {
    var preview = $('word-editor-preview');
    var removeBtn = $('btn-remove-word-photo');
    var existingId = $('word-editor-id').value;
    var photoUrl = wordEditorPendingPhoto !== null
      ? wordEditorPendingPhoto
      : (existingId && App.Photos ? App.Photos.getCachedUrl(existingId) : '');

    if (photoUrl) {
      preview.innerHTML = '<img class="custom-word-photo" src="' + photoUrl + '" alt="Custom word photo preview">';
      removeBtn.hidden = false;
    } else {
      preview.innerHTML = App.getIllustration(wordEditorSelectedSvg);
      removeBtn.hidden = true;
    }
  }

  function renderWordEditorIconPicker() {
    var grid = $('word-editor-icon-picker');
    grid.innerHTML = '';
    WORD_ICON_KEYS.forEach(function (key) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'word-icon-opt' + (key === wordEditorSelectedSvg ? ' word-icon-opt--selected' : '');
      btn.setAttribute('aria-label', key);
      btn.innerHTML = App.getIllustration(key);
      btn.addEventListener('click', function () {
        wordEditorSelectedSvg = key;
        renderWordEditorIconPicker();
        renderWordEditorPreview();
      });
      grid.appendChild(btn);
    });
  }

  function openWordEditor(existingWord) {
    populateCategorySelect($('word-editor-category'), false);
    $('word-editor-title').textContent = existingWord ? 'Edit Word & Photo' : 'Add New Word';
    $('word-editor-id').value = existingWord ? existingWord.id : '';
    $('word-editor-category').value = existingWord
      ? existingWord.category
      : ($('words-category-filter').value !== 'all' ? $('words-category-filter').value : App.CATEGORIES[0].id);
    $('word-editor-english').value = existingWord ? existingWord.english : '';
    $('word-editor-phonetic').value = existingWord ? existingWord.phonetic : '';
    $('word-editor-bengali').value = existingWord ? existingWord.bengali : '';
    $('word-editor-tip').value = existingWord ? (existingWord.tip || '') : '';
    wordEditorSelectedSvg = existingWord ? (existingWord.svg || 'star') : 'star';
    wordEditorPendingPhoto = null;
    $('word-photo-status').textContent = 'Upload a real family photo (JPG/PNG) or pick an illustration below.';
    $('input-word-photo').value = '';

    renderWordEditorIconPicker();
    renderWordEditorPreview();
    $('dialog-word-editor').showModal();
  }

  /* -------------------- Voice Studio Tab -------------------- */
  function formatRecTime(ms) {
    var totalSec = Math.max(0, Math.floor(ms / 1000));
    var mins = Math.floor(totalSec / 60);
    var secs = totalSec % 60;
    return mins + ':' + String(secs).padStart(2, '0');
  }

  function updateRecordingBanner() {
    var banner = $('voice-recording-banner');
    if (!banner) return;
    if (!recordingWordId) {
      banner.hidden = true;
      clearInterval(recordingTimerInterval);
      recordingTimerInterval = null;
      return;
    }
    var w = App.getWordById(recordingWordId);
    banner.hidden = false;
    $('rec-word-label').textContent = w
      ? ('Say: ' + w.bengali + ' (' + w.phonetic + ' — ' + w.english + ')')
      : 'Say the word clearly into your mic...';
    $('rec-timer').textContent = formatRecTime(Date.now() - recordingStartedAt);
    if (!recordingTimerInterval) {
      recordingTimerInterval = setInterval(function () {
        if (!recordingWordId) {
          clearInterval(recordingTimerInterval);
          recordingTimerInterval = null;
          return;
        }
        var elapsed = formatRecTime(Date.now() - recordingStartedAt);
        $('rec-timer').textContent = elapsed;
        var rowTimer = document.getElementById('row-rec-timer');
        if (rowTimer) rowTimer.textContent = elapsed;
      }, 250);
    }
  }

  function finishActiveRecording() {
    if (!recordingWordId) return;
    var wordId = recordingWordId;
    var w = App.getWordById(wordId);
    AudioEng.stopRecording(wordId).then(function () {
      recordingWordId = null;
      updateRecordingBanner();
      AudioEng.sfx.star();
      var statusEl = $('voice-studio-status');
      if (statusEl) {
        statusEl.textContent = '✅ Saved family voice' + (w ? ' for ' + w.phonetic : '') + '!';
      }
      renderVoiceStudioTab();
    });
  }

  function abortActiveRecording() {
    if (!recordingWordId) return;
    AudioEng.cancelRecording();
    recordingWordId = null;
    updateRecordingBanner();
    var statusEl = $('voice-studio-status');
    if (statusEl) statusEl.textContent = 'Recording cancelled.';
    renderVoiceStudioTab();
  }

  function renderVoiceStudioTab() {
    var filter = $('voice-category-filter');
    if (filter.options.length === 0) {
      populateCategorySelect(filter, true);
    }

    updateRecordingBanner();

    var catId = filter.value || 'all';
    var statusFilter = ($('voice-status-filter') && $('voice-status-filter').value) || 'all';
    var allActiveWords = App.getActiveWords();
    var categoryWords = catId === 'all' ? allActiveWords : App.getWordsByCategory(catId);
    var list = $('voice-studio-list');
    list.innerHTML = '<p class="setting-hint">Loading recordings...</p>';

    AudioEng.listRecordedWordIds().then(function (recordedIds) {
      var recSet = new Set(recordedIds);

      // Summary counts across all active words
      var totalCount = allActiveWords.length;
      var totalRecorded = allActiveWords.filter(function (w) { return recSet.has(w.id); }).length;
      var totalUnrecorded = totalCount - totalRecorded;
      var summaryBar = $('voice-summary-bar');
      if (summaryBar) {
        summaryBar.innerHTML =
          '<span style="color:var(--leaf-dark)">✅ ' + totalRecorded + ' of ' + totalCount + ' words recorded</span>' +
          '<span style="color:#92400E">🔇 ' + totalUnrecorded + ' not recorded yet</span>';
      }

      var filteredWords = categoryWords.filter(function (w) {
        if (statusFilter === 'recorded') return recSet.has(w.id);
        if (statusFilter === 'unrecorded') return !recSet.has(w.id);
        return true;
      });

      list.innerHTML = '';

      if (filteredWords.length === 0) {
        list.innerHTML = '<p class="setting-hint">' +
          (statusFilter === 'recorded'
            ? 'No recorded words match this filter yet. Switch to "Not Recorded Yet" or "All Words" to record your voice!'
            : '🎉 Every word in this view already has a recorded family voice!') +
          '</p>';
        return;
      }

      filteredWords.forEach(function (w) {
        var hasRec = recSet.has(w.id);
        var isRecNow = recordingWordId === w.id;
        var otherRecActive = !!recordingWordId && !isRecNow;
        var row = document.createElement('div');
        row.className = 'voice-row' + (isRecNow ? ' voice-row--recording' : '');

        var actionsHtml = isRecNow
          ? '<button type="button" class="btn-row-stop-save btn-stop">⏹ Stop &amp; Save</button>' +
            '<button type="button" class="btn-small-secondary btn-cancel">Cancel</button>'
          : '<button type="button" class="btn-small-secondary btn-play">🔊 Play</button>' +
            '<button type="button" class="btn-start-rec btn-start"' + (otherRecActive ? ' disabled' : '') + '>🔴 ' + (hasRec ? 'Re-record' : 'Start Recording') + '</button>' +
            (hasRec ? '<button type="button" class="btn-small-danger btn-clear" title="Delete recording">🗑️</button>' : '');

        row.innerHTML =
          '<div class="voice-row__info">' +
            '<span class="voice-row__bn" lang="bn"></span>' +
            '<strong class="vr-phonetic"></strong>' +
            '<span class="vr-english" style="color:#5A6B7C"></span>' +
            (isRecNow ? '<span class="badge-recording-live">● Recording <span id="row-rec-timer">' + formatRecTime(Date.now() - recordingStartedAt) + '</span></span>' : '') +
            (!isRecNow && hasRec ? '<span class="badge-recorded">🎙️ Recorded ✓</span>' : '') +
            (!isRecNow && !hasRec ? '<span class="badge-unrecorded">🔇 No Recording (TTS)</span>' : '') +
          '</div>' +
          '<div class="voice-row__actions">' + actionsHtml + '</div>';

        row.querySelector('.voice-row__bn').textContent = w.bengali;
        row.querySelector('.vr-phonetic').textContent = w.phonetic;
        row.querySelector('.vr-english').textContent = '(' + w.english + ')';

        var playBtn = row.querySelector('.btn-play');
        if (playBtn) {
          playBtn.addEventListener('click', function () {
            AudioEng.speakWord(w, { slow: false });
          });
        }

        var startBtn = row.querySelector('.btn-start');
        if (startBtn) {
          startBtn.addEventListener('click', function () {
            if (recordingWordId) return;
            var statusEl = $('voice-studio-status');
            if (statusEl) statusEl.textContent = '';
            AudioEng.startRecording().then(function () {
              recordingWordId = w.id;
              recordingStartedAt = Date.now();
              renderVoiceStudioTab();
            }).catch(function (err) {
              alert('Could not access microphone: ' + err.message);
            });
          });
        }

        var stopBtn = row.querySelector('.btn-stop');
        if (stopBtn) {
          stopBtn.addEventListener('click', finishActiveRecording);
        }

        var cancelBtn = row.querySelector('.btn-cancel');
        if (cancelBtn) {
          cancelBtn.addEventListener('click', abortActiveRecording);
        }

        var clearBtn = row.querySelector('.btn-clear');
        if (clearBtn) {
          clearBtn.addEventListener('click', function () {
            AudioEng.deleteRecording(w.id).then(function () {
              var statusEl = $('voice-studio-status');
              if (statusEl) statusEl.textContent = 'Deleted custom recording.';
              renderVoiceStudioTab();
            });
          });
        }

        list.appendChild(row);
      });
    });
  }

  /* -------------------- Settings & Backup Tab -------------------- */
  function renderSettingsTab() {
    var settings = Storage.getSettings();
    $('setting-autoplay').checked = !!settings.autoPlay;
    $('setting-sfx').checked = !!settings.soundEffects;
    $('setting-parent-labels').checked = !!settings.showParentLabels;

    var select = $('setting-tts-voice');
    var voices = AudioEng.getVoices();
    var bnVoices = voices.filter(function (v) { return /^bn/i.test(v.lang); });
    select.innerHTML = '<option value="">Auto-detect best Bengali voice</option>';

    bnVoices.forEach(function (v) {
      var opt = document.createElement('option');
      opt.value = v.voiceURI;
      opt.textContent = v.name + ' (' + v.lang + ')';
      if (settings.voiceURI === v.voiceURI) opt.selected = true;
      select.appendChild(opt);
    });

    if (bnVoices.length > 0) {
      $('tts-voice-status').textContent = '✅ Found ' + bnVoices.length + ' Bengali voice(s) on this device.';
    } else {
      $('tts-voice-status').textContent = 'ℹ️ No built-in Bengali voice was detected on this browser. The app will pronounce phonetic guides automatically, or you can record your own family voice in the Voice Studio tab!';
    }
  }

  /* -------------------- Profile Editor Modal -------------------- */
  var editorSelectedAvatar = 'bagh';
  var editorSelectedColor = '#0F9D8A';

  function openProfileEditor(existingProfile) {
    $('profile-editor-title').textContent = existingProfile ? 'Edit Profile' : 'Add Child Profile';
    $('editor-profile-id').value = existingProfile ? existingProfile.id : '';
    $('editor-profile-name').value = existingProfile ? existingProfile.name : '';
    editorSelectedAvatar = existingProfile ? existingProfile.avatar : 'bagh';
    editorSelectedColor = existingProfile ? existingProfile.color : App.PROFILE_COLORS[0];

    renderEditorPickers();
    $('dialog-profile-editor').showModal();
  }

  function renderEditorPickers() {
    var avGrid = $('editor-avatar-picker');
    avGrid.innerHTML = '';
    App.AVATARS.forEach(function (av) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-option' + (av.id === editorSelectedAvatar ? ' avatar-option--selected' : '');
      btn.setAttribute('aria-label', av.label);
      btn.innerHTML = App.getIllustration(av.id);
      btn.addEventListener('click', function () {
        editorSelectedAvatar = av.id;
        renderEditorPickers();
      });
      avGrid.appendChild(btn);
    });

    var colRow = $('editor-color-picker');
    colRow.innerHTML = '';
    App.PROFILE_COLORS.forEach(function (col) {
      var sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'color-swatch' + (col === editorSelectedColor ? ' color-swatch--selected' : '');
      sw.style.background = col;
      sw.setAttribute('aria-label', 'Color ' + col);
      sw.addEventListener('click', function () {
        editorSelectedColor = col;
        renderEditorPickers();
      });
      colRow.appendChild(sw);
    });
  }

  /* ==========================================================================
     EVENT WIRING & INITIALIZATION
     ========================================================================== */
  function bindEvents() {
    attachGrownUpHold($('btn-parent-from-welcome'), function () { openParentCorner('progress'); });
    attachGrownUpHold($('btn-parent-from-home'), function () { openParentCorner('progress'); });

    $('btn-switch-profile').addEventListener('click', function () {
      AudioEng.sfx.pop();
      renderProfilesScreen();
      showScreen('profiles');
    });

    $('btn-open-passport').addEventListener('click', function () {
      AudioEng.sfx.pop();
      renderPassportScreen();
      showScreen('passport');
    });

    $('mode-btn-explore').addEventListener('click', function () {
      AudioEng.sfx.pop();
      homeMode = 'explore';
      renderHomeScreen();
    });

    $('mode-btn-quiz').addEventListener('click', function () {
      AudioEng.sfx.pop();
      homeMode = 'quiz';
      renderHomeScreen();
    });

    $('btn-explore-back').addEventListener('click', function () {
      AudioEng.sfx.pop();
      renderHomeScreen();
      showScreen('home');
    });

    $('btn-toggle-parent-text').addEventListener('click', function () {
      var curr = Storage.getSettings().showParentLabels;
      Storage.updateSettings({ showParentLabels: !curr });
      renderFlashcard(false, true);
    });

    $('flashcard-visual-area').addEventListener('click', function () {
      triggerFlashcardSpeech(false);
    });
    $('flashcard-visual-area').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerFlashcardSpeech(false);
      }
    });

    $('btn-show-picture').addEventListener('click', function (e) {
      e.stopPropagation();
      AudioEng.sfx.pop();
      exploreState.pictureHidden = false;
      exploreState.usedPictureHint = true;
      renderFlashcard(false, true);
    });

    $('btn-speak-normal').addEventListener('click', function () { triggerFlashcardSpeech(false); });
    $('btn-speak-slow').addEventListener('click', function () { triggerFlashcardSpeech(true); });

    $('btn-knew-yes').addEventListener('click', function () {
      var prof = Storage.getActiveProfile();
      var word = exploreState.words[exploreState.index];
      if (!prof || !word) return;
      var alreadyChoseYes = exploreState.knowledgeChoice === 'yes';
      exploreState.knowledgeChoice = 'yes';
      exploreState.pictureHidden = false;
      if (!alreadyChoseYes) {
        var res = Storage.setWordMastered(prof.id, word.id, true, { usedPictureHint: exploreState.usedPictureHint });
        AudioEng.sfx.star();
        launchConfetti(28);
        if (res.xpGained > 0) {
          showXpToast(res.xpGained, res.tier, res.leveledUp ? res.levelInfo : null, res.dailyGoalJustReached, res.awardedStickers);
        }
      } else {
        AudioEng.sfx.pop();
      }
      renderFlashcard(false, true);
    });

    $('btn-knew-no').addEventListener('click', function () {
      var prof = Storage.getActiveProfile();
      var word = exploreState.words[exploreState.index];
      if (!prof || !word) return;
      exploreState.knowledgeChoice = 'no';
      exploreState.pictureHidden = false;
      Storage.setWordMastered(prof.id, word.id, false);
      AudioEng.sfx.pop();
      renderFlashcard(false, true);
    });

    $('btn-card-prev').addEventListener('click', function () { stepFlashcard(-1); });
    $('btn-card-next').addEventListener('click', function () { stepFlashcard(1); });

    var touchStartX = 0;
    $('flashcard').addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    $('flashcard').addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 55) {
        stepFlashcard(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (currentScreen !== 'explore') return;
      if ($('dialog-parent').open || $('dialog-profile-editor').open) return;
      if (e.key === 'ArrowRight') stepFlashcard(1);
      else if (e.key === 'ArrowLeft') stepFlashcard(-1);
    });

    $('btn-quiz-back').addEventListener('click', function () {
      AudioEng.sfx.pop();
      renderHomeScreen();
      showScreen('home');
    });
    $('btn-quiz-replay').addEventListener('click', function () { playQuizPrompt(false); });
    $('btn-quiz-slow').addEventListener('click', function () { playQuizPrompt(true); });

    $('btn-celebration-again').addEventListener('click', function () {
      $('dialog-celebration').close();
      startQuiz(quizState.categoryId);
    });
    $('btn-celebration-home').addEventListener('click', function () {
      $('dialog-celebration').close();
      renderHomeScreen();
      showScreen('home');
    });

    $('btn-sticker-reveal-ok').addEventListener('click', function () {
      AudioEng.sfx.pop();
      $('dialog-sticker-reveal').close();
      if (stickerRevealQueue.length > 0) {
        setTimeout(showNextStickerReveal, 200);
      } else if (currentScreen === 'passport') {
        renderPassportScreen();
      }
    });

    $('btn-passport-back').addEventListener('click', function () {
      AudioEng.sfx.pop();
      renderHomeScreen();
      showScreen('home');
    });

    $('btn-close-parent').addEventListener('click', function () {
      if (recordingWordId) abortActiveRecording();
      $('dialog-parent').close();
      if (currentScreen === 'profiles') renderProfilesScreen();
      else if (currentScreen === 'home') renderHomeScreen();
      else if (currentScreen === 'explore') renderFlashcard(false, true);
    });

    $('btn-banner-stop-rec').addEventListener('click', finishActiveRecording);
    $('btn-banner-cancel-rec').addEventListener('click', abortActiveRecording);

    document.querySelectorAll('.parent-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        switchParentTab(tab.dataset.tab);
        if (tab.dataset.tab === 'progress') renderParentProgressTab();
        if (tab.dataset.tab === 'profiles') renderParentProfilesTab();
        if (tab.dataset.tab === 'words') renderManageWordsTab();
        if (tab.dataset.tab === 'voices') renderVoiceStudioTab();
        if (tab.dataset.tab === 'settings') renderSettingsTab();
      });
    });

    $('progress-profile-select').addEventListener('change', renderParentProgressTab);

    function applyDailyGoal(val) {
      var profileId = $('progress-profile-select').value;
      if (!profileId) return;
      var saved = Storage.setDailyXpGoal(profileId, val);
      renderParentProgressTab();
      $('daily-goal-saved-msg').textContent = '✅ Daily goal saved: ' + saved + ' XP/day!';
      if (currentScreen === 'home') renderHomeScreen();
    }

    $('btn-save-daily-goal').addEventListener('click', function () {
      applyDailyGoal($('input-daily-xp-goal').value);
    });

    document.querySelectorAll('.goal-preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyDailyGoal(btn.dataset.goal);
      });
    });

    $('voice-category-filter').addEventListener('change', renderVoiceStudioTab);
    $('voice-status-filter').addEventListener('change', renderVoiceStudioTab);
    $('words-category-filter').addEventListener('change', renderManageWordsTab);
    $('btn-open-add-word').addEventListener('click', function () { openWordEditor(null); });
    $('btn-restore-default-words').addEventListener('click', function () {
      if (confirm('Restore all built-in default words (keeps your custom added words)?')) {
        Storage.restoreDefaultWords();
        renderManageWordsTab();
        renderVoiceStudioTab();
        renderParentProgressTab();
      }
    });

    // Word Editor Modal events
    $('btn-close-word-editor').addEventListener('click', function () { $('dialog-word-editor').close(); });
    $('btn-cancel-word-editor').addEventListener('click', function () { $('dialog-word-editor').close(); });

    $('input-word-photo').addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      $('word-photo-status').textContent = 'Processing photo...';
      App.Photos.compressImageFile(file).then(function (dataUrl) {
        wordEditorPendingPhoto = dataUrl;
        $('word-photo-status').textContent = '✅ Photo ready! Click Save Word to apply.';
        renderWordEditorPreview();
      }).catch(function (err) {
        $('word-photo-status').textContent = '❌ ' + err.message;
      });
      e.target.value = '';
    });

    $('btn-remove-word-photo').addEventListener('click', function () {
      wordEditorPendingPhoto = '';
      $('word-photo-status').textContent = 'Photo will be removed when you click Save Word.';
      renderWordEditorPreview();
    });

    $('form-word-editor').addEventListener('submit', function (e) {
      e.preventDefault();
      var existingId = $('word-editor-id').value;
      var payload = {
        category: $('word-editor-category').value,
        english: $('word-editor-english').value.trim(),
        phonetic: $('word-editor-phonetic').value.trim(),
        bengali: $('word-editor-bengali').value.trim(),
        tip: $('word-editor-tip').value.trim(),
        svg: wordEditorSelectedSvg
      };
      if (!payload.english || !payload.phonetic) return;

      var savedWord = existingId
        ? Storage.updateWord(existingId, payload)
        : Storage.addCustomWord(payload);

      var photoPromise = Promise.resolve();
      if (savedWord && wordEditorPendingPhoto !== null) {
        if (wordEditorPendingPhoto === '') {
          photoPromise = App.Photos.deletePhoto(savedWord.id);
        } else {
          photoPromise = App.Photos.savePhoto(savedWord.id, wordEditorPendingPhoto);
        }
      }

      photoPromise.then(function () {
        $('dialog-word-editor').close();
        renderManageWordsTab();
        renderVoiceStudioTab();
        renderParentProgressTab();
        if (currentScreen === 'home') renderHomeScreen();
        if (currentScreen === 'explore') {
          exploreState.words = App.getWordsByCategory(exploreState.categoryId);
          if (exploreState.index >= exploreState.words.length) exploreState.index = 0;
          if (exploreState.words.length > 0) renderFlashcard(false, true);
        }
      });
    });

    $('btn-open-add-profile').addEventListener('click', function () { openProfileEditor(null); });

    $('setting-autoplay').addEventListener('change', function (e) {
      Storage.updateSettings({ autoPlay: e.target.checked });
    });
    $('setting-sfx').addEventListener('change', function (e) {
      Storage.updateSettings({ soundEffects: e.target.checked });
    });
    $('setting-parent-labels').addEventListener('change', function (e) {
      Storage.updateSettings({ showParentLabels: e.target.checked });
    });
    $('setting-tts-voice').addEventListener('change', function (e) {
      Storage.updateSettings({ voiceURI: e.target.value });
    });

    $('btn-export-data').addEventListener('click', function () {
      var json = Storage.exportJSON();
      var blob = new Blob([json], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'cholo-bangladesh-progress.json';
      a.click();
      URL.revokeObjectURL(url);
      $('backup-status').textContent = '✅ Progress backup downloaded!';
    });

    $('input-import-data').addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          Storage.importJSON(reader.result);
          $('backup-status').textContent = '✅ Progress restored successfully!';
          renderParentProgressTab();
          renderParentProfilesTab();
          renderProfilesScreen();
        } catch (err) {
          $('backup-status').textContent = '❌ Could not import file: ' + err.message;
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    $('btn-close-editor').addEventListener('click', function () { $('dialog-profile-editor').close(); });
    $('btn-cancel-editor').addEventListener('click', function () { $('dialog-profile-editor').close(); });

    $('form-profile-editor').addEventListener('submit', function (e) {
      e.preventDefault();
      var id = $('editor-profile-id').value;
      var name = $('editor-profile-name').value.trim();
      if (!name) return;

      if (id) {
        Storage.updateProfile(id, {
          name: name,
          avatar: editorSelectedAvatar,
          color: editorSelectedColor
        });
      } else {
        Storage.addProfile(name, editorSelectedAvatar, editorSelectedColor);
      }

      $('dialog-profile-editor').close();
      renderProfilesScreen();
      if ($('dialog-parent').open) {
        renderParentProfilesTab();
        renderParentProgressTab();
      }
      if (currentScreen === 'home') renderHomeScreen();
    });
  }

  /* -------------------- Boot -------------------- */
  function init() {
    bindEvents();
    var ready = App.Photos && App.Photos.loadAll ? App.Photos.loadAll() : Promise.resolve();
    ready.then(function () {
      renderProfilesScreen();
      showScreen('profiles');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
