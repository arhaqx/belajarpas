(() => {
  'use strict';

  // ==================== QUIZ DATA (8 QUESTIONS FOR SMA & MAHASISWA) ====================
  const QUESTIONS = [
    {
      id: 1,
      text: 'Saat guru atau dosen menjelaskan materi baru yang cukup rumit, cara mana yang paling bikin kamu cepat paham?',
      options: [
        { label: 'Melihat diagram, mind map, warna stabilo, atau slide yang rapi', type: 'visual' },
        { label: 'Mendengarkan penjelasan langsung sambil menyimak penekanan suaranya', type: 'auditori' },
        { label: 'Langsung mencoba latihan soal atau mempraktikkan contohnya sendiri', type: 'kinestetik' }
      ]
    },
    {
      id: 2,
      text: 'Besok ada ulangan atau kuis mendadak. Kebiasaan belajarmu biasanya seperti apa?',
      options: [
        { label: 'Membaca materi dengan suara pelan atau menjelaskan ulang seolah sedang presentasi', type: 'auditori' },
        { label: 'Mengerjakan bank soal, menulis ulang rumus, atau belajar sambil bergerak ringan', type: 'kinestetik' },
        { label: 'Membaca ulang catatan yang sudah diberi warna, tabel, atau skema alur', type: 'visual' }
      ]
    },
    {
      id: 3,
      text: 'Kalau lupa sebuah istilah atau rumus saat mengerjakan ujian, hal apa yang paling dulu terlintas di kepalamu?',
      options: [
        { label: 'Ingat langkah saat dulu pernah menulis atau mempraktikkannya sendiri', type: 'kinestetik' },
        { label: 'Ingat posisi tulisan, gambar, atau warna halaman di buku catatanmu', type: 'visual' },
        { label: 'Ingat nada bicara guru/dosen atau kalimat yang sempat kamu ucapkan saat menghafal', type: 'auditori' }
      ]
    },
    {
      id: 4,
      text: 'Saat harus mempelajari tutorial baru (misalnya software atau cara mengerjakan tugas), kamu paling nyaman kalau...',
      options: [
        { label: 'Melihat panduan bergambar, infografis, atau video yang menampilkan langkah visual jelas', type: 'visual' },
        { label: 'Mendengarkan penjelasan narator, podcast belajar, atau diskusi bareng teman', type: 'auditori' },
        { label: 'Langsung buka aplikasinya dan coba klik sendiri sambil mengikuti langkahnya', type: 'kinestetik' }
      ]
    },
    {
      id: 5,
      text: 'Waktu belajar kelompok bareng teman SMA atau kuliah, peran mana yang paling sering kamu ambil?',
      options: [
        { label: 'Aktif berdiskusi, tanya-jawab, atau menjelaskan materi secara lisan ke teman', type: 'auditori' },
        { label: 'Merapikan catatan, bikin slide presentasi, atau menggambar alur materi di papan tulis', type: 'visual' },
        { label: 'Mengerjakan demo, simulasi, atau menyusun langsung bagian praktiknya', type: 'kinestetik' }
      ]
    },
    {
      id: 6,
      text: 'Hal apa yang paling gampang memecah fokusmu ketika sedang belajar di kamar?',
      options: [
        { label: 'Harus duduk diam terlalu lama di satu posisi tanpa jeda atau aktivitas tangan', type: 'kinestetik' },
        { label: 'Meja belajar berantakan atau tampilan materi yang terlalu padat teks tanpa jarak', type: 'visual' },
        { label: 'Suara berisik di sekitar, obrolan orang lain, atau notifikasi yang terus berbunyi', type: 'auditori' }
      ]
    },
    {
      id: 7,
      text: 'Kalau diminta menghafal urutan materi sejarah, biologi, atau teori kuliah, trik mana yang paling ampuh buatmu?',
      options: [
        { label: 'Mengubahnya jadi timeline, bagan warna, atau peta konsep di satu lembar kertas', type: 'visual' },
        { label: 'Menulis ulang poin intinya dengan tangan atau langsung mengerjakan simulasi kasus', type: 'kinestetik' },
        { label: 'Membuat singkatan/jembatan keledai yang diucapkan berulang atau didengarkan lewat rekaman suara', type: 'auditori' }
      ]
    },
    {
      id: 8,
      text: 'Saat sedang menjelaskan topik yang kamu kuasai ke temanmu, gaya menjelaskanmu biasanya...',
      options: [
        { label: 'Bercerita runtut dengan analogi lisan dan intonasi biar teman gampang menangkap maksudnya', type: 'auditori' },
        { label: 'Mengajak teman langsung mencoba contohnya bareng sambil menggunakan gerakan tangan', type: 'kinestetik' },
        { label: 'Langsung ambil kertas atau HP untuk menggambar sketsa dan menunjuk contohnya', type: 'visual' }
      ]
    }
  ];

  // ==================== STYLE PROFILES & PRACTICAL TIPS ====================
  const STYLE_PROFILES = {
    visual: {
      name: 'Visual',
      tagClass: 'tag-visual',
      fillClass: 'fill-visual',
      headline: 'Gaya Belajar Visual',
      summary: 'Kamu paling cepat menangkap dan mengingat informasi saat disajikan dalam bentuk gambar, pola, warna, diagram, dan struktur tata letak yang rapi.',
      tips: [
        'Ubah bab yang panjang jadi mind map atau ringkasan 1 halaman memakai 2–3 warna stabilo (misal: biru untuk konsep, kuning untuk istilah penting).',
        'Saat mencatat rumus atau alur teori, tambahkan ikon sederhana, panah hubungan sebab-akibat, atau tabel perbandingan.',
        'Manfaatkan video pembelajaran yang punya animasi/grafik jelas, lalu screenshot bagian penting jadi kumpulan flashcard visual.',
        'Rapikan meja belajar dan kurangi distraksi visual di sekitar layar supaya mata bisa langsung fokus ke materi.'
      ]
    },
    auditori: {
      name: 'Auditori',
      tagClass: 'tag-auditori',
      fillClass: 'fill-auditori',
      headline: 'Gaya Belajar Auditori',
      summary: 'Kamu menyerap materi paling efektif lewat pendengaran, penjelasan lisan, ritme suara, dan proses berdiskusi atau menjelaskan ulang dengan kata-katamu sendiri.',
      tips: [
        'Coba teknik "ajarin diri sendiri": setelah baca 1 sub-bab, tutup buku lalu jelaskan ulang poin intinya dengan suara pelan.',
        'Rekam ringkasan materi penting di voice note HP lalu dengarkan ulang saat sedang di perjalanan atau sebelum tidur.',
        'Belajar bareng teman dengan format sesi tanya-jawab lisan sangat efektif buat menguji sejauh mana pemahamanmu.',
        'Pilih tempat belajar yang relatif tenang atau gunakan instrumental/white noise lembut kalau lingkungan sekitar terlalu ramai.'
      ]
    },
    kinestetik: {
      name: 'Kinestetik',
      tagClass: 'tag-kinestetik',
      fillClass: 'fill-kinestetik',
      headline: 'Gaya Belajar Kinestetik',
      summary: 'Kamu paling cepat paham saat langsung terlibat aktif—mengerjakan latihan soal, mempraktikkan contoh nyata, menulis ulang, atau belajar dengan jeda gerak singkat.',
      tips: [
        'Jangan habiskan terlalu lama cuma membaca teori; segera langsung kerjakan 3–5 contoh soal atau praktikkan di kasus nyata.',
        'Gunakan metode Pomodoro (25 menit fokus, 5 menit berdiri/stretching singkat) agar tubuh tidak jenuh duduk terlalu lama.',
        'Tulis ulang poin penting dengan tangan atau buat kartu tanya-jawab fisik (flashcard) yang bisa kamu pegang dan acak sendiri.',
        'Kaitkan materi pelajaran dengan eksperimen kecil, studi kasus sehari-hari, atau proyek mini supaya lebih menempel di ingatan.'
      ]
    }
  };

  // ==================== TRACKING SIMULATION (UTM + META PIXEL DEMO) ====================
  const trackingState = {
    utm: {},
    events: []
  };

  function captureUTMParams() {
    const params = new URLSearchParams(window.location.search);
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    const found = {};
    keys.forEach((key) => {
      const val = params.get(key);
      if (val) found[key] = val;
    });

    if (Object.keys(found).length > 0) {
      trackingState.utm = found;
      try {
        sessionStorage.setItem('belajarpas_utm', JSON.stringify(found));
      } catch (_) {}
    } else {
      try {
        const cached = sessionStorage.getItem('belajarpas_utm');
        if (cached) trackingState.utm = JSON.parse(cached);
      } catch (_) {}
    }
    renderTrackingDrawer();
  }

  function trackSimulatedPixel(eventName, detail) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const entry = {
      eventName,
      detail,
      time: timeStr,
      utm: { ...trackingState.utm }
    };
    trackingState.events.unshift(entry);
    console.info(`[BelajarPas Simulated Meta Pixel] fbq('track', '${eventName}')`, entry);
    renderTrackingDrawer();
  }

  function renderTrackingDrawer() {
    const utmDisplay = document.getElementById('utmDisplay');
    const pixelLogList = document.getElementById('pixelLogList');
    if (!utmDisplay || !pixelLogList) return;

    if (Object.keys(trackingState.utm).length === 0) {
      utmDisplay.textContent = 'Belum ada parameter UTM di URL.\nContoh tes: tambahkan ?utm_source=instagram&utm_medium=paid_social&utm_campaign=kuis_belajarpas di akhir URL.';
    } else {
      utmDisplay.textContent = Object.entries(trackingState.utm)
        .map(([k, v]) => `${k} = ${v}`)
        .join('\n');
    }

    pixelLogList.innerHTML = '';
    trackingState.events.forEach((ev) => {
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = `${ev.eventName} (${ev.time})`;
      const span = document.createElement('span');
      span.textContent = ev.detail;
      li.appendChild(strong);
      li.appendChild(span);
      pixelLogList.appendChild(li);
    });
  }

  // ==================== APP STATE ====================
  const state = {
    currentIndex: 0,
    answers: new Array(QUESTIONS.length).fill(null),
    userName: '',
    userEmail: '',
    lastResultText: ''
  };

  // ==================== DOM ELEMENTS ====================
  const landingView = document.getElementById('landingView');
  const quizView = document.getElementById('quizView');
  const questionStage = document.getElementById('questionStage');
  const leadStage = document.getElementById('leadStage');
  const resultStage = document.getElementById('resultStage');

  const questionCounter = document.getElementById('questionCounter');
  const progressPercent = document.getElementById('progressPercent');
  const progressBar = document.getElementById('progressBar');
  const questionText = document.getElementById('questionText');
  const optionsList = document.getElementById('optionsList');
  const prevQuestionBtn = document.getElementById('prevQuestionBtn');
  const nextQuestionBtn = document.getElementById('nextQuestionBtn');

  const leadForm = document.getElementById('leadForm');
  const userNameInput = document.getElementById('userName');
  const userEmailInput = document.getElementById('userEmail');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const backToLastQBtn = document.getElementById('backToLastQBtn');

  const resultGreeting = document.getElementById('resultGreeting');
  const resultBadgeWrap = document.getElementById('resultBadgeWrap');
  const resultHeadline = document.getElementById('resultHeadline');
  const resultSummary = document.getElementById('resultSummary');
  const scoreBars = document.getElementById('scoreBars');
  const tipsList = document.getElementById('tipsList');
  const copyResultBtn = document.getElementById('copyResultBtn');
  const retakeQuizBtn = document.getElementById('retakeQuizBtn');
  const copyFeedback = document.getElementById('copyFeedback');

  const backToLandingBtn = document.getElementById('backToLandingBtn');
  const brandHome = document.getElementById('brandHome');
  const trackingDrawer = document.getElementById('trackingDrawer');
  const openTrackingDrawerBtn = document.getElementById('openTrackingDrawerBtn');
  const closeTrackingDrawerBtn = document.getElementById('closeTrackingDrawerBtn');

  // ==================== NAVIGATION & STAGE HELPERS ====================
  function showLanding() {
    quizView.classList.add('hidden');
    landingView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startQuiz() {
    landingView.classList.add('hidden');
    quizView.classList.remove('hidden');
    showStage('question');
    renderQuestion();
    trackSimulatedPixel('ViewContent', 'Pengunjung mengklik CTA dan masuk ke halaman kuis BelajarPas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showStage(stageName) {
    questionStage.classList.toggle('hidden', stageName !== 'question');
    leadStage.classList.toggle('hidden', stageName !== 'lead');
    resultStage.classList.toggle('hidden', stageName !== 'result');
  }

  function renderQuestion() {
    const q = QUESTIONS[state.currentIndex];
    const total = QUESTIONS.length;
    const step = state.currentIndex + 1;
    const pct = Math.round((step / total) * 100);

    questionCounter.textContent = `Pertanyaan ${step} dari ${total}`;
    progressPercent.textContent = `${pct}%`;
    progressBar.style.width = `${(step / total) * 100}%`;
    questionText.textContent = q.text;

    const letters = ['A', 'B', 'C'];
    optionsList.innerHTML = '';

    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.setAttribute('role', 'radio');
      const isSelected = state.answers[state.currentIndex] === opt.type;
      btn.setAttribute('aria-checked', String(isSelected));
      if (isSelected) btn.classList.add('selected');

      const letterSpan = document.createElement('span');
      letterSpan.className = 'option-letter';
      letterSpan.textContent = letters[idx];

      const labelSpan = document.createElement('span');
      labelSpan.textContent = opt.label;

      btn.appendChild(letterSpan);
      btn.appendChild(labelSpan);

      btn.addEventListener('click', () => {
        state.answers[state.currentIndex] = opt.type;
        renderQuestion();
      });

      optionsList.appendChild(btn);
    });

    prevQuestionBtn.style.visibility = state.currentIndex === 0 ? 'hidden' : 'visible';
    nextQuestionBtn.disabled = state.answers[state.currentIndex] === null;
    nextQuestionBtn.textContent = state.currentIndex === total - 1 ? 'Lanjut ke Data Diri' : 'Lanjut';
  }

  function calculateAndRenderResult() {
    const counts = { visual: 0, auditori: 0, kinestetik: 0 };
    state.answers.forEach((ans) => {
      if (ans && counts[ans] !== undefined) counts[ans] += 1;
    });

    const total = QUESTIONS.length;
    const percentages = {
      visual: Math.round((counts.visual / total) * 100),
      auditori: Math.round((counts.auditori / total) * 100),
      kinestetik: Math.round((counts.kinestetik / total) * 100)
    };

    // Sort descending to detect single dominant vs tie
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const topScore = sorted[0][1];
    const winners = sorted.filter(([, score]) => score === topScore).map(([key]) => key);

    const primaryKey = winners[0];
    const primaryProfile = STYLE_PROFILES[primaryKey];

    resultGreeting.textContent = `Halo, ${state.userName}! Ini hasil kuis gaya belajarmu:`;

    resultBadgeWrap.innerHTML = '';
    winners.forEach((key) => {
      const p = STYLE_PROFILES[key];
      const badge = document.createElement('span');
      badge.className = `style-tag ${p.tagClass}`;
      badge.style.margin = '0 4px';
      badge.textContent = p.name;
      resultBadgeWrap.appendChild(badge);
    });

    let tipsToShow = [];
    if (winners.length === 1) {
      resultHeadline.textContent = primaryProfile.headline;
      resultSummary.textContent = primaryProfile.summary;
      tipsToShow = primaryProfile.tips;
    } else {
      const comboNames = winners.map((k) => STYLE_PROFILES[k].name).join(' & ');
      resultHeadline.textContent = `Kombinasi ${comboNames}`;
      resultSummary.textContent = `Skormu seimbang di gaya belajar ${comboNames}. Artinya kamu fleksibel menyerap materi dengan memadukan dua pendekatan sekaligus!`;
      winners.forEach((k) => {
        tipsToShow.push(...STYLE_PROFILES[k].tips.slice(0, 2));
      });
    }

    // Render score bars
    scoreBars.innerHTML = '';
    ['visual', 'auditori', 'kinestetik'].forEach((key) => {
      const p = STYLE_PROFILES[key];
      const pct = percentages[key];
      const row = document.createElement('div');
      row.innerHTML = `
        <div class="score-row-meta">
          <strong>${p.name}</strong>
          <span>${counts[key]}/${total} (${pct}%)</span>
        </div>
        <div class="score-track">
          <div class="score-fill ${p.fillClass}" style="width: ${pct}%"></div>
        </div>
      `;
      scoreBars.appendChild(row);
    });

    // Render tips
    tipsList.innerHTML = '';
    tipsToShow.forEach((tip, idx) => {
      const li = document.createElement('li');
      const num = document.createElement('span');
      num.className = 'tip-bullet';
      num.textContent = String(idx + 1);
      const txt = document.createElement('span');
      txt.textContent = tip;
      li.appendChild(num);
      li.appendChild(txt);
      tipsList.appendChild(li);
    });

    state.lastResultText =
      `Hasil Kuis BelajarPas untuk ${state.userName}: ${resultHeadline.textContent}\n` +
      `Visual ${percentages.visual}% | Auditori ${percentages.auditori}% | Kinestetik ${percentages.kinestetik}%\n` +
      `Tips utama: ${tipsToShow[0]}`;

    copyFeedback.textContent = '';
    showStage('result');
    trackSimulatedPixel('CompleteRegistration', `Hasil kuis ditampilkan: ${resultHeadline.textContent}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetQuiz() {
    state.currentIndex = 0;
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.userName = '';
    state.userEmail = '';
    leadForm.reset();
    nameError.textContent = '';
    emailError.textContent = '';
    copyFeedback.textContent = '';
    showStage('question');
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== EVENT LISTENERS ====================
  document.querySelectorAll('[data-action="start-quiz"]').forEach((btn) => {
    btn.addEventListener('click', startQuiz);
  });

  backToLandingBtn.addEventListener('click', showLanding);
  brandHome.addEventListener('click', (e) => {
    if (!quizView.classList.contains('hidden')) {
      e.preventDefault();
      showLanding();
    }
  });

  prevQuestionBtn.addEventListener('click', () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  nextQuestionBtn.addEventListener('click', () => {
    if (state.answers[state.currentIndex] === null) return;
    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      showStage('lead');
      userNameInput.focus();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  backToLastQBtn.addEventListener('click', () => {
    showStage('question');
    renderQuestion();
  });

  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = userNameInput.value.trim();
    const email = userEmailInput.value.trim();
    let valid = true;

    nameError.textContent = '';
    emailError.textContent = '';

    if (name.length < 2) {
      nameError.textContent = 'Masukkan namamu minimal 2 karakter ya.';
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      emailError.textContent = 'Format email belum valid (contoh: nama@email.com).';
      valid = false;
    }

    if (!valid) return;

    state.userName = name;
    state.userEmail = email;

    trackSimulatedPixel('Lead', `Formulir nama & email (dummy) disubmit sebelum melihat hasil kuis`);
    calculateAndRenderResult();
  });

  copyResultBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(state.lastResultText);
      copyFeedback.textContent = 'Ringkasan hasil berhasil disalin ke clipboard!';
    } catch (_) {
      copyFeedback.textContent = 'Salin manual tidak didukung di browser ini, silakan screenshot halaman hasil.';
    }
  });

  retakeQuizBtn.addEventListener('click', resetQuiz);

  openTrackingDrawerBtn.addEventListener('click', () => {
    trackingDrawer.classList.toggle('hidden');
  });

  closeTrackingDrawerBtn.addEventListener('click', () => {
    trackingDrawer.classList.add('hidden');
  });

  // ==================== INIT ====================
  captureUTMParams();
  trackSimulatedPixel('PageView', 'Pengunjung membuka landing page BelajarPas');
})();
