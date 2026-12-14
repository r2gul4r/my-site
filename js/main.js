/* 메인 애플리케이션 제어 스크립트 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM 요소 취득
  const languageToggleBtn = document.getElementById('language-toggle');
  const languageFlag = document.getElementById('language-flag');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const sunIcon = themeToggleBtn.querySelector('.sun-icon');
  const moonIcon = themeToggleBtn.querySelector('.moon-icon');
  
  const menuToggleBtn = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const header = document.getElementById('header');
  
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailAddress = document.getElementById('email-address');
  const toast = document.getElementById('toast');
  
  const navLinks = document.querySelectorAll('.nav-link');
  const logoBtn = document.getElementById('logo-btn');
  const workflowReelSection = document.getElementById('system-reel');
  const workflowReelVideo = document.querySelector('.workflow-reel-video');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const LANGUAGE_STORAGE_KEY = 'language';
  const JAPANESE_TEXT = {
    '본문 바로가기': '本文へスキップ',
    'Home': 'ホーム',
    'About': '私について',
    'Focus': '得意分野',
    'Skills': 'スキル',
    'Projects': 'プロジェクト',
    'Contact': '連絡先',
    '데이터로 다음 선택을 돕는': 'データで次の判断を支える',
    '풀스택 개발자 이성호': 'フルスタック開発者 イ・ソンホ',
    '레이스 전략을 비교하는 대시보드와 이미지 라벨 누락을 찾아내는 검수 도구를 만듭니다.': 'レース戦略を比較するダッシュボードや、画像ラベルの漏れを見つける検査ツールを開発しています。',
    'View Projects': 'プロジェクトを見る',
    'Contact Me': '連絡する',
    '레이스 전략': 'レース戦略',
    '라벨 검수': 'ラベル検査',
    'AI 지원서 작성': 'AIによる応募書類作成',
    '학습 기록 분석': '学習記録の分析',
    'System Reel': 'システムリール',
    'From Signals to Shipped Tools': 'シグナルから実用ツールへ',
    '공개 데이터 수집, AI 처리, 검증, 자동화, 제품화까지 이어지는 흐름을 실행 가능한 시스템으로 엮습니다.': '公開データの収集、AI処理、検証、自動化、プロダクト化まで続く流れを、実行可能なシステムとして組み上げます。',
    'About Me': '私について',
    'e스포츠 경기 데이터를 분석하면서 개발에 관심을 갖게 되었습니다. 지금은 복잡한 기록 속에서 필요한 정보를 찾고, 여러 선택지를 한눈에 비교할 수 있는 도구를 만듭니다.': 'eスポーツの試合データを分析する中で、開発に興味を持ちました。今は、膨大な記録から必要な情報を取り出し、複数の選択肢を一目で比較できるツールを作っています。',
    'F1 25 Manager에서는 타이어를 언제 교체할지 판단하는 데 집중했습니다. 게임에서 수집한 랩타임과 타이어 상태를 바탕으로, 교체 시점에 따라 예상 복귀 순위가 어떻게 달라지는지 보여줍니다.': 'F1 25 Managerでは、タイヤ交換のタイミングを判断しやすくすることに重点を置きました。ゲームから取得したラップタイムとタイヤの状態をもとに、交換する周回によって予想復帰順位がどう変わるかを表示します。',
    '반복 작업을 자동화할 때는 사용자가 결과를 확인할 수 있도록 설계합니다. 직접 만든 CVAT 확장 프로그램에서는 필수 라벨이 빠진 프레임을 찾고, 일괄 수정 전에 변경 대상과 제외 사유를 확인할 수 있습니다.': '繰り返し作業を自動化する際は、利用者が結果を確認できるように設計しています。自作のCVAT拡張機能では、必須ラベルが抜けたフレームを探したり、一括編集の前に変更対象と除外理由を確認したりできます。',
    '이성호': 'イ・ソンホ',
    '실시간 데이터 분석과 업무 자동화 도구를 만드는 개발자': 'リアルタイムデータ分析と業務自動化に取り組む開発者',
    '주력': '得意分野',
    '실시간 대시보드 · 검수 자동화': 'ダッシュボード開発・検査の自動化',
    '기술': '技術',
    'React · TypeScript · Python · Rust': 'React・TypeScript・Python・Rust',
    '깃허브': 'GitHub',
    '개발 원칙': '開発方針',
    '실측값과 추정값의 명확한 구분': '実測値と推定値を区別する',
    'Focus Areas': '注力領域',
    '데이터를 수집하고, 비교 기준을 정하고, 사용자가 결과를 검토하는 화면까지 구현합니다.': 'データの収集から比較基準の設定、利用者が結果を確認する画面の実装までを手がけています。',
    'Collect': '収集',
    'Data Collection & ETL': 'データ収集・ETL',
    '레이스 게임의 UDP 패킷을 수신하고 세션별로 기록해, 같은 구간의 주행을 다시 비교할 수 있게 합니다.': 'レースゲームのUDPパケットをセッションごとに記録し、同じ区間の走行データを後から比較できるようにします。',
    'Reason': '設計',
    'AI Workflow Design': 'AIワークフロー設計',
    '채용 공고와 첨부 문서에서 지원자의 경험과 연결되는 내용을 추려 자기소개서 초안을 만듭니다.': '求人票と添付資料から応募者の経験に関係する情報を抽出し、自己PRの下書きを作成します。',
    'Build': '実装',
    'Full-stack Product Dev': 'フルスタックプロダクト開発',
    'Rust로 받은 주행 데이터를 FastAPI와 WebSocket을 통해 React 대시보드에 실시간으로 전달합니다.': 'Rustで受信した走行データをFastAPIとWebSocket経由でReactの画面にリアルタイムで届けます。',
    'Automate': '自動化',
    'Automation & Review': '自動化・レビュー',
    '라벨 누락을 찾고, 잠긴 객체는 제외한 뒤, 일괄 수정할 범위를 미리 보여줍니다.': 'ラベルの漏れを検出し、ロックされた対象を除外したうえで一括編集の範囲を示します。',
    'Skills System': 'スキルシステム',
    '프로젝트에서 사용한 기술을 역할별로 정리했습니다.': 'プロジェクトで使用した技術を役割別にまとめました。',
    'Interface Layer': 'インターフェース層',
    'Service Layer': 'サービス層',
    'Data Layer': 'データ層',
    'AI Layer': 'AI層',
    'Automation Layer': '自動化層',
    'Quality Layer': '品質層',
    'Selected Projects': '主なプロジェクト',
    '레이스 전략, 이미지 라벨 검수, 취업 지원, 사진 보정을 위해 만든 네 가지 도구를 소개합니다.': 'レース戦略、画像ラベルの検査、就職活動、写真補正のために開発した4つのツールを紹介します。',
    '피트에 들어가는 랩에 따라 복귀 순위가 어떻게 달라질지 비교하는 실시간 대시보드': 'ピットインの周回を変えると復帰順位がどう変わるかを比較するリアルタイムダッシュボード',
    '주요 역할 및 기여': '主な役割と貢献',
    'Rust로 게임의 UDP 데이터를 받아 React 화면에 순위와 차량 간격을 표시했습니다. 랩타임, 타이어 수명, 피트 진입에 따른 시간 손실을 반영해 세 가지 전략을 비교할 수 있게 했습니다.': 'RustでゲームのUDPデータを受信し、Reactの画面に順位と車間を表示しました。ラップタイム、タイヤ寿命、ピットでのタイムロスを考慮して3つの戦略を比較できるようにしました。',
    '이미지에 필수 라벨이 빠졌는지 검사하고 여러 프레임을 한 번에 편집하는 Chrome 확장 프로그램': '画像の必須ラベルの漏れを検出し、複数フレームをまとめて編集するChrome拡張機能',
    '작업 전체에서 수정할 객체를 찾고 잠긴 항목과 제외 사유를 미리 표시했습니다. 검사 이후 데이터가 바뀌면 대상을 다시 확인하도록 구현했습니다.': 'ジョブ全体から編集対象を抽出し、ロックされた項目と除外理由を事前に表示しました。検査後にデータが変わった場合は対象を再確認する仕組みを実装しました。',
    'CVAT · 검수 예시': 'CVAT · 検査例',
    '필수 라벨 검사': '必須ラベルの検査',
    '라벨 누락': 'ラベルなし',
    '잠금 · 수정 제외': 'ロック中・変更対象外',
    '채용 공고와 첨부 문서를 바탕으로 자기소개서 초안을 만드는 취업 지원 서비스': '求人票と添付資料をもとに自己PRの下書きを作る就職支援サービス',
    '공고 수집과 문서 본문 추출을 맡았습니다. React와 Express를 연결해 필요한 정보를 확인한 뒤 AI가 초안을 작성하는 단계를 구현했습니다.': '求人の収集と添付資料のテキスト抽出を担当しました。ReactとExpressを連携させ、必要な情報を確認してからAIが下書きを作る手順を実装しました。',
    'RAW 사진의 밝기 분포를 보고 보정 후보를 비교하는 로컬 편집 도구': 'RAW写真の明るさの分布を確認し、補正候補を比較できるローカル編集ツール',
    'Python으로 히스토그램을 분석하고, React 화면에서 보정 결과를 미리 본 뒤 JPEG나 PNG로 저장할 수 있게 했습니다.': 'Pythonでヒストグラムを分析し、Reactの画面で補正結果を確認してJPEGまたはPNGに保存できるようにしました。',
    'Project Archive': 'プロジェクトアーカイブ',
    'Other Builds & Experiments': 'その他の開発・実験',
    '학습 도구와 게임 연동 앱 등 다른 공개 프로젝트도 살펴보실 수 있습니다.': '学習ツールやゲーム連携アプリなど、ほかの公開プロジェクトもご覧いただけます。',
    '시험 결과를 개념별로 모아 취약한 부분을 다시 공부하는 로컬 학습 도구': 'テスト結果を概念ごとに集計し、苦手な分野を復習できる学習ツール',
    '게임 라디오 버튼으로 Spotify 재생목록을 전환하는 Windows 실험판': 'ゲームのラジオボタンでSpotifyのプレイリストを切り替えるWindows試作版',
    '엔지니어 무전 음성을 선택하고 원본으로 복원할 수 있는 비공식 패치': 'エンジニアの無線音声を切り替え、元の音声に戻せる非公式パッチ',
    'Data': 'データ',
    '거점 작업에 필요한 효과로 팰과 관련 스킬을 역검색하는 웹앱': '拠点作業の強化効果からパルと関連スキルを逆引きするウェブアプリ',
    'Vision': 'ビジョン',
    'R5 AI Agent Lab': 'R5 AIエージェントラボ',
    '로컬 환경에서 화면 인식과 행동 모델을 분리해 평가한 실험': 'ローカル環境で画面認識と行動モデルを分けて評価した実験',
    '작업 요청을 목표, 제약, 검증 기준으로 정리하는 Codex 스킬': '依頼を目標、制約、検証基準に整理するCodexスキル',
    '롯데시네마와 메가박스의 상영 시간, 극장 위치, 가격을 한 화면에서 비교하는 서비스': 'ロッテシネマとメガボックスの上映時間、映画館の場所、料金を一つの画面で比較できるサービス',
    'Codex 작업을 선택하고 실행 전 승인과 결과 검증을 기록하는 CLI 도구': 'Codexのタスクを選び、実行前の承認と検証結果を記録するCLIツール',
    'Email': 'メール',
    'Contact Connection': 'お問い合わせ',
    '프로젝트에 대한 질문이나 협업 제안은 이메일로 보내 주세요.': 'プロジェクトに関するご質問や協業のご相談は、メールでお寄せください。',
    'Copy Email': 'メールをコピー',
    'Open Source Trace': 'オープンソースの記録',
    'GitHub에서 공개한 소스 코드와 프로젝트별 실행 방법을 확인하실 수 있습니다.': 'GitHubで公開しているソースコードや各プロジェクトの実行方法をご覧いただけます。',
    'Visit GitHub': 'GitHubを見る'
  };
  const LOCALIZED_UI = {
    ko: {
      documentTitle: 'Sungho Lee | Full-Stack Developer | Real-Time Data & Automation',
      metaDescription: '풀스택 개발자 이성호의 포트폴리오입니다. F1 25 실시간 전략 대시보드, CVAT 라벨 검수 확장 프로그램, AI 취업 지원 서비스를 소개합니다.',
      languageToggleAria: '언어 전환: 현재 한국어',
      themeToggleAria: '테마 전환',
      githubAria: 'GitHub 바로가기',
      menuToggleAria: '메뉴 토글',
      mainNavAria: '메인 내비게이션',
      workflowReelAria: 'AI workflow and product building reel',
      focusPipelineAria: '문제 해결 파이프라인',
      relatedKeywordsAria: '관련 키워드',
      skillsMapAria: '기술 스택 시스템 맵',
      projectArchiveAria: 'Project Archive',
      copyEmailAria: '이메일 주소 클립보드에 복사',
      timingAlt: 'F1 25 Manager의 실시간 순위표와 트랙 지도',
      strategyAlt: '타이어 상태와 피트 진입 시점별 예상 복귀 순위',
      neet2workAlt: 'Neet2Work 메인 화면',
      photoEditerAlt: '사진과 히스토그램을 표시한 photoEditer 화면',
      toastEmailCopied: '이메일 주소가 클립보드에 복사되었습니다.',
      toastEmailCopyFailed: '클립보드 복사에 실패했습니다.'
    },
    ja: {
      documentTitle: 'Sungho Lee | フルスタック開発者 | リアルタイムデータ分析・自動化',
      metaDescription: 'フルスタック開発者イ・ソンホのポートフォリオです。F1 25のレース戦略ダッシュボード、CVATのラベル検査拡張機能、AI就職支援サービスを紹介します。',
      languageToggleAria: '言語切替: 現在は日本語',
      themeToggleAria: 'テーマ切替',
      githubAria: 'GitHubへ移動',
      menuToggleAria: 'メニュー切替',
      mainNavAria: 'メインナビゲーション',
      workflowReelAria: 'AIワークフローとプロダクト開発のリール',
      focusPipelineAria: '課題解決パイプライン',
      relatedKeywordsAria: '関連キーワード',
      skillsMapAria: '技術スタックシステムマップ',
      projectArchiveAria: 'プロジェクトアーカイブ',
      copyEmailAria: 'メールアドレスをクリップボードへコピー',
      timingAlt: 'F1 25 Managerのリアルタイム順位表とコースマップ',
      strategyAlt: 'タイヤの状態とピットインのタイミング別の予想復帰順位',
      neet2workAlt: 'Neet2Workのメインフロントエンド画面',
      photoEditerAlt: '写真を読み込みヒストグラムが表示されたphotoEditerのフロントエンド画面',
      toastEmailCopied: 'メールアドレスをクリップボードにコピーしました。',
      toastEmailCopyFailed: 'クリップボードへのコピーに失敗しました。'
    }
  };
  const ATTRIBUTE_TRANSLATIONS = [
    { selector: 'nav', attr: 'aria-label', key: 'mainNavAria' },
    { selector: '.workflow-reel-video', attr: 'aria-label', key: 'workflowReelAria' },
    { selector: '.focus-pipeline', attr: 'aria-label', key: 'focusPipelineAria' },
    { selector: '.focus-node-tags', attr: 'aria-label', key: 'relatedKeywordsAria' },
    { selector: '.skills-system-map', attr: 'aria-label', key: 'skillsMapAria' },
    { selector: '.project-archive', attr: 'aria-label', key: 'projectArchiveAria' },
    { selector: '#copy-email-btn', attr: 'aria-label', key: 'copyEmailAria' },
    { selector: '.race-screens img:first-child', attr: 'alt', key: 'timingAlt' },
    { selector: '.race-screens img:last-child', attr: 'alt', key: 'strategyAlt' },
    { selector: '.project-preview-neet2work .project-preview-image', attr: 'alt', key: 'neet2workAlt' },
    { selector: '.project-preview-photoediter .project-preview-image', attr: 'alt', key: 'photoEditerAlt' }
  ];

  const normalizeLanguage = (language) => language === 'ja' ? 'ja' : 'ko';
  let currentLanguage = normalizeLanguage(document.documentElement.getAttribute('lang'));

  const collectTranslatableTextNodes = () => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const key = node.nodeValue.trim();
        const parent = node.parentElement;

        if (!key || !parent) {
          return NodeFilter.FILTER_REJECT;
        }

        if (parent.closest('script, style, noscript, #toast')) {
          return NodeFilter.FILTER_REJECT;
        }

        return JAPANESE_TEXT[key] ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    let node = walker.nextNode();

    while (node) {
      nodes.push({
        node,
        originalText: node.nodeValue,
        key: node.nodeValue.trim()
      });
      node = walker.nextNode();
    }

    return nodes;
  };

  const translatableTextNodes = collectTranslatableTextNodes();

  const getLocalizedUi = () => LOCALIZED_UI[currentLanguage] || LOCALIZED_UI.ko;

  const updateLanguageToggle = () => {
    if (!languageToggleBtn) return;

    const flagSrc = currentLanguage === 'ja'
      ? languageFlag?.dataset.flagJa
      : languageFlag?.dataset.flagKo;

    if (languageFlag && flagSrc) {
      languageFlag.setAttribute('src', flagSrc);
    }

    languageToggleBtn.setAttribute('aria-label', getLocalizedUi().languageToggleAria);
    languageToggleBtn.setAttribute('aria-pressed', String(currentLanguage === 'ja'));
    languageToggleBtn.setAttribute('title', getLocalizedUi().languageToggleAria);
  };

  const applyLanguage = (language, persist = true) => {
    currentLanguage = normalizeLanguage(language);
    const ui = getLocalizedUi();
    const metaDescription = document.querySelector('meta[name="description"]');

    document.documentElement.setAttribute('lang', currentLanguage);
    document.documentElement.setAttribute('data-language', currentLanguage);
    document.title = ui.documentTitle;

    if (metaDescription) {
      metaDescription.setAttribute('content', ui.metaDescription);
    }

    if (persist) {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
    }

    translatableTextNodes.forEach(({ node, originalText, key }) => {
      const translatedText = currentLanguage === 'ja' ? JAPANESE_TEXT[key] : key;
      node.nodeValue = originalText.replace(key, translatedText);
    });

    ATTRIBUTE_TRANSLATIONS.forEach(({ selector, attr, key }) => {
      document.querySelectorAll(selector).forEach(element => {
        element.setAttribute(attr, ui[key]);
      });
    });

    themeToggleBtn.setAttribute('aria-label', ui.themeToggleAria);
    menuToggleBtn.setAttribute('aria-label', ui.menuToggleAria);
    document.querySelectorAll('a[aria-label="GitHub 바로가기"], a[aria-label="GitHubへ移動"]').forEach(link => {
      link.setAttribute('aria-label', ui.githubAria);
    });

    if (toast && !toast.classList.contains('active')) {
      toast.textContent = ui.toastEmailCopied;
    }

    updateLanguageToggle();
  };

  const showToast = (messageKey) => {
    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }

    toast.textContent = getLocalizedUi()[messageKey];
    toast.classList.add('active');
    toastTimeout = setTimeout(() => {
      toast.classList.remove('active');
    }, 2000);
  };

  // 다크모드/라이트모드 토글 처리 함수
  const updateThemeIcons = (theme) => {
    if (theme === 'dark') {
      sunIcon.style.display = 'block';
      moonIcon.style.display = 'none';
    } else {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
    }
  };

  const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcons(newTheme);
  };

  // 초기 테마 아이콘 설정
  const initialTheme = document.documentElement.getAttribute('data-theme');
  updateThemeIcons(initialTheme);
  themeToggleBtn.addEventListener('click', toggleTheme);

  applyLanguage(currentLanguage, false);
  if (languageToggleBtn) {
    languageToggleBtn.addEventListener('click', () => {
      const nextLanguage = currentLanguage === 'ja' ? 'ko' : 'ja';
      applyLanguage(nextLanguage);
    });
  }

  // 모바일 메뉴 제어 함수
  const toggleMobileMenu = () => {
    menuToggleBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
  };

  const closeMobileMenu = () => {
    menuToggleBtn.classList.remove('active');
    navMenu.classList.remove('active');
  };

  menuToggleBtn.addEventListener('click', toggleMobileMenu);

  // 헤더 스크롤 클래스 토글
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // 초기 로드 시 체크

  // 모션 감축 선호 사용자는 자동 재생 비디오 루프를 멈춤
  if (workflowReelVideo) {
    const syncWorkflowReelMotion = () => {
      if (reducedMotionQuery.matches) {
        workflowReelVideo.pause();
        workflowReelVideo.removeAttribute('autoplay');
      } else {
        workflowReelVideo.play().catch(() => {});
      }
    };

    syncWorkflowReelMotion();
    reducedMotionQuery.addEventListener('change', syncWorkflowReelMotion);
  }

  // 스크롤 진행도에 맞춰 시스템 릴 프레임을 Antigravity처럼 scale로 확장
  if (workflowReelSection) {
    let reelTicking = false;
    const workflowReelTrack = workflowReelSection.querySelector('.video-reel-scroll-track');

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const easeOutCubic = (value) => 1 - Math.pow(1 - value, 3);

    const updateWorkflowReelScale = () => {
      const rect = (workflowReelTrack || workflowReelSection).getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const rawProgress = (viewportHeight * 0.92 - rect.top) / (viewportHeight * 0.56);
      const progress = reducedMotionQuery.matches ? 1 : clamp(rawProgress, 0, 1);
      const easedProgress = easeOutCubic(progress);
      const scale = 0.52 + 0.48 * easedProgress;
      const shadowAlpha = 0.14 + 0.1 * easedProgress;

      workflowReelSection.style.setProperty('--reel-scale', scale.toFixed(4));
      workflowReelSection.style.setProperty('--reel-shadow-alpha', shadowAlpha.toFixed(3));
    };

    const requestWorkflowReelScale = () => {
      if (reelTicking) return;
      reelTicking = true;
      requestAnimationFrame(() => {
        updateWorkflowReelScale();
        reelTicking = false;
      });
    };

    updateWorkflowReelScale();
    window.addEventListener('scroll', requestWorkflowReelScale, { passive: true });
    window.addEventListener('resize', requestWorkflowReelScale);
    reducedMotionQuery.addEventListener('change', requestWorkflowReelScale);
  }

  // Focus Areas 파이프라인 진행도
  const focusPipeline = document.querySelector('.focus-pipeline');
  if (focusPipeline) {
    let focusTicking = false;
    const focusNodes = Array.from(focusPipeline.querySelectorAll('.focus-node'));
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    const updateFocusPipeline = () => {
      const rect = focusPipeline.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const rawProgress = (viewportHeight * 0.72 - rect.top) / Math.max(rect.height, 1);
      const progress = reducedMotionQuery.matches ? 1 : clamp(rawProgress, 0, 1);
      const activeIndex = clamp(Math.round(progress * (focusNodes.length - 1)), 0, focusNodes.length - 1);

      focusPipeline.style.setProperty('--focus-progress', progress.toFixed(4));
      focusNodes.forEach((node, index) => {
        node.classList.toggle('is-active', index === activeIndex);
      });
    };

    const requestFocusPipelineUpdate = () => {
      if (focusTicking) return;
      focusTicking = true;
      requestAnimationFrame(() => {
        updateFocusPipeline();
        focusTicking = false;
      });
    };

    updateFocusPipeline();
    window.addEventListener('scroll', requestFocusPipelineUpdate, { passive: true });
    window.addEventListener('resize', requestFocusPipelineUpdate);
    reducedMotionQuery.addEventListener('change', requestFocusPipelineUpdate);
  }

  // Skills System 레이어 포커스
  const skillsSystemMap = document.querySelector('.skills-system-map');
  if (skillsSystemMap) {
    const skillLayers = Array.from(skillsSystemMap.querySelectorAll('.skill-layer'));

    skillLayers.forEach(layer => {
      const activateLayer = () => {
        skillsSystemMap.classList.add('has-active');
        skillLayers.forEach(item => item.classList.toggle('is-active', item === layer));
      };

      const releaseLayer = () => {
        skillsSystemMap.classList.remove('has-active');
        skillLayers.forEach(item => item.classList.remove('is-active'));
      };

      layer.addEventListener('mouseenter', activateLayer);
      layer.addEventListener('focusin', activateLayer);
      layer.addEventListener('mouseleave', releaseLayer);
      layer.addEventListener('focusout', releaseLayer);
    });
  }

  // 섹션 부드러운 스크롤 이동 함수
  const scrollToSection = (targetId) => {
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    closeMobileMenu();
    
    targetElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  // 내비게이션 링크 클릭 이벤트 리스너
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-target');
      scrollToSection(targetId);
    });
  });

  logoBtn.addEventListener('click', () => {
    scrollToSection('hero');
  });

  // 이메일 클립보드 복사 및 토스트 출력 함수
  let toastTimeout = null;
  const copyEmailToClipboard = () => {
    const textToCopy = emailAddress.textContent.trim();

    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      showToast('toastEmailCopyFailed');
      return;
    }
    
    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        showToast('toastEmailCopied');
      })
      .catch(() => {
        showToast('toastEmailCopyFailed');
      });
  };

  copyEmailBtn.addEventListener('click', copyEmailToClipboard);

  // 현재 스크롤 위치에 맞춰 내비게이션 활성화 처리 (IntersectionObserver 활용 가능하나 스크롤 스파이 대체 구현)
  const spyScroll = () => {
    const scrollPosition = window.scrollY + 120; // 오프셋 반영

    navLinks.forEach(link => {
      const targetId = link.getAttribute('data-target');
      const section = document.getElementById(targetId);
      
      if (!section) return;

      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', spyScroll);

  // 프로젝트 카드 Canvas 데코 레이어 연동
  const initProjectVisuals = () => {
    const canvases = document.querySelectorAll('.project-visual-canvas');
    canvases.forEach(canvas => {
      const type = canvas.getAttribute('data-viz');
      const ctx = canvas.getContext('2d');
      let tick = 0;

      const resize = () => {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
      };

      window.addEventListener('resize', resize);
      resize();

      const drawGrid = (isDark) => {
        ctx.strokeStyle = isDark ? 'rgba(59, 130, 246, 0.08)' : 'rgba(0, 85, 255, 0.05)';
        ctx.lineWidth = 1;
        const spacing = 20;
        for (let x = 0; x < canvas.width; x += spacing) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += spacing) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }
        ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.15)' : 'rgba(0, 85, 255, 0.1)';
        ctx.beginPath();
        const waveY = canvas.height / 2 + Math.sin(tick * 0.03) * 15;
        ctx.arc(canvas.width / 2, waveY, 4, 0, Math.PI * 2);
        ctx.fill();
      };

      const drawFlow = (isDark) => {
        ctx.fillStyle = isDark ? 'rgba(96, 165, 250, 0.1)' : 'rgba(0, 85, 255, 0.08)';
        const count = 5;
        for (let i = 0; i < count; i++) {
          const speed = (i + 1) * 0.5;
          const x = (tick * speed) % (canvas.width + 40) - 20;
          const y = (canvas.height / (count + 1)) * (i + 1);
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      const drawParticles = (isDark) => {
        ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.06)';
        const pCount = 8;
        for (let i = 0; i < pCount; i++) {
          const angle = (i * Math.PI * 2) / pCount + tick * 0.01;
          const x = canvas.width / 2 + Math.cos(angle) * 40;
          const y = canvas.height / 2 + Math.sin(angle * 1.5) * 30;
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      const drawDetect = (isDark) => {
        const center = { x: canvas.width / 2, y: canvas.height / 2 };
        const boxSize = 60 + Math.sin(tick * 0.05) * 10;
        ctx.strokeStyle = isDark ? 'rgba(229, 193, 88, 0.25)' : 'rgba(212, 175, 55, 0.2)';
        ctx.lineWidth = 1;
        ctx.strokeRect(center.x - boxSize / 2, center.y - boxSize / 2, boxSize, boxSize);
        ctx.beginPath();
        ctx.moveTo(center.x - 5, center.y);
        ctx.lineTo(center.x + 5, center.y);
        ctx.moveTo(center.x, center.y - 5);
        ctx.lineTo(center.x, center.y + 5);
        ctx.stroke();
      };

      const render = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        tick++;

        if (type === 'grid') drawGrid(isDark);
        else if (type === 'flow') drawFlow(isDark);
        else if (type === 'particles') drawParticles(isDark);
        else if (type === 'detect') drawDetect(isDark);

        requestAnimationFrame(render);
      };

      render();
    });
  };

  initProjectVisuals();
});
