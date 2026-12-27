/* Central de Estudos — Direito Civil › Obrigações. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm';
centralAdd({
  id: 'civil-obrigacoes', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Código Civil, arts. 233 a 388, conferidos no Planalto; situações próprias',
  resumo: [
    { t: '📦 Tipos de obrigação', ini: 'na obrigação, uma pessoa deve algo a outra: dar, fazer ou não fazer.', h: `
      <p><b>Dar coisa certa</b> (este carro). Se ela se perder antes da entrega:</p>
      <ul><li><b>sem culpa</b> do devedor: a obrigação <b>se resolve</b>;</li><li><b>com culpa</b>: ele paga o <b>equivalente</b> mais perdas e danos.</li></ul>
      <p><b>Dar coisa incerta</b> (dez sacas de café): indica ao menos o <b>gênero e a quantidade</b>.</p>
      <ul><li>Antes da escolha, o devedor <b>não pode alegar perda</b>, nem por força maior.</li></ul>
      <p><b>Alternativa:</b> entregar uma coisa <b>ou</b> outra.</p>
      <p><b>Quem escolhe?</b> Na incerta e na alternativa, em regra, o <b>devedor</b>.</p>
      <p><b>Fazer, em caso urgente:</b> o credor pode mandar executar o serviço <b>sem autorização do juiz</b> e cobrar depois.</p>` },
    { t: '👥 Solidária e indivisível', ini: 'quando há vários devedores, é preciso saber quanto cobrar de cada um.', h: `
      <p><b>Solidariedade:</b> cada devedor responde pela <b>dívida toda</b>. Ela <b>não se presume</b>: vem da <b>lei</b> ou da <b>vontade</b> das partes.</p>
      <ul><li>O credor cobra de <b>um, de alguns ou de todos</b>.</li><li>Quem paga tudo cobra dos outros a <b>parte de cada um</b>.</li></ul>
      <p><b>Indivisível:</b> cada um responde pela dívida toda porque a <b>coisa não se divide</b>. Ex.: um cavalo.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Virou perdas e danos</th><th>O que acontece</th></tr></thead><tbody>
      <tr><td><b>Indivisível</b></td><td><b>Deixa</b> de ser indivisível</td></tr>
      <tr><td><b>Solidária entre credores</b></td><td>A solidariedade <b>continua</b></td></tr></tbody></table></div>` },
    { t: '🔄 Cessão e assunção', ini: 'o crédito pode mudar de dono, e a dívida também. As regras são diferentes.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Cessão de crédito</th><th>Assunção de dívida</th></tr></thead><tbody>
      <tr><td><b>Muda</b></td><td>O <b>credor</b></td><td>O <b>devedor</b></td></tr>
      <tr><td><b>A outra parte</b></td><td>O devedor precisa ser <b>notificado</b></td><td>O credor precisa <b>consentir</b> de forma expressa</td></tr>
      <tr><td><b>Silêncio</b></td><td>Não substitui a notificação</td><td>Vale como <b>recusa</b></td></tr></tbody></table></div>
      <p><b>Devedor não sabia da cessão?</b> Se pagou ao credor antigo, está <b>livre</b>.</p>
      <p><b>Quem cede por preço</b> responde pela <b>existência</b> do crédito. Não responde pela <b>solvência</b> do devedor, salvo se combinado.</p>` },
    { t: '💵 Pagamento', ini: 'pagar é cumprir a obrigação. Importa quem paga, a quem, onde e como se prova.', h: `
      <p><b>Lugar:</b> em regra, o domicílio do <b>devedor</b>.</p>
      <p><b>Coisa diferente:</b> o credor não é obrigado a aceitar, <b>nem se valer mais</b>.</p>
      <p><b>Credor putativo</b> é quem parece ser o credor, mas não é. O pagamento feito a ele de <b>boa-fé</b> vale.</p>
      <p><b>Terceiro não interessado</b> que paga em <b>nome próprio</b>: tem <b>reembolso</b>, mas não assume os direitos do credor.</p>
      <p><b>Presunções:</b></p>
      <ul><li>quitou a <b>última</b> parcela: presumem-se pagas as anteriores;</li><li>quitou o <b>capital</b> sem ressalva: presumem-se pagos os juros.</li></ul>
      <p>As duas admitem <b>prova em contrário</b>.</p>` },
    { t: '✅ Outras formas de extinção', ini: 'a dívida também pode acabar sem o pagamento comum.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Forma</th><th>O que acontece</th></tr></thead><tbody>
      <tr><td><b>Consignação</b></td><td>O devedor <b>deposita</b> a coisa, em juízo ou em banco</td></tr>
      <tr><td><b>Sub-rogação</b></td><td>Quem paga <b>assume o lugar</b> do credor</td></tr>
      <tr><td><b>Imputação</b></td><td>Indica <b>qual dívida</b> está sendo paga</td></tr>
      <tr><td><b>Dação</b></td><td>O credor <b>aceita</b> coisa diferente</td></tr>
      <tr><td><b>Novação</b></td><td>Uma dívida <b>nova</b> substitui a antiga</td></tr>
      <tr><td><b>Compensação</b></td><td>Os dois se devem, e as dívidas <b>se abatem</b></td></tr>
      <tr><td><b>Confusão</b></td><td>Credor e devedor viram a <b>mesma pessoa</b></td></tr>
      <tr><td><b>Remissão</b></td><td>O credor <b>perdoa</b>, e o devedor aceita</td></tr></tbody></table></div>
      <p><b>Compensação:</b> as dívidas devem ser <b>líquidas, vencidas e de coisas fungíveis</b>.</p>
      <p><b>Novação:</b> exige a <b>intenção de novar</b>. Em regra, acaba com as garantias da dívida antiga.</p>
      <p><b>Capital e juros:</b> o pagamento cobre primeiro os <b>juros vencidos</b>, salvo se combinado o contrário.</p>` }
  ],
  bizus: ['Sem culpa, resolve; com culpa, indeniza.', 'Solidariedade não se presume.', 'Crédito, notifica; dívida, consente.', 'Paga-se na casa do devedor.', 'Dação troca a coisa; novação troca a dívida.'],
  jogos: [
    { id: 'xo-j1', tipo: 'liga', t: 'A coisa certa se perdeu antes da entrega', op: ['Resolve a obrigação', 'Paga e indeniza'], itens: [
      { q: 'Um raio destruiu a coisa', r: 0, e: 'Não houve culpa do devedor.' }, { q: 'O devedor a quebrou por descuido', r: 1, e: 'Houve culpa.' }] },
    { id: 'xo-j2', tipo: 'liga', t: 'Virou perdas e danos', op: ['Continua', 'Acaba'], itens: [
      { q: 'A solidariedade entre os credores', r: 0, e: 'Ela subsiste para todos os efeitos.' }, { q: 'A indivisibilidade', r: 1, e: 'Dinheiro pode ser dividido.' }] },
    { id: 'xo-j3', tipo: 'liga', t: 'O que se exige da outra parte?', op: ['Notificação', 'Consentimento expresso'], itens: [
      { q: 'Cessão de crédito', r: 0, e: 'O devedor precisa saber a quem pagar.' }, { q: 'Assunção de dívida', r: 1, e: 'O credor avalia o novo devedor.' }] },
    { id: 'xo-j4', tipo: 'liga', t: 'O pagamento valeu?', op: ['Valeu', 'Credor pode recusar'], itens: [
      { q: 'Pagou de boa-fé a quem parecia ser o credor', r: 0, e: 'É o credor putativo.' }, { q: 'Ofereceu coisa diferente, de maior valor', r: 1, e: 'O credor recebe o que foi combinado.' }] },
    { id: 'xo-j5', tipo: 'liga', t: 'Como a dívida acabou?', op: ['Compensação', 'Confusão', 'Remissão'], itens: [
      { q: 'Os dois deviam um ao outro', r: 0, e: 'As dívidas se abatem.' }, { q: 'O devedor herdou o crédito', r: 1, e: 'Virou credor de si mesmo.' }, { q: 'O credor perdoou, e o devedor aceitou', r: 2, e: 'Foi perdão da dívida.' }] }
  ],
  fonte: {
    o234: { r: 'Código Civil, arts. 234, 243, 244 e 246', u: C, t: 'Artigo 234. Se, no caso do artigo antecedente, a coisa se perder, <b>sem culpa</b> do devedor, <b>antes da tradição</b>, ou pendente a condição suspensiva, fica <b>resolvida a obrigação</b> para ambas as partes; se a perda resultar de <b>culpa</b> do devedor, responderá este pelo <b>equivalente e mais perdas e danos</b>.<br>Artigo 243. A coisa incerta será indicada, ao menos, pelo <b>gênero e pela quantidade</b>.<br>Artigo 244. Nas coisas determinadas pelo gênero e pela quantidade, a <b>escolha pertence ao devedor</b>, se o contrário não resultar do título da obrigação; mas não poderá dar a coisa pior, nem será obrigado a prestar a melhor.<br>Artigo 246. <b>Antes da escolha</b>, não poderá o devedor alegar perda ou deterioração da coisa, <b>ainda que por força maior ou caso fortuito</b>.' },
    o249: { r: 'Código Civil, arts. 249 e 252, caput', u: C, t: 'Artigo 249. Se o fato puder ser executado por <b>terceiro</b>, será livre ao credor mandá-lo executar à custa do devedor, havendo recusa ou mora deste, sem prejuízo da indenização cabível.<br>Parágrafo único. Em caso de <b>urgência</b>, pode o credor, <b>independentemente de autorização judicial</b>, executar ou mandar executar o fato, sendo depois ressarcido.<br>Artigo 252. Nas obrigações <b>alternativas</b>, a escolha cabe ao <b>devedor</b>, se outra coisa não se estipulou.' },
    o263: { r: 'Código Civil, arts. 259, caput, 263, caput, e 271', u: C, t: 'Artigo 259. Se, havendo dois ou mais devedores, a prestação <b>não for divisível</b>, cada um será obrigado pela <b>dívida toda</b>.<br>Artigo 263. <b>Perde a qualidade de indivisível</b> a obrigação que se resolver em <b>perdas e danos</b>.<br>Artigo 271. Convertendo-se a prestação em perdas e danos, <b>subsiste</b>, para todos os efeitos, a <b>solidariedade</b>.' },
    o265: { r: 'Código Civil, arts. 264, 265, 275, caput, e 283', u: C, t: 'Artigo 264. Há solidariedade, quando na mesma obrigação concorre mais de um credor, ou mais de um devedor, cada um com direito, ou obrigado, à <b>dívida toda</b>.<br>Artigo 265. A solidariedade <b>não se presume</b>; resulta da <b>lei</b> ou da <b>vontade das partes</b>.<br>Artigo 275. O credor tem direito a exigir e receber de <b>um ou de alguns</b> dos devedores, parcial ou totalmente, a dívida comum; se o pagamento tiver sido parcial, todos os demais devedores continuam obrigados solidariamente pelo resto.<br>Artigo 283. O devedor que satisfez a dívida por inteiro tem direito a exigir de cada um dos co-devedores a <b>sua quota</b>, dividindo-se igualmente por todos a do insolvente, se o houver, presumindo-se iguais, no débito, as partes de todos os co-devedores.' },
    o290: { r: 'Código Civil, arts. 290, 292, 295 e 296', u: C, t: 'Artigo 290. A cessão do crédito não tem eficácia em relação ao devedor, senão quando a este <b>notificada</b>; mas por notificado se tem o devedor que, em escrito público ou particular, se declarou <b>ciente</b> da cessão feita.<br>Artigo 292. Fica <b>desobrigado</b> o devedor que, <b>antes de ter conhecimento da cessão</b>, paga ao credor primitivo […].<br>Artigo 295. Na cessão por título <b>oneroso</b>, o cedente, ainda que não se responsabilize, fica responsável ao cessionário pela <b>existência</b> do crédito ao tempo em que lhe cedeu; a mesma responsabilidade lhe cabe nas cessões por título gratuito, se tiver procedido de má-fé.<br>Artigo 296. Salvo estipulação em contrário, o cedente <b>não responde pela solvência</b> do devedor.' },
    o299: { r: 'Código Civil, art. 299', u: C, t: 'Artigo 299. É facultado a terceiro assumir a obrigação do devedor, com o <b>consentimento expresso do credor</b>, ficando exonerado o devedor primitivo, salvo se aquele, ao tempo da assunção, era insolvente e o credor o ignorava.<br>Parágrafo único. Qualquer das partes pode assinar prazo ao credor para que consinta na assunção da dívida, interpretando-se o seu <b>silêncio como recusa</b>.' },
    o305: { r: 'Código Civil, arts. 305, caput, 309 e 313', u: C, t: 'Artigo 305. O terceiro <b>não interessado</b>, que paga a dívida em seu <b>próprio nome</b>, tem direito a <b>reembolsar-se</b> do que pagar; mas <b>não se sub-roga</b> nos direitos do credor.<br>Artigo 309. O pagamento feito de <b>boa-fé</b> ao <b>credor putativo</b> é válido, ainda provado depois que não era credor.<br>Artigo 313. O credor <b>não é obrigado</b> a receber prestação diversa da que lhe é devida, <b>ainda que mais valiosa</b>.' },
    o322: { r: 'Código Civil, arts. 322, 323, 327 e 354', u: C, t: 'Artigo 322. Quando o pagamento for em quotas periódicas, a quitação da <b>última</b> estabelece, <b>até prova em contrário</b>, a presunção de estarem solvidas as anteriores.<br>Artigo 323. Sendo a quitação do capital sem reserva dos juros, estes <b>presumem-se pagos</b>.<br>Artigo 327. Efetuar-se-á o pagamento no <b>domicílio do devedor</b>, salvo se as partes convencionarem diversamente, ou se o contrário resultar da lei, da natureza da obrigação ou das circunstâncias. Parágrafo único. Designados dois ou mais lugares, cabe ao <b>credor</b> escolher entre eles.<br>Artigo 354. Havendo capital e juros, o pagamento imputar-se-á <b>primeiro nos juros vencidos</b>, e depois no capital, salvo estipulação em contrário, ou se o credor passar a quitação por conta do capital.' },
    o335: { r: 'Código Civil, arts. 334, 335, I, e 346, III', u: C, t: 'Artigo 334. Considera-se pagamento, e extingue a obrigação, o <b>depósito judicial ou em estabelecimento bancário</b> da coisa devida, nos casos e forma legais.<br>Artigo 335. A consignação tem lugar: I - se o credor não puder, ou, <b>sem justa causa, recusar</b> receber o pagamento, ou dar quitação na devida forma; […]<br>Artigo 346. A sub-rogação opera-se, <b>de pleno direito</b>, em favor: […] III - do <b>terceiro interessado</b>, que paga a dívida pela qual era ou podia ser obrigado, no todo ou em parte.' },
    o356: { r: 'Código Civil, arts. 356, 360, I, 361 e 364', u: C, t: 'Artigo 356. O credor pode <b>consentir</b> em receber prestação <b>diversa</b> da que lhe é devida.<br>Artigo 360. Dá-se a novação: I - quando o devedor contrai com o credor <b>nova dívida para extinguir e substituir</b> a anterior; […]<br>Artigo 361. Não havendo <b>ânimo de novar</b>, expresso ou tácito mas inequívoco, a segunda obrigação <b>confirma simplesmente a primeira</b>.<br>Artigo 364. A novação <b>extingue os acessórios e garantias</b> da dívida, sempre que não houver estipulação em contrário. […]' },
    o369: { r: 'Código Civil, arts. 368, 369, 381 e 385', u: C, t: 'Artigo 368. Se duas pessoas forem <b>ao mesmo tempo credor e devedor uma da outra</b>, as duas obrigações extinguem-se, até onde se compensarem.<br>Artigo 369. A compensação efetua-se entre dívidas <b>líquidas, vencidas e de coisas fungíveis</b>.<br>Artigo 381. Extingue-se a obrigação, desde que <b>na mesma pessoa se confundam</b> as qualidades de credor e devedor.<br>Artigo 385. A remissão da dívida, <b>aceita pelo devedor</b>, extingue a obrigação, mas sem prejuízo de terceiro.' }
  },
  lei: [['o234', 'o249'], ['o265', 'o263'], ['o290', 'o299'], ['o305', 'o322'], ['o335', 'o356', 'o369']],
  subs: [['mod', 'Tipos de obrigação'], ['sol', 'Solidária e indivisível'], ['tra', 'Cessão e assunção'], ['pag', 'Pagamento'], ['ext', 'Outras formas de extinção']],
  tec: [],
  cards: [
    { id: 'xo-c1', f: 'Coisa certa se perdeu antes da entrega?', v: '• Sem culpa: <b>resolve</b><br>• Com culpa: <b>equivalente + perdas e danos</b>' },
    { id: 'xo-c2', f: 'Coisa incerta: o que indicar, no mínimo?', v: '<b>Gênero e quantidade</b>' },
    { id: 'xo-c3', f: 'Quem escolhe na alternativa e na incerta?', v: 'O <b>devedor</b>, em regra' },
    { id: 'xo-c4', f: 'Coisa incerta se perdeu antes da escolha?', v: 'O devedor <b>não pode alegar</b> a perda' },
    { id: 'xo-c5', f: 'Serviço urgente não feito pelo devedor?', v: 'Credor manda fazer <b>sem juiz</b> e cobra depois' },
    { id: 'xo-c6', f: 'A solidariedade se presume?', v: '<b>Não</b><br>Vem da lei ou da vontade' },
    { id: 'xo-c7', f: 'Dívida solidária: de quem cobrar?', v: 'De <b>um, alguns ou todos</b>' },
    { id: 'xo-c8', f: 'Devedor solidário pagou tudo?', v: 'Cobra a <b>quota</b> de cada um' },
    { id: 'xo-c9', f: 'Obrigação indivisível virou perdas e danos?', v: '<b>Deixa</b> de ser indivisível' },
    { id: 'xo-c10', f: 'Cessão de crédito: o que falta para valer contra o devedor?', v: '<b>Notificar</b> o devedor' },
    { id: 'xo-c11', f: 'Pagou ao credor antigo sem saber da cessão?', v: 'Está <b>livre</b> da dívida' },
    { id: 'xo-c12', f: 'Quem cede o crédito por preço responde por quê?', v: 'Pela <b>existência</b><br>Não pela solvência' },
    { id: 'xo-c13', f: 'Assunção de dívida: e o silêncio do credor?', v: 'Vale como <b>recusa</b>' },
    { id: 'xo-c14', f: 'Onde se paga, em regra?', v: 'No domicílio do <b>devedor</b>' },
    { id: 'xo-c15', f: 'Pagou a quem parecia ser o credor?', v: 'Vale, se houve <b>boa-fé</b>' },
    { id: 'xo-c16', f: 'Terceiro não interessado pagou em nome próprio?', v: 'Tem <b>reembolso</b>, sem sub-rogação' },
    { id: 'xo-c17', f: 'Tem quitação da última parcela?', v: '<b>Presumem-se pagas</b> as anteriores' },
    { id: 'xo-c18', f: 'Dação × novação?', v: '• Dação: outra <b>coisa</b><br>• Novação: outra <b>dívida</b>' },
    { id: 'xo-c19', f: 'Que dívidas se compensam?', v: '• Líquidas<br>• Vencidas<br>• De coisas <b>fungíveis</b>' },
    { id: 'xo-c20', f: 'O que é confusão?', v: 'Credor e devedor viram a <b>mesma pessoa</b>' },
    { id: 'xo-c21', f: 'O credor recusou sem motivo o pagamento?', v: 'Cabe <b>consignação</b>' }
  ],
  questoes: [
    { id: 'xo-ce01', b: 'Cebraspe', tipo: 'CE', s: 'sol', d: 2, k: 'xo-c6', l: ['o265'], pg: 'r', q: 'Havendo vários devedores na mesma obrigação, a solidariedade é presumida.', gab: 'E', x: ['é presumida', 'não é presumida'], com: '<b>O correto seria:</b> ela só resulta da <b>lei</b> ou da <b>vontade das partes</b>.' },
    { id: 'xo-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pag', d: 3, k: 'xo-c15', l: ['o305'], q: 'É válido o pagamento feito de boa-fé ao credor putativo, ainda que depois se prove que ele não era credor.', gab: 'C', com: '<b>Putativo</b> é quem parece ser, mas não é.' },
    { id: 'xo-ce03', b: 'Cebraspe', tipo: 'CE', s: 'tra', d: 3, k: 'xo-c13', l: ['o299'], pg: 'i', q: 'Na assunção de dívida, o silêncio do credor, no prazo que lhe foi dado, é interpretado como aceitação.', gab: 'E', x: ['aceitação', 'recusa'], com: '<b>O correto seria:</b> o consentimento do credor deve ser <b>expresso</b>.' },
    { id: 'xo-ce04', b: 'Cebraspe', tipo: 'CE', s: 'mod', d: 3, k: 'xo-c4', l: ['o234'], pg: 'x', q: 'Antes da escolha da coisa incerta, o devedor pode alegar a perda dela por força maior.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> em regra, ainda há <b>outras coisas do mesmo gênero</b> para entregar.' },
    { id: 'xo-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ext', d: 2, k: 'xo-c20', l: ['o369'], q: 'Extingue-se a obrigação quando as qualidades de credor e de devedor se reúnem na mesma pessoa.', gab: 'C', com: 'É a <b>confusão</b>.' },
    { id: 'xo-ce06', b: 'Cebraspe', tipo: 'CE', s: 'tra', d: 3, k: 'xo-c12', l: ['o290'], q: 'Salvo se combinado o contrário, quem cede o crédito não responde pela solvência do devedor.', gab: 'C', com: 'Na cessão onerosa, ele responde pela <b>existência</b> do crédito.' },
    { id: 'xo-ce07', b: 'Cebraspe', tipo: 'CE', s: 'sol', d: 3, k: 'xo-c9', l: ['o263'], q: 'A obrigação indivisível que se resolve em perdas e danos perde essa qualidade.', gab: 'C', com: 'O valor em <b>dinheiro</b> pode ser dividido.' },
    { id: 'xo-ce08', b: 'Cebraspe', tipo: 'CE', s: 'pag', d: 2, k: 'xo-c17', l: ['o322'], q: 'A quitação da última parcela faz presumir, até prova em contrário, o pagamento das anteriores.', gab: 'C', com: 'O credor ainda pode <b>provar</b> que não recebeu.' },
    { id: 'xo-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pag', d: 3, k: 'xo-c16', l: ['o305'], pg: 'x', q: 'O terceiro não interessado que paga a dívida em nome próprio se sub-roga nos direitos do credor.', gab: 'E', x: ['se sub-roga', 'tem direito a reembolso, mas não se sub-roga'], com: '<b>O correto seria:</b> quem se sub-roga por lei é o terceiro <b>interessado</b>, como o fiador.' },
    { id: 'xo-fgv01', b: 'FGV', tipo: 'ME', s: 'mod', d: 3, k: 'xo-c1', l: ['o234'], pg: 'xxx-x', q: 'Lia vendeu a Beto um quadro único, a ser entregue em uma semana. Antes da entrega, um raio destruiu o quadro, sem culpa de Lia. A obrigação:',
      alt: ['continua, e Lia deve entregar outro quadro;', 'continua, e Beto deve pagar o preço;', 'gera indenização a Beto;', 'fica resolvida para ambas as partes;', 'passa a ser alternativa.'], gab: 3, com: 'Sem culpa, as partes <b>voltam à situação anterior</b>.', ex: ['A coisa era única e certa.', 'A obrigação acaba para as duas partes.', 'A indenização exigiria culpa.', '', 'A lei não prevê essa mudança.'] },
    { id: 'xo-fgv02', b: 'FGV', tipo: 'ME', s: 'sol', d: 3, k: 'xo-c8', l: ['o265'], pg: 'x-xxx', q: 'Três devedores solidários, com partes iguais, deviam R$ 9.000,00. Um deles pagou tudo. Os outros dois têm bens suficientes. Quem pagou pode cobrar de cada um:',
      alt: ['R$ 1.500,00;', 'R$ 3.000,00;', 'R$ 4.500,00;', 'R$ 6.000,00;', 'R$ 9.000,00.'], gab: 1, com: 'A parte de cada um é 9.000 ÷ 3 = <b>3.000</b>.', ex: ['Dividiu a dívida por seis.', '', 'Dividiu a dívida só entre os outros dois.', 'É a soma das partes dos dois.', 'Só o credor podia cobrar tudo de um.'] },
    { id: 'xo-fgv03', b: 'FGV', tipo: 'ME', s: 'tra', d: 3, k: 'xo-c11', l: ['o290'], pg: 'x-xxx', q: 'Davi devia a Ana. Ela cedeu o crédito a Caio, mas ninguém avisou Davi. No vencimento, sem saber da cessão, Davi pagou a Ana. Davi:',
      alt: ['deve pagar de novo a Caio;', 'está desobrigado;', 'deve pagar a metade a Caio;', 'só fica livre se Ana entregar o dinheiro a Caio;', 'só fica livre com autorização do juiz.'], gab: 1, com: 'O devedor paga a quem <b>conhece</b> como credor.', ex: ['Ele não sabia da cessão.', '', 'A lei não prevê essa divisão.', 'Esse acerto é entre Ana e Caio.', 'A autorização não é exigida.'] },
    { id: 'xo-fgv04', b: 'FGV', tipo: 'ME', s: 'ext', d: 3, k: 'xo-c18', l: ['o356'], pg: 'cccc-', q: 'Rui devia R$ 10.000,00 a Eva. No vencimento, Eva aceitou receber uma moto no lugar do dinheiro, e a dívida acabou. Ocorreu:',
      alt: ['novação;', 'compensação;', 'remissão;', 'confusão;', 'dação em pagamento.'], gab: 4, com: 'O credor <b>consentiu</b> em receber coisa diferente.', ex: ['Não surgiu dívida nova.', 'Eva não devia nada a Rui.', 'Eva não perdoou a dívida.', 'Credor e devedor continuam pessoas diferentes.', ''] },
    { id: 'xo-fgv05', b: 'FGV', tipo: 'ME', s: 'ext', d: 3, k: 'xo-c21', l: ['o335'], pg: 'xx-xx', q: 'No vencimento, um locador se recusou, sem motivo, a receber o aluguel. O locatário quer pagar e não ficar em atraso. Ele deve:',
      alt: ['esperar o credor mudar de ideia;', 'considerar a dívida perdoada;', 'consignar o pagamento;', 'pagar em dobro no mês seguinte;', 'entregar o valor a um vizinho.'], gab: 2, com: 'O <b>depósito</b> pode ser judicial ou em banco, conforme a lei.', ex: ['Assim, a dívida continua.', 'A recusa não é perdão.', '', 'A lei não prevê isso.', 'O vizinho não é credor nem representante.'] },
    { id: 'xo-fgv06', b: 'FGV', tipo: 'ME', s: 'mod', d: 3, k: 'xo-c5', l: ['o249'], pg: '-xxxx', q: 'Contratado para consertar um telhado, Gil não apareceu. A chuva forte começou, e a casa corria risco. O dono:',
      alt: ['pode mandar fazer o conserto e cobrar de Gil depois;', 'só pode agir com autorização judicial;', 'pode mandar fazer, mas perde o direito de cobrar;', 'deve esperar o prazo de 30 dias;', 'só pode desfazer o contrato, sem mais nada.'], gab: 0, com: 'A <b>urgência</b> dispensa o juiz.', ex: ['', 'Na urgência, ela é dispensada.', 'A lei garante o ressarcimento.', 'A lei não fixa esse prazo.', 'A lei permite mandar executar.'] },
    { id: 'xo-fgv07', b: 'FGV', tipo: 'ME', s: 'sol', d: 3, k: 'xo-c7', l: ['o265'], pg: 'xxx-x', q: 'Por contrato, Ari e Bruno são devedores solidários de R$ 8.000,00. O credor cobrou os R$ 8.000,00 apenas de Ari. A cobrança é:',
      alt: ['indevida, pois Ari só deve a metade;', 'indevida, pois era preciso cobrar dos dois;', 'correta, mas Bruno fica livre de qualquer acerto;', 'correta, e Ari pode cobrar depois a parte de Bruno;', 'correta só se Bruno estiver insolvente.'], gab: 3, com: 'Cada devedor solidário responde pela <b>dívida toda</b>.', ex: ['A metade vale no acerto entre os devedores.', 'O credor pode escolher.', 'Ari pode cobrar a quota dele.', '', 'A insolvência não é exigida.'] },
    { id: 'xo-fcc01', b: 'FCC', tipo: 'ME', s: 'pag', d: 2, k: 'xo-c14', l: ['o322'], pg: 'c-ccc', q: 'Se nada foi combinado e não houver outra indicação, o pagamento deve ser feito no domicílio do',
      alt: ['credor.', 'devedor.', 'cessionário do crédito.', 'representante do credor.', 'fiador.'], gab: 1, com: 'Se houver <b>dois lugares</b> combinados, o credor escolhe.', ex: ['É exceção, que depende de ajuste, da lei ou do caso.', '', 'A lei não usa esse critério.', 'A lei não usa esse critério.', 'A lei não usa esse critério.'] },
    { id: 'xo-fcc02', b: 'FCC', tipo: 'ME', s: 'ext', d: 2, k: 'xo-c19', l: ['o369'], pg: 'xxxx-', q: 'A compensação legal ocorre entre dívidas',
      alt: ['ilíquidas e vencidas.', 'líquidas e ainda não vencidas.', 'de coisas infungíveis e vencidas.', 'de qualquer tipo, desde que de mesmo valor.', 'líquidas, vencidas e de coisas fungíveis.'], gab: 4, com: 'As duas pessoas devem <b>uma à outra</b>.', ex: ['Elas devem ser líquidas.', 'Elas devem estar vencidas.', 'As coisas devem ser fungíveis.', 'O valor pode ser diferente.', ''] },
    { id: 'xo-fcc03', b: 'FCC', tipo: 'ME', s: 'mod', d: 1, k: 'xo-c2', l: ['o234'], pg: 'xx-xx', q: 'A coisa incerta será indicada, ao menos, pelo gênero e',
      alt: ['pelo preço.', 'pela qualidade.', 'pela quantidade.', 'pelo lugar da entrega.', 'pelo prazo.'], gab: 2, com: 'Ex.: dez <b>sacas</b> de café.', ex: ['A lei não exige o preço.', 'A lei não a exige no mínimo legal.', '', 'A lei não o exige no mínimo legal.', 'A lei não o exige no mínimo legal.'] },
    { id: 'xo-fcc04', b: 'FCC', tipo: 'ME', s: 'tra', d: 3, k: 'xo-c10', l: ['o290'], pg: '-xxxx', q: 'Para ter eficácia em relação ao devedor, a cessão de crédito precisa',
      alt: ['ser notificada a ele.', 'da homologação do juiz.', 'do consentimento expresso dele.', 'da presença de um fiador.', 'ser gratuita.'], gab: 0, com: 'Vale também a declaração de <b>ciência</b> por escrito.', ex: ['', 'A lei não a exige.', 'Isso é exigido do credor, na assunção de dívida.', 'A lei não o exige.', 'Ela pode ser onerosa.'] },
    { id: 'xo-fcc05', b: 'FCC', tipo: 'ME', s: 'mod', d: 3, k: 'xo-c3', l: ['o249'], pg: 'xxx-x', q: 'Nas obrigações alternativas, se nada foi estipulado, a escolha cabe',
      alt: ['a um terceiro.', 'ao credor.', 'ao juiz.', 'ao devedor.', 'às duas partes, sempre em conjunto.'], gab: 3, com: 'O devedor não pode obrigar o credor a receber <b>parte de cada</b> prestação.', ex: ['Só se assim foi combinado.', 'Só se assim foi combinado.', 'Ele só decide em casos especiais.', '', 'A lei não exige escolha conjunta.'] },
    { id: 'xo-fcc06', b: 'FCC', tipo: 'ME', s: 'ext', d: 3, k: 'xo-c18', l: ['o356'], pg: 'x-xxx', q: 'Se não houver ânimo de novar, a segunda obrigação',
      alt: ['extingue a primeira.', 'confirma simplesmente a primeira.', 'vale como remissão da primeira.', 'transfere a dívida ao fiador.', 'é nula.'], gab: 1, com: 'O ânimo pode ser <b>tácito</b>, mas deve ser inequívoco.', ex: ['Isso só ocorre com o ânimo de novar.', '', 'Não houve perdão.', 'A lei não prevê isso.', 'A lei não prevê a nulidade.'] },
    { id: 'xo-fcc07', b: 'FCC', tipo: 'ME', s: 'tra', d: 3, k: 'xo-c12', l: ['o290'], pg: 'xxxx-', q: 'Na cessão de crédito por título oneroso, o cedente responde perante o cessionário',
      alt: ['pela solvência do devedor, em qualquer caso.', 'pelo dobro do valor recebido.', 'por nada, salvo se agiu de má-fé.', 'pelo prazo de pagamento do devedor.', 'pela existência do crédito ao tempo da cessão.'], gab: 4, com: 'A regra vale <b>ainda que ele não se responsabilize</b>.', ex: ['Só se isso foi combinado.', 'A lei não prevê isso.', 'Essa regra é da cessão gratuita.', 'A lei não prevê isso.', ''] },
    { id: 'xo-fcc08', b: 'FCC', tipo: 'ME', s: 'sol', d: 3, k: 'xo-c7', l: ['o265'], pg: 'xx-xx', q: 'O credor recebeu parte da dívida de um dos devedores solidários. Quanto ao resto,',
      alt: ['a dívida fica extinta.', 'cada devedor passa a dever só a sua quota.', 'todos os demais continuam obrigados solidariamente.', 'só responde quem ainda não pagou nada, sem solidariedade.', 'o credor perde o direito de cobrar os demais.'], gab: 2, com: 'O pagamento parcial só abate o <b>valor pago</b>.', ex: ['Só a parte paga se extingue.', 'A solidariedade continua.', '', 'A solidariedade continua.', 'Ele mantém esse direito.'] }
  ]
});
})();
