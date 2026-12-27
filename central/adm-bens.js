/* Central de Estudos — Direito Administrativo › Bens públicos. Conteúdo autoral; ids FIXOS. */
(() => {
const B = 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm', C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', L = 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm';
centralAdd({
  id: 'adm-bens', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Código Civil, arts. 98 a 103; Constituição, arts. 20, 26 e 183; e Lei 14.133/2021, art. 76, conferidos no Planalto; formas de uso por particular e Súmulas 340 do STF e 619 do STJ em resumo nosso; casos e questões próprios',
  resumo: [
    { t: '🏞️ O que é bem público', ini: 'rua, praça, escola pública e terreno vazio da prefeitura são bens públicos, cada um de um tipo.', h: `
      <p><b>É público</b> o bem que pertence a pessoa jurídica de <b>direito público</b>: União, estados, DF, municípios, autarquias e fundações públicas de direito público.</p>
      <p><b>Todos os outros são particulares.</b> Por isso, os bens de <b>empresa pública</b> e de <b>economia mista</b> são <b>privados</b>.</p>
      <p><b>Exceção na prática:</b> se a estatal presta <b>serviço público</b>, os bens <b>usados no serviço</b> têm a mesma proteção dos públicos.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Para que serve</th><th>Exemplo</th></tr></thead><tbody>
      <tr><td><b>Uso comum</b></td><td><b>Todos</b> usam</td><td>Rua, praça, praia</td></tr>
      <tr><td><b>Uso especial</b></td><td>Um <b>serviço</b></td><td>Escola, fórum</td></tr>
      <tr><td><b>Dominical</b></td><td><b>Nenhum</b> uso público</td><td>Terreno sem uso</td></tr></tbody></table></div>
      <p><b>O uso comum pode ser pago?</b> <b>Sim</b>, se a lei permitir. Exemplo: estacionamento rotativo na rua.</p>` },
    { t: '🔁 Afetação e desafetação', ini: 'o mesmo bem pode mudar de tipo. Um terreno vazio vira escola, por exemplo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Afetação</th><th>Desafetação</th></tr></thead><tbody>
      <tr><td><b>O que faz</b></td><td><b>Dá</b> um uso público</td><td><b>Tira</b> o uso público</td></tr>
      <tr><td><b>O bem vira</b></td><td>Uso comum ou especial</td><td><b>Dominical</b></td></tr></tbody></table></div>
      <p><b>Por que importa?</b> O bem <b>afetado não pode ser vendido</b> enquanto tiver esse uso. Só o <b>dominical</b> pode.</p>
      <p><b>Só parar de usar basta?</b> <b>Não</b>, em regra. O simples <b>abandono</b> do prédio não desafeta o bem: é preciso um ato do poder público ou uma lei.</p>` },
    { t: '🛡️ Quatro proteções', ini: 'o bem público não pode ser tomado como um bem comum. Ele tem proteções especiais.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Proteção</th><th>Significa</th></tr></thead><tbody>
      <tr><td><b>Impenhora&shy;bilidade</b></td><td>Não é tomado para pagar dívida: usa-se o <b>precatório</b></td></tr>
      <tr><td><b>Imprescri&shy;tibilidade</b></td><td>Não há <b>usucapião</b></td></tr>
      <tr><td><b>Não onera&shy;bilidade</b></td><td>Não serve de <b>garantia</b>, como hipoteca</td></tr>
      <tr><td><b>Inaliena&shy;bilidade</b></td><td>Não se vende <b>enquanto afetado</b></td></tr></tbody></table></div>
      <p><b>Usucapião</b> é virar dono pelo tempo de posse. Ela não atinge <b>nenhum</b> bem público, <b>nem o dominical</b>.</p>
      <p><b>A inalienabilidade é relativa:</b> o bem <b>dominical</b> pode ser vendido, se a lei for seguida.</p>
      <p><b>Ocupou bem público sem autorização?</b> Não há posse, só <b>mera detenção</b>. Quem ocupou <b>não recebe</b> pelas benfeitorias (Súmula 619 do STJ).</p>
      <p><b>Venda de imóvel do poder público:</b> em regra, exige <b>interesse público justificado</b>, <b>avaliação</b>, <b>autorização da lei</b> e <b>leilão</b>.</p>` },
    { t: '🪧 Uso por particular', ini: 'uma pessoa pode usar um bem público só para ela, como uma banca de jornal na calçada. Mas precisa de permissão do Estado.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Autori&shy;zação</th><th>Permissão</th><th>Concessão</th></tr></thead><tbody>
      <tr><td><b>É</b></td><td><b>Ato</b></td><td><b>Ato</b></td><td><b>Contrato</b></td></tr>
      <tr><td><b>Interesse</b></td><td>Do <b>particular</b></td><td>Também <b>público</b></td><td>Mais forte e duradouro</td></tr>
      <tr><td><b>Precário?</b></td><td><b>Sim</b></td><td><b>Sim</b></td><td><b>Não</b></td></tr>
      <tr><td><b>Exemplo</b></td><td>Festa na rua</td><td>Banca de jornal</td><td>Box em mercado municipal</td></tr></tbody></table></div>
      <p><b>Precário:</b> pode ser <b>encerrado</b> a qualquer momento, em regra, sem indenização.</p>
      <p><b>Se houver prazo certo</b> na autorização ou na permissão, a retirada antes da hora pode gerar <b>indenização</b>.</p>` },
    { t: '🗺️ De quem é o bem?', ini: 'a Constituição diz quais bens são da União e quais são dos estados.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>União</th><th>Estados</th></tr></thead><tbody>
      <tr><td>Rio que <b>banha mais de um estado</b> ou faz divisa com outro país</td><td>Rio que fica <b>só</b> no estado</td></tr>
      <tr><td><b>Mar territorial</b> e praias marítimas</td><td>Água <b>subterrânea</b></td></tr>
      <tr><td>Terrenos de <b>marinha</b></td><td>Ilhas de rio e lago que <b>não</b> são da União</td></tr>
      <tr><td><b>Minérios</b>, mesmo no subsolo</td><td>Terras devolutas <b>restantes</b></td></tr>
      <tr><td>Terras dos <b>indígenas</b></td><td>—</td></tr></tbody></table></div>
      <p><b>Terra devoluta</b> é terra pública <b>sem uso definido</b>. Em regra, é do <b>estado</b>.</p>
      <p><b>É da União só se for necessária</b> à defesa das <b>fronteiras</b>, das construções militares, das <b>vias federais</b> ou à preservação <b>ambiental</b>.</p>
      <p><b>Dono do terreno × minério:</b> o minério do subsolo é da <b>União</b>, mesmo embaixo de terreno particular.</p>` }
  ],
  bizus: ['Uso comum: todos. Especial: serviço. Dominical: sem uso.', 'Afetado não se vende; dominical, sim.', 'Usucapião de bem público? Nunca.', 'Autorização e permissão são atos; concessão é contrato.', 'Terra devoluta: regra é do estado.'],
  jogos: [
    { id: 'zc-j1', tipo: 'liga', t: 'Qual tipo?', op: ['Uso comum', 'Uso especial', 'Dominical'], itens: [
      { q: 'Hospital municipal', r: 1, e: 'Serve a um serviço.' }, { q: 'Praia', r: 0, e: 'Todos usam.' }, { q: 'Terreno do estado sem uso', r: 2, e: 'Não tem destinação pública.' }] },
    { id: 'zc-j2', tipo: 'liga', t: 'Afetação ou desafetação?', op: ['Afetação', 'Desafetação'], itens: [
      { q: 'Uma lei tira o uso público da rua', r: 1, e: 'O bem vira dominical.' }, { q: 'O terreno vazio vira creche', r: 0, e: 'Ganhou um uso público.' }] },
    { id: 'zc-j3', tipo: 'liga', t: 'Qual proteção?', op: ['Impenhorabilidade', 'Imprescritibilidade', 'Não onerabilidade'], itens: [
      { q: 'Não há usucapião', r: 1, e: 'O tempo não transfere o bem.' }, { q: 'Não serve de hipoteca', r: 2, e: 'Não pode ser garantia.' }, { q: 'Não é tomado por dívida', r: 0, e: 'Paga-se por precatório.' }] },
    { id: 'zc-j4', tipo: 'liga', t: 'Qual forma de uso?', op: ['Autorização', 'Concessão'], itens: [
      { q: 'Contrato com prazo longo', r: 1, e: 'É a forma mais firme.' }, { q: 'Ato para uma festa de rua', r: 0, e: 'O interesse é do particular.' }] },
    { id: 'zc-j5', tipo: 'liga', t: 'União ou estado?', op: ['União', 'Estado'], itens: [
      { q: 'Água subterrânea', r: 1, e: 'A Constituição inclui entre os bens dos estados.' }, { q: 'Rio que passa por três estados', r: 0, e: 'Banha mais de um estado.' }, { q: 'Ouro no subsolo de uma fazenda', r: 0, e: 'O minério é da União.' }] }
  ],
  fonte: {
    b98: { r: 'Código Civil, arts. 98 e 99', u: B, t: 'Artigo 98. São públicos os bens do domínio nacional pertencentes às pessoas jurídicas de <b>direito público interno</b>; todos os outros são particulares, seja qual for a pessoa a que pertencerem. Artigo 99. São bens públicos: I - os de <b>uso comum do povo</b>, tais como rios, mares, estradas, ruas e praças; II - os de <b>uso especial</b>, tais como edifícios ou terrenos destinados a serviço ou estabelecimento da administração […]; III - os <b>dominicais</b>, que constituem o patrimônio das pessoas jurídicas de direito público […]' },
    b100: { r: 'Código Civil, arts. 100 e 101', u: B, t: 'Artigo 100. Os bens públicos de uso comum do povo e os de uso especial são <b>inalienáveis, enquanto conservarem a sua qualificação</b>, na forma que a lei determinar. Artigo 101. Os bens públicos <b>dominicais podem ser alienados</b>, observadas as exigências da lei.' },
    b102: { r: 'Código Civil, art. 102; CF, art. 183, § 3º', u: B, t: 'Artigo 102. Os bens públicos <b>não estão sujeitos a usucapião</b>. (Constituição, artigo 183, § 3º: Os imóveis públicos não serão adquiridos por usucapião.)' },
    b103: { r: 'Código Civil, art. 103', u: B, t: 'Artigo 103. O uso comum dos bens públicos pode ser <b>gratuito ou retribuído</b>, conforme for estabelecido legalmente pela entidade a cuja administração pertencerem.' },
    l76: { r: 'Lei 14.133/2021, art. 76, I', u: L, t: 'Artigo 76. A alienação de bens da Administração Pública, subordinada à existência de <b>interesse público devidamente justificado</b>, será precedida de <b>avaliação</b> e obedecerá às seguintes normas: I - tratando-se de bens <b>imóveis</b>, inclusive os pertencentes às autarquias e às fundações, exigirá <b>autorização legislativa</b> e dependerá de licitação na modalidade <b>leilão</b>, dispensada a realização de licitação nos casos de: […]' },
    c20: { r: 'CF, art. 20, II, III, VI, VII, IX e XI', u: C, t: 'Artigo 20. São bens da <b>União</b>: […] II - as terras devolutas indispensáveis à defesa das <b>fronteiras</b>, das fortificações e construções militares, das vias federais de comunicação e à preservação ambiental, definidas em lei; III - os lagos, rios e quaisquer correntes de água em terrenos de seu domínio, ou que <b>banhem mais de um Estado</b>, sirvam de limites com outros países […]; VI - o mar territorial; VII - os <b>terrenos de marinha</b> e seus acrescidos; […] IX - os <b>recursos minerais, inclusive os do subsolo</b>; […] XI - as terras tradicionalmente ocupadas pelos índios.' },
    c26: { r: 'CF, art. 26, I, III e IV', u: C, t: 'Artigo 26. Incluem-se entre os bens dos <b>Estados</b>: I - as águas superficiais ou <b>subterrâneas</b>, fluentes, emergentes e em depósito, ressalvadas, neste caso, na forma da lei, as decorrentes de obras da União; […] III - as ilhas fluviais e lacustres não pertencentes à União; IV - as <b>terras devolutas não compreendidas entre as da União</b>.' }
  },
  lei: [['b98', 'b103'], ['b100'], ['b102', 'l76'], [], ['c20', 'c26']],
  subs: [['tip', 'Conceito e tipos'], ['afe', 'Afetação e desafetação'], ['ptc', 'Proteções e venda'], ['uso', 'Uso por particular'], ['ent', 'Bens da União e dos estados']],
  tec: [],
  cards: [
    { id: 'zc-c1', f: 'Quais são os três tipos de bem público?', v: '• Uso <b>comum</b>: todos<br>• Uso <b>especial</b>: serviço<br>• <b>Dominical</b>: sem uso' },
    { id: 'zc-c2', f: 'Bem de empresa pública é público?', v: '<b>Não</b>, é privado<br>Se usado em serviço público, tem proteção' },
    { id: 'zc-c3', f: 'O uso comum pode ser pago?', v: '<b>Sim</b>, se a lei permitir' },
    { id: 'zc-c4', f: 'Afetação × desafetação?', v: '• Afetação: <b>dá</b> uso público<br>• Desafetação: <b>tira</b>, vira dominical' },
    { id: 'zc-c5', f: 'Qual bem público pode ser vendido?', v: 'O <b>dominical</b>' },
    { id: 'zc-c6', f: 'Abandonar o prédio desafeta?', v: 'Em regra, <b>não</b><br>É preciso ato ou lei' },
    { id: 'zc-c7', f: 'Cabe usucapião de bem dominical?', v: '<b>Não</b><br>Nenhum bem público' },
    { id: 'zc-c8', f: 'Penhora de bem público?', v: '<b>Não</b> cabe<br>Paga-se por <b>precatório</b>' },
    { id: 'zc-c9', f: 'Bem público pode ser hipotecado?', v: '<b>Não</b><br>É a não onerabilidade' },
    { id: 'zc-c10', f: 'Ocupou bem público: recebe pelas benfeitorias?', v: '<b>Não</b><br>É mera detenção' },
    { id: 'zc-c11', f: 'Venda de imóvel público: o que exige?', v: 'Interesse, <b>avaliação</b>, <b>lei</b> e <b>leilão</b>' },
    { id: 'zc-c12', f: 'Autorização, permissão e concessão de uso?', v: '• Autorização e permissão: <b>ato precário</b><br>• Concessão: <b>contrato</b>' },
    { id: 'zc-c13', f: 'Rio que banha dois estados: de quem é?', v: 'Da <b>União</b>' },
    { id: 'zc-c14', f: 'Terra devoluta: de quem é?', v: 'Regra: do <b>estado</b><br>União: fronteira, vias federais, ambiente' },
    { id: 'zc-c15', f: 'Minério embaixo de terreno particular?', v: 'É da <b>União</b>' }
  ],
  questoes: [
    { id: 'zc-ce01', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 3, k: 'zc-c2', l: ['b98'], pg: 'x', q: 'Os bens pertencentes às empresas públicas são, em regra, públicos.', gab: 'E', x: ['públicos', 'privados'], com: '<b>O correto seria:</b> são públicos só os bens das pessoas jurídicas de <b>direito público</b>.' },
    { id: 'zc-ce02', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 2, k: 'zc-c3', l: ['b103'], q: 'O uso comum dos bens públicos pode ser gratuito ou pago.', gab: 'C', com: 'Um exemplo é o <b>estacionamento rotativo</b> na rua.' },
    { id: 'zc-ce03', b: 'Cebraspe', tipo: 'CE', s: 'afe', d: 2, k: 'zc-c4', q: 'A desafetação retira do bem a sua destinação pública e o torna dominical.', gab: 'C', com: 'Depois disso, ele pode ser <b>vendido</b>, se a lei for seguida.' },
    { id: 'zc-ce04', b: 'Cebraspe', tipo: 'CE', s: 'afe', d: 3, k: 'zc-c6', pg: 'r', q: 'O simples desuso de um prédio público é suficiente para a sua desafetação.', gab: 'E', x: ['é suficiente', 'não é suficiente, em regra,'], com: '<b>O correto seria:</b> é preciso um <b>ato do poder público</b> ou uma lei.' },
    { id: 'zc-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ptc', d: 3, k: 'zc-c7', l: ['b102'], pg: 'r', q: 'Os bens públicos dominicais estão sujeitos a usucapião.', gab: 'E', x: ['estão', 'não estão'], com: '<b>O correto seria:</b> a proibição vale para <b>todos</b> os bens públicos.' },
    { id: 'zc-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ptc', d: 3, k: 'zc-c10', q: 'Segundo o STJ, quem ocupa bem público de forma irregular não tem direito a indenização por benfeitorias.', gab: 'C', com: 'A ocupação é <b>mera detenção</b>, e não posse.' },
    { id: 'zc-ce07', b: 'Cebraspe', tipo: 'CE', s: 'uso', d: 3, k: 'zc-c12', pg: 'c', q: 'A concessão de uso de bem público é formalizada por ato unilateral e precário.', gab: 'E', x: ['ato unilateral e precário', 'contrato'], com: '<b>O correto seria:</b> a <b>autorização</b> e a <b>permissão</b> é que são atos precários.' },
    { id: 'zc-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ent', d: 3, k: 'zc-c14', l: ['c26'], pg: 'i', q: 'As terras devolutas pertencem, em regra, à União.', gab: 'E', x: ['à União', 'aos estados'], com: '<b>O correto seria:</b> só são da União as necessárias à <b>defesa</b>, às vias federais e à preservação ambiental.' },
    { id: 'zc-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ent', d: 2, k: 'zc-c13', l: ['c20'], q: 'Pertencem à União os rios que banham mais de um estado.', gab: 'C', com: 'Também são dela os rios que fazem <b>limite</b> com outros países.' },
    { id: 'zc-fgv01', b: 'FGV', tipo: 'ME', s: 'afe', d: 3, k: 'zc-c5', l: ['b100'], pg: 'cccc-', q: 'Um município quer vender o terreno de uma praça usada todos os dias pelos moradores. Para que a venda seja possível, é preciso primeiro:',
      alt: ['cercar a praça;', 'dar o bem em hipoteca;', 'esperar a usucapião;', 'pedir a penhora do bem;', 'desafetar o bem.'], gab: 4, com: 'A praça é de <b>uso comum</b> do povo.', ex: ['Isso não muda o tipo do bem.', 'Bem público não serve de garantia.', 'Ela não atinge bem público.', 'Bem público não é penhorado.', ''] },
    { id: 'zc-fgv02', b: 'FGV', tipo: 'ME', s: 'ptc', d: 3, k: 'zc-c8', pg: 'cc-cc', q: 'Uma empresa ganhou na Justiça uma ação contra um estado e pediu a penhora de um terreno estadual sem uso. O pedido deve ser:',
      alt: ['aceito, pois o terreno não tem uso;', 'aceito, por ser bem dominical;', 'negado, pois a dívida é paga por precatório;', 'negado, pois só se penhora imóvel de uso especial;', 'aceito, se houver avaliação.'], gab: 2, com: 'A proteção alcança também o bem <b>dominical</b>.', ex: ['A falta de uso não permite a penhora.', 'Ele também é impenhorável.', '', 'Nenhum bem público é penhorado.', 'A avaliação serve para a venda.'] },
    { id: 'zc-fgv03', b: 'FGV', tipo: 'ME', s: 'uso', d: 3, k: 'zc-c12', pg: '-cccc', q: 'Um grupo de moradores pediu para fechar a rua por uma noite e fazer uma festa. O interesse é só deles, e o uso é rápido. O instrumento adequado é a:',
      alt: ['autorização de uso;', 'concessão de uso;', 'desafetação;', 'concessão de serviço público;', 'venda do bem.'], gab: 0, com: 'O ato é <b>precário</b> e de curta duração.', ex: ['', 'Ela é contrato, para uso mais longo.', 'A rua continua com o seu uso.', 'Não há serviço público delegado.', 'A rua não pode ser vendida assim.'] },
    { id: 'zc-fgv04', b: 'FGV', tipo: 'ME', s: 'ent', d: 3, k: 'zc-c15', l: ['c20'], pg: 'ccc-c', q: 'Um agricultor descobriu ouro no subsolo da sua fazenda. Segundo a Constituição, o minério pertence:',
      alt: ['ao agricultor, por ser dono do solo;', 'ao município;', 'ao estado;', 'à União;', 'a quem encontrar primeiro.'], gab: 3, com: 'O <b>subsolo</b> com minério é separado do solo.', ex: ['O dono do solo não é dono do minério.', 'A Constituição não lhe dá esse bem.', 'Não está entre os bens dos estados.', '', 'A descoberta não dá a propriedade.'] },
    { id: 'zc-fgv05', b: 'FGV', tipo: 'ME', s: 'ptc', d: 3, k: 'zc-c11', l: ['l76'], pg: 'c-ccc', q: 'Uma autarquia pretende vender um imóvel dominical a qualquer interessado, com interesse público já justificado e avaliação pronta. Pela Lei 14.133/2021, ainda faltam, em regra:',
      alt: ['decreto e pregão;', 'autorização legislativa e leilão;', 'só o contrato;', 'ordem judicial e concorrência;', 'plebiscito e leilão.'], gab: 1, com: 'É a regra para <b>imóveis</b>.', ex: ['O pregão não serve para isso.', '', 'Faltam etapas antes dele.', 'A lei não exige isso.', 'O plebiscito não é exigido.'] },
    { id: 'zc-fgv06', b: 'FGV', tipo: 'ME', s: 'tip', d: 3, k: 'zc-c2', l: ['b98'], pg: 'cccc-', q: 'Os Correios, empresa pública que presta serviço público, têm uma dívida, e o credor quer penhorar os caminhões usados nas entregas. Os caminhões:',
      alt: ['são bens de uso comum do povo;', 'podem ser penhorados como qualquer bem privado;', 'são bens dominicais da União;', 'podem ser adquiridos por usucapião;', 'têm a proteção dos bens públicos, por serem usados no serviço.'], gab: 4, com: 'A penhora faria o <b>serviço parar</b>.', ex: ['Eles servem às entregas, e não ao uso de todos.', 'O uso no serviço dá proteção.', 'Eles pertencem à empresa.', 'A proteção também impede isso.', ''] },
    { id: 'zc-fgv07', b: 'FGV', tipo: 'ME', s: 'afe', d: 3, k: 'zc-c4', pg: 'cc-cc', q: 'Um terreno vazio de um estado passou a abrigar uma escola pública. O que ocorreu com esse bem foi:',
      alt: ['desafetação, e ele virou dominical;', 'afetação, e ele virou bem de uso comum;', 'afetação, e ele virou bem de uso especial;', 'desapropriação, e ele virou bem privado;', 'venda, e ele deixou de ser público.'], gab: 2, com: 'Ele passou de dominical a <b>uso especial</b>.', ex: ['Ocorreu o contrário.', 'A escola serve a um serviço determinado.', '', 'O terreno já era do estado.', 'Ele continua público.'] },
    { id: 'zc-fcc01', b: 'FCC', tipo: 'ME', s: 'tip', d: 2, k: 'zc-c1', l: ['b98'], pg: '-cccc', q: 'Os edifícios destinados a serviço da administração são bens públicos',
      alt: ['de uso especial.', 'de uso comum do povo.', 'dominicais.', 'particulares.', 'desafetados.'], gab: 0, com: 'É o caso de <b>escolas e hospitais</b> públicos.', ex: ['', 'É o caso de ruas e praças.', 'Eles não têm uso público.', 'Eles pertencem ao poder público.', 'Eles têm uso público.'] },
    { id: 'zc-fcc02', b: 'FCC', tipo: 'ME', s: 'ptc', d: 2, k: 'zc-c9', pg: 'ccc-c', q: 'A impossibilidade de dar um bem público em hipoteca decorre da',
      alt: ['imprescritibilidade.', 'afetação.', 'publicidade.', 'não onerabilidade.', 'continuidade.'], gab: 3, com: 'O bem não serve de <b>garantia</b>.', ex: ['Ela impede a usucapião.', 'Ela é a destinação pública.', 'Ela trata da divulgação dos atos.', '', 'Ela trata dos serviços públicos.'] },
    { id: 'zc-fcc03', b: 'FCC', tipo: 'ME', s: 'ptc', d: 2, k: 'zc-c7', l: ['b102'], pg: 'c-ccc', q: 'A imprescritibilidade dos bens públicos significa que eles não podem ser',
      alt: ['vendidos em nenhum caso.', 'adquiridos por usucapião.', 'reformados.', 'usados por particulares.', 'cobrados pelo uso.'], gab: 1, com: 'O <b>tempo de posse</b> não transfere o bem.', ex: ['O dominical pode ser vendido.', '', 'A reforma é possível.', 'O uso pode ser autorizado.', 'O uso pode ser pago.'] },
    { id: 'zc-fcc04', b: 'FCC', tipo: 'ME', s: 'uso', d: 3, k: 'zc-c12', pg: 'cccc-', q: 'São atos precários que permitem o uso de bem público por particular',
      alt: ['a concessão e a venda.', 'a concessão e a hipoteca.', 'a desapropriação e a servidão.', 'a afetação e a desafetação.', 'a autorização e a permissão de uso.'], gab: 4, com: 'A <b>precariedade</b> permite encerrar o uso.', ex: ['A concessão é contrato, e a venda transfere o bem.', 'A concessão é contrato, e a hipoteca é proibida.', 'São formas de intervenção na propriedade.', 'Elas mudam a destinação do bem.', ''] },
    { id: 'zc-fcc05', b: 'FCC', tipo: 'ME', s: 'ent', d: 2, k: 'zc-c14', l: ['c26'], pg: 'cc-cc', q: 'Inclui-se entre os bens dos estados',
      alt: ['o mar territorial.', 'os terrenos de marinha.', 'a terra devoluta que não seja da União.', 'as terras ocupadas pelos indígenas.', 'os recursos minerais.'], gab: 2, com: 'Está no <b>art. 26</b> da Constituição.', ex: ['É da União.', 'São da União.', '', 'São da União.', 'São da União.'] },
    { id: 'zc-fcc06', b: 'FCC', tipo: 'ME', s: 'afe', d: 2, k: 'zc-c5', l: ['b100'], pg: '-cccc', q: 'Podem ser vendidos, observadas as exigências da lei, os bens públicos',
      alt: ['dominicais.', 'de uso comum do povo.', 'de uso especial.', 'afetados a um serviço.', 'em uso por uma escola.'], gab: 0, com: 'Eles não têm <b>uso público</b>.', ex: ['', 'São inalienáveis enquanto têm esse uso.', 'São inalienáveis enquanto têm esse uso.', 'São inalienáveis enquanto têm esse uso.', 'O bem está afetado.'] },
    { id: 'zc-fcc07', b: 'FCC', tipo: 'ME', s: 'tip', d: 1, k: 'zc-c1', l: ['b98'], pg: 'ccc-c', q: 'É bem público de uso comum do povo',
      alt: ['o prédio de um tribunal.', 'o carro de uma autarquia.', 'o terreno estadual sem uso.', 'a rua.', 'a sede da prefeitura.'], gab: 3, com: '<b>Todos</b> podem usar.', ex: ['É de uso especial.', 'É de uso especial.', 'É dominical.', '', 'É de uso especial.'] },
    { id: 'zc-fcc08', b: 'FCC', tipo: 'ME', s: 'ent', d: 3, k: 'zc-c13', l: ['c26'], pg: 'c-ccc', q: 'As águas subterrâneas, em regra, pertencem',
      alt: ['à União.', 'aos estados.', 'ao dono do terreno.', 'aos municípios.', 'às concessionárias de água.'], gab: 1, com: 'A Constituição as cita entre os bens <b>estaduais</b>.', ex: ['A regra da Constituição é outra.', '', 'Elas são bens públicos.', 'A Constituição não lhes dá esse bem.', 'Elas apenas prestam o serviço.'] }
  ]
});
})();
