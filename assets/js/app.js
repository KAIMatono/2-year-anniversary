    const STORAGE_KEY = 'wrapped_xiaogeng_2024_2026_v3';
    const DEFAULT_AUDIO_SRC = 'assets/audio/tokyo-snow.mp3';

    function deepClone(obj) {
      return JSON.parse(JSON.stringify(obj));
    }

    function escapeXml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function makeIllustrationDataUrl(title, subtitle, accentA, accentB, emoji) {
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
          <defs>
            <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${accentA}" />
              <stop offset="55%" stop-color="${accentB}" />
              <stop offset="100%" stop-color="#FFFDF8" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#g)" />
          <circle cx="650" cy="120" r="120" fill="#FFFDF8" fill-opacity="0.32" />
          <circle cx="150" cy="490" r="150" fill="#FF6B2B" fill-opacity="0.14" />
          <rect x="48" y="48" width="704" height="504" rx="36" fill="#FFFDF8" fill-opacity="0.58" stroke="#FFFFFF" stroke-width="3" />
          <text x="400" y="235" text-anchor="middle" font-size="88">${emoji}</text>
          <text x="400" y="340" text-anchor="middle" font-family="Noto Sans TC, sans-serif" font-size="40" font-weight="900" fill="#261912">${escapeXml(title)}</text>
          <text x="400" y="395" text-anchor="middle" font-family="Noto Sans TC, sans-serif" font-size="24" font-weight="600" fill="#6E4A36">${escapeXml(subtitle)}</text>
        </svg>`;
      return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg.trim());
    }

    const defaultState = {
      recipient: '親愛的小耕',
      periodTitle: '2024 – 2026 WRAPPED',
      introTag: '專屬我們的情侶年度回顧',
      introSubtitle: '從前年相遇、自然走在一起，到今天想補上的一句正式告白。',
      meetDate: '2024-05-18',

      // 第 2 頁：相遇的起點
      slide2Title: '前年相遇的那一天',
      slide2Caption: '原本只是生活裡擦肩或認識的新朋友，卻沒想到你慢慢成了我每天最期待的存在。',
      slide2Photo: makeIllustrationDataUrl('前年相遇的起點', '2024 · 故事悄悄開始', '#FFB72B', '#FFE3B3', '✨'),
      slide2Fit: 'cover',
      slide2Scale: 100,

      // 第 3 頁：默契大考驗（簡答題模式：可設定多個答案，計算答對幾個並顯示專屬回覆）
      quizTitle: '我們的默契大考驗',
      quizSubtitle: '簡答題時間！在下方輸入妳想到的答案（可用頓號、逗號或換行分隔多個答案），看看能命中幾個 🧡',
      quizQuestions: [
        {
          id: 'q1',
          question: '請列出 5 個我們最常一起吃、或最難忘的美食！（輸入幾個算幾個）',
          acceptedAnswers: ['火鍋', '鍋物', '鹽酥雞', '早午餐', '拉麵'],
          placeholder: '例如：火鍋、鹽酥雞、拉麵...',
          replyText: '吃貨默契大公開！不管吃什麼，只要跟小耕坐在一起吃就覺得特別香 🍲'
        },
        {
          id: 'q2',
          question: '請寫出 5 個我們一起去過、或最代表我們回憶的地方或關鍵字！',
          acceptedAnswers: ['海邊', '夕陽', '溫泉', '宜蘭', '淡水'],
          placeholder: '例如：海邊、夕陽、宜蘭...',
          replyText: '每一個地方都因為有妳的笑聲，變成了我最想收藏的座標 🌅'
        }
      ],

      // 第 4 頁：無限照片牆
      slide5Title: '無限相片牆 · Photo Dump',
      slide5Subtitle: '照片數量不設限！隨時「＋ 新增回憶照片」，點擊任何一張都能放大看。',
      photos: [
        {
          id: 'ph1',
          title: '第一次一起出遊的陽光',
          location: '宜蘭 · 海岸線',
          date: '2024 夏',
          caption: '那天的陽光很亮，笑得眼睛都瞇起來了。',
          url: makeIllustrationDataUrl('第一次一起出遊', '陽光與笑聲滿分的一天', '#FFB72B', '#FFE3B3', '☀️'),
          fit: 'cover',
          scale: 100
        },
        {
          id: 'ph2',
          title: '夕陽下的剪影',
          location: '淡水 · 海邊夕陽',
          date: '2025 秋',
          caption: '海風吹過來的時候，只想把這一刻記很久很久。',
          url: makeIllustrationDataUrl('夕陽下的剪影', '橘黃光影裡的浪漫瞬間', '#FF6B2B', '#FFB72B', '🧡'),
          fit: 'cover',
          scale: 100
        },
        {
          id: 'ph3',
          title: '深夜宵夜小確幸',
          location: '台北 · 巷弄食堂',
          date: '2025 冬',
          caption: '再晚也要一起吃一口熱騰騰的美食才算完美。',
          url: makeIllustrationDataUrl('深夜宵夜小確幸', '一起分享的每一口都很香', '#FFE3B3', '#FFB72B', '🥟'),
          fit: 'cover',
          scale: 100
        },
        {
          id: 'ph4',
          title: '走進今年的每一天',
          location: '新北 · 散步小街',
          date: '2026 現在',
          caption: '平凡的日子因為有小耕，變得閃閃發光。',
          url: makeIllustrationDataUrl('走到現在的我們', '2026 · 繼續手牽手向前', '#FF6B2B', '#FFF7E8', '🌼'),
          fit: 'cover',
          scale: 100
        }
      ],

      // 第 6 頁：未完待續的約定
      slide6Title: '未完待續的約定',
      slide6Caption: '走過這麼多地方與季節，謝謝妳這兩年多來的陪伴。接下來的日子，我也想繼續牽著妳去更多地方、看遍更多風景。',
      slide6Photo: makeIllustrationDataUrl('未完待續的約定', '謝謝妳一直都在 · 未來也請多指教', '#FFB72B', '#FFF7E8', '💛'),
      slide6Fit: 'cover',
      slide6Scale: 100,

      // 第 7 頁：正式的補告白最終彩蛋（含附圖功能）
      confessionHeading: '給親愛的小耕 · 遲來的正式告白',
      confessionBody: '當初我們很自然地就在一起了，一直欠妳一個正式的告白。謝謝妳出現在我的生命裡，陪我走過前年到現在的每個日子。小耕，我好喜歡妳——妳願意正式當我女朋友，讓我繼續牽著妳、好好愛妳、一起去更多地方嗎？',
      confessionSign: '永遠偏愛妳的 · 2024–2026 WRAPPED',
      confessionPhotoCaption: '最想和妳一起珍藏的告白合照',
      confessionPhotoFit: 'cover',
      confessionPhotoScale: 100,
      confessionPhotos: [
        makeIllustrationDataUrl('給小耕的告白合照', '謝謝妳一直陪在身邊 · 我們永遠在一起', '#FF6B2B', '#FFB72B', '🧡')
      ],

      // 第 8 頁：接受告白後的正式紀念頁（按接受後跳轉）
      slide8Tag: 'OFFICIAL · 正式在一起紀念日',
      slide8Title: '謝謝妳說好！\n我們正式在一起了 🧡',
      slide8Body: '從前年相遇的那一刻起，妳就已經是我心裡最重要的女孩。\n今天終於補上這份正式的告白——往後的每一個季節、每一次旅行與平凡日常，我都會緊緊牽著妳的手，永遠偏愛小耕！',
      slide8Sign: '2024 – 2026 WRAPPED · 我們的幸福新起點',
      slide8Photo: makeIllustrationDataUrl('正式在一起的第一刻', '往後的每一天 · 繼續手牽手向前', '#FF6B2B', '#FFE3B3', '🌻'),
      slide8Fit: 'cover',
      slide8Scale: 100,

      // 全站內文字體大小倍率（80% ~ 140%，預設 100%）
      bodyFontScale: 100,

      // 全站標題字體大小倍率（80% ~ 140%，預設 100%）
      titleFontScale: 100,

      // 配合《TOKYO SNOW》(4:44 = 284s) 歌曲段落的 6 頁切入時間點（秒）；第 7 頁由按下接受告白觸發
      // 第 1 頁封面、第 2 頁(0:00)、第 3 頁默契大考驗(0:35)、第 4 頁無限相片牆(1:10 副歌)、第 5 頁約定(1:50)、第 6 頁正式補告白(2:31 第二段副歌高潮並停留)
      cuePointsSec: [0, 0, 35, 70, 110, 151]
    };

    const appState = {
      currentSlide: 0,
      totalSlides: 7,
      autoAdvance: true,
      started: false,
      isEditMode: false,
      quizInputs: {},
      quizSubmitted: {},
      confessionPhotoIdx: 0,
      confessionAccepted: false,
      fallbackClockSec: 0,
      audio: {
        isPlaying: false,
        isMuted: false,
        currentTime: 0,
        duration: 284,
        hasCustomFile: false,
        fileReady: false
      }
    };

    let data = loadSavedData();

    function loadSavedData() {
      try {
        const embeddedEl = document.getElementById('embeddedWrappedData');
        if (embeddedEl && embeddedEl.textContent.trim()) {
          const embeddedParsed = JSON.parse(embeddedEl.textContent);
          return normalizeLoadedData(embeddedParsed);
        }
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return deepClone(defaultState);
        const parsed = JSON.parse(raw);
        return normalizeLoadedData(parsed);
      } catch (err) {
        console.warn('讀取本機回憶資料失敗，使用預設內容：', err);
        return deepClone(defaultState);
      }
    }

    function normalizeLoadedData(parsed) {
      const base = deepClone(defaultState);
      const mergedCues = Array.isArray(parsed.cuePointsSec) && parsed.cuePointsSec.length === 6
        ? parsed.cuePointsSec.map((v, i) => Number.isFinite(Number(v)) ? Number(v) : base.cuePointsSec[i])
        : base.cuePointsSec;

      const quizQuestions = Array.isArray(parsed.quizQuestions) && parsed.quizQuestions.length
        ? parsed.quizQuestions.map((q, idx) => {
            const fallbackQ = base.quizQuestions[idx % base.quizQuestions.length];
            const ansList = Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.length
              ? q.acceptedAnswers.map((a) => String(a || '').trim()).filter(Boolean)
              : (Array.isArray(q.options) && q.options.length ? q.options : fallbackQ.acceptedAnswers);
            return {
              id: q.id || 'q_' + idx,
              question: q.question !== undefined ? q.question : fallbackQ.question,
              acceptedAnswers: ansList.length ? ansList : ['答案一'],
              placeholder: q.placeholder !== undefined ? q.placeholder : (fallbackQ.placeholder || '請輸入妳的答案...'),
              replyText: q.replyText !== undefined ? q.replyText : fallbackQ.replyText
            };
          })
        : base.quizQuestions;

      const photos = Array.isArray(parsed.photos) && parsed.photos.length
        ? parsed.photos.map((ph, idx) => ({
            ...base.photos[idx % base.photos.length],
            ...ph,
            location: ph.location !== undefined ? ph.location : (ph.category || '秘密基地'),
            fit: ph.fit === 'contain' ? 'contain' : 'cover',
            scale: clampScale(ph.scale)
          }))
        : base.photos;

      const confessionPhotos = Array.isArray(parsed.confessionPhotos) && parsed.confessionPhotos.length
        ? parsed.confessionPhotos
        : base.confessionPhotos;

      return {
        ...base,
        ...parsed,
        slide2Fit: parsed.slide2Fit === 'contain' ? 'contain' : 'cover',
        slide2Scale: clampScale(parsed.slide2Scale),
        slide6Fit: parsed.slide6Fit === 'contain' ? 'contain' : 'cover',
        slide6Scale: clampScale(parsed.slide6Scale),
        slide8Fit: parsed.slide8Fit === 'contain' ? 'contain' : 'cover',
        slide8Scale: clampScale(parsed.slide8Scale),
        confessionPhotoFit: parsed.confessionPhotoFit === 'contain' ? 'contain' : 'cover',
        confessionPhotoScale: clampScale(parsed.confessionPhotoScale),
        bodyFontScale: clampFontScale(parsed.bodyFontScale),
        titleFontScale: clampFontScale(parsed.titleFontScale),
        cuePointsSec: mergedCues,
        quizQuestions,
        photos,
        confessionPhotos
      };
    }

    function clampFontScale(val) {
      const n = Number(val);
      if (!Number.isFinite(n)) return 100;
      return Math.max(80, Math.min(140, Math.round(n)));
    }

    function setBodyFontScale(val) {
      data.bodyFontScale = clampFontScale(val);
      saveData(false);
      render();
    }

    function setTitleFontScale(val) {
      data.titleFontScale = clampFontScale(val);
      saveData(false);
      render();
    }

    function getTitleTextStyle(basePxMobile = 20, basePxDesktop = 28) {
      const ratio = clampFontScale(data.titleFontScale) / 100;
      const mobilePx = (basePxMobile * ratio).toFixed(1);
      const desktopPx = (basePxDesktop * ratio).toFixed(1);
      return `font-size: clamp(${mobilePx}px, 5.4vw, ${desktopPx}px);`;
    }

    function getBodyTextStyle(basePxMobile = 13.5, basePxDesktop = 15.5) {
      const ratio = clampFontScale(data.bodyFontScale) / 100;
      const mobilePx = (basePxMobile * ratio).toFixed(1);
      const desktopPx = (basePxDesktop * ratio).toFixed(1);
      return `font-size: clamp(${mobilePx}px, 3.6vw, ${desktopPx}px);`;
    }

    function exportStandaloneHtml() {
      try {
        const docClone = document.documentElement.cloneNode(true);
        const clonedApp = docClone.querySelector('#app');
        if (clonedApp) clonedApp.innerHTML = '';

        // 移除 Tailwind 執行期動態注入的 style，避免重複累積
        docClone.querySelectorAll('head style').forEach((st, idx) => {
          if (idx > 0) st.remove();
        });

        // 移除所有舊的 embeddedWrappedData 並寫入最新完整 data（包含所有上傳的 base64 照片）
        docClone.querySelectorAll('#embeddedWrappedData').forEach((el) => el.remove());

        const dataScript = document.createElement('script');
        dataScript.id = 'embeddedWrappedData';
        dataScript.type = 'application/json';
        const safeJson = JSON.stringify(data).replace(/<\//g, '<\\/');
        dataScript.textContent = safeJson;

        const clonedBody = docClone.querySelector('body');
        if (clonedBody) {
          clonedBody.insertBefore(dataScript, clonedBody.firstChild);
        }

        const fullHtml = '<!DOCTYPE html>\n' + docClone.outerHTML;
        const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'index.html';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2500);
        showToast(`已匯出成品 index.html（內含 ${data.photos.length} 張相片牆照片與全部設定）✨`);
      } catch (err) {
        console.error('匯出成品 HTML 失敗：', err);
        showToast('匯出失敗，請確認照片數量或重試一次');
      }
    }

    // 匯出純資料包 (.json)：包含所有上傳的照片、簡答題目、文字與縮放比例，方便未來無痛搬家到新版網站
    function exportDataBackupJson() {
      try {
        const backupPayload = {
          app: 'wrapped-xiaogeng',
          exportedAt: new Date().toISOString(),
          data: data
        };
        const jsonStr = JSON.stringify(backupPayload);
        const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `wrapped-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2500);
        showToast(`已匯出回憶資料包（內含 ${data.photos.length} 張照片與全部設定）📦`);
      } catch (err) {
        console.error('匯出資料包失敗：', err);
        showToast('匯出資料包失敗，請重試一次');
      }
    }

    // 匯入資料包 (.json)：一鍵將先前保存的照片、題目與文字還原至目前網頁
    function handleImportDataBackupJson(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(String(ev.target.result || ''));
          const incomingData = parsed && parsed.data ? parsed.data : parsed;
          if (!incomingData || typeof incomingData !== 'object') {
            throw new Error('格式不符');
          }
          data = normalizeLoadedData(incomingData);
          appState.quizInputs = {};
          appState.quizSubmitted = {};
          appState.confessionPhotoIdx = 0;
          saveData(false);
          render();
          showToast(`已成功匯入回憶資料包（共 ${data.photos.length} 張照片與全部文字）🎉`);
        } catch (err) {
          console.error('匯入資料包失敗：', err);
          showToast('讀取資料包失敗，請確認選擇的是 .json 備份檔');
        }
      };
      reader.onerror = () => showToast('讀取檔案時發生錯誤');
      reader.readAsText(file);
      event.target.value = '';
    }

    function saveData(showMsg = false) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        if (showMsg) showToast('已儲存你們的回憶內容 ✨');
      } catch (err) {
        console.warn('localStorage 容量已滿（照片較多時屬正常現象），記憶體中仍完整保留：', err);
        if (showMsg) {
          showToast('照片已保留在目前畫面！請直接按「📦 匯出成品 index.html」永久保存');
        }
      }
    }

    function resetAllData() {
      localStorage.removeItem(STORAGE_KEY);
      const embeddedEl = document.getElementById('embeddedWrappedData');
      if (embeddedEl && embeddedEl.textContent.trim()) {
        data = normalizeLoadedData(JSON.parse(embeddedEl.textContent));
      } else {
        data = deepClone(defaultState);
      }
      appState.quizInputs = {};
      appState.quizSubmitted = {};
      appState.confessionPhotoIdx = 0;
      appState.confessionAccepted = false;
      render();
      showToast('已恢復初始內容');
    }

    // ==================== 圖片大小與裁切工具（僅在編輯模式顯示） ====================
    function clampScale(val) {
      const n = Number(val);
      if (!Number.isFinite(n)) return 100;
      return Math.max(50, Math.min(200, Math.round(n)));
    }

    function getImgStyle(fit, scale) {
      const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';
      const sc = clampScale(scale) / 100;
      const transformCss = sc === 1 ? '' : `transform: scale(${sc}); transform-origin: center center;`;
      return { fitClass, transformCss, scalePct: clampScale(scale) };
    }

    function renderImageSizeBar(opts) {
      const fit = opts.fit === 'contain' ? 'contain' : 'cover';
      const scale = clampScale(opts.scale);
      const compact = Boolean(opts.compact);

      return `
        <div
          class="rounded-xl bg-ivory/95 border border-amberSoft ${compact ? 'p-1.5 space-y-1' : 'p-2 space-y-1.5'} text-espresso"
          onclick="event.stopPropagation()"
        >
          <div class="flex items-center justify-between gap-1.5">
            <button
              type="button"
              onclick="${opts.toggleAction}"
              class="px-2 py-0.5 rounded-lg bg-cream hover:bg-amberSoft text-[10px] font-extrabold border border-amberSoft cursor-pointer transition"
            >
              ${fit === 'contain' ? '完整不裁切' : '填滿框框'}
            </button>

            <div class="flex items-center gap-1">
              <button
                type="button"
                onclick="${opts.stepAction}(-10)"
                aria-label="縮小圖片"
                class="w-5 h-5 rounded bg-cream hover:bg-amberSoft text-[11px] font-black flex items-center justify-center border border-amberSoft cursor-pointer"
              >−</button>
              <span class="text-[10px] font-extrabold text-sunset min-w-[34px] text-center">${scale}%</span>
              <button
                type="button"
                onclick="${opts.stepAction}(10)"
                aria-label="放大圖片"
                class="w-5 h-5 rounded bg-cream hover:bg-amberSoft text-[11px] font-black flex items-center justify-center border border-amberSoft cursor-pointer"
              >＋</button>
            </div>
          </div>

          <input
            type="range"
            min="50"
            max="200"
            step="5"
            value="${scale}"
            oninput="${opts.sliderAction}"
            class="w-full h-1.5 accent-[#FF6B2B] cursor-pointer"
          />
        </div>
      `;
    }

    function toggleRootFit(fitField) {
      data[fitField] = data[fitField] === 'contain' ? 'cover' : 'contain';
      saveData(false);
      render();
    }

    function stepRootScale(scaleField, delta) {
      data[scaleField] = clampScale((data[scaleField] || 100) + delta);
      saveData(false);
      render();
    }

    function setRootScale(scaleField, val) {
      data[scaleField] = clampScale(val);
      saveData(false);
      render();
    }

    function toggleWallPhotoFit(photoId) {
      const ph = data.photos.find((item) => item.id === photoId);
      if (!ph) return;
      ph.fit = ph.fit === 'contain' ? 'cover' : 'contain';
      saveData(false);
      render();
    }

    function stepWallPhotoScale(photoId, delta) {
      const ph = data.photos.find((item) => item.id === photoId);
      if (!ph) return;
      ph.scale = clampScale((ph.scale || 100) + delta);
      saveData(false);
      render();
    }

    function setWallPhotoScale(photoId, val) {
      const ph = data.photos.find((item) => item.id === photoId);
      if (!ph) return;
      ph.scale = clampScale(val);
      saveData(false);
      render();
    }

    // ==================== 隱形背景音樂引擎 ====================
    const htmlAudio = new Audio();
    htmlAudio.preload = 'auto';
    htmlAudio.loop = false;
    htmlAudio.src = DEFAULT_AUDIO_SRC;

    htmlAudio.addEventListener('loadedmetadata', () => {
      appState.audio.fileReady = true;
      if (Number.isFinite(htmlAudio.duration) && htmlAudio.duration > 0) {
        appState.audio.duration = htmlAudio.duration;
      }
    });

    htmlAudio.addEventListener('error', () => {
      appState.audio.fileReady = false;
    });

    htmlAudio.addEventListener('ended', () => {
      appState.audio.isPlaying = false;
    });

    let synthCtx = null;
    let synthTimer = null;
    let synthStep = 0;
    const gentleNotes = [261.63, 329.63, 392.00, 493.88, 523.25, 392.00, 329.63, 293.66, 349.23, 440.00, 523.25, 392.00];

    function ensureSynthContext() {
      if (!synthCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          synthCtx = new AudioContextClass();
        }
      }
      if (synthCtx && synthCtx.state === 'suspended') {
        synthCtx.resume().catch(() => {});
      }
    }

    function playSynthNote(freq) {
      if (!synthCtx || appState.audio.isMuted) return;
      try {
        const now = synthCtx.currentTime;
        const osc = synthCtx.createOscillator();
        const gain = synthCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.038, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

        osc.connect(gain);
        gain.connect(synthCtx.destination);
        osc.start(now);
        osc.stop(now + 1.2);
      } catch (e) {}
    }

    function startSynthLoop() {
      stopSynthLoop();
      ensureSynthContext();
      playSynthNote(gentleNotes[synthStep % gentleNotes.length]);
      synthStep++;
      synthTimer = setInterval(() => {
        if (!appState.audio.isPlaying || appState.audio.fileReady) return;
        playSynthNote(gentleNotes[synthStep % gentleNotes.length]);
        synthStep++;
      }, 900);
    }

    function stopSynthLoop() {
      if (synthTimer) {
        clearInterval(synthTimer);
        synthTimer = null;
      }
    }

    async function startBackgroundAudio(fromStart = false, startSec = 0) {
      appState.audio.isPlaying = true;
      if (fromStart) {
        appState.fallbackClockSec = startSec;
        try {
          htmlAudio.currentTime = startSec;
        } catch (e) {}
      }

      try {
        htmlAudio.muted = appState.audio.isMuted;
        await htmlAudio.play();
        appState.audio.fileReady = true;
        if (fromStart && Math.abs(htmlAudio.currentTime - startSec) > 1) {
          try {
            htmlAudio.currentTime = startSec;
          } catch (e) {}
        }
        stopSynthLoop();
      } catch (err) {
        appState.audio.fileReady = false;
        startSynthLoop();
      }
    }

    function toggleMuteAudio() {
      appState.audio.isMuted = !appState.audio.isMuted;
      htmlAudio.muted = appState.audio.isMuted;
      const muteBtn = document.getElementById('topMuteBtn');
      if (muteBtn) {
        muteBtn.textContent = appState.audio.isMuted ? '🔇' : '🔊';
      }
      showToast(appState.audio.isMuted ? '已靜音' : '已開啟聲音');
    }

    function handleAudioFileUpload(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        if (htmlAudio.src && htmlAudio.src.startsWith('blob:')) {
          URL.revokeObjectURL(htmlAudio.src);
        }
        stopSynthLoop();
        const objectUrl = URL.createObjectURL(file);
        htmlAudio.src = objectUrl;
        htmlAudio.muted = appState.audio.isMuted;
        appState.audio.hasCustomFile = true;
        appState.audio.fileReady = true;

        htmlAudio.onloadedmetadata = () => {
          if (Number.isFinite(htmlAudio.duration) && htmlAudio.duration > 0) {
            appState.audio.duration = htmlAudio.duration;
          }
        };

        htmlAudio.play().then(() => {
          appState.audio.isPlaying = true;
          showToast('背景音樂已更新 🎶');
        }).catch(() => {
          appState.audio.isPlaying = false;
          showToast('已載入音檔，點擊開啟回憶即可播放');
        });
      } catch (err) {
        showToast('無法讀取此音訊檔案');
      }
    }

    function getTimelineSeconds() {
      if (appState.audio.fileReady && !htmlAudio.paused && Number.isFinite(htmlAudio.currentTime)) {
        return htmlAudio.currentTime;
      }
      return appState.fallbackClockSec;
    }

    // ==================== 歌曲時間軸驅動的故事換頁與進度條 ====================
    let lastTick = Date.now();

    function goToSlide(index, isStartTrigger = false) {
      const nextIdx = Math.max(0, Math.min(appState.totalSlides - 1, index));
      appState.currentSlide = nextIdx;
      lastTick = Date.now();

      const cueIdx = Math.min(nextIdx, 5);
      const targetCue = Number(data.cuePointsSec[cueIdx]) || 0;
      // 第一次離開封面（不論按「開啟回憶」或「下一頁」）都視為開始
      const isFirstStart = isStartTrigger || (!appState.started && nextIdx >= 1);

      if (isFirstStart) {
        appState.started = true;
        appState.autoAdvance = true;
        startBackgroundAudio(true, targetCue);
      } else if (!appState.audio.isPlaying || htmlAudio.paused) {
        // 之後任何換頁，只要音樂沒在播就從該頁的秒數開始播
        appState.fallbackClockSec = targetCue;
        startBackgroundAudio(true, targetCue);
      } else if (nextIdx < 6) {
        appState.fallbackClockSec = targetCue;
        if (appState.audio.fileReady) {
          try {
            htmlAudio.currentTime = targetCue;
          } catch (e) {}
        }
      }

      if (nextIdx >= 5) {
        appState.autoAdvance = false;
      }

      render();
    }

    function nextSlide() {
      // 第 6 頁（index 5）在未按下「接受告白」前，瀏覽模式下需點擊接受告白按鈕才會進入第 7 頁（index 6）
      if (appState.currentSlide === 5 && !appState.confessionAccepted && !appState.isEditMode) {
        return;
      }
      if (appState.currentSlide < appState.totalSlides - 1) {
        goToSlide(appState.currentSlide + 1);
      } else {
        appState.autoAdvance = false;
        syncProgressBars();
      }
    }

    function prevSlide() {
      if (appState.currentSlide > 0) {
        goToSlide(appState.currentSlide - 1);
      }
    }

    function toggleEditMode() {
      appState.isEditMode = !appState.isEditMode;
      if (appState.isEditMode) {
        appState.autoAdvance = false;
      }
      render();
    }

    function getSlideProgressPct(slideIdx, currentSec) {
      if (slideIdx < appState.currentSlide) return 100;
      if (slideIdx > appState.currentSlide) return 0;

      if (slideIdx === 0) {
        return appState.autoAdvance && appState.audio.isPlaying
          ? Math.min(100, (currentSec / 23) * 100)
          : 0;
      }

      if (slideIdx >= 5) {
        return 100;
      }

      const startSec = Number(data.cuePointsSec[slideIdx]) || 0;
      const endSec = Number(data.cuePointsSec[slideIdx + 1]) || (startSec + 35);
      const span = Math.max(1, endSec - startSec);
      return Math.max(0, Math.min(100, ((currentSec - startSec) / span) * 100));
    }

    function syncProgressBars() {
      const currentSec = getTimelineSeconds();
      for (let i = 0; i < appState.totalSlides; i++) {
        const fill = document.getElementById(`storyBarFill_${i}`);
        if (!fill) continue;
        fill.style.width = `${getSlideProgressPct(i, currentSec)}%`;
      }
    }

    setInterval(() => {
      const now = Date.now();
      const dtSec = (now - lastTick) / 1000;
      lastTick = now;

      if (appState.audio.fileReady && !htmlAudio.paused) {
        appState.fallbackClockSec = htmlAudio.currentTime;
      } else if (appState.started && appState.autoAdvance && !appState.isEditMode) {
        // 音樂暫停 / 播完 / 播放失敗時，改用一般計時，頁面仍會自己跳轉
        appState.fallbackClockSec += dtSec;
      }

      const currentSec = getTimelineSeconds();

      if (
        appState.autoAdvance &&
        !appState.isEditMode &&
        appState.started &&
        appState.currentSlide < 5
      ) {
        if (appState.currentSlide === 0 && currentSec >= 23) {
          appState.currentSlide = 1;
          render();
          return;
        }

        if (appState.currentSlide >= 1) {
          const nextCueSec = Number(data.cuePointsSec[appState.currentSlide + 1]);
          if (Number.isFinite(nextCueSec) && currentSec >= nextCueSec) {
            appState.currentSlide += 1;
            if (appState.currentSlide >= 5) {
              appState.autoAdvance = false;
            }
            render();
            return;
          }
        }
      }

      syncProgressBars();
    }, 80);

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    });

    // ==================== 照片上傳與相片牆操作 ====================
    // 自動適度壓縮過大的照片，確保上傳幾十張也不會超出瀏覽器容量或卡頓
    function readImageFile(file, callback) {
      if (!file || !file.type.startsWith('image/')) {
        showToast('請選擇圖片檔案（JPG / PNG / WebP）');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        const rawDataUrl = ev.target.result;
        const img = new Image();
        img.onload = () => {
          try {
            const maxDim = 1400;
            let w = img.width;
            let h = img.height;
            if (w > maxDim || h > maxDim) {
              if (w >= h) {
                h = Math.round((h * maxDim) / w);
                w = maxDim;
              } else {
                w = Math.round((w * maxDim) / h);
                h = maxDim;
              }
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const compressed = canvas.toDataURL('image/jpeg', 0.84);
            callback(compressed);
          } catch (e) {
            callback(rawDataUrl);
          }
        };
        img.onerror = () => callback(rawDataUrl);
        img.src = rawDataUrl;
      };
      reader.onerror = () => showToast('讀取圖片時發生錯誤');
      reader.readAsDataURL(file);
    }

    function handleSinglePhotoUpload(event, targetField) {
      const file = event.target.files?.[0];
      if (!file) return;
      readImageFile(file, (dataUrl) => {
        data[targetField] = dataUrl;
        saveData(false);
        render();
        showToast('已更新回憶照片 📷');
      });
    }

    // 默契大考驗（簡答題多關鍵字比對）：作答與後台題庫管理
    function evaluateShortAnswer(q, userRawText) {
      const accepted = (Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : [])
        .map((s) => String(s || '').trim())
        .filter(Boolean);
      const raw = String(userRawText || '').trim();
      const normUser = raw.toLowerCase().replace(/\s+/g, '');

      // 同時支援整段文字包含關鍵字，或用頓號/逗號/空白/換行分隔的詞彙比對
      const userTokens = raw
        .split(/[\n,，、;；/／\s]+/)
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);

      const matched = [];
      const missed = [];

      accepted.forEach((ans) => {
        const normAns = ans.toLowerCase().replace(/\s+/g, '');
        if (!normAns) return;
        const isHit =
          normUser.includes(normAns) ||
          userTokens.some((tok) => tok.length >= 1 && (tok.includes(normAns) || (tok.length >= 2 && normAns.includes(tok))));
        if (isHit) {
          matched.push(ans);
        } else {
          missed.push(ans);
        }
      });

      return {
        matched,
        missed,
        total: accepted.length
      };
    }

    function updateQuizUserInput(qId, val) {
      appState.quizInputs[qId] = val;
    }

    function submitQuizAnswer(qId) {
      const val = String(appState.quizInputs[qId] || '').trim();
      if (!val) {
        showToast('先輸入妳的答案再送出喔 ✍️');
        return;
      }
      appState.quizSubmitted[qId] = true;
      render();
    }

    function retryQuizAnswer(qId) {
      appState.quizSubmitted[qId] = false;
      render();
    }

    function updateQuizQuestionField(qId, field, val) {
      const target = data.quizQuestions.find((q) => q.id === qId);
      if (!target) return;
      target[field] = val;
      saveData(false);
    }

    function updateQuizAcceptedAnswer(qId, ansIdx, val) {
      const target = data.quizQuestions.find((q) => q.id === qId);
      if (!target || !Array.isArray(target.acceptedAnswers)) return;
      target.acceptedAnswers[ansIdx] = val;
      saveData(false);
    }

    function addQuizAcceptedAnswer(qId) {
      const target = data.quizQuestions.find((q) => q.id === qId);
      if (!target) return;
      if (!Array.isArray(target.acceptedAnswers)) target.acceptedAnswers = [];
      target.acceptedAnswers.push(`答案 ${target.acceptedAnswers.length + 1}`);
      saveData(false);
      render();
    }

    function removeQuizAcceptedAnswer(qId, ansIdx) {
      const target = data.quizQuestions.find((q) => q.id === qId);
      if (!target || target.acceptedAnswers.length <= 1) {
        showToast('每題至少保留一個標準答案喔');
        return;
      }
      target.acceptedAnswers.splice(ansIdx, 1);
      saveData(false);
      render();
    }

    function addQuizQuestion() {
      const idx = data.quizQuestions.length + 1;
      data.quizQuestions.push({
        id: 'q_' + Date.now() + '_' + idx,
        question: `第 ${idx} 題：寫下想問小耕的簡答題（可設定多個答案）？`,
        acceptedAnswers: ['答案1', '答案2', '答案3', '答案4', '答案5'],
        placeholder: '請輸入妳想到的答案（可用逗號或換行分隔）...',
        replyText: '在這裡寫下她送出答案後，你想對她說的專屬回應 🧡'
      });
      saveData(false);
      render();
      showToast('已新增一道簡答題！');
    }

    function deleteQuizQuestion(qId) {
      if (data.quizQuestions.length <= 1) {
        showToast('默契大考驗至少保留一題喔');
        return;
      }
      data.quizQuestions = data.quizQuestions.filter((q) => q.id !== qId);
      delete appState.quizInputs[qId];
      delete appState.quizSubmitted[qId];
      saveData(false);
      render();
      showToast('已移除該道題目');
    }

    function moveQuizQuestion(qId, delta) {
      const idx = data.quizQuestions.findIndex((q) => q.id === qId);
      if (idx === -1) return;
      const targetIdx = idx + delta;
      if (targetIdx < 0 || targetIdx >= data.quizQuestions.length) return;
      const [moved] = data.quizQuestions.splice(idx, 1);
      data.quizQuestions.splice(targetIdx, 0, moved);
      saveData(false);
      render();
    }

    function handleUnlimitedPhotosUpload(event) {
      const files = Array.from(event.target.files || []);
      if (!files.length) return;

      const results = new Array(files.length);
      let loadedCount = 0;
      files.forEach((file, idx) => {
        readImageFile(file, (dataUrl) => {
          const cleanName = file.name.replace(/\.[^/.]+$/, '');
          results[idx] = {
            id: 'ph_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 6),
            title: cleanName || '我們的甜蜜瞬間',
            location: '一起去過的地方',
            date: '2024–2026',
            caption: '放進相片牆珍藏的一刻 🧡',
            url: dataUrl,
            fit: 'cover',
            scale: 100
          };
          loadedCount++;
          if (loadedCount === files.length) {
            // 新上傳的照片直接加在相片牆最後面
            results.forEach((item) => {
              if (item) data.photos.push(item);
            });
            saveData(false);
            render();
            showToast(`已新增 ${loadedCount} 張照片到相片牆最後面（目前共 ${data.photos.length} 張）！`);
          }
        });
      });
      event.target.value = '';
    }

    // 相片牆單張重傳更換照片
    function handleReplaceWallPhoto(event, photoId) {
      const file = event.target.files?.[0];
      if (!file) return;
      readImageFile(file, (dataUrl) => {
        const target = data.photos.find((p) => p.id === photoId);
        if (target) {
          target.url = dataUrl;
          saveData(false);
          render();
          showToast(`已重傳更換「${target.title}」的照片 📷`);
        }
      });
      event.target.value = '';
    }

    // 第 7 頁告白附圖上傳（支援多張）
    function handleConfessionPhotosUpload(event) {
      const files = Array.from(event.target.files || []);
      if (!files.length) return;

      if (!Array.isArray(data.confessionPhotos)) {
        data.confessionPhotos = [];
      }

      let loadedCount = 0;
      files.forEach((file) => {
        readImageFile(file, (dataUrl) => {
          data.confessionPhotos.push(dataUrl);
          loadedCount++;
          if (loadedCount === files.length) {
            appState.confessionPhotoIdx = data.confessionPhotos.length - 1;
            saveData(false);
            render();
            showToast(`已附上 ${loadedCount} 張告白照片 🧡`);
          }
        });
      });
      event.target.value = '';
    }

    // 第 7 頁重傳更換目前顯示的該張告白照片
    function handleReplaceCurrentConfessionPhoto(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      readImageFile(file, (dataUrl) => {
        if (!Array.isArray(data.confessionPhotos) || !data.confessionPhotos.length) {
          data.confessionPhotos = [dataUrl];
          appState.confessionPhotoIdx = 0;
        } else {
          const safeIdx = Math.max(0, Math.min(appState.confessionPhotoIdx, data.confessionPhotos.length - 1));
          data.confessionPhotos[safeIdx] = dataUrl;
        }
        saveData(false);
        render();
        showToast('已重傳更換此張告白照片 📷');
      });
      event.target.value = '';
    }

    function stepConfessionPhoto(delta) {
      const total = data.confessionPhotos?.length || 0;
      if (total <= 1) return;
      appState.confessionPhotoIdx = (appState.confessionPhotoIdx + delta + total) % total;
      render();
    }

    function removeCurrentConfessionPhoto() {
      const list = data.confessionPhotos || [];
      if (list.length <= 1) {
        showToast('告白合照至少保留一張喔');
        return;
      }
      list.splice(appState.confessionPhotoIdx, 1);
      appState.confessionPhotoIdx = Math.max(0, Math.min(appState.confessionPhotoIdx, list.length - 1));
      saveData(false);
      render();
      showToast('已移除該張告白照片');
    }

    function openLightbox(photoId) {
      const item = data.photos.find((p) => p.id === photoId);
      if (!item) return;
      const modal = document.getElementById('lightboxModal');
      const img = document.getElementById('lightboxImg');
      const cap = document.getElementById('lightboxCaption');
      const meta = document.getElementById('lightboxMeta');
      if (img) {
        img.src = item.url;
        img.className = `w-full h-full ${item.fit === 'contain' ? 'object-contain' : 'object-cover'} transition-transform duration-200`;
        const sc = clampScale(item.scale) / 100;
        img.style.transform = sc === 1 ? '' : `scale(${sc})`;
      }
      if (cap) cap.textContent = `${item.title} — ${item.caption}`;
      if (meta) meta.textContent = `地點：${item.location || '秘密基地'} · 時間：${item.date}`;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeLightbox(e) {
      if (e && e.target !== e.currentTarget) return;
      const modal = document.getElementById('lightboxModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // ==================== 告白互動特效 ====================
    function acceptConfession() {
      appState.confessionAccepted = true;
      appState.autoAdvance = false;
      appState.currentSlide = 6;
      render();
      showToast(`太棒了！正式告白成功，永遠愛${data.recipient} 🧡`);

      const emojis = ['🧡', '💛', '✨', '🌻', '💕', '🌟'];
      for (let i = 0; i < 36; i++) {
        const el = document.createElement('div');
        el.className = 'floating-particle';
        el.textContent = emojis[i % emojis.length];
        const leftPct = 8 + Math.random() * 84;
        const tx = (Math.random() - 0.5) * 220;
        const ty = -(220 + Math.random() * 340);
        const rot = (Math.random() - 0.5) * 360;
        const sc = 0.8 + Math.random() * 0.9;
        const dur = 2.0 + Math.random() * 1.6;

        el.style.left = `${leftPct}%`;
        el.style.bottom = '12%';
        el.style.fontSize = `${20 + Math.random() * 14}px`;
        el.style.setProperty('--tx', `${tx}px`);
        el.style.setProperty('--ty', `${ty}px`);
        el.style.setProperty('--rot', `${rot}deg`);
        el.style.setProperty('--sc', sc);
        el.style.setProperty('--dur', `${dur}s`);

        document.body.appendChild(el);
        setTimeout(() => el.remove(), dur * 1000 + 100);
      }
    }

    function showToast(msg) {
      const toast = document.getElementById('toastBanner');
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.remove('hidden');
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => {
        toast.classList.add('hidden');
      }, 2600);
    }

    function calcDaysSinceMeet() {
      const start = new Date(data.meetDate);
      if (isNaN(start.getTime())) return '700+';
      const now = new Date();
      const diff = Math.max(1, Math.floor((now - start) / (1000 * 60 * 60 * 24)));
      return diff.toLocaleString('zh-Hant');
    }

    function formatSecLabel(sec) {
      const s = Math.max(0, Math.floor(Number(sec) || 0));
      const m = Math.floor(s / 60);
      const rem = s % 60;
      return `${m}:${String(rem).padStart(2, '0')}`;
    }

    function updateWallPhotoField(photoId, field, value) {
      const target = data.photos.find((p) => p.id === photoId);
      if (target) {
        target[field] = value;
        saveData(false);
      }
    }

    function deleteWallPhoto(photoId) {
      if (data.photos.length <= 1) {
        showToast('相片牆至少保留一張照片喔');
        return;
      }
      data.photos = data.photos.filter((p) => p.id !== photoId);
      saveData(false);
      render();
      showToast('已移除該張照片');
    }

    // 調整無限相片牆照片順序（delta: -1 往前 / +1 往後）
    function moveWallPhoto(photoId, delta) {
      const idx = data.photos.findIndex((p) => p.id === photoId);
      if (idx === -1) return;
      const targetIdx = idx + delta;
      if (targetIdx < 0 || targetIdx >= data.photos.length) return;
      const [moved] = data.photos.splice(idx, 1);
      data.photos.splice(targetIdx, 0, moved);
      saveData(false);
      render();
      showToast(`已調整至第 ${targetIdx + 1} 張`);
    }

    // 調整第 6 頁告白附圖順序（delta: -1 往前 / +1 往後）
    function moveCurrentConfessionPhoto(delta) {
      const list = data.confessionPhotos || [];
      if (list.length <= 1) return;
      const idx = Math.max(0, Math.min(appState.confessionPhotoIdx, list.length - 1));
      const targetIdx = idx + delta;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      const [moved] = list.splice(idx, 1);
      list.splice(targetIdx, 0, moved);
      appState.confessionPhotoIdx = targetIdx;
      saveData(false);
      render();
      showToast(`已調整告白照片至第 ${targetIdx + 1} 張`);
    }

    function updateCuePoint(slideIdx, rawVal) {
      const sec = Math.max(0, Math.min(280, Math.floor(Number(rawVal) || 0)));
      data.cuePointsSec[slideIdx] = sec;
      saveData(false);
    }

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function escapeAttr(str) {
      return escapeHtml(str).replace(/'/g, '&#39;');
    }

    // ==================== 7 頁故事內容渲染 ====================
    function renderSlideContent(idx) {
      const edit = appState.isEditMode;

      switch (idx) {
        case 0:
          return `
            <div class="flex flex-col justify-between h-full animate-card gap-3">
              <div class="space-y-3 pt-1">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream/90 border border-amberSoft shadow-sm max-w-full">
                  <span class="w-2 h-2 rounded-full bg-sunset animate-pulse shrink-0"></span>
                  ${edit
                    ? `<input type="text" value="${escapeAttr(data.introTag)}" oninput="data.introTag=this.value;saveData(false)" class="bg-transparent text-xs font-bold text-sunset focus:outline-none w-44" />`
                    : `<span class="text-xs font-extrabold tracking-wide text-sunset truncate">${escapeHtml(data.introTag)}</span>`
                  }
                </div>

                <div>
                  ${edit
                    ? `<textarea rows="2" oninput="data.periodTitle=this.value;saveData(false)" placeholder="封面主標題（可按 Enter 換行）" class="w-full text-2xl sm:text-3xl font-black tracking-tight text-espresso bg-cream/80 rounded-xl px-3 py-1.5 border border-marigold focus:outline-none">${escapeHtml(data.periodTitle)}</textarea>`
                    : `<h1 style="${getTitleTextStyle(25, 36)}" class="font-black tracking-tight text-espresso leading-tight whitespace-pre-line">${escapeHtml(data.periodTitle)}</h1>`
                  }
                  <div class="mt-2 inline-flex items-center flex-wrap gap-1 px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-sunset to-marigold text-cream font-extrabold text-base sm:text-xl shadow-md shadow-sunset/25 max-w-full">
                    <span>To</span>
                    ${edit
                      ? `<input type="text" value="${escapeAttr(data.recipient)}" oninput="data.recipient=this.value;saveData(false)" class="bg-cream/20 text-cream placeholder-cream/80 rounded px-2 py-0.5 w-32 focus:outline-none" />`
                      : `<span class="break-words">${escapeHtml(data.recipient)}</span>`
                    }
                  </div>
                </div>

                ${edit
                  ? `<textarea rows="3" oninput="data.introSubtitle=this.value;saveData(false)" placeholder="可按 Enter 換行" class="w-full text-sm sm:text-base text-cocoa bg-cream/85 rounded-2xl p-3 border border-amberSoft focus:outline-none">${escapeHtml(data.introSubtitle)}</textarea>`
                  : `<p style="${getBodyTextStyle(13.5, 16)}" class="text-cocoa font-medium leading-relaxed whitespace-pre-line">${escapeHtml(data.introSubtitle)}</p>`
                }
              </div>

              <div class="my-2 sm:my-4 rounded-3xl bg-cream/85 backdrop-blur-md border border-white p-3 sm:p-4 shadow-lg shadow-sunset/10">
                <div class="grid grid-cols-3 gap-1.5 sm:gap-2 text-center">
                  <div class="rounded-2xl bg-ivory px-1.5 py-2.5 sm:p-3 border border-amberSoft/70">
                    <div class="text-base sm:text-xl font-black text-sunset whitespace-nowrap">${calcDaysSinceMeet()}</div>
                    <div class="text-[10px] sm:text-[11px] font-semibold text-cocoa mt-0.5 whitespace-nowrap">相遇至今(天)</div>
                  </div>
                  <div class="rounded-2xl bg-ivory px-1.5 py-2.5 sm:p-3 border border-amberSoft/70">
                    <div class="text-base sm:text-xl font-black text-espresso whitespace-nowrap">${data.quizQuestions.length} 題</div>
                    <div class="text-[10px] sm:text-[11px] font-semibold text-cocoa mt-0.5 whitespace-nowrap">默契大考驗</div>
                  </div>
                  <div class="rounded-2xl bg-ivory px-1.5 py-2.5 sm:p-3 border border-amberSoft/70">
                    <div class="text-base sm:text-xl font-black text-sunset whitespace-nowrap">${data.photos.length} 張</div>
                    <div class="text-[10px] sm:text-[11px] font-semibold text-cocoa mt-0.5 whitespace-nowrap">相片牆珍藏</div>
                  </div>
                </div>
                ${edit ? `
                  <div class="mt-3 pt-3 border-t border-amberSoft flex items-center justify-between gap-2 text-xs">
                    <span class="font-bold text-cocoa shrink-0">相遇起始日：</span>
                    <input type="date" value="${escapeAttr(data.meetDate)}" onchange="data.meetDate=this.value;saveData(false);render()" class="rounded-xl px-2.5 py-1 bg-ivory border border-amberSoft text-espresso font-semibold" />
                  </div>
                ` : ''}
              </div>

              <div class="space-y-2">
                <button
                  type="button"
                  onclick="goToSlide(1, true)"
                  class="w-full py-3.5 sm:py-4 px-5 rounded-2xl bg-gradient-to-r from-sunset via-[#FF852B] to-marigold text-cream font-black text-base sm:text-lg shadow-xl shadow-sunset/30 hover:brightness-105 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>▶</span>
                  <span>開啟回憶</span>
                </button>
                <p class="text-center text-[11px] sm:text-xs text-cocoa/90 font-medium leading-normal">
                  戴上耳機或開啟聲音，讓旋律帶妳走過我們的兩年
                </p>
              </div>
            </div>
          `;

        case 1: {
          const st2 = getImgStyle(data.slide2Fit, data.slide2Scale);
          return `
            <div class="flex flex-col justify-between h-full animate-card space-y-2.5 sm:space-y-3">
              <div>
                <span class="inline-block text-[11px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sunset/15 text-sunset">CHAPTER 01 · 相遇的起點</span>
                ${edit
                  ? `<textarea rows="2" oninput="data.slide2Title=this.value;saveData(false)" placeholder="標題（可按 Enter 換行）" class="mt-2 w-full text-lg sm:text-2xl font-black text-espresso bg-cream/90 rounded-xl px-3 py-1.5 border border-marigold focus:outline-none">${escapeHtml(data.slide2Title)}</textarea>`
                  : `<h2 style="${getTitleTextStyle(20, 28)}" class="mt-1.5 font-black text-espresso leading-snug whitespace-pre-line">${escapeHtml(data.slide2Title)}</h2>`
                }
              </div>

              <div class="relative rounded-3xl overflow-hidden bg-cream border-2 border-white shadow-lg aspect-[4/3] flex items-center justify-center">
                <img
                  src="${escapeAttr(data.slide2Photo)}"
                  alt="前年相遇"
                  class="w-full h-full ${st2.fitClass} transition-transform duration-150"
                  style="${st2.transformCss}"
                  onerror="this.src='${escapeAttr(defaultState.slide2Photo)}'"
                />
                <div class="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 z-10">
                  <span class="px-2.5 py-1 rounded-full bg-espresso/80 text-cream text-[11px] sm:text-xs font-bold backdrop-blur-sm leading-tight">
                    認識至今 · 已走過 ${calcDaysSinceMeet()} 天
                  </span>
                  ${edit ? `
                    <label class="shrink-0 px-2.5 py-1 rounded-full bg-sunset text-cream text-[11px] font-bold shadow cursor-pointer hover:brightness-105">
                      更換照片
                      <input type="file" accept="image/*" class="hidden" onchange="handleSinglePhotoUpload(event, 'slide2Photo')" />
                    </label>
                  ` : ''}
                </div>
              </div>

              ${edit ? renderImageSizeBar({
                fit: data.slide2Fit,
                scale: data.slide2Scale,
                toggleAction: "toggleRootFit('slide2Fit')",
                stepAction: "stepRootScale('slide2Scale', ",
                sliderAction: "setRootScale('slide2Scale', this.value)"
              }).replace("stepRootScale('slide2Scale', ", "stepRootScale('slide2Scale', ").replace(")", ")") : ''}

              <div class="rounded-2xl bg-cream/90 border border-amberSoft p-3 sm:p-3.5 shadow-sm">
                ${edit
                  ? `<textarea rows="3" oninput="data.slide2Caption=this.value;saveData(false)" placeholder="可按 Enter 換行" class="w-full text-sm text-espresso bg-ivory rounded-xl p-2.5 border border-amberSoft focus:outline-none">${escapeHtml(data.slide2Caption)}</textarea>`
                  : `<p style="${getBodyTextStyle(13.5, 16)}" class="text-espresso leading-relaxed font-medium whitespace-pre-line">${escapeHtml(data.slide2Caption)}</p>`
                }
              </div>
            </div>
          `;
        }

        // 第 3 頁：默契大考驗（簡答題：設定多個標準答案，計算答對幾個）
        case 2: {
          const questions = Array.isArray(data.quizQuestions) ? data.quizQuestions : [];
          let totalMatched = 0;
          let totalPossible = 0;
          let submittedCount = 0;

          questions.forEach((q) => {
            const ansCount = Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers.filter(Boolean).length : 0;
            totalPossible += ansCount;
            if (appState.quizSubmitted[q.id]) {
              submittedCount++;
              totalMatched += evaluateShortAnswer(q, appState.quizInputs[q.id]).matched.length;
            }
          });

          return `
            <div class="flex flex-col h-full animate-card space-y-2.5" onclick="event.stopPropagation()">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0 flex-1">
                  <span class="inline-block text-[11px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sunset/15 text-sunset">CHAPTER 02 · 默契大考驗</span>
                  ${edit
                    ? `<textarea rows="2" oninput="data.quizTitle=this.value;saveData(false)" placeholder="標題（可按 Enter 換行）" class="mt-1 w-full text-base sm:text-xl font-black text-espresso bg-cream/90 rounded-xl px-2.5 py-1 border border-marigold focus:outline-none">${escapeHtml(data.quizTitle)}</textarea>`
                    : `<h2 style="${getTitleTextStyle(19, 25)}" class="mt-1 font-black text-espresso leading-snug whitespace-pre-line">${escapeHtml(data.quizTitle)}</h2>`
                  }
                  ${edit
                    ? `<textarea rows="2" oninput="data.quizSubtitle=this.value;saveData(false)" placeholder="副標題說明（可按 Enter 換行）" class="mt-1 w-full text-xs text-cocoa bg-cream/90 rounded-xl px-2.5 py-1 border border-amberSoft focus:outline-none">${escapeHtml(data.quizSubtitle)}</textarea>`
                    : `<p style="${getBodyTextStyle(12, 13.5)}" class="text-cocoa leading-snug mt-0.5 whitespace-pre-line">${escapeHtml(data.quizSubtitle)}</p>`
                  }
                </div>
                ${edit ? `
                  <button
                    type="button"
                    onclick="addQuizQuestion()"
                    class="shrink-0 px-2.5 py-1.5 rounded-xl bg-sunset text-cream text-xs font-extrabold shadow hover:brightness-105 cursor-pointer whitespace-nowrap"
                  >
                    ＋ 新增簡答題
                  </button>
                ` : `
                  <span class="shrink-0 px-2.5 py-1 rounded-full bg-cream/90 text-sunset text-[11px] font-extrabold border border-amberSoft whitespace-nowrap">
                    累計命中 ${totalMatched} / ${totalPossible} 個
                  </span>
                `}
              </div>

              <div class="flex-1 overflow-y-auto custom-scroll pr-0.5 space-y-2.5 max-h-[410px] sm:max-h-[470px]">
                ${questions.map((q, qIdx) => {
                  const userVal = appState.quizInputs[q.id] || '';
                  const isSubmitted = Boolean(appState.quizSubmitted[q.id]);
                  const evalRes = isSubmitted ? evaluateShortAnswer(q, userVal) : null;

                  if (edit) {
                    const ansList = Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : [];
                    return `
                      <div class="rounded-2xl bg-cream/95 border border-amberSoft p-3 shadow-sm space-y-2">
                        <div class="flex items-center justify-between gap-1.5">
                          <span class="text-xs font-black text-sunset">Q${qIdx + 1} 簡答題設定（共 ${ansList.length} 個答案）</span>
                          <div class="flex items-center gap-1">
                            <button
                              type="button"
                              onclick="moveQuizQuestion('${q.id}', -1)"
                              ${qIdx === 0 ? 'disabled' : ''}
                              class="px-1.5 py-0.5 rounded bg-ivory hover:bg-amberSoft disabled:opacity-35 text-[11px] font-extrabold text-espresso border border-amberSoft cursor-pointer"
                            >↑</button>
                            <button
                              type="button"
                              onclick="moveQuizQuestion('${q.id}', 1)"
                              ${qIdx === questions.length - 1 ? 'disabled' : ''}
                              class="px-1.5 py-0.5 rounded bg-ivory hover:bg-amberSoft disabled:opacity-35 text-[11px] font-extrabold text-espresso border border-amberSoft cursor-pointer"
                            >↓</button>
                            <button
                              type="button"
                              onclick="deleteQuizQuestion('${q.id}')"
                              class="px-2 py-0.5 rounded bg-ivory hover:bg-amberSoft text-[11px] font-bold text-sunset border border-amberSoft cursor-pointer"
                            >刪除</button>
                          </div>
                        </div>

                        <textarea
                          rows="2"
                          oninput="updateQuizQuestionField('${q.id}', 'question', this.value)"
                          placeholder="輸入簡答題題目（可按 Enter 換行）"
                          class="w-full text-xs sm:text-sm font-bold text-espresso bg-ivory rounded-xl p-2 border border-amberSoft focus:outline-none"
                        >${escapeHtml(q.question)}</textarea>

                        <div class="space-y-1.5">
                          <div class="flex items-center justify-between text-[11px] font-bold text-cocoa">
                            <span>設定標準答案（她輸入的文字有包含就會算答對）：</span>
                            <button
                              type="button"
                              onclick="addQuizAcceptedAnswer('${q.id}')"
                              class="text-sunset font-extrabold hover:underline cursor-pointer"
                            >＋ 新增答案</button>
                          </div>
                          ${ansList.map((ansText, aIdx) => `
                            <div class="flex items-center gap-1.5">
                              <span class="shrink-0 px-2 py-0.5 rounded-lg bg-sunset/15 text-sunset text-[10px] font-black">
                                答案 ${aIdx + 1}
                              </span>
                              <input
                                type="text"
                                value="${escapeAttr(ansText)}"
                                oninput="updateQuizAcceptedAnswer('${q.id}', ${aIdx}, this.value)"
                                placeholder="例如：火鍋"
                                class="flex-1 min-w-0 text-xs font-semibold text-espresso bg-ivory rounded-lg px-2 py-1 border border-amberSoft focus:outline-none"
                              />
                              ${ansList.length > 1 ? `
                                <button
                                  type="button"
                                  onclick="removeQuizAcceptedAnswer('${q.id}', ${aIdx})"
                                  class="shrink-0 w-6 h-6 rounded-lg bg-ivory hover:bg-amberSoft text-cocoa text-xs font-bold cursor-pointer"
                                >✕</button>
                              ` : ''}
                            </div>
                          `).join('')}
                        </div>

                        <div class="space-y-1 pt-1 border-t border-amberSoft/70">
                          <div class="text-[11px] font-bold text-cocoa">她送出答案後顯示的你的回答／解析：</div>
                          <textarea
                            rows="2"
                            oninput="updateQuizQuestionField('${q.id}', 'replyText', this.value)"
                            placeholder="寫下小耕送出答案後會看到的專屬回覆（可按 Enter 換行）"
                            class="w-full text-xs text-espresso bg-ivory rounded-xl p-2 border border-amberSoft focus:outline-none"
                          >${escapeHtml(q.replyText)}</textarea>
                        </div>
                      </div>
                    `;
                  }

                  return `
                    <div class="rounded-2xl bg-cream/95 border border-white p-3 sm:p-3.5 shadow-sm space-y-2">
                      <div class="flex items-start gap-2">
                        <span class="shrink-0 px-2 py-0.5 rounded-lg bg-sunset text-cream text-[11px] font-black">Q${qIdx + 1}</span>
                        <div style="${getBodyTextStyle(13.5, 15)}" class="font-extrabold text-espresso leading-snug whitespace-pre-line">${escapeHtml(q.question)}</div>
                      </div>

                      ${!isSubmitted ? `
                        <div class="space-y-2">
                          <textarea
                            rows="2"
                            oninput="updateQuizUserInput('${q.id}', this.value)"
                            placeholder="${escapeAttr(q.placeholder || '輸入妳想到的答案（可用頓號、逗號或換行分隔）...')}"
                            class="w-full text-xs sm:text-sm font-medium text-espresso bg-ivory rounded-xl p-2.5 border border-amberSoft focus:outline-none focus:border-sunset"
                          >${escapeHtml(userVal)}</textarea>
                          <button
                            type="button"
                            onclick="submitQuizAnswer('${q.id}')"
                            class="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-sunset to-marigold text-cream text-xs sm:text-sm font-extrabold shadow-sm hover:brightness-105 cursor-pointer"
                          >
                            送出這題答案 ✨
                          </button>
                        </div>
                      ` : `
                        <div class="space-y-2 animate-card">
                          <div class="rounded-xl bg-ivory/90 px-3 py-2 border border-amberSoft text-xs text-cocoa">
                            <span class="font-bold text-espresso">妳填寫的答案：</span>
                            <span class="whitespace-pre-line">${escapeHtml(userVal)}</span>
                          </div>

                          <div class="rounded-xl p-2.5 border ${evalRes.matched.length === evalRes.total ? 'bg-marigold/25 border-marigold' : 'bg-ivory border-amberSoft'} space-y-1.5">
                            <div class="flex items-center justify-between gap-2">
                              <span class="text-xs font-black text-sunset">
                                🧡 答對 ${evalRes.matched.length} / ${evalRes.total} 個答案！
                              </span>
                              <button
                                type="button"
                                onclick="retryQuizAnswer('${q.id}')"
                                class="text-[11px] font-bold text-cocoa hover:text-espresso underline cursor-pointer"
                              >
                                重新作答
                              </button>
                            </div>

                            <div class="flex flex-wrap gap-1">
                              ${evalRes.matched.map((m) => `
                                <span class="px-2 py-0.5 rounded-full bg-sunset text-cream text-[11px] font-bold">✓ ${escapeHtml(m)}</span>
                              `).join('')}
                              ${evalRes.missed.map((ms) => `
                                <span class="px-2 py-0.5 rounded-full bg-cream text-cocoa border border-amberSoft text-[11px] font-semibold">標準答案：${escapeHtml(ms)}</span>
                              `).join('')}
                            </div>

                            <p style="${getBodyTextStyle(12.5, 14)}" class="text-espresso leading-relaxed font-medium whitespace-pre-line pt-1 border-t border-amberSoft/60">${escapeHtml(q.replyText)}</p>
                          </div>
                        </div>
                      `}
                    </div>
                  `;
                }).join('')}

                ${!edit && submittedCount === questions.length && questions.length > 0 ? `
                  <div class="rounded-2xl bg-gradient-to-r from-sunset to-marigold text-cream p-3 text-center shadow-md">
                    <div class="text-xs sm:text-sm font-black">
                      🎉 全部作答完成！總共命中 ${totalMatched} / ${totalPossible} 個默契答案 🧡
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>
          `;
        }

        // 第 4 頁：無限照片牆
        case 3: {
          return `
            <div class="flex flex-col h-full animate-card space-y-2.5" onclick="event.stopPropagation()">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0 flex-1">
                  <span class="inline-block text-[11px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sunset/15 text-sunset">CHAPTER 03 · 無限相片牆</span>
                  ${edit
                    ? `<textarea rows="2" oninput="data.slide5Title=this.value;saveData(false)" placeholder="標題（可按 Enter 換行）" class="mt-1 w-full text-base sm:text-xl font-black text-espresso bg-cream/90 rounded-xl px-2.5 py-1 border border-marigold focus:outline-none">${escapeHtml(data.slide5Title)}</textarea>`
                    : `<h2 style="${getTitleTextStyle(18.5, 24)}" class="mt-1 font-black text-espresso leading-snug whitespace-pre-line">${escapeHtml(data.slide5Title)}</h2>`
                  }
                  <p class="text-[11px] sm:text-xs text-cocoa leading-snug mt-0.5">${escapeHtml(data.slide5Subtitle)}（已收錄 ${data.photos.length} 張）</p>
                </div>
                <label class="shrink-0 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-gradient-to-r from-sunset to-marigold text-cream text-[11px] sm:text-xs font-extrabold shadow-md hover:brightness-105 cursor-pointer whitespace-nowrap">
                  ＋ 新增照片
                  <input type="file" accept="image/*" multiple class="hidden" onchange="handleUnlimitedPhotosUpload(event)" />
                </label>
              </div>

              <div class="flex-1 min-h-0 overflow-y-auto custom-scroll pr-0.5 grid grid-cols-2 auto-rows-max content-start items-start gap-2 sm:gap-2.5 max-h-[410px] sm:max-h-[470px]">
                ${data.photos.map((ph, phIdx) => {
                  const stPh = getImgStyle(ph.fit, ph.scale);
                  return `
                    <div
                      class="group rounded-2xl bg-cream border border-amberSoft/80 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col min-w-0 p-1.5 space-y-1.5"
                    >
                      <div
                        onclick="openLightbox('${ph.id}')"
                        class="shrink-0 w-full aspect-square rounded-xl bg-ivory overflow-hidden relative flex items-center justify-center cursor-pointer"
                      >
                        <img
                          src="${escapeAttr(ph.url)}"
                          alt="${escapeAttr(ph.title)}"
                          class="w-full h-full ${stPh.fitClass} transition-transform duration-200"
                          style="${stPh.transformCss}"
                          onerror="this.src='${escapeAttr(defaultState.photos[0].url)}'"
                        />
                        <span class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-cream/90 text-[10px] font-bold text-sunset z-10 max-w-[85%] truncate">
                          📍 ${escapeHtml(ph.location || '秘密基地')}
                        </span>
                        ${edit ? `
                          <label
                            onclick="event.stopPropagation()"
                            class="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-full bg-sunset text-cream text-[10px] font-extrabold shadow cursor-pointer hover:brightness-105 z-10"
                          >
                            重傳照片
                            <input type="file" accept="image/*" class="hidden" onchange="handleReplaceWallPhoto(event, '${ph.id}')" />
                          </label>
                        ` : ''}
                      </div>

                      ${edit ? `
                        <div class="flex items-center justify-between gap-1 bg-ivory rounded-lg px-1.5 py-1 border border-amberSoft">
                          <span class="text-[10px] font-extrabold text-cocoa">#${phIdx + 1}</span>
                          <div class="flex items-center gap-1">
                            <button
                              type="button"
                              onclick="moveWallPhoto('${ph.id}', -1)"
                              ${phIdx === 0 ? 'disabled' : ''}
                              class="px-1.5 py-0.5 rounded bg-cream hover:bg-amberSoft disabled:opacity-35 text-[10px] font-extrabold text-espresso border border-amberSoft cursor-pointer"
                            >← 往前</button>
                            <button
                              type="button"
                              onclick="moveWallPhoto('${ph.id}', 1)"
                              ${phIdx === data.photos.length - 1 ? 'disabled' : ''}
                              class="px-1.5 py-0.5 rounded bg-cream hover:bg-amberSoft disabled:opacity-35 text-[10px] font-extrabold text-espresso border border-amberSoft cursor-pointer"
                            >往後 →</button>
                          </div>
                        </div>
                      ` : ''}

                      ${edit ? renderImageSizeBar({
                        fit: ph.fit,
                        scale: ph.scale,
                        toggleAction: `toggleWallPhotoFit('${ph.id}')`,
                        stepAction: `stepWallPhotoScale('${ph.id}', `,
                        sliderAction: `setWallPhotoScale('${ph.id}', this.value)`,
                        compact: true
                      }).replace(`${ph.id}', `, `${ph.id}', `).replace(")", ")") : ''}

                      <div class="px-0.5 space-y-1">
                        ${edit ? `
                          <input
                            type="text"
                            value="${escapeAttr(ph.title)}"
                            oninput="updateWallPhotoField('${ph.id}', 'title', this.value)"
                            placeholder="照片標題"
                            class="w-full text-xs font-extrabold text-espresso bg-ivory rounded-lg px-2 py-1 border border-amberSoft focus:outline-none"
                          />
                          <div class="grid grid-cols-2 gap-1">
                            <input
                              type="text"
                              value="${escapeAttr(ph.location || '')}"
                              oninput="updateWallPhotoField('${ph.id}', 'location', this.value)"
                              placeholder="📍 地點"
                              class="w-full text-[11px] font-bold text-sunset bg-ivory rounded-lg px-1.5 py-0.5 border border-amberSoft focus:outline-none"
                            />
                            <input
                              type="text"
                              value="${escapeAttr(ph.date || '')}"
                              oninput="updateWallPhotoField('${ph.id}', 'date', this.value)"
                              placeholder="時間"
                              class="w-full text-[11px] text-cocoa bg-ivory rounded-lg px-1.5 py-0.5 border border-amberSoft focus:outline-none"
                            />
                          </div>
                          <textarea
                            rows="2"
                            oninput="updateWallPhotoField('${ph.id}', 'caption', this.value)"
                            placeholder="寫下這張照片的回憶小註解..."
                            class="w-full text-[11px] text-espresso bg-ivory rounded-lg px-2 py-1 border border-amberSoft focus:outline-none"
                          >${escapeHtml(ph.caption)}</textarea>
                          <div class="flex justify-end">
                            <button
                              type="button"
                              onclick="deleteWallPhoto('${ph.id}')"
                              class="text-[11px] font-bold text-sunset hover:underline cursor-pointer"
                            >
                              刪除照片
                            </button>
                          </div>
                        ` : `
                          <div class="text-xs font-extrabold text-espresso truncate">${escapeHtml(ph.title)}</div>
                          <div class="text-[11px] text-cocoa line-clamp-2 whitespace-pre-line">${escapeHtml(ph.caption)}</div>
                        `}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }
        // 第 5 頁：未完待續的約定
        case 4: {
          const st6 = getImgStyle(data.slide6Fit, data.slide6Scale);
          return `
            <div class="flex flex-col justify-between h-full animate-card space-y-2.5 sm:space-y-3">
              <div>
                <span class="inline-block text-[11px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sunset/15 text-sunset">CHAPTER 04 · 未完待續的約定</span>
                ${edit
                  ? `<textarea rows="2" oninput="data.slide6Title=this.value;saveData(false)" placeholder="標題（可按 Enter 換行）" class="mt-2 w-full text-lg sm:text-2xl font-black text-espresso bg-cream/90 rounded-xl px-3 py-1.5 border border-marigold focus:outline-none">${escapeHtml(data.slide6Title)}</textarea>`
                  : `<h2 style="${getTitleTextStyle(20, 28)}" class="mt-1.5 font-black text-espresso leading-snug whitespace-pre-line">${escapeHtml(data.slide6Title)}</h2>`
                }
              </div>

              <div class="relative rounded-3xl overflow-hidden bg-cream border-2 border-white shadow-lg aspect-[4/3] flex items-center justify-center">
                <img
                  src="${escapeAttr(data.slide6Photo)}"
                  alt="未完待續的約定"
                  class="w-full h-full ${st6.fitClass} transition-transform duration-150"
                  style="${st6.transformCss}"
                  onerror="this.src='${escapeAttr(defaultState.slide6Photo)}'"
                />
                ${edit ? `
                  <label class="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-sunset text-cream text-[11px] font-bold shadow cursor-pointer hover:brightness-105 z-10">
                    更換照片
                    <input type="file" accept="image/*" class="hidden" onchange="handleSinglePhotoUpload(event, 'slide6Photo')" />
                  </label>
                ` : ''}
              </div>

              ${edit ? renderImageSizeBar({
                fit: data.slide6Fit,
                scale: data.slide6Scale,
                toggleAction: "toggleRootFit('slide6Fit')",
                stepAction: "stepRootScale('slide6Scale', ",
                sliderAction: "setRootScale('slide6Scale', this.value)"
              }).replace("stepRootScale('slide6Scale', ", "stepRootScale('slide6Scale', ").replace(")", ")") : ''}

              <div class="rounded-2xl bg-cream/90 border border-amberSoft p-3 sm:p-3.5 shadow-sm">
                ${edit
                  ? `<textarea rows="3" oninput="data.slide6Caption=this.value;saveData(false)" placeholder="可按 Enter 換行" class="w-full text-sm text-espresso bg-ivory rounded-xl p-2.5 border border-amberSoft focus:outline-none">${escapeHtml(data.slide6Caption)}</textarea>`
                  : `<p style="${getBodyTextStyle(13.5, 16)}" class="text-espresso leading-relaxed font-medium whitespace-pre-line">${escapeHtml(data.slide6Caption)}</p>`
                }
              </div>
            </div>
          `;
        }
        // 第 6 頁：正式補告白
        case 5: {
          const cPhotos = Array.isArray(data.confessionPhotos) && data.confessionPhotos.length
            ? data.confessionPhotos
            : [defaultState.confessionPhotos[0]];
          const safeIdx = Math.max(0, Math.min(appState.confessionPhotoIdx, cPhotos.length - 1));
          const activeConfessionUrl = cPhotos[safeIdx];
          const stConf = getImgStyle(data.confessionPhotoFit, data.confessionPhotoScale);

          return `
            <div class="flex flex-col justify-between h-full animate-card space-y-2.5" onclick="event.stopPropagation()">
              <div class="flex items-center justify-between gap-1.5">
                <span class="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cream text-sunset shadow-sm whitespace-nowrap">
                  CHAPTER 05 · 正式補告白
                </span>
                ${edit ? `
                  <div class="flex items-center gap-1 shrink-0">
                    <label class="px-2 py-1 rounded-full bg-sunset text-cream text-[11px] font-extrabold shadow cursor-pointer hover:brightness-105 whitespace-nowrap">
                      重傳這張
                      <input type="file" accept="image/*" class="hidden" onchange="handleReplaceCurrentConfessionPhoto(event)" />
                    </label>
                    <label class="px-2 py-1 rounded-full bg-cream/90 hover:bg-cream text-espresso text-[11px] font-extrabold border border-white/80 cursor-pointer transition whitespace-nowrap">
                      ＋ 新增附圖
                      <input type="file" accept="image/*" multiple class="hidden" onchange="handleConfessionPhotosUpload(event)" />
                    </label>
                  </div>
                ` : ''}
              </div>

              <!-- 告白附圖拍立得框 -->
              <div class="rounded-3xl bg-cream p-2 sm:p-2.5 border-2 border-white shadow-lg space-y-1.5">
                <div class="relative rounded-2xl overflow-hidden bg-ivory aspect-[16/10] flex items-center justify-center">
                  <img
                    src="${escapeAttr(activeConfessionUrl)}"
                    alt="告白合照"
                    class="w-full h-full ${stConf.fitClass} transition-transform duration-150"
                    style="${stConf.transformCss}"
                    onerror="this.src='${escapeAttr(defaultState.confessionPhotos[0])}'"
                  />
                  ${cPhotos.length > 1 ? `
                    <button
                      type="button"
                      onclick="stepConfessionPhoto(-1)"
                      aria-label="上一張告白照片"
                      class="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-espresso/70 text-cream text-xs font-bold flex items-center justify-center cursor-pointer z-10"
                    >‹</button>
                    <button
                      type="button"
                      onclick="stepConfessionPhoto(1)"
                      aria-label="下一張告白照片"
                      class="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-espresso/70 text-cream text-xs font-bold flex items-center justify-center cursor-pointer z-10"
                    >›</button>
                    <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-espresso/75 text-cream text-[10px] font-bold z-10">
                      ${safeIdx + 1} / ${cPhotos.length}
                    </span>
                  ` : ''}
                </div>

                ${edit ? renderImageSizeBar({
                  fit: data.confessionPhotoFit,
                  scale: data.confessionPhotoScale,
                  toggleAction: "toggleRootFit('confessionPhotoFit')",
                  stepAction: "stepRootScale('confessionPhotoScale', ",
                  sliderAction: "setRootScale('confessionPhotoScale', this.value)",
                  compact: true
                }).replace("stepRootScale('confessionPhotoScale', ", "stepRootScale('confessionPhotoScale', ").replace(")", ")") : ''}

                <div class="flex items-center justify-between gap-2 px-1">
                  ${edit ? `
                    <input
                      type="text"
                      value="${escapeAttr(data.confessionPhotoCaption || '')}"
                      oninput="data.confessionPhotoCaption=this.value;saveData(false)"
                      placeholder="告白合照小註解..."
                      class="flex-1 min-w-0 text-xs font-bold text-cocoa bg-ivory rounded-lg px-2 py-1 border border-amberSoft focus:outline-none"
                    />
                    ${cPhotos.length > 1 ? `
                      <div class="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onclick="moveCurrentConfessionPhoto(-1)"
                          ${safeIdx === 0 ? 'disabled' : ''}
                          title="往前移一張"
                          class="px-1.5 py-0.5 rounded bg-ivory hover:bg-amberSoft disabled:opacity-35 text-[11px] font-extrabold text-espresso border border-amberSoft cursor-pointer"
                        >←</button>
                        <button
                          type="button"
                          onclick="moveCurrentConfessionPhoto(1)"
                          ${safeIdx === cPhotos.length - 1 ? 'disabled' : ''}
                          title="往後移一張"
                          class="px-1.5 py-0.5 rounded bg-ivory hover:bg-amberSoft disabled:opacity-35 text-[11px] font-extrabold text-espresso border border-amberSoft cursor-pointer"
                        >→</button>
                        <button
                          type="button"
                          onclick="removeCurrentConfessionPhoto()"
                          class="text-[11px] font-bold text-sunset hover:underline cursor-pointer ml-0.5"
                        >
                          移除
                        </button>
                      </div>
                    ` : ''}
                  ` : `
                    <p class="text-xs font-bold text-cocoa truncate">${escapeHtml(data.confessionPhotoCaption || '')}</p>
                  `}
                </div>
              </div>

              <div class="rounded-3xl bg-cream/95 backdrop-blur-md border-2 border-white p-3.5 sm:p-4 shadow-xl space-y-2">
                ${edit
                  ? `<textarea rows="2" oninput="data.confessionHeading=this.value;saveData(false)" placeholder="告白標題（可按 Enter 換行）" class="w-full text-base sm:text-lg font-black text-espresso bg-ivory rounded-xl px-3 py-1.5 border border-amberSoft focus:outline-none">${escapeHtml(data.confessionHeading)}</textarea>`
                  : `<h2 style="${getTitleTextStyle(18, 23)}" class="font-black text-espresso leading-snug whitespace-pre-line">${escapeHtml(data.confessionHeading)}</h2>`
                }

                ${edit
                  ? `<textarea rows="5" oninput="data.confessionBody=this.value;saveData(false)" placeholder="可按 Enter 自由分段換行" class="w-full text-xs sm:text-sm text-espresso bg-ivory rounded-xl p-2.5 border border-amberSoft focus:outline-none">${escapeHtml(data.confessionBody)}</textarea>`
                  : `<p style="${getBodyTextStyle(13.5, 15.5)}" class="text-espresso leading-relaxed font-medium whitespace-pre-line">${escapeHtml(data.confessionBody)}</p>`
                }

                <div class="text-[11px] font-extrabold text-sunset">
                  ${edit
                    ? `<input type="text" value="${escapeAttr(data.confessionSign)}" oninput="data.confessionSign=this.value;saveData(false)" class="w-full bg-ivory rounded-lg px-2 py-1 border border-amberSoft text-sunset" />`
                    : `<span>${escapeHtml(data.confessionSign)}</span>`
                  }
                </div>
              </div>

              <button
                type="button"
                onclick="acceptConfession()"
                class="w-full py-3 sm:py-3.5 px-5 rounded-2xl bg-espresso text-cream font-black text-sm sm:text-base shadow-2xl hover:bg-[#3a261c] active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>接受告白 / 永遠在一起</span>
                <span>🧡</span>
              </button>
            </div>
          `;
        }

        // 第 7 頁：接受告白後的正式紀念頁
        case 6:
        default: {
          const st8 = getImgStyle(data.slide8Fit, data.slide8Scale);
          return `
            <div class="flex flex-col justify-between h-full animate-card space-y-2.5 sm:space-y-3" onclick="event.stopPropagation()">
              <div class="flex items-center justify-between gap-1.5">
                ${edit
                  ? `<input type="text" value="${escapeAttr(data.slide8Tag)}" oninput="data.slide8Tag=this.value;saveData(false)" class="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cream text-sunset shadow-sm border border-amberSoft focus:outline-none" />`
                  : `<span class="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cream text-sunset shadow-sm whitespace-nowrap">${escapeHtml(data.slide8Tag)}</span>`
                }
                <span class="px-2.5 py-1 rounded-full bg-cream/90 text-espresso text-[11px] font-extrabold border border-white/80 whitespace-nowrap">
                  相伴 ${calcDaysSinceMeet()} 天 🧡
                </span>
              </div>

              <!-- 最後一張紀念照片框 -->
              <div class="rounded-3xl bg-cream p-2 sm:p-2.5 border-2 border-white shadow-lg space-y-1.5">
                <div class="relative rounded-2xl overflow-hidden bg-ivory aspect-[4/3] flex items-center justify-center">
                  <img
                    src="${escapeAttr(data.slide8Photo)}"
                    alt="正式在一起紀念合照"
                    class="w-full h-full ${st8.fitClass} transition-transform duration-150"
                    style="${st8.transformCss}"
                    onerror="this.src='${escapeAttr(defaultState.slide8Photo)}'"
                  />
                  ${edit ? `
                    <label class="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-sunset text-cream text-[11px] font-bold shadow cursor-pointer hover:brightness-105 z-10">
                      更換最後合照
                      <input type="file" accept="image/*" class="hidden" onchange="handleSinglePhotoUpload(event, 'slide8Photo')" />
                    </label>
                  ` : ''}
                </div>

                ${edit ? renderImageSizeBar({
                  fit: data.slide8Fit,
                  scale: data.slide8Scale,
                  toggleAction: "toggleRootFit('slide8Fit')",
                  stepAction: "stepRootScale('slide8Scale', ",
                  sliderAction: "setRootScale('slide8Scale', this.value)",
                  compact: true
                }).replace("stepRootScale('slide8Scale', ", "stepRootScale('slide8Scale', ").replace(")", ")") : ''}
              </div>

              <!-- 最後一段話卡片 -->
              <div class="rounded-3xl bg-cream/95 backdrop-blur-md border-2 border-white p-3.5 sm:p-4 shadow-xl space-y-2">
                ${edit
                  ? `<textarea rows="2" oninput="data.slide8Title=this.value;saveData(false)" placeholder="最終紀念頁標題（可按 Enter 換行）" class="w-full text-base sm:text-lg font-black text-espresso bg-ivory rounded-xl px-3 py-1.5 border border-amberSoft focus:outline-none">${escapeHtml(data.slide8Title)}</textarea>`
                  : `<h2 style="${getTitleTextStyle(19, 24)}" class="font-black text-espresso leading-snug whitespace-pre-line">${escapeHtml(data.slide8Title)}</h2>`
                }

                ${edit
                  ? `<textarea rows="4" oninput="data.slide8Body=this.value;saveData(false)" placeholder="寫下接受告白後的最後一段話（可按 Enter 自由換行）" class="w-full text-xs sm:text-sm text-espresso bg-ivory rounded-xl p-2.5 border border-amberSoft focus:outline-none">${escapeHtml(data.slide8Body)}</textarea>`
                  : `<p style="${getBodyTextStyle(13.5, 15.5)}" class="text-espresso leading-relaxed font-medium whitespace-pre-line">${escapeHtml(data.slide8Body)}</p>`
                }

                <div class="text-[11px] font-extrabold text-sunset">
                  ${edit
                    ? `<input type="text" value="${escapeAttr(data.slide8Sign)}" oninput="data.slide8Sign=this.value;saveData(false)" class="w-full bg-ivory rounded-lg px-2 py-1 border border-amberSoft text-sunset" />`
                    : `<span>${escapeHtml(data.slide8Sign)}</span>`
                  }
                </div>
              </div>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  onclick="acceptConfession()"
                  class="flex-1 py-3 px-4 rounded-2xl bg-espresso text-cream font-black text-xs sm:text-sm shadow-lg hover:bg-[#3a261c] active:scale-[0.99] transition cursor-pointer"
                >
                  ✨ 再放一次愛心煙火
                </button>
                <button
                  type="button"
                  onclick="goToSlide(0)"
                  class="py-3 px-4 rounded-2xl bg-cream/95 hover:bg-cream text-espresso font-extrabold text-xs sm:text-sm border border-white shadow cursor-pointer whitespace-nowrap"
                >
                  ↺ 重頭回顧
                </button>
              </div>
            </div>
          `;
        }
      }
    }

    // ==================== 整體畫面渲染 ====================
    function render() {
      const root = document.getElementById('app');
      if (!root) return;

      try {
        const isConfessionSlide = appState.currentSlide >= 5;
        const surfaceClass = isConfessionSlide ? 'wrapped-bg-warm' : 'wrapped-bg';

        root.innerHTML = `
          <header class="w-full max-w-4xl mx-auto px-3 sm:px-6 pt-2.5 pb-1.5 flex items-center justify-between gap-1.5">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-2.5 h-2.5 rounded-full bg-sunset shrink-0"></span>
              <span class="font-black text-xs sm:text-base tracking-tight text-espresso truncate">
                2024–2026 WRAPPED <span class="text-sunset">| To ${escapeHtml(data.recipient)}</span>
              </span>
            </div>

            <div class="flex items-center gap-1 sm:gap-2 shrink-0">
              <button
                type="button"
                id="topMuteBtn"
                onclick="toggleMuteAudio()"
                aria-label="靜音或開啟聲音"
                title="背景聲音開關"
                class="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-cream/90 hover:bg-ivory text-espresso flex items-center justify-center text-xs sm:text-sm border border-amberSoft shadow-sm cursor-pointer transition"
              >
                ${appState.audio.isMuted ? '🔇' : '🔊'}
              </button>

              <button
                type="button"
                onclick="toggleEditMode()"
                class="px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold border transition cursor-pointer whitespace-nowrap ${
                  appState.isEditMode
                    ? 'bg-sunset text-cream border-sunset shadow'
                    : 'bg-cream/90 hover:bg-ivory text-espresso border-amberSoft'
                }"
              >
                ${appState.isEditMode ? '✓ 完成' : '✎ 編輯'}
              </button>

              ${appState.isEditMode ? `
                <button
                  type="button"
                  onclick="saveData(true)"
                  class="px-2.5 py-1.5 rounded-full bg-espresso text-cream text-[11px] sm:text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  儲存
                </button>
                <button
                  type="button"
                  onclick="resetAllData()"
                  class="px-2 py-1.5 rounded-full bg-cream text-cocoa text-[11px] sm:text-xs font-semibold border border-amberSoft cursor-pointer whitespace-nowrap"
                >
                  重設
                </button>
              ` : ''}
            </div>
          </header>

          ${appState.isEditMode ? `
            <section class="w-full max-w-[440px] mx-auto px-3 sm:px-0 mb-2">
              <div class="rounded-2xl bg-cream/95 border border-amberSoft p-3.5 shadow-md space-y-3 text-xs">
                <div class="bg-ivory rounded-xl p-2.5 border border-marigold/60 space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="min-w-0">
                      <div class="font-black text-espresso">準備上傳 GitHub Pages？</div>
                      <div class="text-[11px] text-cocoa">會把目前所有照片、縮放比例與文字打包成單一網頁</div>
                    </div>
                    <button
                      type="button"
                      onclick="exportStandaloneHtml()"
                      class="shrink-0 px-3 py-2 rounded-xl bg-gradient-to-r from-sunset to-marigold text-cream font-extrabold shadow hover:brightness-105 cursor-pointer"
                    >
                      📦 匯出成品 index.html
                    </button>
                  </div>

                  <div class="pt-2 border-t border-amberSoft/80 flex flex-wrap items-center justify-between gap-1.5">
                    <span class="text-[11px] font-bold text-cocoa">未來網站改版搬家備份：</span>
                    <div class="flex items-center gap-1.5">
                      <button
                        type="button"
                        onclick="exportDataBackupJson()"
                        class="px-2.5 py-1 rounded-lg bg-cream hover:bg-amberSoft text-espresso font-extrabold border border-amberSoft cursor-pointer transition"
                      >
                        📤 匯出資料包 (.json)
                      </button>
                      <label class="px-2.5 py-1 rounded-lg bg-cream hover:bg-amberSoft text-sunset font-extrabold border border-amberSoft cursor-pointer transition">
                        📥 匯入資料包
                        <input type="file" accept=".json,application/json" class="hidden" onchange="handleImportDataBackupJson(event)" />
                      </label>
                    </div>
                  </div>
                </div>

                <div class="flex items-center justify-between gap-2">
                  <span class="font-extrabold text-espresso">背景氛圍設定（平時完全隱藏）</span>
                  <label class="px-3 py-1.5 rounded-full bg-ivory hover:bg-amberSoft text-espresso font-bold border border-amberSoft cursor-pointer transition">
                    更換背景音樂檔案
                    <input type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg" class="hidden" onchange="handleAudioFileUpload(event)" />
                  </label>
                </div>

                <div class="border-t border-amberSoft/70 pt-2.5 space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-extrabold text-espresso">標題字體大小（支援 Enter 換行）：</span>
                    <span class="font-black text-sunset">${clampFontScale(data.titleFontScale)}%</span>
                  </div>
                  <div class="grid grid-cols-4 gap-1.5">
                    ${[
                      { label: '精巧 85%', val: 85 },
                      { label: '適中 100%', val: 100 },
                      { label: '放大 115%', val: 115 },
                      { label: '特大 130%', val: 130 }
                    ].map((preset) => `
                      <button
                        type="button"
                        onclick="setTitleFontScale(${preset.val})"
                        class="py-1.5 px-1 rounded-lg font-extrabold text-[11px] border cursor-pointer transition ${
                          clampFontScale(data.titleFontScale) === preset.val
                            ? 'bg-sunset text-cream border-sunset'
                            : 'bg-ivory hover:bg-amberSoft text-espresso border-amberSoft'
                        }"
                      >
                        ${preset.label}
                      </button>
                    `).join('')}
                  </div>
                  <input
                    type="range"
                    min="75"
                    max="140"
                    step="5"
                    value="${clampFontScale(data.titleFontScale)}"
                    oninput="setTitleFontScale(this.value)"
                    class="w-full h-1.5 accent-[#FF6B2B] cursor-pointer"
                  />
                </div>

                <div class="border-t border-amberSoft/70 pt-2.5 space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-extrabold text-espresso">內文字體大小（支援 Enter 換行）：</span>
                    <span class="font-black text-sunset">${clampFontScale(data.bodyFontScale)}%</span>
                  </div>
                  <div class="grid grid-cols-4 gap-1.5">
                    ${[
                      { label: '精巧 90%', val: 90 },
                      { label: '適中 100%', val: 100 },
                      { label: '放大 115%', val: 115 },
                      { label: '特大 130%', val: 130 }
                    ].map((preset) => `
                      <button
                        type="button"
                        onclick="setBodyFontScale(${preset.val})"
                        class="py-1.5 px-1 rounded-lg font-extrabold text-[11px] border cursor-pointer transition ${
                          clampFontScale(data.bodyFontScale) === preset.val
                            ? 'bg-sunset text-cream border-sunset'
                            : 'bg-ivory hover:bg-amberSoft text-espresso border-amberSoft'
                        }"
                      >
                        ${preset.label}
                      </button>
                    `).join('')}
                  </div>
                  <input
                    type="range"
                    min="80"
                    max="140"
                    step="5"
                    value="${clampFontScale(data.bodyFontScale)}"
                    oninput="setBodyFontScale(this.value)"
                    class="w-full h-1.5 accent-[#FF6B2B] cursor-pointer"
                  />
                </div>

                <div class="border-t border-amberSoft/70 pt-2.5">
                  <div class="font-bold text-cocoa mb-1.5">各頁自動切換時間點（秒，預設對齊歌曲主歌與副歌高潮）：</div>
                  <div class="grid grid-cols-3 gap-1.5">
                    ${[1, 2, 3, 4, 5].map((sIdx) => `
                      <label class="flex items-center justify-between gap-1 bg-ivory rounded-lg px-2 py-1 border border-amberSoft/80">
                        <span class="font-bold text-espresso">第${sIdx + 1}頁</span>
                        <input
                          type="number"
                          min="0"
                          max="280"
                          value="${Number(data.cuePointsSec[sIdx]) || 0}"
                          onchange="updateCuePoint(${sIdx}, this.value)"
                          class="w-12 text-right font-extrabold text-sunset bg-transparent focus:outline-none"
                        />
                      </label>
                    `).join('')}
                  </div>
                  <p class="text-[11px] text-cocoa mt-1.5">
                    預設段落：第2頁 ${formatSecLabel(data.cuePointsSec[1])}、第3頁 ${formatSecLabel(data.cuePointsSec[2])}（默契大考驗）、第4頁 ${formatSecLabel(data.cuePointsSec[3])}（相片牆）、第5頁 ${formatSecLabel(data.cuePointsSec[4])}（約定）、第6頁 ${formatSecLabel(data.cuePointsSec[5])}（正式告白並停留）
                  </p>
                </div>
              </div>
            </section>
          ` : ''}

          <main class="flex-1 flex flex-col items-center justify-center px-2.5 sm:px-6 pb-4 pt-1">
            <div
              id="storyFrame"
              class="w-full max-w-[440px] min-h-[540px] sm:min-h-[630px] rounded-[28px] sm:rounded-[34px] ${surfaceClass} border-[3px] sm:border-4 border-white shadow-2xl shadow-sunset/15 p-3.5 sm:p-5 flex flex-col justify-between relative select-none"
            >
              <div class="blob blob-1"></div>
              <div class="blob blob-2"></div>
              <div class="blob blob-3"></div>

              <div class="relative z-20 space-y-2 mb-3">
                <div class="grid grid-cols-7 gap-1">
                  ${Array.from({ length: appState.totalSlides }).map((_, i) => {
                    const widthPct = getSlideProgressPct(i, getTimelineSeconds());
                    const isLockedFinalSlide = i === 6 && !appState.confessionAccepted && !appState.isEditMode;
                    return `
                      <button
                        type="button"
                        onclick="event.stopPropagation();${isLockedFinalSlide ? '' : `goToSlide(${i})`}"
                        aria-label="跳至第 ${i + 1} 頁"
                        class="h-1.5 rounded-full bg-espresso/15 overflow-hidden ${isLockedFinalSlide ? 'cursor-default' : 'cursor-pointer'} p-0 border-0"
                      >
                        <div id="storyBarFill_${i}" class="h-full bg-sunset transition-[width] duration-75" style="width:${widthPct}%"></div>
                      </button>
                    `;
                  }).join('')}
                </div>

                <div class="flex items-center justify-between text-[11px] font-bold text-espresso/80 px-0.5">
                  <span>第 ${appState.currentSlide + 1} / ${appState.totalSlides} 頁</span>
                  <div class="flex items-center gap-2">
                    ${appState.currentSlide > 0 ? `<button type="button" onclick="prevSlide()" class="px-2 py-0.5 rounded-full bg-cream/80 hover:bg-cream text-espresso cursor-pointer">← 上一頁</button>` : ''}
                    ${(appState.currentSlide < 5 || (appState.currentSlide === 5 && (appState.confessionAccepted || appState.isEditMode))) ? `<button type="button" onclick="nextSlide()" class="px-2 py-0.5 rounded-full bg-cream/80 hover:bg-cream text-espresso cursor-pointer">下一頁 →</button>` : ''}
                  </div>
                </div>
              </div>

              <div
                class="relative z-10 flex-1 flex flex-col"
                onclick="handleSlideTap(event)"
              >
                ${renderSlideContent(appState.currentSlide)}
              </div>
            </div>
          </main>
        `;

        bindSwipeGestures();
      } catch (err) {
        console.error('畫面渲染發生錯誤：', err);
        root.innerHTML = `
          <div class="flex-1 flex items-center justify-center p-6">
            <div class="max-w-sm w-full rounded-3xl bg-cream border border-amberSoft p-5 text-center space-y-3 shadow-lg">
              <div class="text-base font-black text-espresso">畫面發生暫時性錯誤</div>
              <p class="text-xs text-cocoa">${escapeHtml(err.message || '未知錯誤')}</p>
              <button type="button" onclick="resetAllData()" class="px-4 py-2 rounded-xl bg-sunset text-cream text-xs font-bold cursor-pointer">
                重設資料並重新載入
              </button>
            </div>
          </div>
        `;
      }
    }

    function handleSlideTap(event) {
      if (appState.isEditMode) return;
      const interactive = event.target.closest('button, a, input, textarea, select, label');
      if (interactive) return;

      const rect = event.currentTarget.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      if (clickX < rect.width * 0.24) {
        prevSlide();
      } else if (clickX > rect.width * 0.76) {
        nextSlide();
      }
    }

    function bindSwipeGestures() {
      const frame = document.getElementById('storyFrame');
      if (!frame) return;
      let startX = 0;
      let startY = 0;

      frame.addEventListener('touchstart', (e) => {
        if (!e.touches?.[0]) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });

      frame.addEventListener('touchend', (e) => {
        if (!e.changedTouches?.[0]) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          if (dx < 0) nextSlide();
          else prevSlide();
        }
      }, { passive: true });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', render);
    } else {
      render();
    }
