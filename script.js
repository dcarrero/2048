// 2048 Minimal — ES-first with simple i18n
(function(){
  const SIZE = 4;
  let board = makeEmpty();
  let score = 0;
  let best = Number(localStorage.getItem('best-2048')||0);
  let lang = localStorage.getItem('lang-2048') || 'es';
  let theme = localStorage.getItem('theme-2048') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  let won = false; // reached 2048
  let continued = false; // user chose to continue
  const history = []; // undo stack

  const els = {
    board: document.getElementById('board'),
    score: document.getElementById('score'),
    best: document.getElementById('best'),
    newGame: document.getElementById('newGame'),
    message: document.getElementById('message'),
    langSelect: document.getElementById('lang'),
    undo: document.getElementById('undo'),
    continueBtn: document.getElementById('continueBtn'),
    themeToggle: document.getElementById('themeToggle'),
    shareBtn: document.getElementById('share'),
    shareX: document.getElementById('shareX'),
    shareFB: document.getElementById('shareFB'),
    shareLI: document.getElementById('shareLI')
  };

  const i18n = {
    es: { title: '2048 — Juego Minimalista', languageLabel: 'Idioma', newGame: 'Nueva partida', undo: 'Deshacer', continue: 'Continuar', theme: 'Tema', themeAuto:'Auto', themeLight:'Claro', themeDark:'Oscuro', score: 'Puntuación', best: 'Record', howToTitle: 'Cómo se juega', howToBody: 'Desliza (móvil) o usa las flechas (PC) para mover las fichas. Cuando dos fichas con el mismo número se tocan, se fusionan en una. Llega a 2048. Puedes reiniciar en cualquier momento.', whatIsTitle: '¿Qué es 2048?', whatIsBody: '2048 es un rompecabezas de tablero 4×4 creado por Gabriele Cirulli en 2014. Combina números potencias de 2 para alcanzar la ficha 2048.', gameOver: 'Juego terminado', win: '¡Has llegado a 2048!', swipe: 'Desliza o usa flechas para mover.', copyright: '© 2025 Juego 2048 minimal — Código local, sin rastreo.' },
    en: { title: '2048 — Minimal Game', languageLabel: 'Language', newGame: 'New game', undo: 'Undo', continue: 'Continue', theme: 'Theme', themeAuto:'Auto', themeLight:'Light', themeDark:'Dark', score: 'Score', best: 'Best', howToTitle: 'How to Play', howToBody: 'Swipe (mobile) or use arrow keys (desktop) to move tiles. When two tiles with the same number touch, they merge. Reach 2048. You can restart anytime.', whatIsTitle: 'What is 2048?', whatIsBody: '2048 is a 4×4 board puzzle by Gabriele Cirulli (2014). Combine powers of 2 to reach the 2048 tile.', gameOver: 'Game over', win: 'You reached 2048!', swipe: 'Swipe or use arrows to move.', copyright: '© 2025 2048 minimal game — Local code, no tracking.' },
    fr: { title: '2048 — Jeu Minimal', languageLabel: 'Langue', newGame: 'Nouvelle partie', undo: 'Annuler', continue: 'Continuer', theme: 'Thème', themeAuto:'Auto', themeLight:'Clair', themeDark:'Sombre', score: 'Score', best: 'Meilleur', howToTitle: 'Comment jouer', howToBody: 'Glissez (mobile) ou utilisez les flèches (PC) pour déplacer les tuiles. Lorsque deux tuiles identiques se touchent, elles fusionnent. Atteignez 2048. Vous pouvez redémarrer à tout moment.', whatIsTitle: "Qu'est‑ce que 2048?", whatIsBody: '2048 est un puzzle sur grille 4×4 créé par Gabriele Cirulli en 2014. Combinez des puissances de 2 pour atteindre la tuile 2048.', gameOver: 'Partie terminée', win: 'Vous avez atteint 2048!', swipe: 'Glissez ou utilisez les flèches pour bouger.', copyright: '© 2025 Jeu 2048 minimal — Code local, sans suivi.' },
    it: { title: '2048 — Gioco Minimal', languageLabel: 'Lingua', newGame: 'Nuova partita', undo: 'Annulla', continue: 'Continua', theme: 'Tema', themeAuto:'Auto', themeLight:'Chiaro', themeDark:'Scuro', score: 'Punteggio', best: 'Migliore', howToTitle: 'Come si gioca', howToBody: 'Scorri (mobile) o usa le frecce (PC) per muovere le tessere. Quando due tessere con lo stesso numero si toccano, si fondono. Raggiungi 2048. Puoi ricominciare in qualsiasi momento.', whatIsTitle: "Che cos'è 2048?", whatIsBody: '2048 è un rompicapo su griglia 4×4 creato da Gabriele Cirulli nel 2014. Combina potenze di 2 per ottenere la tessera 2048.', gameOver: 'Partita finita', win: 'Hai raggiunto 2048!', swipe: 'Scorri o usa le frecce per muovere.', copyright: '© 2025 Gioco 2048 minimal — Codice locale, senza tracciamento.' },
    de: { title: '2048 — Minimales Spiel', languageLabel: 'Sprache', newGame: 'Neues Spiel', undo: 'Rückgängig', continue: 'Weiter', theme: 'Thema', themeAuto:'Auto', themeLight:'Hell', themeDark:'Dunkel', score: 'Punktzahl', best: 'Bestwert', howToTitle: 'So wird gespielt', howToBody: 'Wische (Mobil) oder nutze die Pfeiltasten (PC), um Kacheln zu bewegen. Treffen zwei gleiche Zahlen aufeinander, verschmelzen sie. Erreiche 2048. Du kannst jederzeit neu starten.', whatIsTitle: 'Was ist 2048?', whatIsBody: '2048 ist ein 4×4‑Rasterrätsel von Gabriele Cirulli (2014). Kombiniere Zweierpotenzen, um die 2048‑Kachel zu erreichen.', gameOver: 'Spiel vorbei', win: 'Du hast 2048 erreicht!', swipe: 'Wische oder nutze die Pfeile zum Bewegen.', copyright: '© 2025 2048 Minimal — Lokaler Code, kein Tracking.' },
    pt: { title: '2048 — Jogo Minimal', languageLabel: 'Idioma', newGame: 'Novo jogo', undo: 'Desfazer', continue: 'Continuar', theme: 'Tema', themeAuto:'Auto', themeLight:'Claro', themeDark:'Escuro', score: 'Pontuação', best: 'Melhor', howToTitle: 'Como jogar', howToBody: 'Deslize (móvel) ou use as setas (PC) para mover as peças. Quando duas peças com o mesmo número se tocam, elas se fundem. Chegue a 2048. Você pode reiniciar a qualquer momento.', whatIsTitle: 'O que é 2048?', whatIsBody: '2048 é um quebra‑cabeça em grade 4×4 criado por Gabriele Cirulli em 2014. Combine potências de 2 para alcançar a peça 2048.', gameOver: 'Fim de jogo', win: 'Você alcançou 2048!', swipe: 'Deslize ou use as setas para mover.', copyright: '© 2025 Jogo 2048 minimal — Código local, sem rastreamento.' },
    sv: { title: '2048 — Minimalistiskt spel', languageLabel: 'Språk', newGame: 'Nytt spel', undo: 'Ångra', continue: 'Fortsätt', theme: 'Tema', themeAuto:'Auto', themeLight:'Ljust', themeDark:'Mörkt', score: 'Poäng', best: 'Bästa', howToTitle: 'Så spelar du', howToBody: 'Svep (mobil) eller använd piltangenterna (PC) för att flytta brickor. När två brickor med samma nummer möts, slås de ihop. Nå 2048. Du kan starta om när som helst.', whatIsTitle: 'Vad är 2048?', whatIsBody: '2048 är ett pussel på ett 4×4‑bräde skapat av Gabriele Cirulli 2014. Kombinera tvåpotenser för att nå brickan 2048.', gameOver: 'Spelet är slut', win: 'Du nådde 2048!', swipe: 'Svep eller använd pilarna för att flytta.', copyright: '© 2025 2048 minimal — Lokal kod, ingen spårning.' },
    no: { title: '2048 — Minimalistisk', languageLabel: 'Språk', newGame: 'Nytt spill', undo: 'Angre', continue: 'Fortsett', theme: 'Tema', themeAuto:'Auto', themeLight:'Lyst', themeDark:'Mørkt', score: 'Poeng', best: 'Beste', howToTitle: 'Slik spiller du', howToBody: 'Sveip (mobil) eller bruk piltastene (PC) for å flytte brikker. Når to brikker med samme tall møtes, slås de sammen. Nå 2048. Du kan starte på nytt når som helst.', whatIsTitle: 'Hva er 2048?', whatIsBody: '2048 er et 4×4‑rutenettpuslespill laget av Gabriele Cirulli i 2014. Kombiner to‑potenser for å nå brikken 2048.', gameOver: 'Spillet er over', win: 'Du nådde 2048!', swipe: 'Sveip eller bruk pilene for å flytte.', copyright: '© 2025 2048 minimal — Lokal kode, ingen sporing.' },
    ru: { title: '2048 — Минималистичная игра', languageLabel: 'Язык', newGame: 'Новая игра', undo: 'Отменить', continue: 'Продолжить', theme: 'Тема', themeAuto:'Авто', themeLight:'Светлая', themeDark:'Тёмная', score: 'Счёт', best: 'Рекорд', howToTitle: 'Как играть', howToBody: 'Свайпайте (мобильный) или используйте стрелки (ПК), чтобы двигать плитки. Когда две одинаковые плитки соприкасаются, они объединяются. Доберитесь до 2048. Можно перезапустить в любой момент.', whatIsTitle: 'Что такое 2048?', whatIsBody: '2048 — это головоломка на поле 4×4, созданная Габриэле Чирулли в 2014 году. Комбинируйте степени 2, чтобы получить плитку 2048.', gameOver: 'Игра окончена', win: 'Вы достигли 2048!', swipe: 'Свайпайте или используйте стрелки для движения.', copyright: '© 2025 2048 minimal — Локальный код, без слежки.' },
    ro: { title: '2048 — Joc Minimal', languageLabel: 'Limbă', newGame: 'Joc nou', undo: 'Anulează', continue: 'Continuă', theme: 'Temă', themeAuto:'Auto', themeLight:'Luminos', themeDark:'Întunecat', score: 'Scor', best: 'Cel mai bun', howToTitle: 'Cum se joacă', howToBody: 'Glisează (mobil) sau folosește săgețile (PC) pentru a mișca piesele. Când două piese cu același număr se ating, se combină. Ajungi la 2048. Poți reîncepe oricând.', whatIsTitle: 'Ce este 2048?', whatIsBody: '2048 este un puzzle pe o grilă 4×4 creat de Gabriele Cirulli în 2014. Combină puteri ale lui 2 pentru a obține piesa 2048.', gameOver: 'Joc terminat', win: 'Ai ajuns la 2048!', swipe: 'Glisează sau folosește săgețile pentru mișcare.', copyright: '© 2025 Joc 2048 minimal — Cod local, fără urmărire.' },
    ko: { title: '2048 — 미니멀 게임', languageLabel: '언어', newGame: '새 게임', undo: '실행 취소', continue: '계속', theme: '테마', themeAuto:'자동', themeLight:'라이트', themeDark:'다크', score: '점수', best: '최고', howToTitle: '플레이 방법', howToBody: '스와이프(모바일)하거나 화살표 키(PC)로 타일을 이동하세요. 같은 숫자 타일이 만나면 합쳐집니다. 2048에 도달하세요. 언제든지 다시 시작할 수 있습니다.', whatIsTitle: '2048이란?', whatIsBody: '2048은 2014년 Gabriele Cirulli가 만든 4×4 보드 퍼즐입니다. 2의 거듭제곱을 합쳐 2048 타일을 만드세요.', gameOver: '게임 오버', win: '2048에 도달했습니다!', swipe: '스와이프하거나 화살표로 이동하세요.', copyright: '© 2025 2048 미니멀 — 로컬 코드, 추적 없음.' },
    ja: { title: '2048 — ミニマルゲーム', languageLabel: '言語', newGame: '新しいゲーム', undo: '元に戻す', continue: '続ける', theme: 'テーマ', themeAuto:'自動', themeLight:'ライト', themeDark:'ダーク', score: 'スコア', best: 'ベスト', howToTitle: '遊び方', howToBody: 'スワイプ（モバイル）または矢印キー（PC）でタイルを動かします。同じ数字のタイルが触れると合体します。2048を目指しましょう。いつでもリセットできます。', whatIsTitle: '2048とは？', whatIsBody: '2048は2014年にGabriele Cirulliが作成した4×4のパズルです。2の累乗を組み合わせて2048のタイルを作ります。', gameOver: 'ゲームオーバー', win: '2048に到達！', swipe: 'スワイプまたは矢印キーで移動。', copyright: '© 2025 2048 ミニマル — ローカルコード、追跡なし。' },
    zh: { title: '2048 — 极简小游戏', languageLabel: '语言', newGame: '新游戏', undo: '撤销', continue: '继续', theme: '主题', themeAuto:'自动', themeLight:'浅色', themeDark:'深色', score: '分数', best: '最佳', howToTitle: '玩法', howToBody: '在手机上滑动，或在电脑上使用方向键移动方块。两个相同数字相碰会合并。目标是 2048。你可随时重新开始。', whatIsTitle: '什么是 2048？', whatIsBody: '2048 是 Gabriele Cirulli 于 2014 年制作的 4×4 网格益智游戏。合成 2 的幂次方，直至获得 2048 方块。', gameOver: '游戏结束', win: '你达到了 2048！', swipe: '滑动或用方向键移动。', copyright: '© 2025 2048 极简 — 本地代码，无跟踪。' }
  };

  // Ensure sound/haptics labels exist for all languages
  const i18nExtras = {
    es:{ share:'Compartir', shareCopied:'Enlace copiado', shareOnX:'Compartir en X', shareOnFB:'Compartir en Facebook', shareOnLI:'Compartir en LinkedIn'},
    en:{ share:'Share', shareCopied:'Link copied', shareOnX:'Share on X', shareOnFB:'Share on Facebook', shareOnLI:'Share on LinkedIn'},
    fr:{ share:'Partager', shareCopied:'Lien copié', shareOnX:'Partager sur X', shareOnFB:'Partager sur Facebook', shareOnLI:'Partager sur LinkedIn'},
    it:{ share:'Condividi', shareCopied:'Link copiato', shareOnX:'Condividi su X', shareOnFB:'Condividi su Facebook', shareOnLI:'Condividi su LinkedIn'},
    de:{ share:'Teilen', shareCopied:'Link kopiert', shareOnX:'Auf X teilen', shareOnFB:'Auf Facebook teilen', shareOnLI:'Auf LinkedIn teilen'},
    pt:{ share:'Compartilhar', shareCopied:'Link copiado', shareOnX:'Compartilhar no X', shareOnFB:'Compartilhar no Facebook', shareOnLI:'Compartilhar no LinkedIn'},
    sv:{ share:'Dela', shareCopied:'Länk kopierad', shareOnX:'Dela på X', shareOnFB:'Dela på Facebook', shareOnLI:'Dela på LinkedIn'},
    no:{ share:'Del', shareCopied:'Lenke kopiert', shareOnX:'Del på X', shareOnFB:'Del på Facebook', shareOnLI:'Del på LinkedIn'},
    ru:{ share:'Поделиться', shareCopied:'Ссылка скопирована', shareOnX:'Поделиться в X', shareOnFB:'Поделиться в Facebook', shareOnLI:'Поделиться в LinkedIn'},
    ro:{ share:'Distribuie', shareCopied:'Link copiat', shareOnX:'Distribuie pe X', shareOnFB:'Distribuie pe Facebook', shareOnLI:'Distribuie pe LinkedIn'},
    ko:{ share:'공유', shareCopied:'링크가 복사되었습니다', shareOnX:'X에 공유', shareOnFB:'Facebook에 공유', shareOnLI:'LinkedIn에 공유'},
    ja:{ share:'共有', shareCopied:'リンクをコピーしました', shareOnX:'Xで共有', shareOnFB:'Facebookで共有', shareOnLI:'LinkedInで共有'},
    zh:{ share:'分享', shareCopied:'链接已复制', shareOnX:'在 X 上分享', shareOnFB:'在 Facebook 上分享', shareOnLI:'在 LinkedIn 上分享'}
  };
  Object.keys(i18nExtras).forEach(k=>{ Object.assign(i18n[k]||{}, i18nExtras[k]); });

  function applyI18n(){
    const dict = i18n[lang] || i18n.es;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      if(dict[key]) el.innerHTML = dict[key];
    });
    els.langSelect.value = lang;
    // Update aria-labels for share buttons without touching inner HTML (icons)
    if(els.shareBtn){
      const v = dict.share || 'Share';
      els.shareBtn.setAttribute('aria-label', v);
      els.shareBtn.setAttribute('title', v);
    }
    if(els.shareX){
      const v = dict.shareOnX || 'Share on X';
      els.shareX.setAttribute('aria-label', v);
      els.shareX.setAttribute('title', v);
    }
    if(els.shareFB){
      const v = dict.shareOnFB || 'Share on Facebook';
      els.shareFB.setAttribute('aria-label', v);
      els.shareFB.setAttribute('title', v);
    }
    if(els.shareLI){
      const v = dict.shareOnLI || 'Share on LinkedIn';
      els.shareLI.setAttribute('aria-label', v);
      els.shareLI.setAttribute('title', v);
    }
  }

  function makeEmpty(){
    return Array.from({length:SIZE}, ()=>Array(SIZE).fill(0));
  }

  function spawn(count=1){
    const spawned = [];
    for(let c=0;c<count;c++){
      const empty = [];
      for(let r=0;r<SIZE;r++) for(let k=0;k<SIZE;k++) if(board[r][k]===0) empty.push([r,k]);
      if(empty.length===0) return spawned;
      const [r,k] = empty[(Math.random()*empty.length)|0];
      board[r][k] = Math.random()<0.9 ? 2 : 4;
      spawned.push([r,k]);
    }
    return spawned;
  }

  function setMessage(text){
    els.message.textContent = text || '';
  }

  function render(changedSet){
    els.board.innerHTML = '';
    for(let r=0;r<SIZE;r++){
      for(let c=0;c<SIZE;c++){
        const v = board[r][c];
        const cell = document.createElement('div');
        cell.className = 'cell' + (v?` v-${v}`:'');
        cell.textContent = v?String(v):'';
        if(v){
          const st = tileStyleFor(v);
          cell.style.background = st.bg;
          cell.style.color = st.fg;
        }
        if(changedSet && changedSet.has(`${r},${c}`)) cell.classList.add('pop');
        els.board.appendChild(cell);
      }
    }
    els.score.textContent = String(score);
    els.best.textContent = String(best);
  }

  function compressAndMerge(line){
    const arr = line.filter(v=>v!==0);
    let gain = 0;
    for(let i=0;i<arr.length-1;i++){
      if(arr[i]!==0 && arr[i]===arr[i+1]){
        arr[i] *= 2;
        gain += arr[i];
        arr[i+1] = 0;
        i++;
      }
    }
    const compressed = arr.filter(v=>v!==0);
    while(compressed.length<SIZE) compressed.push(0);
    return { line: compressed, gain };
  }

  function rotate(times){
    // rotate board clockwise 'times' times
    while(times-->0){
      const nb = makeEmpty();
      for(let r=0;r<SIZE;r++) for(let c=0;c<SIZE;c++) nb[c][SIZE-1-r] = board[r][c];
      board = nb;
    }
  }

  function move(dir){
    // dir: 'left'|'right'|'up'|'down'
    if(won && !continued) return false;
    const snapshot = deepCopy(board);
    let rotated = 0;
    if(dir==='up'){ rotated=3; }
    else if(dir==='right'){ rotated=2; }
    else if(dir==='down'){ rotated=1; }
    rotate(rotated);

    let moved = false; let gained=0;
    for(let r=0;r<SIZE;r++){
      const row = board[r].slice();
      const {line, gain} = compressAndMerge(row);
      gained += gain;
      if(!arraysEqual(line, board[r])){ moved = true; board[r] = line; }
    }
    rotate((4-rotated)%4);

    if(moved){
      history.push({board: snapshot, score});
      if(history.length>50) history.shift();
      score += gained;
      if(score>best){ best = score; localStorage.setItem('best-2048', String(best)); }
      const changed = new Set();
      for(let r=0;r<SIZE;r++) for(let c=0;c<SIZE;c++) if(board[r][c]!==snapshot[r][c]) changed.add(`${r},${c}`);
      const spawned = spawn(1) || [];
      spawned.forEach(([r,c])=>changed.add(`${r},${c}`));
      render(changed);
      checkState();
    }
    return moved;
  }

  function arraysEqual(a,b){
    if(a.length!==b.length) return false;
    for(let i=0;i<a.length;i++) if(a[i]!==b[i]) return false;
    return true;
  }

  function anyMovesLeft(){
    // empty cell exists
    for(let r=0;r<SIZE;r++) for(let c=0;c<SIZE;c++) if(board[r][c]===0) return true;
    // adjacent equal
    for(let r=0;r<SIZE;r++) for(let c=0;c<SIZE;c++){
      const v = board[r][c];
      if(r+1<SIZE && board[r+1][c]===v) return true;
      if(c+1<SIZE && board[r][c+1]===v) return true;
    }
    return false;
  }

  function checkState(){
    const dict = i18n[lang]||i18n.es;
    if(!won){
      for(let r=0;r<SIZE;r++) for(let c=0;c<SIZE;c++) if(board[r][c]===2048) won = true;
      if(won){
        setMessage(dict.win);
        els.continueBtn.hidden = false;
        return;
      }
    }
    if(!anyMovesLeft()) setMessage(dict.gameOver);
  }

  function reset(){
    board = makeEmpty();
    score = 0;
    won = false; continued = false; els.continueBtn.hidden = true; history.length = 0;
    setMessage((i18n[lang]||i18n.es).swipe);
    spawn(2);
    render();
  }

  // Inputs: keyboard
  window.addEventListener('keydown', (e)=>{
    const k = e.key;
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','a','d','w','s','A','D','W','S'].includes(k)){
      e.preventDefault();
      const map = {ArrowLeft:'left', a:'left', A:'left', ArrowRight:'right', d:'right', D:'right', ArrowUp:'up', w:'up', W:'up', ArrowDown:'down', s:'down', S:'down'};
      move(map[k]);
    }
    if(k==='r' || k==='R'){ reset(); }
  });

  // Inputs: touch
  let touchStart = null;
  els.board.addEventListener('touchstart', (e)=>{
    const t = e.changedTouches[0];
    touchStart = {x:t.clientX, y:t.clientY};
  }, {passive:true});
  els.board.addEventListener('touchend', (e)=>{
    if(!touchStart) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.x;
    const dy = t.clientY - touchStart.y;
    const adx = Math.abs(dx), ady = Math.abs(dy);
    const TH = 24; // threshold in px
    if(Math.max(adx,ady) < TH){ touchStart=null; return; }
    if(adx>ady){ move(dx>0 ? 'right' : 'left'); }
    else { move(dy>0 ? 'down' : 'up'); }
    touchStart = null;
  }, {passive:true});

  // Buttons
  els.newGame.addEventListener('click', reset);
  if(els.undo){
    els.undo.addEventListener('click', ()=>{
      const prev = history.pop();
      if(!prev) return;
      board = deepCopy(prev.board);
      score = prev.score;
      won = false; setMessage('');
      render();
    });
  }
  if(els.continueBtn){
    els.continueBtn.addEventListener('click', ()=>{
      continued = true; els.continueBtn.hidden = true; setMessage('');
    });
  }
  function applyTheme(){
    if(theme==='dark'){ document.documentElement.setAttribute('data-theme','dark'); }
    else { document.documentElement.setAttribute('data-theme','light'); }
    localStorage.setItem('theme-2048', theme);
    if(els.themeToggle) els.themeToggle.checked = (theme==='dark');
  }

  if(els.themeToggle){
    els.themeToggle.checked = (theme==='dark');
    els.themeToggle.addEventListener('change', (e)=>{
      theme = e.target.checked ? 'dark' : 'light';
      applyTheme();
    });
  }
  // Sound & haptics setup (default ON unless explicitly disabled)
  let soundEnabled = localStorage.getItem('sound-2048') !== '0';
  let hapticsEnabled = localStorage.getItem('haptics-2048') !== '0';
  if(els.soundToggle){ els.soundToggle.checked = soundEnabled; els.soundToggle.addEventListener('change', (e)=>{ soundEnabled = e.target.checked; localStorage.setItem('sound-2048', soundEnabled ? '1':'0'); ensureAudio(); }); }
  if(els.hapticsToggle){ els.hapticsToggle.checked = hapticsEnabled; els.hapticsToggle.addEventListener('change', (e)=>{ hapticsEnabled = e.target.checked; localStorage.setItem('haptics-2048', hapticsEnabled ? '1':'0'); }); }
  function shareText(){
    const dict = i18n[lang] || i18n.es;
    const url = 'https://2048.colorvivo.com';
    const text = `${dict.score||'Score'}: ${score} — ${(dict.best||'Best')}: ${best}`;
    return {text, url, dict};
  }

  if(els.shareBtn){ els.shareBtn.addEventListener('click', async ()=>{
    const dict = i18n[lang] || i18n.es;
    const {text, url} = shareText();
    try{
      if(navigator.share){ await navigator.share({title:'2048', text, url}); }
      else if(navigator.clipboard){ await navigator.clipboard.writeText(`${text} — ${url}`); }
      else { prompt('Copy this:', `${text} — ${url}`); }
      setMessage(dict.shareCopied || 'Copied');
    }catch{}
  }); }

  function popupShare(href){ window.open(href, '_blank', 'noopener'); }
  if(els.shareX){ els.shareX.addEventListener('click', ()=>{
    const {text, url, dict} = shareText();
    const u = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    popupShare(u);
  }); }
  if(els.shareFB){ els.shareFB.addEventListener('click', ()=>{
    const {text, url} = shareText();
    const u = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`;
    popupShare(u);
  }); }
  if(els.shareLI){ els.shareLI.addEventListener('click', ()=>{
    const {url} = shareText();
    const u = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    popupShare(u);
  }); }
  els.langSelect.addEventListener('change', (e)=>{
    lang = e.target.value;
    localStorage.setItem('lang-2048', lang);
    applyI18n();
    render();
    setMessage((i18n[lang]||i18n.es).swipe);
  });

  // Init
  applyI18n();
  applyTheme();
  reset();
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('service-worker.js').catch(()=>{});
  }

  // (sound/vibration removed per request)

  function deepCopy(b){ return b.map(row=>row.slice()); }

  // Dynamic tile color: blue → violet (128–512) → deep red (1024–2048)
  function tileStyleFor(v){
    const exp = Math.log2(v); // 2→1, 4→2, ..., 2048→11
    const maxExp = 11; // target up to 2048
    const t = Math.min(1, Math.max(0, (exp-1)/(maxExp-1)));
    // Piecewise hue mapping to bias 128–512 into violet
    // segments: [0–0.5]=blue→indigo, [0.5–0.8]=indigo→violet, [0.8–1]=violet→red
    let hue;
    if(t < 0.5){
      hue = lerp(220, 255, t/0.5);
    } else if(t < 0.8){
      hue = lerp(255, 290, (t-0.5)/0.3);
    } else {
      hue = lerp(290, 355, (t-0.8)/0.2);
    }
    const sat = Math.round(lerp(68, 95, Math.pow(t, 0.85))); // richer with value
    const light = lerp(64, 42, Math.pow(t, 0.9)); // darker with higher values
    const base = `hsl(${hue.toFixed(1)} ${sat}% ${light}%)`;
    const hi = `hsl(${hue.toFixed(1)} ${Math.min(100, sat+6)}% ${Math.min(96, light+10)}%)`;
    const lo = `hsl(${hue.toFixed(1)} ${Math.max(0, sat-4)}% ${Math.max(0, light-6)}%)`;
    const bg = `linear-gradient(135deg, ${hi} 0%, ${base} 40%, ${lo} 100%)`;
    const fg = (t >= 0.45) ? '#fff' : '#222';
    return { bg, fg };
  }
  function lerp(a,b,t){ return a + (b-a)*t; }
})();
