(() => {
  'use strict';

  const facts = [
    ['Curiosidade', 'De onde vem a palavra teocracia?', 'Do grego. Theós significa “deus” e krátos, “poder”. A palavra designa o governo fundamentado na autoridade divina.'],
    ['Curiosidade', 'Qual é o menor Estado independente do mundo?', 'O Vaticano. Seu território fica dentro de Roma, e o papa exerce a soberania sobre essa cidade-Estado.'],
    ['Curiosidade', 'Uma teocracia pode ter eleições?', 'Pode. No Irã, o voto popular convive com instituições religiosas que participam das decisões políticas e da supervisão eleitoral.'],
    ['Curiosidade', 'O que ligava o faraó à ordem do Egito?', 'Na tradição egípcia, o faraó tinha caráter divino e devia preservar a ordem do mundo. A religião também legitimava sua autoridade política.'],
    ['Curiosidade', 'Ter uma religião oficial basta para definir uma teocracia?', 'É preciso examinar quem governa, como as leis são decididas e de onde vem a legitimidade. O reconhecimento oficial de uma religião, sozinho, é insuficiente.'],
    ['Mito', '“Um Estado laico proíbe religiões.”', 'Falso. A laicidade permite proteger tanto a prática de diferentes religiões quanto a escolha de viver sem religião.'],
    ['Mito', '“Todas as teocracias funcionam da mesma maneira.”', 'Falso. A eleição do papa pelos cardeais e a combinação de voto popular e autoridade religiosa no Irã mostram arranjos institucionais distintos.'],
    ['Mito', '“Pessoas religiosas não podem participar da política em um Estado laico.”', 'Falso. Pessoas com ou sem religião podem participar da vida política segundo as regras constitucionais. A laicidade regula a atuação do poder público.']
  ];

  const glossary = [
    ['Aiatolá', 'Título de autoridade religiosa de alta posição em tradições do islamismo xiita.', 'No Irã, “aiatolá” é um título religioso. “Líder Supremo” designa um cargo do Estado.'],
    ['Clero', 'Conjunto das pessoas que exercem funções religiosas reconhecidas por determinada tradição.', 'Na Igreja Católica, bispos, padres e diáconos integram o clero.'],
    ['Doutrina', 'Conjunto articulado de ensinamentos, crenças ou princípios.', 'Uma doutrina religiosa pode orientar a conduta dos fiéis e, em certos sistemas, a produção de leis.'],
    ['Estado confessional', 'Estado que reconhece oficialmente uma religião.', 'Para saber quem decide as leis, é necessário examinar as instituições políticas de cada país.'],
    ['Laicidade', 'Princípio de separação institucional entre o Estado e as organizações religiosas.', 'No Brasil, pessoas de crenças diferentes podem exigir do poder público a proteção de seus direitos.'],
    ['Legitimidade', 'Reconhecimento de que uma autoridade tem o direito de governar ou de tomar determinada decisão.', 'Para Weber, esse reconhecimento pode se apoiar em tradições, qualidades pessoais ou regras formais.'],
    ['Liberdade religiosa', 'Direito de adotar, praticar, mudar ou deixar uma religião, incluindo a liberdade de não ter crença religiosa.', 'Abrange a decisão pessoal de frequentar um culto ou de deixar de frequentá-lo.'],
    ['Monarquia eletiva', 'Forma de monarquia na qual um processo de eleição define o soberano.', 'No Vaticano, o papa é escolhido pelos cardeais eleitores reunidos em conclave.'],
    ['Pluralismo', 'Reconhecimento da coexistência de diferentes grupos, ideias, crenças e modos de vida.', 'Uma escola pode abrir o debate a estudantes de diferentes religiões e também aos que não seguem nenhuma.'],
    ['República', 'Forma de governo em que a chefia do Estado é exercida como função pública, sem transmissão hereditária do cargo.', 'As repúblicas podem adotar eleições e instituições muito distintas entre si.'],
    ['Soberania', 'Autoridade política suprema de um Estado sobre seu território e independência diante de outros Estados.', 'A pequena extensão territorial do Vaticano é compatível com sua condição de Estado soberano.'],
    ['Teocracia', 'Organização política em que a autoridade religiosa ocupa lugar central na legitimação ou no exercício do governo.', 'Para identificá-la, observe a relação entre autoridades religiosas, decisões políticas e leis.']
  ];

  const questions = [
    ['Qual é o significado etimológico de teocracia?', ['Governo dos cidadãos', 'Governo de Deus', 'Governo dos anciãos', 'Governo dos juízes'], 1, 'Theós significa “deus” e krátos, “poder”. Os termos gregos explicam o sentido de teocracia.'],
    ['Quem exerce a autoridade soberana do Vaticano?', ['O presidente da Itália', 'O Colégio de Cardeais', 'O governador de Roma', 'O papa'], 3, 'O papa é o soberano da Cidade do Vaticano. Os cardeais eleitores escolhem o papa em conclave.'],
    ['Em que ano ocorreu a Revolução Iraniana?', ['1979', '1929', '1988', '1870'], 0, 'A revolução de 1979 levou ao fim da monarquia do xá e ao estabelecimento da República Islâmica.'],
    ['O Brasil possui uma religião oficial?', ['Sim, o catolicismo', 'Cada estado pode definir a sua', 'Não, o Estado é laico', 'A religião da maioria é oficial'], 2, 'A Constituição protege a liberdade de crença e impede o poder público de estabelecer cultos ou igrejas.'],
    ['Reconhecer uma religião oficial torna um Estado teocrático?', ['Sim, a presença de religião oficial é suficiente', 'Não, depende do papel da autoridade religiosa no poder', 'Sim, desde que a religião seja majoritária', 'Apenas quando a chefia de Estado é hereditária'], 1, 'Um Estado pode ser confessional e manter as decisões governamentais sob responsabilidade de instituições civis.'],
    ['Quem formulou os três tipos ideais de dominação legítima?', ['Émile Durkheim', 'Karl Marx', 'Alexis de Tocqueville', 'Max Weber'], 3, 'Max Weber distinguiu a dominação tradicional, a carismática e a legal-racional.'],
    ['Qual dispositivo protege a liberdade de consciência e de crença no Brasil?', ['Art. 5º, inciso VI', 'Art. 19, inciso I', 'Art. 5º, inciso IX', 'Art. 1º, inciso V'], 0, 'O art. 5º, VI, protege expressamente a consciência, a crença e o exercício dos cultos. O art. 19, I, trata de limites impostos ao poder público.'],
    ['O que distingue principalmente o Estado teocrático do Estado laico?', ['A quantidade de religiões praticadas pela população', 'A existência de eleições nacionais periódicas', 'O papel institucional da autoridade religiosa no poder político', 'O tamanho das comunidades religiosas'], 2, 'A diferença está em como Estado e religião se relacionam na legitimação do poder e na organização das instituições.']
  ];

  const prompts = [
    ['Como conciliar crenças religiosas e diversidade social?', 'Imagine uma sala com estudantes de diferentes tradições. Que regra comum permitiria a cada um expressar sua convicção?'],
    ['Como o Estado pode proteger diferentes crenças?', 'Pense em locais de culto de duas comunidades, uma majoritária e outra minoritária. Como garantir a ambas proteção equivalente?'],
    ['Quais são os limites entre autoridade religiosa e política?', 'Quem pode orientar os fiéis de uma comunidade? Quem pode criar uma obrigação que vale para toda a população?'],
    ['Por que a liberdade de consciência importa?', 'Considere alguém que muda de religião ou deixa de seguir uma. Quais escolhas essa pessoa deve poder fazer livremente?']
  ];

  const shapes = {
    book: '<path d="M3 5c4-1 6 0 9 2 3-2 6-3 9-2v13c-3-1-6 0-9 2-3-2-6-3-9-2z"/><path d="M12 7v13"/>',
    reveal: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    reset: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
    flip: '<path d="M5 7h10a4 4 0 0 1 4 4M5 7l3-3M5 7l3 3M19 17H9a4 4 0 0 1-4-4m14 4-3 3m3-3-3-3"/>',
    link: '<path d="M14 3h7v7M21 3l-11 11"/><path d="M10 6H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-5"/>',
    left: '<path d="m14 6-6 6 6 6"/>',
    right: '<path d="m10 6 6 6-6 6"/>',
    more: '<path d="M12 5v14M5 12h14"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 3-3 5 5"/>'
  };
  const icon = name => '<svg class="lr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + shapes[name] + '</svg>';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const plain = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const initial = value => plain(value)[0].toUpperCase();
  const digits = value => String(value).padStart(2, '0');
  const root = (n, html, print) => '<section class="lr lr-' + n + (print ? ' lr-print' : '') + '">' + html + '</section>';
  const button = (action, text, opts='') => '<button type="button" data-lr="' + action + '" ' + opts + '>' + text + '</button>';
  const glossaryState = { query:'', letter:'', selected:0 };
  const flipped = new Set();
  const quiz = { index:0, choices:[], finished:false };
  let promptIndex = 0;
  const references = { category:'sources', page:0 };

  function factCards(print) {
    const cards = facts.map(([type, question, answer], i) => {
      if (print) return '<div class="lr-print-item"><small>' + type + '</small><b>' + question + '</b><p>' + answer + '</p></div>';
      const open = flipped.has(i);
      return '<button type="button" class="lr-plaque' + (open ? ' open' : '') + '" data-lr="flip" data-key="' + i + '" aria-label="' + esc((open ? 'Voltar à pergunta. ' : 'Revelar resposta. ') + question) + '" aria-pressed="' + open + '">' +
        '<span class="lr-plaque-top"><span>' + type + ' ' + digits(type === 'Mito' ? i-4 : i+1) + '</span>' + icon('flip') + '</span>' +
        '<span class="lr-plaque-face">' + (open ? answer : question) + '</span></button>';
    }).join('');
    return '<div class="' + (print ? 'lr-print-grid' : 'lr-plaques') + '">' + cards + '</div>';
  }

  function filteredTerms() {
    return glossary.map(([term], index) => ({term,index})).filter(({term}) =>
      (!glossaryState.letter || initial(term) === glossaryState.letter) && plain(term).includes(plain(glossaryState.query))
    );
  }
  function bookPages() {
    const entries = filteredTerms();
    if (!entries.some(item => item.index === glossaryState.selected)) glossaryState.selected = entries[0]?.index ?? -1;
    const entry = glossary[glossaryState.selected];
    return '<div class="lr-book-index"><div class="lr-kicker">Índice de termos</div><div class="lr-term-list">' +
      entries.map(({term,index}) => button('term', esc(term), 'data-key="' + index + '" aria-pressed="' + (index === glossaryState.selected) + '"')).join('') +
      (entries.length ? '' : '<p class="lr-empty">Nenhum termo encontrado.</p>') +
      '</div></div><div class="lr-book-page" aria-live="polite">' + (entry ?
        '<div class="lr-page-header"><span class="lr-kicker">Verbete</span><span>' + digits(glossaryState.selected+1) + ' / 12</span></div>' +
        '<h3>' + entry[0] + '</h3><p class="lr-definition">' + entry[1] + '</p><div class="lr-example"><span class="lr-kicker">Em contexto</span><p>' + entry[2] + '</p></div>' :
        '<div class="lr-empty"><h3>Nenhum resultado</h3><p>Tente outro termo ou limpe os filtros para consultar o índice completo.</p>' + button('clear','Limpar filtros','class="lr-text-btn"') + '</div>') + '</div>';
  }
  function glossaryView(print) {
    if (print) return '<div class="lr-print-grid lr-glossary-print">' + glossary.map(([term,def]) => '<div class="lr-print-item"><b>' + term + '</b><p>' + def + '</p></div>').join('') + '</div>';
    const letters = [...new Set(glossary.map(([term]) => initial(term)))];
    return '<div class="lr-glossary-top"><label class="lr-search">' + icon('search') + '<input type="search" data-lr-search aria-label="Buscar termo no glossário" value="' + esc(glossaryState.query) + '" placeholder="Buscar um termo"></label>' +
      '<div class="lr-alphabet" role="group" aria-label="Filtrar por letra inicial">' +
      ['',...letters].map(letter => button('letter', letter || 'Todos','data-letter="' + letter + '" aria-pressed="' + (letter===glossaryState.letter) + '"')).join('') +
      '</div></div><div class="lr-book" data-lr-book>' + bookPages() + '</div>';
  }

  function totals() {
    const correct = quiz.choices.filter((choice,index) => choice === questions[index][2]).length;
    const shown = quiz.choices.filter(choice => choice === 'revealed').length;
    return {correct,shown,wrong:quiz.choices.length-correct-shown};
  }
  function quizView(print) {
    if (print) return '<div class="lr-print-grid">' + questions.map(([q,options,answer],i) => '<div class="lr-print-item"><small>Questão ' + digits(i+1) + '</small><b>' + q + '</b><p>' + options[answer] + '.</p></div>').join('') + '</div>';
    const {correct,shown,wrong} = totals();
    if (quiz.finished) return '<div class="lr-score" aria-live="polite"><div class="lr-score-number"><span class="lr-kicker">Desempenho da turma</span><strong>' + correct + '<small> / 8</small></strong><span>respostas corretas</span></div><div class="lr-score-copy"><h3>Quiz concluído</h3><p>' +
      (correct===8 ? 'A turma acertou todas as questões. Escolham uma delas e expliquem o raciocínio com um exemplo histórico.' : 'Para revisar, escolham uma questão e expliquem como as instituições estudadas sustentam a resposta.') + '</p><div class="lr-score-details"><span>Acertos <b>' + correct + '</b></span><span>Erros <b>' + wrong + '</b></span><span>Reveladas <b>' + shown + '</b></span></div>' + button('reset',icon('reset')+'Reiniciar quiz','class="lr-btn lr-solid"') + '</div></div>';
    const [question,options,answer,explanation] = questions[quiz.index];
    const choice = quiz.choices[quiz.index], locked = choice !== undefined;
    const status = choice==='revealed'?'Resposta revelada':choice===answer?'Resposta correta':'Resposta incorreta';
    return '<div class="lr-quiz"><div class="lr-quiz-top"><span class="lr-kicker">Questão ' + digits(quiz.index+1) + ' / 08</span><div class="lr-segments" role="progressbar" aria-label="Questões concluídas" aria-valuemin="0" aria-valuemax="8" aria-valuenow="' + quiz.choices.length + '">' +
      questions.map((_,i)=>'<i class="' + (i<quiz.choices.length?'done':i===quiz.index?'current':'') + '"></i>').join('') + '</div><span class="lr-quiz-total">' + correct + ' / 8 acertos</span></div>' +
      '<h3 class="lr-question">' + question + '</h3><div class="lr-options">' + options.map((option,index) => {
        const tag = locked && index===answer ? 'correta' : locked && index===choice ? 'incorreta' : '';
        return button('answer','<span class="lr-choice-letter">' + (tag==='correta'?icon('check'):'ABCD'[index]) + '</span><span>' + option + '</span>' + (tag?'<span class="lr-sr-only">, alternativa '+tag+'</span>':''), 'data-key="' + index + '" class="lr-option ' + tag + '" ' + (locked?'disabled':''));
      }).join('') + '</div>' +
      '<div class="lr-quiz-footer">' + (locked ? '<p aria-live="polite" class="lr-feedback"><strong>' + status + '.</strong> ' + explanation + '</p>' +
        button('next',quiz.index===questions.length-1?'Ver desempenho':'Próxima questão','class="lr-btn lr-solid"') :
        button('reveal',icon('reveal')+'Revelar resposta','class="lr-btn"') + button('reset',icon('reset')+'Reiniciar quiz','class="lr-text-btn"')) + '</div></div>';
  }

  function reflection(print) {
    const quotation = 'Conhecer diferentes formas de poder é fundamental para compreender a sociedade e respeitar sua diversidade.';
    const closing = '<div class="lr-closing"><div class="lr-closing-arch" aria-hidden="true"></div><div class="lr-closing-inner"><span class="lr-ornament" aria-hidden="true">❖</span><blockquote>“' + quotation + '”</blockquote><span class="lr-thanks">Obrigado pela atenção.</span></div></div>';
    if (print) return '<div class="lr-reflection">' + closing + '<div class="lr-discussion"><div class="lr-kicker">Perguntas para reflexão</div><ol>' + prompts.map(([q])=>'<li>'+q+'</li>').join('')+'</ol></div></div>';
    return '<div class="lr-reflection">' + closing + '<div class="lr-discussion"><div class="lr-page-header"><span class="lr-kicker">Para discutir em sala</span><span>' + digits(promptIndex+1) + ' / 04</span></div><div class="lr-current-prompt" aria-live="polite"><h3>' + prompts[promptIndex][0] + '</h3><p>' + prompts[promptIndex][1] + '</p></div><div class="lr-prompt-nav" role="group" aria-label="Escolher pergunta para reflexão">' +
      prompts.map((_,i) => button('prompt', digits(i+1), 'data-key="'+i+'" aria-label="Selecionar pergunta '+(i+1)+'" aria-pressed="'+(promptIndex===i)+'"')).join('') + '</div></div></div>';
  }

  function sourceRecords(category) {
    const list = category==='sources' ? window.DECK?.sources : window.ART_CREDITS;
    return (list || []).map(item => ({
      title:item.name, url:item.url, provider:category==='sources' ? item.source : item.author,
      description:category==='sources' ? item.note : item.license
    }));
  }
  function safeUrl(url) {
    try {
      const target = new URL(url);
      return ['http:','https:'].includes(target.protocol) ? esc(target.href) : '';
    } catch { return ''; }
  }
  function referenceList(print) {
    const groups = [['sources','Fontes de pesquisa'],['art','Créditos visuais']];
    const date = esc(window.DECK?.consultation || '');
    if (print) return '<div class="lr-reference-print">' + groups.map(([id,title])=>'<section><h3>'+title+'</h3><ul>'+sourceRecords(id).map(r=>'<li>'+(safeUrl(r.url)?'<a href="'+safeUrl(r.url)+'">'+esc(r.title)+'</a>':esc(r.title))+' · '+esc(r.provider)+(id==='art'&&r.description?' · '+esc(r.description):'')+'</li>').join('')+'</ul></section>').join('')+'</div><p class="lr-accessed">Consulta em '+date+'.</p>';
    const rows = sourceRecords(references.category);
    const pages = Math.max(1,Math.ceil(rows.length/4));
    references.page=Math.min(references.page,pages-1);
    return '<div class="lr-refs-top"><div class="lr-tabs" role="group" aria-label="Tipo de referência">' +
      groups.map(([id,title]) => button('category',icon(id==='sources'?'book':'image')+title,'data-category="'+id+'" aria-pressed="'+(id===references.category)+'"')).join('') +
      '</div><span class="lr-accessed">Consulta em '+date+'</span></div><div class="lr-source-grid">' +
      rows.slice(references.page*4,references.page*4+4).map(row=>{
        const url=safeUrl(row.url);
        const tag=url?'a':'article';
        return '<'+tag+' class="lr-source" '+(url?'href="'+url+'" target="_blank" rel="noopener noreferrer"':'')+'><div class="lr-source-top"><span class="lr-kicker">'+esc(row.provider)+'</span>'+(url?icon('link'):'')+'</div><h3>'+esc(row.title)+'</h3>'+(row.description?'<p>'+esc(row.description)+'</p>':'')+'</'+tag+'>';
      }).join('') + '</div>' +
      '<div class="lr-page-controls">'+button('ref-prev',icon('left'),'class="lr-round" aria-label="Página anterior das referências" '+(references.page===0?'disabled':''))+
      '<span aria-live="polite">Página '+(references.page+1)+' de '+pages+'</span>'+button('ref-next',icon('right'),'class="lr-round" aria-label="Próxima página das referências" '+(references.page+1>=pages?'disabled':''))+'</div>';
  }
  const views = {16:factCards,17:glossaryView,18:quizView,19:reflection,20:referenceList};
  function render(n, printing=false) {
    return views[n] ? root(n,views[n](printing),printing) : '';
  }
  function bind(n, container) {
    const section = container.matches?.('.lr-'+n) ? container : container.querySelector('.lr-'+n);
    if (!section || section.classList.contains('lr-print') || section.dataset.lrBound) return;
    section.dataset.lrBound='true';
    const refresh = (selector='') => {
      section.innerHTML=views[n](false);
      if (selector) section.querySelector(selector)?.focus({preventScroll:true});
    };
    section.addEventListener('input', event=>{
      if (!event.target.matches('[data-lr-search]')) return;
      glossaryState.query=event.target.value;
      section.querySelector('[data-lr-book]').innerHTML=bookPages();
    });
    section.addEventListener('click', event=>{
      const control=event.target.closest('button[data-lr]');
      if (!control || !section.contains(control) || control.disabled) return;
      const action=control.dataset.lr, key=Number(control.dataset.key);
      switch (action) {
        case 'flip':
          if (flipped.has(key)) flipped.delete(key); else flipped.add(key);
          refresh('[data-lr="flip"][data-key="'+key+'"]'); break;
        case 'term':
          glossaryState.selected=key;
          refresh('[data-lr="term"][data-key="'+key+'"]'); break;
        case 'letter':
          glossaryState.letter=control.dataset.letter;
          glossaryState.query='';
          refresh('[data-letter="'+glossaryState.letter+'"]'); break;
        case 'clear':
          Object.assign(glossaryState,{query:'',letter:'',selected:0});refresh('[data-lr-search]');break;
        case 'answer':
        case 'reveal':
          if (quiz.choices[quiz.index]===undefined) quiz.choices[quiz.index]=action==='answer'?key:'revealed';
          refresh('[data-lr="next"]');break;
        case 'next':
          if (quiz.choices[quiz.index]===undefined) return;
          if (quiz.index===questions.length-1) quiz.finished=true; else quiz.index++;
          refresh(quiz.finished?'[data-lr="reset"]':'[data-lr="answer"]');break;
        case 'reset':
          Object.assign(quiz,{index:0,choices:[],finished:false});refresh('[data-lr="answer"]');break;
        case 'prompt': promptIndex=key;refresh('[data-lr="prompt"][data-key="'+key+'"]');break;
        case 'category': references.category=control.dataset.category;references.page=0;refresh('[data-category="'+references.category+'"]');break;
        case 'ref-prev': references.page--;refresh(references.page===0?'[data-lr="ref-next"]':'[data-lr="ref-prev"]');break;
        case 'ref-next':
          references.page++;refresh(references.page+1>=Math.ceil(sourceRecords(references.category).length/4)?'[data-lr="ref-prev"]':'[data-lr="ref-next"]');break;
      }
    });
  }
  function reset() {
    Object.assign(quiz,{index:0,choices:[],finished:false}); flipped.clear();
    Object.assign(glossaryState,{query:'',letter:'',selected:0});
    Object.assign(references,{category:'sources',page:0}); promptIndex=0;
  }
  window.Learning = {render,bind,reset};
})();
