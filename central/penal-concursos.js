/* Central de Estudos — Direito Penal › Concurso de pessoas e de crimes. Conteúdo autoral; ids FIXOS. */
(() => {
const P = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm';
centralAdd({
  id: 'penal-concursos', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Código Penal, arts. 29 a 31 e 69 a 72, conferidos no Planalto; doutrina conferida em material de estudo; situações próprias',
  resumo: [
    { t: '👥 Quando há concurso de pessoas', ini: 'duas ou mais pessoas se unem, por vontade, para o mesmo crime.', h: `
      <p><b>Requisitos principais:</b></p>
      <ul><li><b>mais de um</b> agente;</li><li>condutas <b>relevantes</b> para o resultado;</li><li><b>vínculo subjetivo</b>: um adere à vontade do outro;</li><li><b>mesma infração</b> para todos.</li></ul>
      <p><b>Não precisa de acordo prévio.</b> Basta aderir, de forma consciente, antes da consumação.</p>
      <p><b>Teoria monista:</b> em regra, todos respondem pelo <b>mesmo crime</b>, cada um na medida da sua <b>culpabilidade</b>.</p>
      <p><b>Sem vínculo entre eles:</b> é <b>autoria colateral</b>. Cada um responde pelo que fez.</p>` },
    { t: '🎬 Autor e partícipe', ini: 'o autor pratica o crime. O partícipe ajuda ou incentiva.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Figura</th><th>O que faz</th></tr></thead><tbody>
      <tr><td><b>Coautor</b></td><td>Executa o crime <b>junto</b> com outro</td></tr>
      <tr><td><b>Partícipe</b></td><td><b>Induz, instiga ou auxilia</b></td></tr>
      <tr><td><b>Autor mediato</b></td><td>Usa <b>outra pessoa como instrumento</b></td></tr></tbody></table></div>
      <p><b>Participação de menor importância:</b> a pena pode cair de <b>1/6 a 1/3</b>.</p>
      <p><b>Quis crime menos grave:</b> recebe a pena <b>deste</b>. Se o resultado mais grave era <b>previsível</b>, ela aumenta <b>até metade</b>.</p>` },
    { t: '🔗 O que passa de um para o outro', ini: 'algumas características valem só para quem as tem. Outras fazem parte do crime e alcançam todos.', h: `
      <p><b>Circunstância ou condição pessoal:</b> <b>não</b> se comunica. Exceção: quando é <b>elementar</b> do crime.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Exemplo</th><th>Passa ao comparsa?</th></tr></thead><tbody>
      <tr><td><b>Reincidência</b> de um deles</td><td><b>Não</b></td></tr>
      <tr><td>Ser <b>funcionário público</b>, no peculato</td><td><b>Sim</b>, se ele conhecia essa condição</td></tr></tbody></table></div>
      <p><b>Ajuste, instigação e auxílio:</b> em regra, não são puníveis se o crime não chega <b>nem a ser tentado</b>.</p>` },
    { t: '➕ Concurso material e formal', ini: 'para saber qual é, conte as ações: foram várias ou uma só?', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Concurso</th><th>Ações</th><th>Pena</th></tr></thead><tbody>
      <tr><td><b>Material</b></td><td><b>Mais de uma</b></td><td><b>Soma</b></td></tr>
      <tr><td><b>Formal próprio</b></td><td><b>Uma só</b></td><td>A mais grave, mais <b>1/6 até metade</b></td></tr>
      <tr><td><b>Formal impróprio</b></td><td><b>Uma só</b>, dolosa, com <b>desígnios autônomos</b></td><td><b>Soma</b></td></tr></tbody></table></div>
      <p><b>Desígnios autônomos:</b> o agente quer <b>cada um</b> dos resultados.</p>
      <p><b>Teto do formal:</b> a pena com aumento não pode passar da <b>soma</b> das penas.</p>
      <p><b>Multas:</b> pela lei, aplicam-se de forma <b>distinta e integral</b>.</p>` },
    { t: '🔁 Crime continuado', ini: 'são vários crimes parecidos, em sequência. A lei trata os seguintes como continuação do primeiro.', h: `
      <p><b>Exige:</b> mais de uma ação, crimes da <b>mesma espécie</b> e semelhança de <b>tempo, lugar e modo</b> de execução.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Pena</th></tr></thead><tbody>
      <tr><td><b>Comum</b></td><td>Uma só, ou a mais grave, mais <b>1/6 a 2/3</b></td></tr>
      <tr><td><b>Doloso</b>, com violência ou grave ameaça à pessoa, contra <b>vítimas diferentes</b></td><td>Pode ir até o <b>triplo</b></td></tr></tbody></table></div>
      <p><b>Diferença para o formal:</b> no continuado há <b>várias</b> ações. No formal, <b>uma só</b>.</p>` }
  ],
  bizus: ['Sem vínculo, sem concurso.', 'Coautor faz junto; partícipe dá força.', 'Pessoal fica; elementar passa.', 'Várias ações, soma. Uma ação, aumenta.', 'Continuado vai a 2/3; formal para na metade.'],
  jogos: [
    { id: 'te-j1', tipo: 'liga', t: 'Há concurso de pessoas?', op: ['Há', 'Não há'], itens: [
      { q: 'Um adere, na hora, ao furto do outro', r: 0, e: 'Não precisa de acordo prévio.' }, { q: 'Dois atiram na vítima sem saber um do outro', r: 1, e: 'É autoria colateral.' }] },
    { id: 'te-j2', tipo: 'liga', t: 'Qual é a figura?', op: ['Coautor', 'Partícipe', 'Autor mediato'], itens: [
      { q: 'Segura a vítima enquanto o outro leva o dinheiro', r: 0, e: 'Ele executa parte do roubo.' }, { q: 'Empresta a arma', r: 1, e: 'É auxílio material.' }, { q: 'Usa um doente mental sem discernimento para matar', r: 2, e: 'O executor foi só instrumento.' }] },
    { id: 'te-j3', tipo: 'liga', t: 'Passa para o comparsa?', op: ['Passa', 'Não passa'], itens: [
      { q: 'Condição de funcionário, conhecida, no peculato', r: 0, e: 'É elementar do crime.' }, { q: 'Reincidência', r: 1, e: 'É condição pessoal.' }] },
    { id: 'te-j4', tipo: 'liga', t: 'Soma ou aumenta?', op: ['Soma', 'Aumenta'], itens: [
      { q: 'Dois crimes, com duas ações independentes', r: 0, e: 'É concurso material.' }, { q: 'Duas lesões culposas, com uma só ação', r: 1, e: 'É concurso formal próprio.' }] },
    { id: 'te-j5', tipo: 'liga', t: 'Qual é o aumento?', op: ['1/6 até metade', '1/6 a 2/3'], itens: [
      { q: 'Concurso formal próprio', r: 0, e: 'Há uma só ação.' }, { q: 'Crime continuado comum', r: 1, e: 'Há várias ações em sequência.' }] }
  ],
  fonte: {
    a29: { r: 'Código Penal, art. 29', u: P, t: 'Artigo 29 - Quem, <b>de qualquer modo</b>, concorre para o crime incide nas penas a este cominadas, <b>na medida de sua culpabilidade</b>.<br>§ 1º - Se a participação for de <b>menor importância</b>, a pena pode ser diminuída de <b>um sexto a um terço</b>.<br>§ 2º - Se algum dos concorrentes quis participar de <b>crime menos grave</b>, ser-lhe-á aplicada a <b>pena deste</b>; essa pena será aumentada <b>até metade</b>, na hipótese de ter sido <b>previsível</b> o resultado mais grave.' },
    a30: { r: 'Código Penal, arts. 30 e 31', u: P, t: 'Artigo 30 - Não se comunicam as circunstâncias e as condições de <b>caráter pessoal</b>, salvo quando <b>elementares do crime</b>.<br>Artigo 31 - O ajuste, a determinação ou instigação e o auxílio, salvo disposição expressa em contrário, <b>não são puníveis</b>, se o crime não chega, <b>pelo menos, a ser tentado</b>.' },
    a69: { r: 'Código Penal, art. 69, caput', u: P, t: 'Artigo 69 - Quando o agente, mediante <b>mais de uma</b> ação ou omissão, pratica dois ou mais crimes, idênticos ou não, aplicam-se <b>cumulativamente</b> as penas privativas de liberdade em que haja incorrido. No caso de aplicação cumulativa de penas de reclusão e de detenção, <b>executa-se primeiro aquela</b>.' },
    a70: { r: 'Código Penal, art. 70', u: P, t: 'Artigo 70 - Quando o agente, mediante <b>uma só</b> ação ou omissão, pratica dois ou mais crimes, idênticos ou não, aplica-se-lhe a <b>mais grave</b> das penas cabíveis ou, se iguais, somente uma delas, mas aumentada, em qualquer caso, de <b>um sexto até metade</b>. As penas aplicam-se, entretanto, <b>cumulativamente</b>, se a ação ou omissão é dolosa e os crimes concorrentes resultam de <b>desígnios autônomos</b>, consoante o disposto no artigo anterior.<br>Parágrafo único - Não poderá a pena <b>exceder</b> a que seria cabível pela regra do art. 69 deste Código.' },
    a72: { r: 'Código Penal, art. 72', u: P, t: 'Artigo 72 - No concurso de crimes, as penas de <b>multa</b> são aplicadas <b>distinta e integralmente</b>.' },
    a71: { r: 'Código Penal, art. 71', u: P, t: 'Artigo 71 - Quando o agente, mediante <b>mais de uma</b> ação ou omissão, pratica dois ou mais crimes da <b>mesma espécie</b> e, pelas condições de <b>tempo, lugar, maneira de execução</b> e outras semelhantes, devem os subseqüentes ser havidos como <b>continuação do primeiro</b>, aplica-se-lhe a pena de um só dos crimes, se idênticas, ou a mais grave, se diversas, aumentada, em qualquer caso, de <b>um sexto a dois terços</b>.<br>Parágrafo único - Nos crimes <b>dolosos</b>, contra <b>vítimas diferentes</b>, cometidos com <b>violência ou grave ameaça</b> à pessoa, poderá o juiz […] aumentar a pena de um só dos crimes, se idênticas, ou a mais grave, se diversas, até o <b>triplo</b>, observadas as regras do parágrafo único do art. 70 e do art. 75 deste Código.' }
  },
  lei: [[], ['a29'], ['a30'], ['a69', 'a70', 'a72'], ['a71']],
  subs: [['req', 'Requisitos do concurso de pessoas'], ['par', 'Autor e partícipe'], ['com', 'Comunicação e impunibilidade'], ['mat', 'Concurso material e formal'], ['con', 'Crime continuado']],
  tec: [],
  cards: [
    { id: 'te-c1', f: 'Requisitos do concurso de pessoas?', v: '• Mais de um agente<br>• Condutas relevantes<br>• <b>Vínculo subjetivo</b><br>• Mesma infração' },
    { id: 'te-c2', f: 'O que diz a teoria monista?', v: 'Em regra, todos respondem pelo <b>mesmo crime</b>' },
    { id: 'te-c3', f: 'Dois agem sem saber um do outro?', v: '<b>Autoria colateral</b><br>Não há concurso' },
    { id: 'te-c4', f: 'O que é autoria mediata?', v: 'Usar <b>outra pessoa como instrumento</b>' },
    { id: 'te-c5', f: 'Coautor × partícipe?', v: '• Coautor: <b>executa</b><br>• Partícipe: <b>induz, instiga ou auxilia</b>' },
    { id: 'te-c6', f: 'Participação de menor importância?', v: 'Pena reduzida de <b>1/6 a 1/3</b>' },
    { id: 'te-c7', f: 'O comparsa quis crime menos grave?', v: 'Pena <b>deste</b><br>Mais grave previsível: <b>até +1/2</b>' },
    { id: 'te-c8', f: 'Condição pessoal passa ao comparsa?', v: '<b>Não</b><br>Exceção: se for <b>elementar</b> do crime' },
    { id: 'te-c9', f: 'Combinaram o crime, mas nem o tentaram?', v: 'Em regra, <b>não se pune</b>' },
    { id: 'te-c10', f: 'Concurso de pessoas exige acordo prévio?', v: '<b>Não</b><br>Basta a adesão consciente' },
    { id: 'te-c11', f: 'Concurso material?', v: 'Várias ações: <b>soma</b> as penas' },
    { id: 'te-c12', f: 'Concurso formal próprio?', v: 'Uma ação: a mais grave, mais <b>1/6 até metade</b>' },
    { id: 'te-c13', f: 'Concurso formal impróprio?', v: 'Uma ação, <b>querendo cada resultado</b>: soma' },
    { id: 'te-c14', f: 'Teto da pena no concurso formal?', v: 'A <b>soma</b> das penas' },
    { id: 'te-c15', f: 'O que exige o crime continuado?', v: '• <b>Mesma espécie</b><br>• Tempo, lugar e modo parecidos' },
    { id: 'te-c16', f: 'Aumento no crime continuado comum?', v: 'De <b>1/6 a 2/3</b>' },
    { id: 'te-c17', f: 'Continuado violento contra vítimas diferentes?', v: 'Até o <b>triplo</b>' },
    { id: 'te-c18', f: 'Multas no concurso de crimes, pela lei?', v: 'Cada uma, <b>por inteiro</b>' }
  ],
  questoes: [
    { id: 'te-ce01', b: 'Cebraspe', tipo: 'CE', s: 'req', d: 3, k: 'te-c10', q: 'O concurso de pessoas não exige acordo prévio, bastando que um agente adira de forma consciente à conduta do outro.', gab: 'C', com: 'Essa adesão deve ocorrer <b>antes da consumação</b>.' },
    { id: 'te-ce02', b: 'Cebraspe', tipo: 'CE', s: 'mat', d: 2, k: 'te-c11', l: ['a69'], pg: 'c', q: 'No concurso formal próprio, as penas privativas de liberdade são somadas.', gab: 'E', x: ['formal próprio', 'material'], com: '<b>O correto seria:</b> no formal próprio, aplica-se a mais grave <b>com aumento</b>.' },
    { id: 'te-ce03', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'te-c8', l: ['a30'], q: 'As condições de caráter pessoal só se comunicam aos demais agentes quando são elementares do crime.', gab: 'C', com: 'A <b>reincidência</b>, por exemplo, fica só com quem a tem.' },
    { id: 'te-ce04', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'te-c16', l: ['a71'], pg: 't', q: 'No crime continuado comum, o aumento da pena vai de um sexto até metade.', gab: 'E', x: ['até metade', 'a dois terços'], com: '<b>O correto seria:</b> o teto de <b>metade</b> é do concurso formal.' },
    { id: 'te-ce05', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 2, k: 'te-c6', l: ['a29'], q: 'A participação de menor importância permite diminuir a pena de um sexto a um terço.', gab: 'C', com: 'A redução é do <b>partícipe</b> que pouco contribuiu.' },
    { id: 'te-ce06', b: 'Cebraspe', tipo: 'CE', s: 'req', d: 3, k: 'te-c3', pg: 'c', q: 'Quando duas pessoas atiram na mesma vítima, sem que uma saiba da outra, há concurso de pessoas.', gab: 'E', x: ['concurso de pessoas', 'autoria colateral'], com: '<b>O correto seria:</b> falta o <b>vínculo subjetivo</b> entre elas.' },
    { id: 'te-ce07', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'te-c9', l: ['a30'], pg: 'x', q: 'O ajuste para cometer um crime é, em regra, punível ainda que o crime não chegue a ser tentado.', gab: 'E', x: ['ainda que o crime não chegue', 'somente se o crime chegar'], com: '<b>O correto seria:</b> a lei só abre exceção quando houver <b>disposição expressa</b>.' },
    { id: 'te-ce08', b: 'Cebraspe', tipo: 'CE', s: 'mat', d: 3, k: 'te-c14', l: ['a70'], q: 'No concurso formal, a pena resultante do aumento não pode ser maior que a soma das penas dos crimes.', gab: 'C', com: 'O benefício não pode <b>prejudicar</b> o réu.' },
    { id: 'te-ce09', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'te-c15', l: ['a71'], q: 'O crime continuado exige que os crimes sejam da mesma espécie.', gab: 'C', com: 'Também se exige semelhança de <b>tempo, lugar e modo</b> de execução.' },
    { id: 'te-fgv01', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'te-c5', l: ['a29'], pg: 'cccc-', q: 'Sabendo do plano de um amigo, Hugo lhe emprestou a chave de uma loja. O amigo entrou sozinho e furtou mercadorias. No furto, Hugo é:',
      alt: ['coautor, pois executou parte da subtração;', 'terceiro sem responsabilidade;', 'autor mediato;', 'autor colateral;', 'partícipe.'], gab: 4, com: 'Ele não executou o furto. Deu <b>auxílio material</b>.', ex: ['Ele não praticou ato de execução.', 'Ele concorreu de forma consciente para o crime.', 'O amigo agiu por vontade própria.', 'Havia vínculo entre os dois.', ''] },
    { id: 'te-fgv02', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'te-c4', pg: 'cc-cc', q: 'Um médico, querendo matar um paciente, entregou veneno à enfermeira e disse que era o remédio prescrito. Sem ter como desconfiar, ela aplicou a dose. O paciente morreu. O médico é:',
      alt: ['partícipe do crime da enfermeira;', 'coautor, ao lado da enfermeira;', 'autor mediato;', 'autor colateral;', 'responsável apenas por culpa.'], gab: 2, com: 'A enfermeira foi usada como <b>instrumento</b>.', ex: ['Ela não cometeu crime, pois não tinha como saber.', 'Ela não aderiu à vontade de matar.', '', 'Não houve dois autores independentes.', 'Ele quis a morte.'] },
    { id: 'te-fgv03', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'te-c7', l: ['a29'], pg: '-xxxx', q: 'Lia combinou com Rui um furto em casa vazia e ficou no carro. Lá dentro, Rui encontrou o morador e o agrediu para levar os bens. Lia só quis o furto, e não era previsível haver alguém na casa. Ela responderá:',
      alt: ['pelo furto;', 'pelo roubo, com redução por menor importância;', 'pelo roubo, com a mesma pena de Rui;', 'pelo furto, com pena aumentada até metade;', 'por nenhum crime, pois não entrou na casa.'], gab: 0, com: 'É a <b>cooperação dolosamente distinta</b>.', ex: ['', 'O que importa aqui é o crime que ela quis.', 'Ela quis participar de crime menos grave.', 'O aumento exige que o resultado mais grave fosse previsível.', 'Ela concorreu para o furto.'] },
    { id: 'te-fgv04', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'te-c8', l: ['a30'], pg: 'cxc-x', q: 'Um servidor desviou dinheiro público de que tinha a posse pelo cargo. Foi ajudado por um primo, que não era servidor, mas sabia do cargo dele. O primo responderá por:',
      alt: ['apropriação indébita comum;', 'nenhum crime, por não ser servidor;', 'furto, pois não tem cargo público;', 'peculato, pois a condição de funcionário se comunica a ele;', 'peculato, só se também passar em concurso público.'], gab: 3, com: 'Ser funcionário público é <b>elementar</b> do peculato.', ex: ['A condição elementar se comunica.', 'A elementar alcança quem a conhece.', 'A condição elementar se comunica.', '', 'A lei não faz essa exigência.'] },
    { id: 'te-fgv05', b: 'FGV', tipo: 'ME', s: 'mat', d: 3, k: 'te-c13', l: ['a70'], pg: 'x-xxx', q: 'Querendo matar dois inimigos sentados lado a lado, Nei lançou uma única granada e matou os dois. Quanto às penas dos dois homicídios:',
      alt: ['aplica-se só uma, sem aumento;', 'somam-se as duas;', 'aplica-se uma, com aumento de um sexto a dois terços;', 'aplica-se a média das duas;', 'aplica-se uma, com aumento de um sexto até metade.'], gab: 1, com: 'Há uma ação, mas <b>desígnios autônomos</b>: ele queria cada morte.', ex: ['Foram dois crimes desejados.', '', 'Essa é a regra do crime continuado.', 'Não existe essa regra.', 'Essa é a regra do concurso formal próprio.'] },
    { id: 'te-fgv06', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'te-c15', l: ['a71'], pg: 'xxxx-', q: 'Em cinco noites seguidas, na mesma rua e do mesmo modo, Edu furtou rádios de cinco carros. Para a pena, os furtos serão tratados como:',
      alt: ['concurso formal, por haver um só plano;', 'crime único, sem aumento;', 'concurso material, com soma obrigatória das penas;', 'crime permanente;', 'crime continuado.'], gab: 4, com: 'Mesma espécie, com <b>tempo, lugar e modo</b> parecidos.', ex: ['Houve cinco ações.', 'Foram cinco furtos.', 'As condições semelhantes levam à continuidade.', 'Cada furto se consumou em um momento.', ''] },
    { id: 'te-fgv07', b: 'FGV', tipo: 'ME', s: 'mat', d: 3, k: 'te-c12', l: ['a70'], pg: 'xx-xx', q: 'Dirigindo sem cuidado, uma motorista causou um único acidente e feriu três pessoas. As lesões culposas têm a mesma pena. Aplica-se:',
      alt: ['a soma das três penas;', 'a pena de uma delas, aumentada até o triplo;', 'a pena de uma delas, aumentada de um sexto até metade;', 'a pena de uma delas, sem aumento;', 'a pena de uma delas, reduzida de um sexto.'], gab: 2, com: 'Houve <b>uma só ação</b>, sem intenção de ferir.', ex: ['A soma exige várias ações ou desígnios autônomos.', 'O triplo é de crimes dolosos com violência, em continuidade.', '', 'A lei prevê o aumento.', 'Não há essa redução.'] },
    { id: 'te-fcc01', b: 'FCC', tipo: 'ME', s: 'req', d: 1, k: 'te-c1', pg: '-xxxx', q: 'É requisito do concurso de pessoas',
      alt: ['o vínculo subjetivo entre os agentes.', 'o acordo prévio por escrito.', 'a presença de todos no local do crime.', 'a divisão igual do proveito do crime.', 'o parentesco entre os agentes.'], gab: 0, com: 'Sem ele, cada um age <b>por conta própria</b>.', ex: ['', 'Nem o acordo verbal prévio é exigido.', 'O partícipe pode estar longe.', 'Não é requisito.', 'Não é requisito.'] },
    { id: 'te-fcc02', b: 'FCC', tipo: 'ME', s: 'req', d: 2, k: 'te-c2', l: ['a29'], pg: 'ccc-c', q: 'A regra de que todos os que concorrem para o crime respondem pela mesma infração corresponde à teoria',
      alt: ['pluralista.', 'da ubiquidade.', 'dualista.', 'monista.', 'da atividade.'], gab: 3, com: 'O Código a adota <b>em regra</b>, com exceções.', ex: ['Haveria um crime para cada agente.', 'Trata do lugar do crime.', 'Haveria um crime para autores e outro para partícipes.', '', 'Trata do tempo do crime.'] },
    { id: 'te-fcc03', b: 'FCC', tipo: 'ME', s: 'mat', d: 3, k: 'te-c11', l: ['a69'], pg: 'kkk-k', q: 'Com duas ações independentes, em contextos distintos, o agente cometeu dois crimes. As penas foram fixadas em 3 anos e em 2 anos. A pena total será de',
      alt: ['3 anos.', '3 anos e 6 meses.', '4 anos e 6 meses.', '5 anos.', '6 anos.'], gab: 3, com: 'É concurso <b>material</b>: 3 + 2 = 5.', ex: ['Aplicou só a mais grave.', 'Aumentou a maior em 1/6, regra de outro concurso.', 'Aumentou a maior em metade, regra de outro concurso.', '', 'Dobrou a maior.'] },
    { id: 'te-fcc04', b: 'FCC', tipo: 'ME', s: 'mat', d: 3, k: 'te-c12', l: ['a70'], pg: 'k-kkk', q: 'Em concurso formal próprio, os dois crimes têm penas fixadas em 6 anos e em 2 anos. Com o menor aumento previsto em lei, a pena será de',
      alt: ['6 anos.', '7 anos.', '8 anos.', '9 anos.', '10 anos.'], gab: 1, com: 'O menor aumento é de <b>1/6</b> sobre a maior: 6 + 1 = 7.', ex: ['Faltou o aumento.', '', 'Somou as duas penas.', 'Aplicou o maior aumento, de metade, que ainda passaria da soma.', 'Aplicou 2/3, limite do crime continuado.'] },
    { id: 'te-fcc05', b: 'FCC', tipo: 'ME', s: 'con', d: 3, k: 'te-c17', l: ['a71'], pg: 'x-xxx', q: 'No crime continuado doloso, contra vítimas diferentes e com violência à pessoa, o juiz poderá aumentar a pena',
      alt: ['em até um sexto.', 'até o triplo.', 'em até dois terços.', 'até o dobro.', 'em até metade.'], gab: 1, com: 'É a continuidade chamada de <b>específica</b>.', ex: ['É o menor aumento da continuidade comum.', '', 'É o teto da continuidade comum.', 'O limite é maior.', 'É o teto do concurso formal.'] },
    { id: 'te-fcc06', b: 'FCC', tipo: 'ME', s: 'mat', d: 2, k: 'te-c18', l: ['a72'], pg: 'xxxx-', q: 'Segundo o Código Penal, no concurso de crimes, as penas de multa são aplicadas',
      alt: ['somente se não houver prisão.', 'apenas pela mais alta.', 'com aumento de um sexto até metade.', 'pela média dos valores.', 'distinta e integralmente.'], gab: 4, com: 'A regra está no <b>art. 72</b>.', ex: ['A lei não faz essa exigência.', 'A lei manda aplicar todas.', 'Essa regra é da pena de prisão no concurso formal.', 'Não existe essa regra.', ''] },
    { id: 'te-fcc07', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'te-c9', l: ['a30'], pg: 'xx-xx', q: 'Salvo disposição expressa em contrário, o ajuste, a instigação e o auxílio não são puníveis se o crime',
      alt: ['for apenas tentado.', 'for descoberto pela polícia.', 'não chegar, pelo menos, a ser tentado.', 'não gerar proveito econômico.', 'for cometido por uma só pessoa.'], gab: 2, com: 'O mínimo exigido é o <b>início da execução</b>.', ex: ['A tentativa já permite a punição.', 'A descoberta não afasta a punição.', '', 'O proveito não é exigido.', 'Quem ajuda também responde.'] },
    { id: 'te-fcc08', b: 'FCC', tipo: 'ME', s: 'par', d: 3, k: 'te-c7', l: ['a29'], pg: '-xxxx', q: 'Se um dos concorrentes quis participar de crime menos grave e era previsível o resultado mais grave, aplica-se a pena do crime',
      alt: ['menos grave, aumentada até metade.', 'mais grave, reduzida de um sexto a um terço.', 'menos grave, sem aumento.', 'mais grave, sem redução.', 'menos grave, aumentada até o triplo.'], gab: 0, com: 'A previsibilidade <b>não muda o crime</b>. Só aumenta a pena.', ex: ['', 'Essa redução é da menor importância.', 'O aumento cabe quando o resultado é previsível.', 'A pena é a do crime que ele quis.', 'O limite é a metade.'] }
  ]
});
})();
