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
    '주행 기록으로 레이스 전략을 비교하고, 영상 라벨링 업무에서 반복하던 작업을 자동화했습니다.': '走行データからレース戦略を比較するツールを作り、動画のアノテーション業務では繰り返し行う作業を自動化しました。',
    'View Projects': 'プロジェクトを見る',
    'Contact Me': '連絡する',
    '레이스 전략': 'レース戦略',
    '라벨 검수': 'ラベル検査',
    'AI 지원서 작성': 'AIによる応募書類作成',
    '객체 탐지': '物体検出',
    '개발 과정': '開発の流れ',
    '코드에서 화면까지': 'コードから画面へ',
    '코드 작성, AI 모델 학습, 웹 화면 구성을 16초 애니메이션으로 표현했습니다.': 'コードの記述、AIモデルの学習、ウェブ画面の構成を16秒のアニメーションで表現しました。',
    'About Me': '私について',
    'e스포츠 선수와 코치로 활동하면서 경기 영상을 분석하고, 기록을 바탕으로 다음 경기를 준비하는 일을 좋아했습니다. 개발을 배우면서부터는 평소 필요하다고 느꼈던 도구를 직접 만들기 시작했습니다.': 'eスポーツの選手やコーチとして活動していた頃は、試合映像を分析し、記録をもとに次の試合に備えることが好きでした。開発を学び始めてからは、日頃から欲しいと感じていたツールを自分で作るようになりました。',
    '레이싱 게임의 주행 기록을 분석해 전략을 비교하는 대시보드를 만들었고, 영상 데이터 라벨링 업무를 하면서는 반복되는 작업을 줄이기 위해 Chrome 확장 프로그램과 컴퓨터비전 모델을 개발해 실제 업무에 활용했습니다.': 'レースゲームの走行記録を分析し、戦略を比較できるダッシュボードを作りました。また、動画のアノテーション業務では、繰り返し作業を減らすためにChrome拡張機能とコンピュータビジョンモデルを開発し、実際の作業に活用しました。',
    '제가 만든 도구를 직접 사용하면서 불편한 부분을 발견하고, 하나씩 개선해 나가는 과정에서 가장 큰 재미를 느낍니다.': '自分で作ったツールを使いながら不便な点に気づき、一つずつ改善していく過程に一番の面白さを感じています。',
    '이성호': 'イ・ソンホ',
    '데이터 분석과 업무 자동화에 관심을 둔 풀스택 개발자': 'データ分析と業務の自動化に取り組むフルスタック開発者',
    '주력': '得意分野',
    '데이터 분석 · 검수 자동화': 'データ分析・検査の自動化',
    '기술': '技術',
    'React · TypeScript · Python · SQL': 'React・TypeScript・Python・SQL',
    '깃허브': 'GitHub',
    '개발 원칙': '開発方針',
    '직접 사용하고 결과 검증하기': '自分で使い、結果を確かめる',
    'Focus Areas': '注力領域',
    '개인 프로젝트와 실제 업무에서 데이터를 정리하고 결과를 검증한 방법입니다.': '個人開発と実務で行ったデータの整理や検証の方法を紹介します。',
    'Collect': '収集',
    'Data Collection & ETL': 'データ収集・ETL',
    'Apex Analyst에서 기간이 다른 시즌을 비교하기 위해 시작과 끝을 0%와 100%로 맞추고 같은 진행률의 인원을 비교했습니다.': 'Apex Analystでは長さが異なるシーズンの開始と終了を0%と100%にそろえ、同じ進捗率での人数を比較しました。',
    'Reason': '設計',
    'AI Workflow Design': 'AIワークフロー設計',
    'Neet2Work에서는 지원자의 자료만으로 부족한 내용을 추가로 질문하고 답변을 자기소개서 초안에 반영했습니다.': 'Neet2Workでは応募資料だけでは足りない情報を追加で質問し、回答を自己PRの下書きに反映しました。',
    'Build': '実装',
    'Full-stack Product Dev': 'フルスタックプロダクト開発',
    'F1 25 Manager에서 Rust로 받은 주행 기록을 FastAPI와 WebSocket을 통해 React 화면에 실시간으로 표시했습니다.': 'F1 25 ManagerではRustで受信した走行記録をFastAPIとWebSocket経由でReactの画面にリアルタイムで表示しました。',
    'Automate': '自動化',
    'Automation & Review': '自動化・レビュー',
    'CVAT에서 여러 객체를 한 번에 그룹화하고, 적용 전에 어떤 객체가 묶이는지 확인할 수 있게 했습니다.': 'CVATで複数のオブジェクトを一括でグループ化し、適用前に対象を確認できるようにしました。',
    'Skills by Project': 'プロジェクト別の使用技術',
    '프로젝트 이름을 누르면 각 기술로 구현하고 검증한 내용을 볼 수 있습니다.': 'プロジェクト名を選ぶと、各技術を使って実装・検証した内容をご覧いただけます。',
    '실시간 주행 데이터 처리와 예측 오차 비교': '走行データのリアルタイム処理と予測誤差の比較',
    '도구 선택 단축키와 객체 일괄 그룹화': 'ツール選択のショートカットと一括グループ化',
    '채용 공고 조회와 API 응답 순서 테스트': '求人の検索とAPIの応答順序のテスト',
    '학습 자료 중복 검사와 객체 탐지 평가': '学習データの重複検査と物体検出の評価',
    '시즌별 순위 추세와 인원 예측 비교': 'シーズンごとの順位推移と人数予測の比較',
    '사진의 밝기 분포 분석과 보정 결과 미리보기': '写真の明るさの分布の分析と補正プレビュー',
    'Selected Projects': '主なプロジェクト',
    '개인 프로젝트, 팀 개발, 업무에 활용한 도구에서 제가 맡은 일과 검증 결과를 정리했습니다.': '個人開発、チーム開発、実務で使ったツールについて、担当した作業と検証結果をまとめました。',
    '개인 프로젝트': '個人開発',
    '실시간으로 타이어 교체 전략을 비교하고, 몇 바퀴 뒤까지 차량 간격 예측을 참고할 수 있는지 검증했습니다.': 'タイヤ交換の戦略をリアルタイムで比較し、何周先まで車間の予測を参考にできるかを検証しました。',
    '주요 역할 및 기여': '主な役割と貢献',
    '정상 주행 속도를 구할 때 경기 중단이나 타이어 교체가 있었던 바퀴를 제외하고, 현재 바퀴에서 이미 지난 구간의 시간도 반영했습니다.': '通常のペースを求める際にレース中断やタイヤ交換があった周回を除き、走行中の周回で既に通過した区間のタイムも反映しました。',
    'SQL로 경기와 상대 차량, 예측 시점, 몇 바퀴 뒤를 예측했는지가 일치하는 기록 643쌍을 찾아 변경 전후를 비교했습니다.': 'レース、相手車両、予測時点、何周先を予測するかが一致する変更前後の記録643組をSQLで比較しました。',
    '차량 간격의 평균 절대오차 · 643쌍 중 두 구간': '車間の平均絶対誤差・643組のうち2区間',
    '예측 구간': '予測対象',
    '표본': '標本数',
    '변경 전': '変更前',
    '변경 후': '変更後',
    '다음 바퀴': '次の周',
    '196쌍': '196組',
    '3.2초': '3.2秒',
    '2.1초': '2.1秒',
    '6~10바퀴 뒤': '6〜10周先',
    '92쌍': '92組',
    '12.1초': '12.1秒',
    '12.7초': '12.7秒',
    '다음 바퀴의 오차는 줄었지만 6~10바퀴 뒤에는 오히려 커졌습니다.': '次の周の誤差は小さくなりましたが、6〜10周先では逆に大きくなりました。',
    '업무 활용 · 개인 개발': '実務で活用・個人開発',
    '에이플라에서 단기 영상 데이터 라벨링과 검수를 맡으며 반복 작업을 줄이기 위해 만든 Chrome 확장 프로그램입니다.': 'エイプラ社で短期の動画アノテーションと検査を担当した際に、繰り返し作業を減らすために作ったChrome拡張機能です。',
    '자주 쓰는 도구를 단축키로 선택하고 여러 객체를 한 번에 그룹화하는 기능을 구현했습니다. 확장 프로그램의 검사는 필수 라벨이 빠진 프레임을 찾습니다.': 'よく使うツールをショートカットで選択し、複数のオブジェクトを一括でグループ化できるようにしました。拡張機能では必須ラベルが抜けたフレームを検出します。',
    '회사 승인을 받아 별도로 개발한 컴퓨터비전 모델로 초벌 라벨을 자동 생성했습니다. 원본 영상과 대조하며 모델이 놓친 대상을 직접 찾고 박스의 위치와 크기를 수정했습니다.': '会社の承認を得て別途開発したコンピュータビジョンモデルで、初期ラベルを自動生成しました。元の動画と照合してモデルの見落としを自分で確認し、枠の位置や大きさを修正しました。',
    'Chrome 웹 스토어': 'Chrome ウェブストア',
    'CVAT · 검수 예시': 'CVAT · 検査例',
    '필수 라벨 검사': '必須ラベルの検査',
    '라벨 누락': 'ラベルなし',
    '잠금 · 수정 제외': 'ロック中・変更対象外',
    '팀 프로젝트 · 2인 팀의 팀장': 'チーム開発・2人チームのリーダー',
    '채용 공고를 검색하고 지원자의 경험을 바탕으로 자기소개서 초안을 작성하는 서비스입니다.': '求人を検索し、応募者の経験をもとに自己PRの下書きを作成するサービスです。',
    '2인 팀의 팀장으로 공고 검색과 상세 조회, API 연동을 맡았습니다. 공고의 요구사항에 맞춰 지원자 자료와 추가 질문에 대한 답변을 연결해 초안을 생성하도록 구현했습니다.': '2人チームのリーダーとして求人検索、詳細表示、API連携を担当しました。求人の要件に合わせて応募資料と追加質問への回答を組み合わせ、下書きを作成する機能を実装しました。',
    'Vitest로 이전 공고의 응답이 늦게 도착해도 마지막 선택이 유지되는지, 조회 실패 후 재시도하면 실제 공고로 복구되는지 확인했습니다.': 'Vitestで、前の求人の応答が遅れても最後の選択が維持されることと、取得失敗後に再試行すると求人データの表示に戻ることを確認しました。',
    '응답 순서 테스트': '応答順序のテスト',
    '재시도 테스트': '再試行のテスト',
    '게임 영상의 연속 장면이 학습용과 검증용에 섞이면 비슷한 이미지를 다시 평가하게 됩니다. 이를 막기 위해 이미지 19,031장의 출처와 중복 여부를 검사했습니다.': 'ゲーム動画の連続した場面が学習用と検証用に分かれると、学習時に見た画像とよく似た画像で評価してしまいます。そこで19,031枚の画像の出所と重複を調べました。',
    '같은 출처의 이미지와 SHA-256 또는 dHash가 일치한 이미지를 그룹으로 묶어 다시 나눴습니다. 라벨 파일의 누락, 형식과 좌표 범위도 검사했습니다.': '同じ出所の画像やSHA-256またはdHashが一致した画像をグループにまとめて再分割しました。ラベルファイルの欠落、書式、座標の範囲も検査しました。',
    'YOLO를 학습한 뒤 예측 결과를 기준 라벨과 비교했습니다. 잘못 탐지한 경우와 놓친 경우를 구분하고, 박스가 없는 프레임도 원본과 대조했습니다.': 'YOLOを学習させ、予測結果を正解ラベルと照合しました。誤検出と見落としを分け、枠が付いていないフレームも元の画像と見比べました。',
    'GitHub · 검사 코드': 'GitHub・検査コード',
    '학습·검증 자료 검사': '学習・検証データの検査',
    '게임 영상 이미지 19,031장': 'ゲーム動画の画像19,031枚',
    '재분할 전 · 세트 간 출처 중복': '再分割前・セット間の出所の重複',
    '445개 그룹': '445グループ',
    '재분할 후 · 세트 간 해시 일치': '再分割後・セット間のハッシュ一致',
    '0건': '0件',
    '라벨 파일 누락·형식·좌표 오류': 'ラベル欠落・書式・座標の異常',
    '파일 검사와 별개로 탐지 결과는 원본과 대조했습니다.': 'ファイル検査とは別に、検出結果を元の画像と照合しました。',
    '개인 목표인 750위 안에 남을 수 있을지 알아보기 위해 Switch 랭크 점수와 순위, 마스터·프레데터 합산 인원을 API로 수집했습니다.': '個人目標の750位以内を維持できるか調べるため、Switch版のランクポイント、順位、マスターとプレデターの合計人数をAPIで収集しました。',
    '기간이 다른 시즌을 진행률로 맞춰 비교했습니다. 과거 평균 증가 곡선을 따르는 방식보다 최근 7일 추세를 과거 오차로 보정한 방식이 이전 시즌에서 더 정확해 인원 예측에 사용했습니다.': '過去のシーズンのランク期間を進捗率でそろえました。平均増加曲線を使う方法と直近7日間の傾向を過去の誤差で補正する方法を比較し、過去の記録で誤差が小さかった後者を人数予測に使いました。',
    '개인 순위는 점수를 유지한다고 가정해 순위 하락 속도와 상위 두 등급 내 상대적 위치로 각각 예측했습니다. 마지막 저장 시점에는 점수가 61점 올라 예측과 직접 비교할 수 없습니다.': '個人順位はポイントを維持すると仮定し、順位の下降ペースと上位2ランク内での相対的な位置から別々に予測しました。最後の記録では61ポイント増えており、予測と直接比較できません。',
    'GitHub · 초기 화면 코드': 'GitHub・初期画面のコード',
    'Switch 랭크 · 9월 10일 예측': 'Switch版ランク・9月10日の予測',
    '개인 목표 750위 이내': '個人目標は750位以内',
    '상위 두 등급 합계 · 예측 / 마지막 관측': '上位2ランク合計・予測 / 最後の観測',
    '596명 / 627명': '596人 / 627人',
    '16,342점 유지 · 순위 추세 / 상대적 위치': '16,342点維持・順位推移 / 相対位置',
    '365위 / 397위': '365位 / 397位',
    '9월 15일 · 마지막 저장 기록': '9月15日・最後の保存記録',
    '16,403점 · 274위': '16,403ポイント・274位',
    '마지막 관측값은 공식 최종 순위가 아닙니다.': '公式の最終順位ではありません。',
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
      workflowReelAria: '코드 작성과 모델 학습, 웹 화면 구성을 담은 16초 애니메이션',
      focusPipelineAria: '문제 해결 파이프라인',
      relatedKeywordsAria: '관련 키워드',
      skillsMapAria: '프로젝트별 사용 기술',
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
      workflowReelAria: 'コードの記述とモデルの学習、ウェブ画面の構成を紹介する16秒のアニメーション',
      focusPipelineAria: '課題解決パイプライン',
      relatedKeywordsAria: '関連キーワード',
      skillsMapAria: 'プロジェクト別の使用技術',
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

  // Skills by Project 레이어 포커스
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
