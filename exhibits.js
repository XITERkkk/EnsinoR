/* Exposições dos capítulos I a IV. Cada sala tem uma representação de impressão própria. */
(() => {
  'use strict';
  const image = (file, alt = '') => '<img src="assets/' + file + '" alt="' + alt + '" decoding="async">';
  const btn = (key, i, body, active = false, cls = '') => '<button type="button" class="' + cls + '" data-ex="' + key + '" data-choice="' + i + '" aria-pressed="' + active + '">' + body + '</button>';
  const note = str => '<p class="ex-note">' + str + '</p>';
  const panel = str => '<div class="ex-detail" data-ex-detail aria-live="polite" aria-atomic="true">' + str + '</div>';
  const wrap = (n, body, print) => '<section class="ex-room ex-' + n + (print ? ' ex-print' : '') + '" aria-label="Exposição do slide">' + body + '</section>';
  const titleBody = (title, body) => '<h3>' + title + '</h3><p>' + body + '</p>';
  const detailList = data => '<div class="ex-print-grid">' + data.map(item => '<div>' + titleBody(item[0], item[item.length - 1]) + '</div>').join('') + '</div>';
  const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  const range = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('');
  const diagram = (body, box, label, cls = '') => '<svg class="ex-drawing ' + cls + '" viewBox="0 0 ' + box + '" role="' + (label ? 'img' : 'presentation') + '" ' + (label ? 'aria-label="' + label + '"' : 'aria-hidden="true"') + ' xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  function pillar(x, top, y, w) {
    const height = y - top;
    return '<g transform="translate(' + x + ' ' + top + ') scale(' + w/38 + ' ' + height/100 + ')"><path d="M0 0h38v4H0z M2 5h34v5H2z M5 11h28l-3 5H8z M8 16h22l2 73H6z M5 89h28v4H5z M2 94h34v5H2z" fill="currentColor" fill-opacity=".09"/><path d="M11 19L9 86m7-67-1 67m6-67v67m5-67 2 67" opacity=".7"/></g>';
  }
  function facade() {
    const grid = range(18,i => '<path d="M' + (i*26) + ' 0v142"/>') + range(6,i=>'<path d="M0 ' + (i*26) + 'h455"/>');
    return diagram('<g stroke-width=".5" opacity=".16">' + grid + '</g><g stroke-width="1.6"><path d="M31 126h396M38 121h382M45 116h368M48 44h362l-181-37z M70 40l159-26 159 26z M48 45h362v6H48z"/>' + [69,111,160,258,307,349].map(x=>pillar(x,52,116,27)).join('') + '<path d="M202 115V78a27 27 0 0 1 54 0v37 M207 114V79a22 22 0 0 1 44 0v35 M226 61h6 M48 135h362" /></g>', '455 143', 'Fachada simbólica com duas alas e um arco central.');
  }
  function introduction() {
    return '<div class="ex-intro"><figure class="ex-blueprint">' + facade() + '<figcaption><span>Religião</span><strong>Estado</strong><span>Política</span></figcaption></figure><div class="ex-intro-text"><h3>O que torna um poder legítimo?</h3><p>Uma sociedade pode reconhecer um governante por diferentes razões. Em certos contextos, crenças religiosas ajudam a explicar quem pode governar e por que suas decisões devem ser aceitas.</p><p>Na teocracia, essa relação chega ao centro das instituições.</p></div></div>';
  }
  function definition() {
    return '<div class="ex-word"><div class="ex-word-origin"><div><i lang="el">θεός</i><strong>Theós</strong><span>Deus</span></div><b aria-hidden="true">+</b><div><i lang="el">κράτος</i><strong>Krátos</strong><span>Poder ou governo</span></div></div><div class="ex-word-result"><span>Do grego</span><h3>Theokratía</h3><p>Governo de Deus</p></div></div>' + note('Uma religião oficial, por si só, não torna um Estado teocrático. Observe quem exerce o poder e quem tem autoridade para validar as leis.');
  }
  const qualities = [
    ['Autoridade religiosa','Lideranças religiosas podem exercer funções públicas e ter poder de decisão sobre o governo.'],
    ['Origem das leis','Ensinamentos religiosos podem orientar a criação de normas e o exame de sua validade.'],
    ['Legitimidade','A investidura de um governante pode ser justificada como cumprimento de um princípio sagrado.'],
    ['Instituições','Órgãos religiosos podem integrar formalmente o processo de decisão política.'],
    ['Normas sociais','Princípios religiosos podem orientar políticas sobre educação, família e comportamentos públicos.'],
    ['Estado e religião','Uma mesma instituição pode acumular atribuições religiosas e políticas, limitando sua separação.']
  ];
  function colonnade(print) {
    if (print) return detailList(qualities);
    const cols = qualities.map(([name],i)=>btn('quality',i,diagram(pillar(4,1,101,38),'46 102','') + '<span>' + name + '</span>',i===0,'ex-column')).join('');
    return '<div class="ex-temple"><div class="ex-pediment" aria-hidden="true"></div><div class="ex-columns">' + cols + '</div></div>' + panel(titleBody(...qualities[0]));
  }
  const history = [
    ['Egito Antigo','Vale do Nilo','egypt.webp','O faraó ocupava uma posição sagrada. Preservar a ordem cósmica e social, a maat, fazia parte de seu papel de governante.'],
    ['Mesopotâmia','Entre o Tigre e o Eufrates','mesopotamia.webp','Os templos também eram centros econômicos. Em cidades como Uruk, a ligação com os deuses ajudava a legitimar o poder.'],
    ['Estados Pontifícios','Península Itálica','papal.webp','Na Idade Média e na Idade Moderna, os papas governaram territórios italianos e exerceram ali uma autoridade civil além da religiosa.']
  ];
  function galleries() {
    return '<div class="ex-arches">' + history.map(([name,place,file,body])=>'<article><div class="ex-arch-image">' + image(file) + '</div><small>' + place + '</small>' + titleBody(name,body) + '</article>').join('') + '</div>' + note('Tempos e instituições distintos. O governo territorial dos papas pertence a uma época posterior à Antiguidade.');
  }
  const times = [
    ['Segundo o calendário atual, c. 3100 a.C.','Egito unificado','egypt.webp','A unificação política do vale do Nilo consolidou a realeza faraônica. A imagem do faraó associava autoridade humana e ordem divina.'],
    ['Antiguidade','Cidades mesopotâmicas','mesopotamia.webp','Templos, sacerdotes e palácios exerceram papéis variados em cidades como Uruk e Ur. Essas experiências abrangem séculos e se sobrepõem ao exemplo egípcio.'],
    ['756','Estados Pontifícios','papal.webp','As doações de Pepino, rei dos francos, firmaram uma base territorial para o governo dos papas na Península Itálica.'],
    ['1870','Tomada de Roma','papal.webp','A incorporação de Roma ao Reino da Itália encerrou o domínio territorial dos Estados Pontifícios.'],
    ['1929','Tratado de Latrão','vatican.webp','A Itália e a Santa Sé firmaram o tratado que reconheceu o Estado da Cidade do Vaticano, garantindo a independência territorial da Santa Sé.'],
    ['1979','Revolução Iraniana','iran.webp','A monarquia foi derrubada. No mesmo ano, um referendo aprovou a República Islâmica e outro aprovou uma nova Constituição.']
  ];
  const timelineText = i => '<div class="ex-time-detail">' + image(times[i][2]) + '<div><small>' + (i === 0 ? 'Cerca de 3100 a.C.' : times[i][0]) + '</small>' + titleBody(times[i][1],times[i][3]) + '</div></div>';
  function timeline(print) {
    if (print) return detailList(times.map(([date,name,file,body],i)=>[(i===0?'c. 3100 a.C.':date) + ' · ' + name,body]));
    return '<div class="ex-time-rail">' + times.map((v,i)=>btn('time',i,image(v[2]) + '<strong>' + (i===0?'c. 3100 a.C.':v[0]) + '</strong><span>' + v[1] + '</span>',i===0,'ex-time')).join('') + '</div>' + panel(timelineText(0)) + note('Os marcos comparam experiências históricas. Não representam etapas de uma evolução universal.');
  }
  const atlas = [
    {short:'Vaticano',name:'Estado da Cidade do Vaticano',place:'Interior de Roma, Europa',system:'Monarquia absoluta eletiva',religion:'Catolicismo',authority:'Papa',flag:'flag-va.svg',photo:'vatican.webp'},
    {short:'Irã',name:'República Islâmica do Irã',place:'Ásia Ocidental · capital Teerã',system:'República islâmica',religion:'Islã xiita duodecimano',authority:'Líder Supremo',flag:'flag-ir.svg',photo:'iran.webp'}
  ];
  const ledger = pairs => '<dl class="ex-ledger">' + pairs.map(([key,value])=>'<div><dt>' + key + '</dt><dd>' + value + '</dd></div>').join('') + '</dl>';
  const countryText = i => {
    const c = atlas[i];
    return '<div class="ex-atlas-card"><div class="ex-atlas-photo">' + image(c.photo) + '</div><div class="ex-country-title">' + image(c.flag,'Bandeira de ' + c.short) + '<h3>' + c.name + '</h3></div><p>' + c.place + '</p>' + ledger([['Governo',c.system],['Tradição',c.religion],['Autoridade',c.authority]]) + '</div>';
  };
  function world(print) {
    if (print) return '<div class="ex-halves">' + countryText(0) + countryText(1) + '</div>';
    const points=atlas.map((v,i)=>btn('atlas',i,'<span class="ex-sr">' + v.short + '</span>',i===0,'ex-pin ex-pin-' + i)).join('');
    return '<div class="ex-atlas"><div class="ex-map-box"><div class="ex-map">' + image('map.svg','Mapa-múndi. Marcadores indicam a Cidade do Vaticano e Teerã, capital do Irã.') + points + '</div><div class="ex-map-legend">' + atlas.map((v,i)=>btn('atlas',i,'<i></i>' + v.short,i===0)).join('') + '</div></div>' + panel(countryText(0)) + '</div>';
  }
  function country(i) {
    const c = atlas[i];
    const facts = i ? [['Capital','Teerã'],['Marco histórico','Revolução de 1979'],['Governo','República islâmica'],['Religião oficial','Islã xiita duodecimano']] : [['Território','Cidade-Estado em Roma, Itália'],['Área','Cerca de 0,44 km²'],['Tratado de Latrão','Assinado em 11 de fevereiro de 1929 e ratificado em 7 de junho'],['Governo','Monarquia absoluta eletiva. O papa é o soberano.']];
    const explanation = i ? 'O Líder Supremo exerce amplas atribuições políticas. O presidente dirige o Executivo nas matérias de sua competência. O Conselho dos Guardiões revisa a legislação e supervisiona eleições.' : 'A Santa Sé é a autoridade central de governo da Igreja Católica. O Vaticano é o Estado territorial que garante sua independência, com administração e sistema jurídico próprios.';
    return '<div class="ex-country"><figure class="ex-country-portrait">' + image(c.photo) + '<figcaption><span>' + (i ? 'Ásia Ocidental' : 'Europa meridional') + '</span><strong>' + c.name + '</strong></figcaption></figure><div class="ex-profile"><div class="ex-profile-head">' + image(c.flag,'Bandeira de ' + c.short) + '<h3>' + (i?'Instituições da República':'Instituições da Cidade-Estado') + '</h3></div>' + ledger(facts) + '<p>' + explanation + '</p>' + (!i ? '<p class="ex-aside">É o menor Estado independente do mundo em extensão territorial.</p>' : '') + '</div></div>';
  }
  const pathways = [
    ['Voto popular','Quem recebe votos?','Eleitorado','elege',['Presidente da República','Parlamento','Assembleia de Especialistas'],'O eleitorado escolhe esses representantes em eleições distintas. O presidente conduz as funções executivas sob os limites da Constituição.'],
    ['Liderança','Como se escolhe o Líder Supremo?','Assembleia de Especialistas','escolhe',['Líder Supremo'],'A Assembleia também pode destituí-lo nas condições do art. 111. O Líder Supremo define as diretrizes gerais do Estado e exerce amplos poderes de nomeação.'],
    ['Legislação','Quem examina os projetos aprovados?','Parlamento','envia leis ao',['Conselho dos Guardiões'],'O Conselho verifica a compatibilidade com a Constituição e com os princípios islâmicos. Havendo incompatibilidade, devolve o texto ao Parlamento.'],
    ['Supervisão eleitoral','Quem supervisiona as eleições?','Conselho dos Guardiões','supervisiona eleições para',['Presidência','Parlamento','Assembleia de Especialistas'],'O Conselho supervisiona as eleições dessas três instituições e exerce controle sobre candidaturas. A eleição do Líder Supremo cabe à Assembleia.']
  ];
  function pathwayText(i) {
    const [tab,q,from,verb,to,body] = pathways[i];
    return '<div class="ex-pathway"><div class="ex-path-plan"><span class="ex-node ex-node-a">' + from + '</span><div class="ex-connection"><span>' + verb + '</span></div><div class="ex-targets' + (to.length>1?' ex-targets-many':'') + '">' + to.map(v=>'<span class="ex-node">' + v + '</span>').join('') + '</div></div><div class="ex-path-text">' + titleBody(q,body) + '</div></div>';
  }
  function government(print) {
    if (print) return detailList(pathways.map(p=>[p[0],p[2] + ' ' + p[3] + ' ' + p[4].join(', ') + '. ' + p[5]]));
    return '<div class="ex-tabs" aria-label="Relações institucionais">' + pathways.map(([name],i)=>btn('path',i,name,i===0)).join('') + '</div>' + panel(pathwayText(0));
  }
  const compares = [
    ['Organização política','Monarquia absoluta eletiva','República islâmica'],
    ['Autoridade central','Papa','Líder Supremo'],
    ['Tradição institucional','Catolicismo','Islã xiita duodecimano'],
    ['Formação contemporânea','1929','1979'],
    ['Participação eleitoral','Cardeais eleitores elegem o papa','Eleições populares com restrições institucionais'],
    ['Estrutura administrativa','Instituições próprias da Cidade do Vaticano','Órgãos republicanos e instituições de autoridade religiosa']
  ];
  function comparison() {
    return '<table class="ex-table"><thead><tr><th scope="col">Característica</th><th scope="col">' + image(atlas[0].flag) + 'Vaticano</th><th scope="col">' + image(atlas[1].flag) + 'Irã</th></tr></thead><tbody>' + compares.map(([l,a,b])=>'<tr><th scope="row">' + l + '</th><td>' + a + '</td><td>' + b + '</td></tr>').join('') + '</tbody></table>' + note('Nos dois casos há autoridade religiosa nas instituições. Mudam a forma de escolher governantes, a organização do Estado, sua história e suas finalidades.');
  }
  const books = [
    ['Tradicional','Tradição e costumes','Obedece-se porque o costume consagra aquela autoridade. Pense em uma dinastia reconhecida por gerações.'],
    ['Carismática','Confiança pessoal','A obediência se apoia na devoção às qualidades extraordinárias atribuídas a alguém. Um movimento pode se formar em torno de seu fundador.'],
    ['Legal-racional','Regras e cargos','Reconhece-se a autoridade do cargo por causa de normas impessoais. Um mandato e suas competências podem estar definidos na Constituição.']
  ];
  function weber(print) {
    if (print) return detailList(books) + note('As três formas são tipos ideais. Na vida social, uma instituição pode combinar traços de mais de uma.');
    return '<div class="ex-books">' + books.map(([name,sub],i)=>btn('book',i,'<small>Dominação</small><strong>' + name + '</strong><span>' + sub + '</span>',i===0,'ex-book ex-book-' + i)).join('') + '</div>' + panel(titleBody(books[0][0],books[0][2])) + note('São tipos ideais de dominação legítima. Uma teocracia pode combinar essas três formas de legitimidade.');
  }
  const benefits = ['Preservação de tradições religiosas.','Identidade coletiva entre pessoas da mesma fé.','Estímulo à solidariedade comunitária.','Organização em torno de valores compartilhados.'];
  const challenges = ['Concentração do poder político e religioso.','Desigualdade entre pessoas de crenças diferentes.','Restrições à liberdade religiosa.','Tensões com direitos individuais.','Limites ao pluralismo político.','Pouca representação de minorias e pessoas sem religião.'];
  const list = items => '<ul>' + items.map(v=>'<li>' + v + '</li>').join('') + '</ul>';
  function balance() {
    const scales=diagram('<path d="M42 119h62l-7-5H49z M59 111h28l-6-5H65z M73 22v81m-5-1h10 M27 34q24 8 46-4 24-11 47-1 M21 33l4 2 5-2m84-4 6 2 5-2 M25 37L9 71h32z M120 33l-16 34h32z M9 71q16 21 32 0m63-4q16 21 32 0" stroke-width="2"/><circle cx="73" cy="26" r="5"/><path d="M73 11v7m-4-6 4-6 4 6" stroke-width="1.8"/>','145 124','Balança de dois pratos.');
    return '<div class="ex-balance"><article><h3>Benefícios apontados por defensores</h3>' + list(benefits) + '</article><div class="ex-scale">' + scales + '</div><article><h3>Desafios institucionais</h3>' + list(challenges) + '</article></div>' + note('Os benefícios são argumentos de defensores. Sua realização e a intensidade dos riscos dependem das leis e das instituições de cada sociedade.');
  }
  const models = [
    ['Teocrático','Autoridade religiosa central','A legitimação ou o exercício do governo depende de autoridades ou princípios religiosos. Pergunte quem pode decidir pela validade de uma lei.'],
    ['Confessional','Reconhecimento oficial de uma religião','Uma religião é reconhecida oficialmente. Atribuições de governo podem continuar nas mãos de instituições civis.'],
    ['Laico','Separação institucional','O Estado brasileiro, por exemplo, não estabelece uma religião oficial e protege tanto as crenças quanto a escolha de não ter religião.']
  ];
  function portals(print) {
    const table = '<table class="ex-table ex-model-table"><thead><tr><th>Critério</th>'+models.map(m=>'<th>'+m[0]+'</th>').join('')+'</tr></thead><tbody><tr><th>Relação central</th>'+models.map(m=>'<td>'+m[1]+'</td>').join('')+'</tr></tbody></table>';
    if (print) return detailList(models) + table + note('A laicidade protege a liberdade de consciência e permite a participação política de pessoas com ou sem religião.');
    return '<div class="ex-portals">' + models.map(([name],i)=>btn('model',i,'<strong>' + name + '</strong>',i===0,'ex-portal')).join('') + '</div>' + panel(titleBody('Estado ' + models[0][0].toLowerCase(),models[0][2])) + table + note('Estado laico não significa Estado ateu. A separação institucional convive com a participação de pessoas religiosas na vida pública.');
  }
  const constitution='https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
  const articles = [
    ['5º, VI','Liberdade de consciência e de crença','Cada pessoa pode escolher, mudar ou deixar uma religião. A Constituição protege o exercício dos cultos, os locais onde ocorrem e suas liturgias.','é inviolável a liberdade de consciência e de crença'],
    ['19, I','Limites ao poder público','União, estados, Distrito Federal e municípios não podem estabelecer cultos, subvencioná-los ou dificultar seu funcionamento. A lei admite colaboração de interesse público.','estabelecer cultos religiosos ou igrejas']
  ];
  function brazil() {
    return '<div class="ex-brazil"><figure>' + image('brazil.webp') + '<figcaption>Brasília · Distrito Federal</figcaption></figure><div class="ex-laws">' + articles.map(([num,name,body,frag])=>'<article><small>Artigo ' + num + '</small>' + titleBody(name,body) + '<a href="' + constitution + '#:~:text=' + encodeURIComponent(frag) + '" target="_blank" rel="noopener noreferrer">Ler art. ' + num + ' no Planalto <span aria-hidden="true">↗</span></a></article>').join('') + '</div></div>' + note('Na prática, o Estado brasileiro não possui religião oficial e deve respeitar a diversidade de crenças, inclusive a ausência de religião.');
  }
  const rooms = {2:introduction,3:definition,4:colonnade,5:galleries,6:timeline,7:world,8:()=>country(0),9:()=>country(1),10:government,11:comparison,12:weber,13:balance,14:portals,15:brazil};
  const details = {
    quality:i=>titleBody(...qualities[i]), time:timelineText, atlas:countryText, path:pathwayText,
    book:i=>titleBody(books[i][0],books[i][2]), model:i=>titleBody('Estado ' + models[i][0].toLowerCase(),models[i][2])
  };
  function render(n, printing = false) {
    return rooms[n] ? wrap(n,rooms[n](printing),printing) : '';
  }
  function bind(n, container) {
    const room = container.matches?.('.ex-room') ? container : container.querySelector('.ex-room');
    if (!room || room.dataset.bound) return;
    room.dataset.bound='true';
    room.addEventListener('click', event => {
      const button = event.target.closest('button[data-ex]');
      if (!button || !room.contains(button)) return;
      const key = button.dataset.ex, choice = Number(button.dataset.choice);
      if (!details[key]) return;
      room.querySelectorAll('button[data-ex="' + key + '"]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.choice)===choice)));
      const area = room.querySelector('[data-ex-detail]');
      if (area) area.innerHTML = details[key](choice);
    });
    room.addEventListener('error', event => {
      if (event.target.tagName === 'IMG') event.target.classList.add('ex-img-fallback');
    },true);
  }
  window.Exhibits = {render, bind};
})();
