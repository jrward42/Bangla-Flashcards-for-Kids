/* ==========================================================================
   Per-Profile Progress Storage (localStorage) & Backup
   ========================================================================== */
(function () {
  window.BanglaApp = window.BanglaApp || {};

  var STORAGE_KEY = 'cholo_bangladesh_v1';

  var LEVELS = [
    { level: 1, minXp: 0,    icon: '🎒', title: 'Packing Bags' },
    { level: 2, minXp: 100,  icon: '✈️', title: 'Ready to Fly' },
    { level: 3, minXp: 250,  icon: '🛺', title: 'Rickshaw Rider' },
    { level: 4, minXp: 450,  icon: '🥭', title: 'Mango Explorer' },
    { level: 5, minXp: 700,  icon: '⛵', title: 'River Voyager' },
    { level: 6, minXp: 1000, icon: '🐯', title: 'Bengal Tiger Star' },
    { level: 7, minXp: 1400, icon: '🏆', title: 'Bangladesh Super Star' }
  ];

  // New words earn significantly more XP than learning or familiar words
  var XP_TABLE = {
    new:      { discover: 15, master: 30, masterWithHint: 15, quiz: 40, label: 'NEW!',     badgeIcon: '✨' },
    learning: { discover: 8,  master: 20, masterWithHint: 10, quiz: 25, label: 'Learning', badgeIcon: '🌱' },
    familiar: { discover: 3,  master: 10, masterWithHint: 4,  quiz: 10, label: 'Familiar', badgeIcon: '⭐' }
  };

  function getLevelInfo(xp) {
    var safeXp = Math.max(0, xp || 0);
    var current = LEVELS[0];
    var next = LEVELS[1] || null;
    for (var i = 0; i < LEVELS.length; i++) {
      if (safeXp >= LEVELS[i].minXp) {
        current = LEVELS[i];
        next = LEVELS[i + 1] || null;
      }
    }
    var intoLevel = safeXp - current.minXp;
    var span = next ? (next.minXp - current.minXp) : 1;
    var pct = next ? Math.min(100, Math.round((intoLevel / span) * 100)) : 100;
    return {
      level: current.level,
      icon: current.icon,
      title: current.title,
      xp: safeXp,
      nextMinXp: next ? next.minXp : null,
      xpToNext: next ? Math.max(0, next.minXp - safeXp) : 0,
      progressPct: pct
    };
  }

  function getFamiliarityTier(entry) {
    if (!entry) return 'new';
    if (entry.mastered || (entry.quizCorrect || 0) >= 2) return 'familiar';
    if ((entry.views || 0) >= 1 || (entry.quizAttempts || 0) >= 1) return 'learning';
    return 'new';
  }

  function getTodayKey() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function createEmptyProgress() {
    return {
      totalStars: 0,
      xp: 0,
      dailyXp: {},      // { 'YYYY-MM-DD': number }
      stickers: [],     // ['st_anim_cub', ...]
      dailyStickerDates: {}, // { 'YYYY-MM-DD': true }
      wordProgress: {}, // { wordId: { views, mastered, quizCorrect, quizAttempts, lastSeen } }
      sessions: [],     // [{ date, mode, categoryId, score, total, xpEarned }]
      lastActiveDate: null
    };
  }

  function ensureStickerState(profile) {
    if (!profile.progress) profile.progress = createEmptyProgress();
    if (!Array.isArray(profile.progress.stickers)) profile.progress.stickers = [];
    if (!profile.progress.dailyStickerDates) profile.progress.dailyStickerDates = {};
    if (!profile.stickerTheme) profile.stickerTheme = 'animals';
  }

  function checkAndUnlockSpecialStickers(profile, awardedList) {
    var themes = window.BanglaApp.STICKER_THEMES || [];
    var owned = profile.progress.stickers;
    themes.forEach(function (theme) {
      var allCollected = theme.stickers.every(function (s) {
        return owned.indexOf(s.id) !== -1;
      });
      if (allCollected && owned.indexOf(theme.special.id) === -1) {
        owned.push(theme.special.id);
        awardedList.push({
          sticker: theme.special,
          theme: theme,
          reason: 'set_complete'
        });
      }
    });
  }

  function grantSticker(profile, eventType) {
    var themes = window.BanglaApp.STICKER_THEMES || [];
    if (!themes.length) return [];
    ensureStickerState(profile);

    var awarded = [];
    var todayKey = getTodayKey();
    var targetRarity = eventType === 'level_up' ? 'rare' : 'common';

    if (eventType === 'daily_goal') {
      if (profile.progress.dailyStickerDates[todayKey]) {
        return [];
      }
      profile.progress.dailyStickerDates[todayKey] = true;
    }

    var owned = profile.progress.stickers;
    var activeTheme = window.BanglaApp.getStickerTheme(profile.stickerTheme);

    // Build candidate pool: active theme first, then other themes
    var orderedThemes = [activeTheme].concat(themes.filter(function (t) { return t.id !== activeTheme.id; }));
    var chosen = null;
    var chosenTheme = null;

    for (var i = 0; i < orderedThemes.length; i++) {
      var t = orderedThemes[i];
      var candidates = t.stickers.filter(function (s) {
        return s.rarity === targetRarity && owned.indexOf(s.id) === -1;
      });
      if (candidates.length > 0) {
        chosen = candidates[Math.floor(Math.random() * candidates.length)];
        chosenTheme = t;
        break;
      }
    }

    if (chosen) {
      owned.push(chosen.id);
      awarded.push({
        sticker: chosen,
        theme: chosenTheme,
        reason: eventType
      });
      checkAndUnlockSpecialStickers(profile, awarded);
    }

    return awarded;
  }

  function processMilestoneStickers(profile, dailyGoalJustReached, leveledUp) {
    var awarded = [];
    if (dailyGoalJustReached) {
      awarded = awarded.concat(grantSticker(profile, 'daily_goal'));
    }
    if (leveledUp) {
      awarded = awarded.concat(grantSticker(profile, 'level_up'));
    }
    return awarded;
  }

  function addDailyXp(profile, amount) {
    if (!profile.progress) profile.progress = createEmptyProgress();
    if (!profile.progress.dailyXp) profile.progress.dailyXp = {};
    var key = getTodayKey();
    var goal = profile.dailyXpGoal || 100;
    var prev = profile.progress.dailyXp[key] || 0;
    var next = prev + amount;
    profile.progress.dailyXp[key] = next;
    return {
      todayXp: next,
      goal: goal,
      dailyGoalJustReached: prev < goal && next >= goal
    };
  }

  function createDefaultData() {
    return {
      version: 1,
      activeProfileId: null,
      settings: {
        autoPlay: true,
        soundEffects: true,
        showParentLabels: true,
        voiceURI: ''
      },
      profiles: [
        {
          id: 'prof_ayaan',
          name: 'Ayaan',
          avatar: 'bagh',
          color: '#0F9D8A',
          dailyXpGoal: 100,
          stickerTheme: 'animals',
          createdAt: new Date().toISOString(),
          progress: createEmptyProgress()
        },
        {
          id: 'prof_zara',
          name: 'Zara',
          avatar: 'aam',
          color: '#FF6B57',
          dailyXpGoal: 100,
          stickerTheme: 'treats',
          createdAt: new Date().toISOString(),
          progress: createEmptyProgress()
        }
      ]
    };
  }

  function loadData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var initial = createDefaultData();
        saveData(initial);
        return initial;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.profiles)) {
        var fresh = createDefaultData();
        saveData(fresh);
        return fresh;
      }
      // Ensure settings defaults exist
      parsed.settings = Object.assign({
        autoPlay: true,
        soundEffects: true,
        showParentLabels: true,
        voiceURI: ''
      }, parsed.settings || {});
      if (!parsed.wordOverrides) parsed.wordOverrides = {};
      if (!Array.isArray(parsed.customWords)) parsed.customWords = [];
      if (!Array.isArray(parsed.deletedWordIds)) parsed.deletedWordIds = [];
      return parsed;
    } catch (e) {
      return createDefaultData();
    }
  }

  function saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Could not save progress to localStorage:', e);
    }
  }

  var state = loadData();

  function getProfile(profileId) {
    return state.profiles.find(function (p) { return p.id === profileId; }) || null;
  }

  function ensureWordEntry(profile, wordId) {
    if (!profile.progress) profile.progress = createEmptyProgress();
    if (!profile.progress.wordProgress[wordId]) {
      profile.progress.wordProgress[wordId] = {
        views: 0,
        mastered: false,
        quizCorrect: 0,
        quizAttempts: 0,
        lastSeen: null
      };
    }
    return profile.progress.wordProgress[wordId];
  }

  window.BanglaApp.Storage = {
    getAll: function () {
      return state;
    },

    getSettings: function () {
      return state.settings;
    },

    updateSettings: function (patch) {
      Object.assign(state.settings, patch);
      saveData(state);
    },

    getProfiles: function () {
      return state.profiles;
    },

    getProfile: getProfile,

    getActiveProfile: function () {
      return getProfile(state.activeProfileId);
    },

    setActiveProfile: function (profileId) {
      state.activeProfileId = profileId;
      saveData(state);
    },

    addProfile: function (name, avatar, color) {
      var profile = {
        id: 'prof_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        name: name.trim() || 'Explorer',
        avatar: avatar || 'bagh',
        color: color || '#0F9D8A',
        dailyXpGoal: 100,
        stickerTheme: 'animals',
        createdAt: new Date().toISOString(),
        progress: createEmptyProgress()
      };
      state.profiles.push(profile);
      saveData(state);
      return profile;
    },

    setStickerTheme: function (profileId, themeId) {
      var p = getProfile(profileId);
      if (!p) return 'animals';
      p.stickerTheme = themeId;
      saveData(state);
      return p.stickerTheme;
    },

    getStickerThemeId: function (profileId) {
      var p = getProfile(profileId);
      return (p && p.stickerTheme) ? p.stickerTheme : 'animals';
    },

    getOwnedStickers: function (profileId) {
      var p = getProfile(profileId);
      if (!p || !p.progress || !Array.isArray(p.progress.stickers)) return [];
      return p.progress.stickers;
    },

    setDailyXpGoal: function (profileId, goal) {
      var p = getProfile(profileId);
      if (!p) return 100;
      var num = Math.round(Number(goal) || 100);
      p.dailyXpGoal = Math.max(10, Math.min(2000, num));
      saveData(state);
      return p.dailyXpGoal;
    },

    getDailyGoalProgress: function (profileId) {
      var p = getProfile(profileId);
      var goal = (p && p.dailyXpGoal) ? p.dailyXpGoal : 100;
      var key = getTodayKey();
      var todayXp = (p && p.progress && p.progress.dailyXp && p.progress.dailyXp[key]) ? p.progress.dailyXp[key] : 0;
      var pct = Math.min(100, Math.round((todayXp / goal) * 100));
      return {
        todayXp: todayXp,
        goal: goal,
        pct: pct,
        remaining: Math.max(0, goal - todayXp),
        reached: todayXp >= goal
      };
    },

    updateProfile: function (profileId, patch) {
      var p = getProfile(profileId);
      if (!p) return null;
      if (patch.name !== undefined) p.name = patch.name.trim() || p.name;
      if (patch.avatar !== undefined) p.avatar = patch.avatar;
      if (patch.color !== undefined) p.color = patch.color;
      saveData(state);
      return p;
    },

    deleteProfile: function (profileId) {
      state.profiles = state.profiles.filter(function (p) { return p.id !== profileId; });
      if (state.activeProfileId === profileId) {
        state.activeProfileId = null;
      }
      saveData(state);
    },

    awardXp: function (profileId, amount) {
      var p = getProfile(profileId);
      if (!p || !amount || amount <= 0) return { xpGained: 0, leveledUp: false, dailyGoalJustReached: false, awardedStickers: [], levelInfo: getLevelInfo(0) };
      if (!p.progress) p.progress = createEmptyProgress();
      var prevLevel = getLevelInfo(p.progress.xp || 0).level;
      p.progress.xp = (p.progress.xp || 0) + amount;
      var dailyRes = addDailyXp(p, amount);
      var newInfo = getLevelInfo(p.progress.xp);
      var leveledUp = newInfo.level > prevLevel;
      var awardedStickers = processMilestoneStickers(p, dailyRes.dailyGoalJustReached, leveledUp);
      p.progress.lastActiveDate = new Date().toISOString();
      saveData(state);
      return {
        xpGained: amount,
        leveledUp: leveledUp,
        dailyGoalJustReached: dailyRes.dailyGoalJustReached,
        awardedStickers: awardedStickers,
        levelInfo: newInfo
      };
    },

    getWordFamiliarity: function (profileId, wordId) {
      var p = getProfile(profileId);
      var entry = p && p.progress && p.progress.wordProgress ? p.progress.wordProgress[wordId] : null;
      var tier = getFamiliarityTier(entry);
      return Object.assign({ tier: tier }, XP_TABLE[tier]);
    },

    getLevelInfo: function (xp) {
      return getLevelInfo(xp);
    },

    recordWordView: function (profileId, wordId) {
      var p = getProfile(profileId);
      if (!p) return { xpGained: 0, tier: 'new', leveledUp: false, dailyGoalJustReached: false, awardedStickers: [] };
      var entry = ensureWordEntry(p, wordId);
      var tierBefore = getFamiliarityTier(entry);
      var xpAward = XP_TABLE[tierBefore].discover;
      entry.views += 1;
      entry.lastSeen = new Date().toISOString();
      var prevLevel = getLevelInfo(p.progress.xp || 0).level;
      p.progress.xp = (p.progress.xp || 0) + xpAward;
      var dailyRes = addDailyXp(p, xpAward);
      var newInfo = getLevelInfo(p.progress.xp);
      var leveledUp = newInfo.level > prevLevel;
      var awardedStickers = processMilestoneStickers(p, dailyRes.dailyGoalJustReached, leveledUp);
      p.progress.lastActiveDate = entry.lastSeen;
      saveData(state);
      return {
        xpGained: xpAward,
        tier: tierBefore,
        leveledUp: leveledUp,
        dailyGoalJustReached: dailyRes.dailyGoalJustReached,
        awardedStickers: awardedStickers,
        levelInfo: newInfo
      };
    },

    setWordMastered: function (profileId, wordId, isMastered, opts) {
      opts = opts || {};
      var usedPictureHint = !!opts.usedPictureHint;
      var p = getProfile(profileId);
      if (!p) return { mastered: false, xpGained: 0, tier: 'new', leveledUp: false, dailyGoalJustReached: false, awardedStickers: [] };
      var entry = ensureWordEntry(p, wordId);
      var tierBefore = getFamiliarityTier(entry);
      var wasMastered = !!entry.mastered;
      entry.mastered = !!isMastered;
      entry.lastSeen = new Date().toISOString();
      var xpAward = 0;
      var leveledUp = false;
      var dailyGoalJustReached = false;
      var awardedStickers = [];

      if (entry.mastered && !wasMastered) {
        p.progress.totalStars += 1;
        if (entry.masteryXpAwarded) {
          xpAward = usedPictureHint ? XP_TABLE.familiar.masterWithHint : XP_TABLE.familiar.master;
        } else {
          xpAward = usedPictureHint ? (XP_TABLE[tierBefore].masterWithHint || 10) : XP_TABLE[tierBefore].master;
        }
        entry.masteryXpAwarded = true;
        var prevLevel = getLevelInfo(p.progress.xp || 0).level;
        p.progress.xp = (p.progress.xp || 0) + xpAward;
        dailyGoalJustReached = addDailyXp(p, xpAward).dailyGoalJustReached;
        leveledUp = getLevelInfo(p.progress.xp).level > prevLevel;
        awardedStickers = processMilestoneStickers(p, dailyGoalJustReached, leveledUp);
      } else if (entry.mastered && wasMastered) {
        // Repeat card recall: full XP without picture, reduced XP if picture hint was used
        xpAward = usedPictureHint ? XP_TABLE.familiar.masterWithHint : XP_TABLE.familiar.master;
        var prevLvl = getLevelInfo(p.progress.xp || 0).level;
        p.progress.xp = (p.progress.xp || 0) + xpAward;
        dailyGoalJustReached = addDailyXp(p, xpAward).dailyGoalJustReached;
        leveledUp = getLevelInfo(p.progress.xp).level > prevLvl;
        awardedStickers = processMilestoneStickers(p, dailyGoalJustReached, leveledUp);
      }

      p.progress.lastActiveDate = entry.lastSeen;
      saveData(state);
      return {
        mastered: entry.mastered,
        xpGained: xpAward,
        usedPictureHint: usedPictureHint,
        tier: tierBefore,
        leveledUp: leveledUp,
        dailyGoalJustReached: dailyGoalJustReached,
        awardedStickers: awardedStickers,
        levelInfo: getLevelInfo(p.progress.xp || 0)
      };
    },

    toggleWordMastered: function (profileId, wordId) {
      var p = getProfile(profileId);
      if (!p) return { mastered: false, xpGained: 0, tier: 'new', leveledUp: false, dailyGoalJustReached: false, awardedStickers: [] };
      var entry = ensureWordEntry(p, wordId);
      var tierBefore = getFamiliarityTier(entry);
      entry.mastered = !entry.mastered;
      entry.lastSeen = new Date().toISOString();
      var xpAward = 0;
      var leveledUp = false;
      var dailyGoalJustReached = false;
      var awardedStickers = [];
      if (entry.mastered) {
        p.progress.totalStars += 1;
        // Award mastery XP once per mastery toggle on non-familiar words, smaller bonus if re-toggled
        xpAward = entry.masteryXpAwarded ? XP_TABLE.familiar.master : XP_TABLE[tierBefore].master;
        entry.masteryXpAwarded = true;
        var prevLevel = getLevelInfo(p.progress.xp || 0).level;
        p.progress.xp = (p.progress.xp || 0) + xpAward;
        dailyGoalJustReached = addDailyXp(p, xpAward).dailyGoalJustReached;
        leveledUp = getLevelInfo(p.progress.xp).level > prevLevel;
        awardedStickers = processMilestoneStickers(p, dailyGoalJustReached, leveledUp);
      } else {
        p.progress.totalStars = Math.max(0, p.progress.totalStars - 1);
      }
      p.progress.lastActiveDate = entry.lastSeen;
      saveData(state);
      return {
        mastered: entry.mastered,
        xpGained: xpAward,
        tier: tierBefore,
        leveledUp: leveledUp,
        dailyGoalJustReached: dailyGoalJustReached,
        awardedStickers: awardedStickers,
        levelInfo: getLevelInfo(p.progress.xp || 0)
      };
    },

    recordQuizAttempt: function (profileId, wordId, isCorrect) {
      var p = getProfile(profileId);
      if (!p) return { xpGained: 0, tier: 'new', leveledUp: false, dailyGoalJustReached: false, awardedStickers: [] };
      var entry = ensureWordEntry(p, wordId);
      var tierBefore = getFamiliarityTier(entry);
      entry.quizAttempts += 1;
      entry.lastSeen = new Date().toISOString();
      var xpAward = 0;
      var leveledUp = false;
      var dailyGoalJustReached = false;
      var awardedStickers = [];
      if (isCorrect) {
        entry.quizCorrect += 1;
        p.progress.totalStars += 1;
        xpAward = XP_TABLE[tierBefore].quiz;
        var prevLevel = getLevelInfo(p.progress.xp || 0).level;
        p.progress.xp = (p.progress.xp || 0) + xpAward;
        dailyGoalJustReached = addDailyXp(p, xpAward).dailyGoalJustReached;
        leveledUp = getLevelInfo(p.progress.xp).level > prevLevel;
        awardedStickers = processMilestoneStickers(p, dailyGoalJustReached, leveledUp);
        if (!entry.mastered && entry.quizCorrect >= 1) {
          entry.mastered = true;
        }
      }
      p.progress.lastActiveDate = entry.lastSeen;
      saveData(state);
      return {
        xpGained: xpAward,
        tier: tierBefore,
        leveledUp: leveledUp,
        dailyGoalJustReached: dailyGoalJustReached,
        awardedStickers: awardedStickers,
        levelInfo: getLevelInfo(p.progress.xp || 0)
      };
    },

    logSession: function (profileId, mode, categoryId, score, total, xpEarned) {
      var p = getProfile(profileId);
      if (!p) return;
      if (!p.progress.sessions) p.progress.sessions = [];
      p.progress.sessions.unshift({
        date: new Date().toISOString(),
        mode: mode,
        categoryId: categoryId,
        score: score,
        total: total,
        xpEarned: xpEarned || 0
      });
      if (p.progress.sessions.length > 40) {
        p.progress.sessions.length = 40;
      }
      p.progress.lastActiveDate = new Date().toISOString();
      saveData(state);
    },

    getWordEntry: function (profileId, wordId) {
      var p = getProfile(profileId);
      if (!p || !p.progress || !p.progress.wordProgress) return null;
      return p.progress.wordProgress[wordId] || null;
    },

    getCategoryMastery: function (profileId, categoryId) {
      var words = window.BanglaApp.getWordsByCategory(categoryId);
      var p = getProfile(profileId);
      var mastered = 0;
      var explored = 0;
      words.forEach(function (w) {
        var e = p && p.progress && p.progress.wordProgress[w.id];
        if (e) {
          if (e.views > 0 || e.quizAttempts > 0) explored += 1;
          if (e.mastered) mastered += 1;
        }
      });
      return { mastered: mastered, explored: explored, total: words.length };
    },

    getActiveWords: function () {
      var defaults = window.BanglaApp.DEFAULT_WORDS || window.BanglaApp.WORDS || [];
      var deleted = state.deletedWordIds || [];
      var overrides = state.wordOverrides || {};
      var custom = state.customWords || [];

      var result = [];
      defaults.forEach(function (w) {
        if (deleted.indexOf(w.id) !== -1) return;
        result.push(overrides[w.id] ? Object.assign({}, w, overrides[w.id]) : w);
      });
      custom.forEach(function (cw) {
        if (deleted.indexOf(cw.id) === -1) {
          result.push(cw);
        }
      });
      return result;
    },

    addCustomWord: function (wordData) {
      if (!Array.isArray(state.customWords)) state.customWords = [];
      var newWord = {
        id: 'word_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        category: wordData.category || 'family',
        bengali: (wordData.bengali || '').trim(),
        phonetic: (wordData.phonetic || '').trim(),
        english: (wordData.english || '').trim(),
        svg: wordData.svg || 'star',
        tip: (wordData.tip || '').trim(),
        isCustom: true
      };
      if (!newWord.bengali) newWord.bengali = newWord.phonetic || newWord.english;
      state.customWords.push(newWord);
      saveData(state);
      return newWord;
    },

    updateWord: function (wordId, patch) {
      if (!state.wordOverrides) state.wordOverrides = {};
      if (!Array.isArray(state.customWords)) state.customWords = [];

      var customIdx = state.customWords.findIndex(function (w) { return w.id === wordId; });
      if (customIdx !== -1) {
        state.customWords[customIdx] = Object.assign({}, state.customWords[customIdx], patch);
        if (!state.customWords[customIdx].bengali) {
          state.customWords[customIdx].bengali = state.customWords[customIdx].phonetic || state.customWords[customIdx].english;
        }
        saveData(state);
        return state.customWords[customIdx];
      }

      var existingOverride = state.wordOverrides[wordId] || {};
      var updated = Object.assign({}, existingOverride, patch);
      if (!updated.bengali) updated.bengali = updated.phonetic || updated.english;
      state.wordOverrides[wordId] = updated;
      saveData(state);
      return window.BanglaApp.getWordById(wordId);
    },

    deleteWord: function (wordId) {
      if (!Array.isArray(state.customWords)) state.customWords = [];
      if (!Array.isArray(state.deletedWordIds)) state.deletedWordIds = [];

      var customIdx = state.customWords.findIndex(function (w) { return w.id === wordId; });
      if (customIdx !== -1) {
        state.customWords.splice(customIdx, 1);
      } else if (state.deletedWordIds.indexOf(wordId) === -1) {
        state.deletedWordIds.push(wordId);
      }
      if (state.wordOverrides && state.wordOverrides[wordId]) {
        delete state.wordOverrides[wordId];
      }
      saveData(state);
    },

    restoreDefaultWords: function () {
      state.deletedWordIds = [];
      state.wordOverrides = {};
      saveData(state);
    },

    getProfileStats: function (profileId) {
      var p = getProfile(profileId);
      var activeWords = window.BanglaApp.getActiveWords();
      var totalWords = activeWords.length;
      if (!p || !p.progress) {
        return {
          totalStars: 0,
          xp: 0,
          levelInfo: getLevelInfo(0),
          masteredCount: 0,
          totalWords: totalWords,
          quizAccuracy: 0,
          sessionCount: 0
        };
      }
      var activeIds = {};
      activeWords.forEach(function (w) { activeIds[w.id] = true; });
      var wp = p.progress.wordProgress || {};
      var masteredCount = 0;
      var qCorrect = 0;
      var qAttempts = 0;
      Object.keys(wp).forEach(function (k) {
        if (activeIds[k] && wp[k].mastered) masteredCount += 1;
        qCorrect += wp[k].quizCorrect || 0;
        qAttempts += wp[k].quizAttempts || 0;
      });
      var xp = p.progress.xp || 0;
      return {
        totalStars: p.progress.totalStars || 0,
        xp: xp,
        levelInfo: getLevelInfo(xp),
        masteredCount: masteredCount,
        totalWords: totalWords,
        quizAccuracy: qAttempts > 0 ? Math.round((qCorrect / qAttempts) * 100) : 0,
        sessionCount: (p.progress.sessions || []).length
      };
    },

    exportJSON: function () {
      return JSON.stringify(state, null, 2);
    },

    importJSON: function (jsonString) {
      var parsed = JSON.parse(jsonString);
      if (!parsed || !Array.isArray(parsed.profiles)) {
        throw new Error('Invalid backup file format.');
      }
      state = parsed;
      saveData(state);
      return state;
    }
  };
})();
