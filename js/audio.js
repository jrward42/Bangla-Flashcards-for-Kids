/* ==========================================================================
   Audio Engine: Custom Family Voice Studio (IndexedDB), Bengali TTS & SFX
   ========================================================================== */
(function () {
  window.BanglaApp = window.BanglaApp || {};

  var DB_NAME = 'cholo_bangladesh_voices';
  var STORE_NAME = 'recordings';
  var PHOTO_STORE_NAME = 'photos';
  var dbPromise = null;
  var audioCtx = null;
  var activeAudioEl = null;
  var availableVoices = [];
  var photoCache = {}; // { wordId: dataUrl }

  /* -------------------- IndexedDB for Custom Family Voices & Photos -------------------- */
  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve) {
      if (!window.indexedDB) {
        resolve(null);
        return;
      }
      var req = indexedDB.open(DB_NAME, 2);
      req.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
        if (!db.objectStoreNames.contains(PHOTO_STORE_NAME)) {
          db.createObjectStore(PHOTO_STORE_NAME);
        }
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { resolve(null); };
    });
    return dbPromise;
  }

  function compressImageFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('Could not read image file.')); };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error('Invalid image file.')); };
        img.onload = function () {
          var maxDim = 640;
          var w = img.width;
          var h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          try {
            var dataUrl = canvas.toDataURL('image/jpeg', 0.84);
            resolve(dataUrl);
          } catch (err) {
            resolve(reader.result);
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function savePhoto(wordId, dataUrl) {
    photoCache[wordId] = dataUrl;
    return openDB().then(function (db) {
      if (!db) return true;
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(PHOTO_STORE_NAME, 'readwrite');
        tx.objectStore(PHOTO_STORE_NAME).put(dataUrl, wordId);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function deletePhoto(wordId) {
    delete photoCache[wordId];
    return openDB().then(function (db) {
      if (!db) return true;
      return new Promise(function (resolve) {
        var tx = db.transaction(PHOTO_STORE_NAME, 'readwrite');
        tx.objectStore(PHOTO_STORE_NAME).delete(wordId);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      });
    });
  }

  function loadAllPhotos() {
    return openDB().then(function (db) {
      if (!db || !db.objectStoreNames.contains(PHOTO_STORE_NAME)) return photoCache;
      return new Promise(function (resolve) {
        var tx = db.transaction(PHOTO_STORE_NAME, 'readonly');
        var store = tx.objectStore(PHOTO_STORE_NAME);
        var req = store.openCursor();
        req.onsuccess = function (e) {
          var cursor = e.target.result;
          if (cursor) {
            photoCache[cursor.key] = cursor.value;
            cursor.continue();
          } else {
            resolve(photoCache);
          }
        };
        req.onerror = function () { resolve(photoCache); };
      });
    });
  }

  window.BanglaApp.Photos = {
    compressImageFile: compressImageFile,
    savePhoto: savePhoto,
    deletePhoto: deletePhoto,
    loadAll: loadAllPhotos,
    getCachedUrl: function (wordId) {
      return photoCache[wordId] || null;
    },
    hasPhoto: function (wordId) {
      return !!photoCache[wordId];
    }
  };

  function saveRecording(wordId, blob) {
    return openDB().then(function (db) {
      if (!db) return;
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(blob, wordId);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function getRecording(wordId) {
    return openDB().then(function (db) {
      if (!db) return null;
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_NAME, 'readonly');
        var req = tx.objectStore(STORE_NAME).get(wordId);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { resolve(null); };
      });
    });
  }

  function deleteRecording(wordId) {
    return openDB().then(function (db) {
      if (!db) return;
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(wordId);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      });
    });
  }

  function listRecordedWordIds() {
    return openDB().then(function (db) {
      if (!db) return [];
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_NAME, 'readonly');
        var req = tx.objectStore(STORE_NAME).getAllKeys();
        req.onsuccess = function () { resolve(req.result || []); };
        req.onerror = function () { resolve([]); };
      });
    });
  }

  /* -------------------- Web Audio Playful Sound Effects -------------------- */
  function getAudioCtx() {
    if (!audioCtx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, startOffset, gainVal) {
    var settings = window.BanglaApp.Storage.getSettings();
    if (!settings.soundEffects) return;
    var ctx = getAudioCtx();
    if (!ctx) return;

    var now = ctx.currentTime + (startOffset || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  var SFX = {
    pop: function () {
      playTone(520, 0.09, 'sine', 0, 0.10);
      playTone(720, 0.08, 'sine', 0.04, 0.08);
    },
    star: function () {
      playTone(587.33, 0.14, 'triangle', 0, 0.14);
      playTone(783.99, 0.14, 'triangle', 0.09, 0.14);
      playTone(1046.5, 0.28, 'triangle', 0.18, 0.16);
    },
    correct: function () {
      playTone(523.25, 0.12, 'triangle', 0, 0.14);
      playTone(659.25, 0.12, 'triangle', 0.09, 0.14);
      playTone(783.99, 0.14, 'triangle', 0.18, 0.15);
      playTone(1046.5, 0.30, 'triangle', 0.27, 0.16);
    },
    tryAgain: function () {
      playTone(300, 0.14, 'sine', 0, 0.11);
      playTone(250, 0.20, 'sine', 0.11, 0.10);
    },
    fanfare: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      var times = [0, 0.1, 0.2, 0.32, 0.48, 0.6];
      notes.forEach(function (n, i) {
        playTone(n, i === notes.length - 1 ? 0.45 : 0.14, 'triangle', times[i], 0.15);
      });
    }
  };

  /* -------------------- Speech Synthesis (Bengali TTS) -------------------- */
  function refreshVoices() {
    if (!window.speechSynthesis) return [];
    availableVoices = window.speechSynthesis.getVoices() || [];
    return availableVoices;
  }

  if (window.speechSynthesis) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function pickBestBengaliVoice() {
    var voices = refreshVoices();
    var settings = window.BanglaApp.Storage.getSettings();
    if (settings.voiceURI) {
      var chosen = voices.find(function (v) { return v.voiceURI === settings.voiceURI; });
      if (chosen) return { voice: chosen, isBengali: /^bn/i.test(chosen.lang) };
    }
    var bnBD = voices.find(function (v) { return /^bn[-_]BD$/i.test(v.lang); });
    if (bnBD) return { voice: bnBD, isBengali: true };
    var bnAny = voices.find(function (v) { return /^bn/i.test(v.lang); });
    if (bnAny) return { voice: bnAny, isBengali: true };
    return { voice: null, isBengali: false };
  }

  function stopSpeaking() {
    if (activeAudioEl) {
      activeAudioEl.pause();
      activeAudioEl = null;
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  function speakWord(wordObj, opts) {
    if (!wordObj) return Promise.resolve();
    opts = opts || {};
    var slow = !!opts.slow;
    stopSpeaking();

    return getRecording(wordObj.id).then(function (blob) {
      if (blob) {
        return new Promise(function (resolve) {
          var url = URL.createObjectURL(blob);
          var audio = new Audio(url);
          audio.playbackRate = slow ? 0.72 : 1.0;
          activeAudioEl = audio;
          audio.onended = function () {
            URL.revokeObjectURL(url);
            activeAudioEl = null;
            resolve('custom');
          };
          audio.onerror = function () {
            URL.revokeObjectURL(url);
            activeAudioEl = null;
            resolve('error');
          };
          audio.play().catch(function () { resolve('blocked'); });
        });
      }

      if (!window.speechSynthesis) return Promise.resolve('unsupported');

      return new Promise(function (resolve) {
        var settled = false;
        function done(reason) {
          if (settled) return;
          settled = true;
          clearTimeout(safetyTimer);
          resolve(reason);
        }
        // Safety timeout so navigation is never permanently locked if OS TTS hangs
        var safetyTimer = setTimeout(function () { done('timeout'); }, slow ? 7000 : 5000);

        var picked = pickBestBengaliVoice();
        var utter;
        if (picked.isBengali && picked.voice) {
          utter = new SpeechSynthesisUtterance(wordObj.bengali);
          utter.voice = picked.voice;
          utter.lang = picked.voice.lang || 'bn-BD';
        } else {
          utter = new SpeechSynthesisUtterance(wordObj.phonetic.replace(/-/g, ' '));
          utter.lang = 'en-US';
          if (picked.voice) utter.voice = picked.voice;
        }
        utter.rate = slow ? 0.56 : 0.86;
        utter.pitch = 1.05;
        utter.onend = function () { done('tts'); };
        utter.onerror = function () { done('tts-error'); };
        window.speechSynthesis.speak(utter);
      });
    });
  }

  /* -------------------- Microphone Recorder for Voice Studio -------------------- */
  var currentRecorder = null;
  var currentStream = null;
  var recordedChunks = [];

  function startRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return Promise.reject(new Error('Microphone recording is not supported in this browser.'));
    }
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      currentStream = stream;
      recordedChunks = [];
      currentRecorder = new MediaRecorder(stream);
      currentRecorder.ondataavailable = function (e) {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };
      currentRecorder.start();
      return true;
    });
  }

  function stopRecording(wordId) {
    return new Promise(function (resolve, reject) {
      if (!currentRecorder) {
        resolve(false);
        return;
      }
      currentRecorder.onstop = function () {
        var blob = new Blob(recordedChunks, { type: currentRecorder.mimeType || 'audio/webm' });
        if (currentStream) {
          currentStream.getTracks().forEach(function (t) { t.stop(); });
          currentStream = null;
        }
        currentRecorder = null;
        saveRecording(wordId, blob).then(function () {
          resolve(true);
        }).catch(reject);
      };
      currentRecorder.stop();
    });
  }

  function cancelRecording() {
    if (currentRecorder && currentRecorder.state !== 'inactive') {
      currentRecorder.onstop = null;
      currentRecorder.stop();
    }
    if (currentStream) {
      currentStream.getTracks().forEach(function (t) { t.stop(); });
      currentStream = null;
    }
    currentRecorder = null;
    recordedChunks = [];
  }

  window.BanglaApp.Audio = {
    speakWord: speakWord,
    stopSpeaking: stopSpeaking,
    sfx: SFX,
    getVoices: refreshVoices,
    pickBestBengaliVoice: pickBestBengaliVoice,
    startRecording: startRecording,
    stopRecording: stopRecording,
    cancelRecording: cancelRecording,
    deleteRecording: deleteRecording,
    listRecordedWordIds: listRecordedWordIds
  };
})();
