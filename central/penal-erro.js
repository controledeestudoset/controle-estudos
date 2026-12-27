/* Central de Estudos — Direito Penal › Erro de tipo e de proibição. Conteúdo autoral; ids FIXOS. */
(() => {
const P = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm';
centralAdd({
  id: 'penal-erro', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Código Penal, arts. 20, 21, 65, II, 73 e 74, conferidos no Planalto; doutrina conferida em material de estudo; situações próprias',
  resumo: [
    { t: '🔎 Erro de tipo', ini: 'a pessoa se engana sobre o que está acontecendo. Ex.: leva a mala de outro achando que é a sua.', h: `
      <p>É o engano sobre um <b>elemento do crime</b>. O agente não sabe que faz o que a lei descreve.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Erro de tipo</th><th>Consequência</th></tr></thead><tbody>
      <tr><td><b>Inevitável</b></td><td>Exclui o <b>dolo e a culpa</b></td></tr>
      <tr><td><b>Evitável</b></td><td>Exclui o <b>dolo</b>. Pune a <b>culpa</b>, se prevista em lei</td></tr></tbody></table></div>
      <p><b>Erro provocado por terceiro:</b> responde pelo crime o <b>terceiro</b> que o provocou.</p>` },
    { t: '🎭 Excludente imaginária', ini: 'a pessoa acha que está sendo atacada e reage, mas não havia ataque nenhum.', h: `
      <p>O nome técnico é <b>descriminante putativa</b>. O agente imagina uma situação que, se fosse real, autorizaria o ato.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Engano sobre a situação</th><th>Consequência</th></tr></thead><tbody>
      <tr><td><b>Justificado</b> pelas circunstâncias</td><td><b>Isenta</b> de pena</td></tr>
      <tr><td>Causado por <b>descuido</b></td><td>Responde por <b>culpa</b>, se prevista em lei</td></tr></tbody></table></div>
      <p><b>Teoria limitada da culpabilidade:</b> é a adotada pelo Código Penal, segundo a posição majoritária. Ela separa dois casos:</p>
      <ul><li>engano sobre a <b>situação de fato</b>: trata-se como erro de <b>tipo</b>;</li><li>engano sobre a <b>existência ou os limites</b> da excludente: é erro de <b>proibição indireto</b>.</li></ul>` },
    { t: '🚫 Erro de proibição', ini: 'a pessoa sabe o que faz, mas acha que aquilo é permitido.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Erro de proibição</th><th>Consequência</th></tr></thead><tbody>
      <tr><td><b>Inevitável</b></td><td><b>Isenta</b> de pena</td></tr>
      <tr><td><b>Evitável</b></td><td>Pode reduzir a pena de <b>1/6 a 1/3</b></td></tr></tbody></table></div>
      <p><b>É evitável</b> quando o agente podia, nas circunstâncias, perceber que o ato era proibido.</p>
      <p><b>Desconhecer a lei:</b> não serve de desculpa, mas é <b>atenuante</b>.</p>
      <p><b>Como separar:</b> no erro de tipo, o engano é sobre o <b>fato</b>. No de proibição, é sobre a <b>proibição</b>.</p>` },
    { t: '👤 Erro sobre a pessoa e sobre o objeto', ini: 'o agente queria cometer o crime, mas confundiu a vítima ou a coisa. Ele responde assim mesmo.', h: `
      <p>São erros <b>acidentais</b>: não excluem o dolo nem isentam de pena.</p>
      <ul><li><b>Sobre a pessoa:</b> valem as condições da vítima que ele <b>queria</b> atingir.</li><li><b>Sobre o objeto:</b> para a posição majoritária, responde pela coisa que <b>de fato</b> levou.</li></ul>
      <p><b>Ex.:</b> o filho quer matar o pai e mata um desconhecido, pensando ser o pai. Responde <b>com a agravante</b> do crime contra ascendente.</p>` },
    { t: '🎯 Erro na execução', ini: 'o agente mirou na vítima certa, mas errou o alvo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quis atingir</th><th>Atingiu</th><th>Responde</th></tr></thead><tbody>
      <tr><td>Pessoa</td><td><b>Outra</b> pessoa</td><td>Como se tivesse atingido a <b>visada</b></td></tr>
      <tr><td>Pessoa</td><td>A visada <b>e</b> outra</td><td>Por <b>concurso formal</b></td></tr>
      <tr><td>Coisa</td><td><b>Pessoa</b></td><td>Por <b>culpa</b>, se prevista em lei</td></tr></tbody></table></div>
      <p><b>Diferença para o erro sobre a pessoa:</b></p>
      <ul><li>erro sobre a pessoa: <b>confunde</b> a vítima;</li><li>erro na execução: <b>erra o golpe</b>.</li></ul>` }
  ],
  bizus: ['Tipo: não sabe o que faz. Proibição: não sabe que é proibido.', 'Imaginou com razão? Isento. Com descuido? Culpa.', 'Proibição inevitável isenta; evitável, só reduz.', 'Vale quem ele queria, não quem ele acertou.', 'Confundiu, é pessoa. Errou a mira, é execução.'],
  jogos: [
    { id: 'pn-j1', tipo: 'liga', t: 'O que o erro de tipo exclui?', op: ['Dolo e culpa', 'Só o dolo'], itens: [
      { q: 'Erro inevitável', r: 0, e: 'Nem com cuidado ele seria percebido.' }, { q: 'Erro evitável', r: 1, e: 'A culpa ainda pode ser punida, se prevista.' }] },
    { id: 'pn-j2', tipo: 'liga', t: 'Que tipo de engano?', op: ['Sobre a situação', 'Sobre os limites'], itens: [
      { q: 'Achou que seria atacado', r: 0, e: 'O ataque não existia.' }, { q: 'Achou que podia matar para defender um objeto barato', r: 1, e: 'Ele conhecia o fato, mas errou o limite da defesa.' }] },
    { id: 'pn-j3', tipo: 'liga', t: 'Tipo ou proibição?', op: ['Erro de tipo', 'Erro de proibição'], itens: [
      { q: 'Levou o celular alheio achando que era o seu', r: 0, e: 'Enganou-se sobre o fato.' }, { q: 'Sabia o que fazia, mas achava permitido', r: 1, e: 'Enganou-se sobre a proibição.' }] },
    { id: 'pn-j4', tipo: 'liga', t: 'O erro acidental faz o quê?', op: ['Verdadeiro', 'Falso'], itens: [
      { q: 'O agente continua respondendo pelo crime', r: 0, e: 'O dolo permanece.' }, { q: 'O agente fica isento de pena', r: 1, e: 'Erro acidental não isenta.' }] },
    { id: 'pn-j5', tipo: 'liga', t: 'Qual foi o erro?', op: ['Sobre a pessoa', 'Na execução'], itens: [
      { q: 'Confundiu a vítima com um sósia', r: 0, e: 'O golpe saiu como ele queria.' }, { q: 'Mirou certo, mas o tiro desviou', r: 1, e: 'A falha foi no uso do meio.' }] }
  ],
  fonte: {
    a20: { r: 'Código Penal, art. 20, caput e §§ 1º e 2º', u: P, t: 'Artigo 20 - O erro sobre <b>elemento constitutivo do tipo legal de crime</b> exclui o <b>dolo</b>, mas permite a punição por <b>crime culposo</b>, se previsto em lei.<br>§ 1º - É <b>isento de pena</b> quem, por erro <b>plenamente justificado</b> pelas circunstâncias, supõe situação de fato que, se existisse, tornaria a ação legítima. Não há isenção de pena quando o erro <b>deriva de culpa</b> e o fato é punível como crime culposo.<br>§ 2º - Responde pelo crime o <b>terceiro que determina o erro</b>.' },
    a21: { r: 'Código Penal, art. 21', u: P, t: 'Artigo 21 - O <b>desconhecimento da lei é inescusável</b>. O erro sobre a ilicitude do fato, se <b>inevitável, isenta de pena</b>; se <b>evitável</b>, poderá diminuí-la de <b>um sexto a um terço</b>.<br>Parágrafo único - Considera-se evitável o erro se o agente atua ou se omite sem a consciência da ilicitude do fato, quando lhe era <b>possível</b>, nas circunstâncias, ter ou atingir essa consciência.' },
    a65: { r: 'Código Penal, art. 65, II', u: P, t: 'Artigo 65 - São circunstâncias que sempre <b>atenuam</b> a pena: […]<br>II - o <b>desconhecimento da lei</b>;' },
    a203: { r: 'Código Penal, art. 20, § 3º', u: P, t: 'Artigo 20 […] § 3º - O erro quanto à pessoa contra a qual o crime é praticado <b>não isenta de pena</b>. Não se consideram, neste caso, as condições ou qualidades da vítima, senão as da pessoa <b>contra quem o agente queria praticar o crime</b>.' },
    a73: { r: 'Código Penal, art. 73', u: P, t: 'Artigo 73 - Quando, por acidente ou <b>erro no uso dos meios de execução</b>, o agente, ao invés de atingir a pessoa que pretendia ofender, atinge pessoa diversa, responde <b>como se tivesse praticado o crime contra aquela</b>, atendendo-se ao disposto no § 3º do art. 20 deste Código. No caso de ser <b>também atingida</b> a pessoa que o agente pretendia ofender, aplica-se a regra do art. 70 deste Código.' },
    a74: { r: 'Código Penal, art. 74', u: P, t: 'Artigo 74 - Fora dos casos do artigo anterior, quando, por acidente ou erro na execução do crime, sobrevém <b>resultado diverso do pretendido</b>, o agente responde por <b>culpa</b>, se o fato é previsto como crime culposo; se ocorre <b>também</b> o resultado pretendido, aplica-se a regra do art. 70 deste Código.' }
  },
  lei: [['a20'], [], ['a21', 'a65'], ['a203'], ['a73', 'a74']],
  subs: [['tip', 'Erro de tipo'], ['put', 'Excludente imaginária'], ['pro', 'Erro de proibição'], ['aci', 'Erro sobre a pessoa e o objeto'], ['exe', 'Erro na execução']],
  tec: [],
  cards: [
    { id: 'pn-c1', f: 'O que é erro de tipo?', v: 'Engano sobre um <b>elemento do crime</b>' },
    { id: 'pn-c2', f: 'Erro de tipo inevitável?', v: 'Exclui o <b>dolo e a culpa</b>' },
    { id: 'pn-c3', f: 'Erro de tipo evitável?', v: 'Exclui o <b>dolo</b><br>Pune a culpa, <b>se prevista</b>' },
    { id: 'pn-c4', f: 'Erro provocado por terceiro: quem responde?', v: 'O <b>terceiro</b> que o provocou' },
    { id: 'pn-c5', f: 'O que é descriminante putativa?', v: 'Excludente de ilicitude <b>imaginária</b>' },
    { id: 'pn-c6', f: 'Imaginou um ataque, com motivo justificado?', v: '<b>Isento</b> de pena' },
    { id: 'pn-c7', f: 'Imaginou um ataque, por descuido?', v: 'Responde por <b>culpa</b>, se prevista' },
    { id: 'pn-c8', f: 'Teoria limitada: engano sobre a situação de fato?', v: 'Trata-se como erro de <b>tipo</b>' },
    { id: 'pn-c9', f: 'Engano sobre os limites da excludente?', v: 'Erro de proibição <b>indireto</b>' },
    { id: 'pn-c10', f: 'O que é erro de proibição?', v: 'Sabe o que faz, mas acha que é <b>permitido</b>' },
    { id: 'pn-c11', f: 'Erro de proibição inevitável?', v: '<b>Isenta</b> de pena' },
    { id: 'pn-c12', f: 'Erro de proibição evitável?', v: 'Pode reduzir a pena de <b>1/6 a 1/3</b>' },
    { id: 'pn-c13', f: 'Desconhecimento da lei?', v: '• Não desculpa<br>• É <b>atenuante</b>' },
    { id: 'pn-c14', f: 'Erro sobre a pessoa: quais condições valem?', v: 'As da vítima que ele <b>queria</b> atingir' },
    { id: 'pn-c15', f: 'Furtou a coisa errada: responde?', v: '<b>Sim</b>, pela coisa que levou<br>Posição majoritária' },
    { id: 'pn-c16', f: 'Mirou em uma pessoa e acertou outra?', v: 'Responde como se fosse a <b>visada</b>' },
    { id: 'pn-c17', f: 'Acertou a pessoa visada e mais outra?', v: '<b>Concurso formal</b>' },
    { id: 'pn-c18', f: 'Mirou em uma coisa e acertou uma pessoa?', v: 'Responde por <b>culpa</b>, se prevista' },
    { id: 'pn-c19', f: 'Erro sobre a pessoa × erro na execução?', v: '• Pessoa: <b>confunde</b> a vítima<br>• Execução: <b>erra o golpe</b>' }
  ],
  questoes: [
    { id: 'pn-ce01', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 2, k: 'pn-c3', l: ['a20'], pg: 'x', q: 'O erro de tipo evitável exclui o dolo e a culpa.', gab: 'E', x: ['exclui o dolo e a culpa', 'exclui o dolo, mas permite a punição por culpa, se prevista em lei'], com: '<b>O correto seria:</b> se o erro podia ser evitado com <b>cuidado</b>, resta a possibilidade de culpa.' },
    { id: 'pn-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'pn-c13', l: ['a21', 'a65'], q: 'O desconhecimento da lei não serve de desculpa, mas atenua a pena.', gab: 'C', com: 'O Código trata do tema em dois pontos: no <b>erro de proibição</b> e nas <b>atenuantes</b>.' },
    { id: 'pn-ce03', b: 'Cebraspe', tipo: 'CE', s: 'aci', d: 3, k: 'pn-c14', l: ['a203'], pg: 'i', q: 'No erro sobre a pessoa, consideram-se as condições da vítima efetivamente atingida.', gab: 'E', x: ['efetivamente atingida', 'que o agente queria atingir'], com: '<b>O correto seria:</b> o Código manda olhar para o <b>alvo pretendido</b>.' },
    { id: 'pn-ce04', b: 'Cebraspe', tipo: 'CE', s: 'put', d: 3, k: 'pn-c6', l: ['a20'], q: 'É isento de pena quem, por erro plenamente justificado pelas circunstâncias, supõe estar em legítima defesa que na verdade não existe.', gab: 'C', com: 'É a legítima defesa <b>putativa</b>, ou seja, imaginária.' },
    { id: 'pn-ce05', b: 'Cebraspe', tipo: 'CE', s: 'exe', d: 2, k: 'pn-c17', l: ['a73'], q: 'Se o agente atinge a pessoa visada e também outra, por erro na execução, aplica-se a regra do concurso formal.', gab: 'C', com: 'Houve <b>uma só ação</b> com dois resultados.' },
    { id: 'pn-ce06', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 2, k: 'pn-c4', l: ['a20'], pg: 'c', q: 'Quando um terceiro provoca o erro que leva alguém a cometer o fato, responde pelo crime quem foi enganado.', gab: 'E', x: ['quem foi enganado', 'o terceiro que determinou o erro'], com: '<b>O correto seria:</b> quem foi enganado de forma <b>inevitável</b> não teve dolo nem culpa.' },
    { id: 'pn-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'pn-c12', l: ['a21'], q: 'O erro evitável sobre a ilicitude do fato pode reduzir a pena de um sexto a um terço.', gab: 'C', com: 'Se fosse <b>inevitável</b>, haveria isenção de pena.' },
    { id: 'pn-ce08', b: 'Cebraspe', tipo: 'CE', s: 'put', d: 3, k: 'pn-c9', pg: 'c', q: 'Pela teoria limitada da culpabilidade, o erro sobre os limites jurídicos de uma excludente de ilicitude é tratado como erro de tipo.', gab: 'E', x: ['tipo', 'proibição'], com: '<b>O correto seria:</b> o agente conhece o <b>fato</b>, mas se engana sobre o que o direito permite.' },
    { id: 'pn-ce09', b: 'Cebraspe', tipo: 'CE', s: 'aci', d: 2, k: 'pn-c15', q: 'Quem furta uma joia falsa pensando ser verdadeira não tem o dolo de furtar excluído por esse engano.', gab: 'C', com: 'O erro sobre o objeto é <b>acidental</b>.' },
    { id: 'pn-fgv01', b: 'FGV', tipo: 'ME', s: 'tip', d: 3, k: 'pn-c2', l: ['a20'], pg: 'x-ccx', q: 'Em um aeroporto, Nina pegou uma mala idêntica à sua, com a mesma etiqueta, e foi embora. Só em casa viu que era de outra pessoa. Qualquer um teria se enganado. Quanto ao furto, Nina:',
      alt: ['responde na forma culposa;', 'não responde, pois o erro de tipo inevitável exclui o dolo e a culpa;', 'responde com pena reduzida de um sexto a um terço;', 'não responde, por erro de proibição;', 'responde na forma dolosa, pois levou a mala.'], gab: 1, com: 'Ela não sabia que a coisa era <b>alheia</b>, que é elemento do furto.', ex: ['O erro era inevitável, e o furto não tem forma culposa.', '', 'Essa redução é do erro de proibição evitável.', 'Ela não se enganou sobre a proibição de furtar.', 'Faltou saber que a mala era alheia.'] },
    { id: 'pn-fgv02', b: 'FGV', tipo: 'ME', s: 'tip', d: 3, k: 'pn-c1', l: ['a20'], pg: 'cccc-', q: 'Um caçador atirou no que pensava ser um javali atrás de um arbusto. Era uma pessoa. O engano dele recaiu sobre:',
      alt: ['a proibição de matar;', 'o uso do meio, em erro na execução;', 'os limites de uma excludente de ilicitude;', 'a identidade da vítima, em erro sobre a pessoa;', 'elemento do tipo penal, em erro de tipo.'], gab: 4, com: 'Ele não sabia que atirava em <b>alguém</b>, elemento do homicídio.', ex: ['Ele sabe que matar é proibido.', 'O tiro foi onde ele mirou.', 'Ele não supôs estar autorizado a matar uma pessoa.', 'Ele não queria atingir pessoa alguma.', ''] },
    { id: 'pn-fgv03', b: 'FGV', tipo: 'ME', s: 'put', d: 3, k: 'pn-c7', l: ['a20'], pg: 'xx-xx', q: 'À noite, sem checar nada, Beto atirou em um vulto no quintal, certo de que era um ladrão armado. Era o vizinho, que morreu. O engano poderia ter sido evitado com um mínimo de cuidado. Beto responderá por:',
      alt: ['nenhum crime, por legítima defesa real;', 'homicídio doloso, sem nenhum efeito do erro;', 'homicídio culposo;', 'nenhum crime, pois acreditava estar em perigo;', 'tentativa de homicídio.'], gab: 2, com: 'O erro existiu, mas <b>derivou de culpa</b>.', ex: ['Não havia agressão real.', 'O Código manda punir pela forma culposa.', '', 'A isenção exige erro plenamente justificado.', 'A morte ocorreu.'] },
    { id: 'pn-fgv04', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'pn-c11', l: ['a21'], pg: '-cccc', q: 'Uma pessoa, recém-chegada de um lugar isolado, praticou uma conduta comum em sua terra. Ela sabia exatamente o que fazia, mas não tinha como saber que o ato era proibido no Brasil. A consequência é:',
      alt: ['a isenção de pena, por erro de proibição inevitável;', 'a punição pela forma culposa;', 'a redução da pena de um sexto a um terço;', 'a exclusão do dolo, por erro de tipo;', 'a pena integral, pois ninguém pode alegar desconhecer a lei.'], gab: 0, com: 'Ela conhecia o fato. Enganou-se sobre a <b>proibição</b>, de modo inevitável.', ex: ['', 'Isso é próprio do erro de tipo evitável.', 'A redução vale quando o erro é evitável.', 'Ela não se enganou sobre o fato.', 'O erro inevitável sobre a ilicitude isenta de pena.'] },
    { id: 'pn-fgv05', b: 'FGV', tipo: 'ME', s: 'aci', d: 3, k: 'pn-c14', l: ['a203'], pg: 'xxx-x', q: 'Querendo matar o próprio pai, Igor atirou em um homem parado na porta de casa. Era um entregador muito parecido com o pai. O entregador morreu. Igor responderá por homicídio:',
      alt: ['culposo, pois não queria matar o entregador;', 'tentado contra o pai e culposo contra o entregador;', 'doloso, sem a agravante, pois a vítima não era seu pai;', 'doloso, com a agravante de crime contra ascendente;', 'nenhum, pois houve erro.'], gab: 3, com: 'Valem as condições do <b>pai</b>, que ele queria matar.', ex: ['Ele queria matar uma pessoa, e o dolo permanece.', 'O Código trata o fato como um só crime.', 'A lei considera a pessoa visada.', '', 'O erro sobre a pessoa não isenta de pena.'] },
    { id: 'pn-fgv06', b: 'FGV', tipo: 'ME', s: 'exe', d: 3, k: 'pn-c18', l: ['a74'], pg: 'x-xxx', q: 'Para quebrar a vitrine de uma loja, Caio jogou uma pedra. Errou o alvo e feriu, sem querer, uma pessoa que passava. A vitrine ficou intacta. Quanto ao ferimento, Caio responderá por:',
      alt: ['lesão corporal dolosa;', 'lesão corporal culposa;', 'tentativa de homicídio;', 'nenhum crime, por ser acidente;', 'dano consumado, apenas.'], gab: 1, com: 'Ele queria atingir uma <b>coisa</b> e atingiu uma <b>pessoa</b>.', ex: ['Ele não queria ferir ninguém.', '', 'Ele não queria matar ninguém.', 'A lei manda punir a culpa, se prevista.', 'A vitrine ficou intacta.'] },
    { id: 'pn-fgv07', b: 'FGV', tipo: 'ME', s: 'exe', d: 3, k: 'pn-c19', l: ['a73', 'a203'], pg: 'cccc-', q: 'Na primeira cena, Ana atira em Bia por confundi-la com Carla. Na segunda, Davi mira em Eva, mas o tiro desvia e acerta Fábio. Os erros são, respectivamente:',
      alt: ['erro de tipo e erro de proibição;', 'erro na execução e erro sobre a pessoa;', 'erro sobre o objeto e erro na execução;', 'erro sobre a pessoa e erro sobre o objeto;', 'erro sobre a pessoa e erro na execução.'], gab: 4, com: 'Ana <b>confundiu</b> a vítima. Davi <b>errou</b> o tiro.', ex: ['Os dois são erros acidentais.', 'A ordem está invertida.', 'Ana errou quanto a uma pessoa, e não a uma coisa.', 'O tiro de Davi desviou, e não houve engano sobre coisa.', ''] },
    { id: 'pn-fcc01', b: 'FCC', tipo: 'ME', s: 'pro', d: 1, k: 'pn-c10', l: ['a21'], pg: 'cc-cc', q: 'O agente sabe o que faz, mas acredita que sua conduta é permitida pelo direito. Trata-se de erro',
      alt: ['de tipo.', 'na execução.', 'de proibição.', 'sobre a pessoa.', 'sobre o objeto.'], gab: 2, com: 'O engano está na <b>proibição</b>, e não no fato.', ex: ['No erro de tipo, o engano é sobre o fato.', 'É falha no uso do meio.', '', 'É confusão quanto à vítima.', 'É confusão quanto à coisa.'] },
    { id: 'pn-fcc02', b: 'FCC', tipo: 'ME', s: 'tip', d: 2, k: 'pn-c3', l: ['a20'], pg: '-xxxx', q: 'O erro sobre elemento constitutivo do tipo legal de crime',
      alt: ['exclui o dolo, mas permite a punição por crime culposo, se previsto em lei.', 'isenta sempre de pena.', 'exclui a ilicitude do fato.', 'não produz nenhum efeito.', 'apenas reduz a pena de um sexto a um terço.'], gab: 0, com: 'É a regra do <b>caput do art. 20</b>.', ex: ['', 'A culpa pode ser punida, se prevista.', 'Ele exclui o dolo.', 'Ele exclui o dolo.', 'Essa redução é do erro de proibição evitável.'] },
    { id: 'pn-fcc03', b: 'FCC', tipo: 'ME', s: 'put', d: 2, k: 'pn-c5', l: ['a20'], pg: 'ccc-c', q: 'A situação em que o agente imagina, por engano, fatos que tornariam legítima a sua ação é chamada de',
      alt: ['crime impossível.', 'arrependimento eficaz.', 'coação irresistível.', 'descriminante putativa.', 'crime continuado.'], gab: 3, com: '“Putativa” quer dizer <b>imaginária</b>.', ex: ['Trata de meio ou objeto absolutamente impróprio.', 'Trata de evitar o resultado.', 'Trata de quem age forçado.', '', 'Trata de crimes em sequência.'] },
    { id: 'pn-fcc04', b: 'FCC', tipo: 'ME', s: 'exe', d: 3, k: 'pn-c16', l: ['a73'], pg: 'x-xxx', q: 'Por erro no uso dos meios de execução, o agente atinge pessoa diversa da que pretendia ofender. Nesse caso, ele responde',
      alt: ['apenas por crime culposo contra a pessoa atingida.', 'como se tivesse praticado o crime contra a pessoa visada.', 'por dois crimes, com soma das penas.', 'apenas por tentativa contra a pessoa visada.', 'com isenção de pena.'], gab: 1, com: 'A lei troca, para esse fim, a vítima <b>atingida</b> pela <b>visada</b>.', ex: ['O dolo é mantido.', '', 'Só uma pessoa foi atingida.', 'O crime é considerado conforme o resultado ocorrido.', 'O erro acidental não isenta.'] },
    { id: 'pn-fcc05', b: 'FCC', tipo: 'ME', s: 'pro', d: 3, k: 'pn-c12', l: ['a21'], pg: 'iiii-', q: 'O erro sobre a ilicitude do fato, quando evitável,',
      alt: ['isenta de pena.', 'transforma o crime em contravenção.', 'exclui o dolo.', 'aumenta a pena de um sexto a um terço.', 'poderá diminuir a pena de um sexto a um terço.'], gab: 4, com: 'O Código usa “<b>poderá</b> diminuí-la”.', ex: ['Isso ocorre no erro inevitável.', 'Não existe essa regra.', 'Isso ocorre no erro de tipo.', 'O erro não aumenta a pena.', ''] },
    { id: 'pn-fcc06', b: 'FCC', tipo: 'ME', s: 'put', d: 3, k: 'pn-c8', pg: 'cc-cc', q: 'Pela teoria limitada da culpabilidade, o erro sobre a situação de fato de uma excludente de ilicitude recebe o tratamento do erro',
      alt: ['de proibição direto.', 'de proibição indireto.', 'de tipo.', 'na execução.', 'sobre a pessoa.'], gab: 2, com: 'A teoria <b>extremada</b> trataria esse caso como erro de proibição.', ex: ['O engano é sobre o fato, e não sobre a proibição.', 'Esse é o erro sobre existência ou limites da excludente.', '', 'Não há falha no uso do meio.', 'Não há confusão quanto à vítima.'] },
    { id: 'pn-fcc07', b: 'FCC', tipo: 'ME', s: 'aci', d: 2, k: 'pn-c14', l: ['a203'], pg: '-xxxx', q: 'O erro quanto à pessoa contra a qual o crime é praticado',
      alt: ['não isenta de pena.', 'isenta de pena, se inevitável.', 'exclui o dolo, mas permite a punição por culpa.', 'reduz a pena de um a dois terços.', 'extingue a punibilidade.'], gab: 0, com: 'O agente queria cometer o crime, e o <b>dolo</b> continua.', ex: ['', 'Essa regra é do erro de proibição.', 'Essa regra é do erro de tipo.', 'Não há essa redução.', 'Não é causa de extinção.'] },
    { id: 'pn-fcc08', b: 'FCC', tipo: 'ME', s: 'exe', d: 3, k: 'pn-c17', l: ['a73'], pg: 'xxx-x', q: 'Com um único tiro, o agente matou quem pretendia e, por erro na execução, feriu também outra pessoa. A pena será fixada pela regra do',
      alt: ['concurso material, com soma das penas.', 'crime continuado.', 'crime único, sem aumento.', 'concurso formal.', 'arrependimento posterior.'], gab: 3, com: 'A parte final do art. 73 manda aplicar o <b>art. 70</b>.', ex: ['Houve uma só ação.', 'Não houve várias ações.', 'Foram dois resultados.', '', 'Não houve reparação do dano.'] }
  ]
});
})();
