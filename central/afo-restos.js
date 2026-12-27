/* Central de Estudos — Administração Financeira e Orçamentária › Restos a pagar, DEA e suprimento. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm', D = 'https://www.planalto.gov.br/ccivil_03/decreto/d93872.htm', R = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm';
centralAdd({
  id: 'afo-restos', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 4.320/1964, arts. 36, 37, 68 e 69; Decreto 93.872/1986, arts. 22, 45 e 67 a 69; e LRF, art. 42, conferidos no Planalto; situações próprias',
  resumo: [
    { t: '🧾 Restos a pagar', ini: 'o ano acabou, e uma conta já empenhada ficou sem pagamento. Ela passa para o ano seguinte com esse nome.', h: `
      <p><b>O que são:</b> despesas <b>empenhadas e não pagas</b> até 31 de dezembro.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Já foi liquidada?</th><th>Conta</th></tr></thead><tbody>
      <tr><td><b>Processados</b></td><td><b>Sim</b>; falta só pagar</td><td>Liquidado − pago</td></tr>
      <tr><td><b>Não processados</b></td><td><b>Não</b>; falta conferir a entrega</td><td>Empenhado − liquidado</td></tr></tbody></table></div>
      <p><b>Não processado também passa pela liquidação</b> antes de ser pago.</p>` },
    { t: '📅 Inscrição, prazo e fim de mandato', ini: 'inscrever é registrar a conta para o ano seguinte. Há regras para isso.', h: `
      <p><b>Registro:</b> é feito por <b>exercício</b> e por <b>credor</b>.</p>
      <p><b>Na União, os não processados:</b></p>
      <ul><li>dependem da <b>indicação do ordenador de despesas</b>;</li><li>sem liquidação, são <b>bloqueados</b> em <b>30 de junho do 2º ano seguinte</b>, com exceções, como as do Ministério da Saúde.</li></ul>
      <p><b>Fim de mandato (LRF):</b> nos <b>últimos 2 quadrimestres</b>, ou seja, 8 meses, o titular não pode assumir despesa que:</p>
      <ul><li>não consiga pagar toda no mandato; ou</li><li>deixe parcela para o ano seguinte <b>sem dinheiro em caixa</b>.</li></ul>` },
    { t: '⏪ Despesas de exercícios anteriores (DEA)', ini: 'às vezes, uma dívida de um ano já encerrado só é paga agora, com dinheiro do orçamento atual.', h: `
      <p><b>São três casos:</b></p>
      <ul><li><b>Não processada na época:</b> havia crédito com saldo, o empenho foi anulado, mas o credor cumpriu sua parte.</li><li><b>Resto a pagar cancelado:</b> o direito do credor <b>ainda vale</b>.</li><li><b>Reconhecida depois:</b> a lei criou a obrigação, mas o direito só foi reconhecido após o fim do ano.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Restos a pagar</th><th>DEA</th></tr></thead><tbody>
      <tr><td><b>Empenho</b></td><td>Do ano <b>anterior</b></td><td>Do ano <b>atual</b></td></tr>
      <tr><td><b>Orçamento usado</b></td><td>O anterior</td><td>O <b>atual</b></td></tr></tbody></table></div>
      <p><b>Quem reconhece a dívida:</b> a autoridade competente para <b>empenhar</b>.</p>` },
    { t: '💳 Suprimento de fundos', ini: 'há gastos que não podem esperar o caminho normal. Nesse caso, um servidor recebe o dinheiro antes e presta contas depois.', h: `
      <p><b>Outro nome:</b> regime de <b>adiantamento</b>.</p>
      <p><b>Três casos, na União:</b></p>
      <ul><li>despesa <b>eventual</b> que exige <b>pronto pagamento</b>, inclusive em viagem;</li><li>despesa <b>sigilosa</b>;</li><li>despesa de <b>pequeno vulto</b>.</li></ul>
      <p><b>Precisa de empenho antes?</b> <b>Sim</b>, sempre.</p>
      <p><b>Como se gasta:</b> pelo Cartão de Pagamento do Governo Federal. O <b>saque</b> é proibido, salvo exceções.</p>` },
    { t: '🚫 Quem não recebe e a volta do dinheiro', ini: 'quem recebe dinheiro público precisa mostrar como gastou. Alguns servidores não podem receber.', h: `
      <p><b>Não recebe suprimento:</b></p>
      <ul><li>quem já responde por <b>dois</b> suprimentos;</li><li>quem <b>não prestou contas</b> no prazo;</li><li>servidor <b>em alcance</b>, isto é, com contas não prestadas ou irregulares;</li><li>quem <b>guarda ou usa</b> o material a comprar, salvo se não houver outro servidor.</li></ul>
      <p><b>Sobrou dinheiro?</b> A devolução é:</p>
      <ul><li><b>no mesmo ano:</b> anulação de despesa;</li><li><b>depois do ano:</b> receita orçamentária.</li></ul>
      <p><b>Não prestou contas?</b> Abre-se a <b>tomada de contas</b>.</p>` }
  ],
  bizus: ['Processado passou pela liquidação.', 'Fim de mandato: sem caixa, sem dívida.', 'DEA: conta velha, empenho novo.', 'Adiantou? Já estava empenhado.', 'Dois suprimentos abertos, nada de terceiro.'],
  jogos: [
    { id: 'wt-j1', tipo: 'liga', t: 'Processado ou não processado?', op: ['Processado', 'Não processado'], itens: [
      { q: 'Material entregue e conferido, sem pagamento', r: 0, e: 'A liquidação já ocorreu.' }, { q: 'Serviço empenhado, ainda não prestado', r: 1, e: 'Falta a liquidação.' }] },
    { id: 'wt-j2', tipo: 'liga', t: 'Mandato até 31/12. O prefeito pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Contratar em agosto e pagar tudo em outubro', r: 0, e: 'A despesa cabe no mandato.' }, { q: 'Deixar parcela para janeiro, sem caixa', r: 1, e: 'É o que a LRF proíbe.' }] },
    { id: 'wt-j3', tipo: 'liga', t: 'Restos a pagar ou DEA?', op: ['Restos a pagar', 'DEA'], itens: [
      { q: 'Empenho do ano passado, ainda válido', r: 0, e: 'O empenho vem do ano anterior.' }, { q: 'Direito reconhecido só neste ano', r: 1, e: 'Exige empenho novo.' }] },
    { id: 'wt-j4', tipo: 'liga', t: 'Cabe suprimento de fundos?', op: ['Cabe', 'Não cabe'], itens: [
      { q: 'Conserto urgente do carro em viagem', r: 0, e: 'Exige pronto pagamento.' }, { q: 'Compra anual e planejada de papel', r: 1, e: 'Segue o caminho normal.' }] },
    { id: 'wt-j5', tipo: 'liga', t: 'A sobra devolvida é…', op: ['Anulação de despesa', 'Receita orçamentária'], itens: [
      { q: 'Devolvida no mesmo ano', r: 0, e: 'A despesa daquele ano diminui.' }, { q: 'Devolvida no ano seguinte', r: 1, e: 'O ano da despesa já fechou.' }] }
  ],
  fonte: {
    d67: { r: 'Decreto 93.872/1986, art. 67', u: D, t: 'Artigo 67. Considerem-se Restos a Pagar as despesas <b>empenhadas e não pagas até 31 de dezembro</b>, distinguindo-se as despesas processadas das não processadas (Lei nº 4.320/64, art. 36).<br>§ 1º Entendem-se por processadas e não processadas, respectivamente, as despesas <b>liquidadas</b> e as <b>não liquidadas</b>, na forma prevista neste decreto.<br>§ 2º O registro dos Restos a Pagar far-se-á por <b>exercício e por credor</b>.' },
    d68: { r: 'Decreto 93.872/1986, art. 68, §§ 1º e 2º', u: D, t: 'Artigo 68 […] § 1º A inscrição prevista no caput como restos a pagar <b>não processados</b> fica condicionada à <b>indicação pelo ordenador de despesas</b>.<br>§ 2º Os restos a pagar inscritos na condição de não processados e que não forem liquidados serão <b>bloqueados</b> pela Secretaria do Tesouro Nacional do Ministério da Fazenda em <b>30 de junho do segundo ano subsequente</b> ao de sua inscrição […].' },
    r42: { r: 'LRF, art. 42, caput', u: R, t: 'Artigo 42. É vedado ao titular de Poder ou órgão referido no artigo 20, nos <b>últimos dois quadrimestres do seu mandato</b>, contrair obrigação de despesa que não possa ser cumprida integralmente dentro dele, ou que tenha parcelas a serem pagas no exercício seguinte <b>sem que haja suficiente disponibilidade de caixa</b> para este efeito.' },
    d22: { r: 'Decreto 93.872/1986, art. 22', u: D, t: 'Artigo 22. As despesas de exercícios encerrados, para as quais o orçamento respectivo consignava crédito próprio com saldo suficiente para atendê-las, que <b>não se tenham processado na época própria</b>, bem como os <b>Restos a Pagar com prescrição interrompida</b>, e os <b>compromissos reconhecidos após o encerramento do exercício</b> correspondente, poderão ser pagos à conta de dotação destinada a atender despesas de exercícios anteriores, respeitada a categoria econômica própria (Lei nº 4.320/64, art. 37).<br>§ 1º O reconhecimento da obrigação de pagamento, de que trata este artigo, cabe à <b>autoridade competente para empenhar</b> a despesa.<br>§ 2º […] b) restos a pagar com prescrição interrompida, a despesa cuja inscrição como restos a pagar tenha sido <b>cancelada, mas ainda vigente o direito do credor</b>; […]' },
    l68: { r: 'Lei 4.320/1964, arts. 68 e 69', u: L, t: 'Artigo 68. O regime de <b>adiantamento</b> é aplicável aos casos de despesas expressamente definidos em lei e consiste na entrega de numerário a servidor, <b>sempre precedida de empenho</b> na dotação própria para o fim de realizar despesas, que não possam subordinar-se ao processo normal de aplicação.<br>Artigo 69. Não se fará adiantamento a servidor em <b>alcance</b> nem a responsável por <b>dois</b> adiantamentos.' },
    d45: { r: 'Decreto 93.872/1986, art. 45, I a III e §§ 1º a 3º', u: D, t: 'Artigo 45 […] I - para atender despesas <b>eventuais</b>, inclusive em viagens e com serviços especiais, que exijam <b>pronto pagamento</b>; II - quando a despesa deva ser feita em caráter <b>sigiloso</b>, conforme se classificar em regulamento; e III - para atender despesas de <b>pequeno vulto</b> […].<br>§ 1º […] as restituições, por falta de aplicação, parcial ou total, ou aplicação indevida, constituirão <b>anulação de despesa</b>, ou <b>receita orçamentária, se recolhidas após o encerramento do exercício</b>.<br>§ 2º O servidor que receber suprimento de fundos, na forma deste artigo, é obrigado a <b>prestar contas</b> de sua aplicação, procedendo-se, automaticamente, à <b>tomada de contas</b> se não o fizer no prazo assinalado pelo ordenador da despesa […].<br>§ 3º Não se concederá suprimento de fundos: a) a responsável por <b>dois suprimentos</b>; b) a servidor que tenha a seu cargo e guarda ou a utilização do material a adquirir, <b>salvo quando não houver na repartição outro servidor</b>; c) a responsável por suprimento de fundos que, esgotado o prazo, <b>não tenha prestado contas</b> de sua aplicação; e d) a servidor declarado em <b>alcance</b>.' }
  },
  lei: [['d67'], ['d68', 'r42'], ['d22'], ['l68'], ['d45']],
  subs: [['res', 'Restos a pagar'], ['ins', 'Inscrição, prazo e fim de mandato'], ['dea', 'Exercícios anteriores (DEA)'], ['sup', 'Suprimento de fundos'], ['vol', 'Quem não recebe e a volta do dinheiro']],
  tec: [],
  cards: [
    { id: 'wt-c1', f: 'O que são restos a pagar?', v: 'Despesa <b>empenhada e não paga</b> até 31/12' },
    { id: 'wt-c2', f: 'Processados × não processados?', v: '• Processados: <b>liquidados</b><br>• Não processados: <b>não liquidados</b>' },
    { id: 'wt-c3', f: 'Como calcular os não processados?', v: 'Empenhado <b>−</b> liquidado' },
    { id: 'wt-c4', f: 'Como se registram os restos a pagar?', v: 'Por <b>exercício</b> e por <b>credor</b>' },
    { id: 'wt-c5', f: 'Quem indica os não processados?', v: 'O <b>ordenador de despesas</b>' },
    { id: 'wt-c6', f: 'Quando se bloqueia o não processado?', v: '<b>30 de junho</b> do 2º ano seguinte' },
    { id: 'wt-c7', f: 'Fim de mandato: qual é o prazo proibido?', v: 'Últimos <b>2 quadrimestres</b>' },
    { id: 'wt-c8', f: 'Fim de mandato: parcela para o ano seguinte?', v: 'Só com <b>dinheiro em caixa</b>' },
    { id: 'wt-c9', f: 'Quais são os três casos de DEA?', v: '• Não processada na época<br>• Resto cancelado, com direito vivo<br>• Reconhecida depois' },
    { id: 'wt-c10', f: 'A DEA usa qual orçamento?', v: 'O do ano <b>atual</b><br>Com novo empenho' },
    { id: 'wt-c11', f: 'Quem reconhece a dívida, na DEA?', v: 'Quem pode <b>empenhar</b>' },
    { id: 'wt-c12', f: 'Suprimento dispensa empenho?', v: '<b>Não</b><br>O empenho vem antes' },
    { id: 'wt-c13', f: 'Quando cabe suprimento de fundos?', v: '• Pronto pagamento<br>• Sigilo<br>• Pequeno vulto' },
    { id: 'wt-c14', f: 'Já responde por dois suprimentos?', v: '<b>Não</b> recebe outro' },
    { id: 'wt-c15', f: 'Quem guarda o material pode receber?', v: '<b>Não</b><br>Salvo se for o único servidor' },
    { id: 'wt-c16', f: 'Sobra de suprimento devolvida?', v: '• No mesmo ano: <b>anulação</b><br>• Depois: <b>receita</b>' },
    { id: 'wt-c17', f: 'Suprimento sem prestação de contas?', v: '<b>Tomada de contas</b>' },
    { id: 'wt-c18', f: 'Não processado pode ser pago direto?', v: '<b>Não</b><br>Antes, a liquidação' }
  ],
  questoes: [
    { id: 'wt-ce01', b: 'Cebraspe', tipo: 'CE', s: 'res', d: 2, k: 'wt-c1', l: ['d67'], pg: 't', q: 'Restos a pagar são as despesas liquidadas e não empenhadas até 31 de dezembro.', gab: 'E', x: ['liquidadas e não empenhadas', 'empenhadas e não pagas'], com: '<b>O correto seria:</b> sem <b>empenho</b>, a despesa nem poderia ser liquidada.' },
    { id: 'wt-ce02', b: 'Cebraspe', tipo: 'CE', s: 'res', d: 3, k: 'wt-c18', q: 'O pagamento de restos a pagar não processados depende de prévia liquidação da despesa.', gab: 'C', com: 'Ainda falta conferir o <b>direito do credor</b>.' },
    { id: 'wt-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ins', d: 3, k: 'wt-c5', l: ['d68'], q: 'Na União, a inscrição de despesa em restos a pagar não processados fica condicionada à indicação pelo ordenador de despesas.', gab: 'C', com: 'É a regra do <b>Decreto 93.872</b>.' },
    { id: 'wt-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ins', d: 2, k: 'wt-c7', l: ['r42'], pg: 'k', q: 'A LRF restringe a contratação de despesas no último quadrimestre do mandato do titular de Poder.', gab: 'E', x: ['no último quadrimestre', 'nos últimos dois quadrimestres'], com: '<b>O correto seria:</b> são <b>oito meses</b>, e não quatro.' },
    { id: 'wt-ce05', b: 'Cebraspe', tipo: 'CE', s: 'dea', d: 3, k: 'wt-c10', pg: 't', q: 'As despesas de exercícios anteriores são pagas com dotação do orçamento do ano em que a despesa ocorreu.', gab: 'E', x: ['do ano em que a despesa ocorreu', 'do ano em que são pagas'], com: '<b>O correto seria:</b> elas exigem <b>novo empenho</b>, no ano atual.' },
    { id: 'wt-ce06', b: 'Cebraspe', tipo: 'CE', s: 'dea', d: 2, k: 'wt-c11', l: ['d22'], q: 'O reconhecimento da obrigação de pagar despesa de exercício anterior cabe à autoridade competente para empenhar a despesa.', gab: 'C', com: 'Quem pode <b>empenhar</b> pode reconhecer a dívida.' },
    { id: 'wt-ce07', b: 'Cebraspe', tipo: 'CE', s: 'sup', d: 2, k: 'wt-c12', l: ['l68'], pg: 'i', q: 'A concessão de suprimento de fundos dispensa prévio empenho na dotação própria.', gab: 'E', x: ['dispensa', 'exige'], com: '<b>O correto seria:</b> a lei diz que a entrega do dinheiro é <b>sempre precedida de empenho</b>.' },
    { id: 'wt-ce08', b: 'Cebraspe', tipo: 'CE', s: 'vol', d: 2, k: 'wt-c14', l: ['d45'], q: 'Não se concede suprimento de fundos a servidor que já responde por dois suprimentos.', gab: 'C', com: 'A mesma proibição está na <b>Lei 4.320</b>.' },
    { id: 'wt-ce09', b: 'Cebraspe', tipo: 'CE', s: 'vol', d: 3, k: 'wt-c16', l: ['d45'], pg: 't', q: 'A sobra de suprimento de fundos devolvida após o encerramento do exercício constitui anulação de despesa.', gab: 'E', x: ['anulação de despesa', 'receita orçamentária'], com: '<b>O correto seria:</b> a anulação só vale se a devolução ocorrer no <b>mesmo ano</b>.' },
    { id: 'wt-fgv01', b: 'FGV', tipo: 'ME', s: 'res', d: 3, k: 'wt-c3', l: ['d67'], pg: 'kk-kk', q: 'Em 31 de dezembro, um Estado tinha, em milhões: despesas empenhadas, 900; liquidadas, 820; pagas, 750. Os restos a pagar não processados somam, em milhões:',
      alt: ['50;', '70;', '80;', '150;', '820.'], gab: 2, com: '900 − 820 = <b>80</b>.', ex: ['O valor não resulta dos dados.', 'São os processados: liquidado menos pago.', '', 'É o total de restos a pagar: empenhado menos pago.', 'É a despesa liquidada.'] },
    { id: 'wt-fgv02', b: 'FGV', tipo: 'ME', s: 'dea', d: 3, k: 'wt-c9', l: ['d22'], pg: 'c-ccc', q: 'Em 2026, a administração reconheceu que um servidor tinha direito, por lei, a uma vantagem referente a 2024. Nada havia sido empenhado na época. O pagamento será feito como:',
      alt: ['restos a pagar processados;', 'despesa de exercícios anteriores;', 'restos a pagar não processados;', 'suprimento de fundos;', 'despesa extraorçamentária.'], gab: 1, com: 'É compromisso <b>reconhecido após</b> o encerramento do exercício.', ex: ['Não houve empenho nem liquidação em 2024.', '', 'Não houve empenho em 2024.', 'O caso não é de adiantamento a servidor.', 'A despesa usa dotação do orçamento atual.'] },
    { id: 'wt-fgv03', b: 'FGV', tipo: 'ME', s: 'ins', d: 3, k: 'wt-c8', l: ['r42'], pg: 'rrrr-', q: 'Em setembro do último ano de mandato, um prefeito quer contratar um serviço. Parte das parcelas será paga em janeiro, já no mandato seguinte. Pela LRF, a contratação:',
      alt: ['é proibida em qualquer caso;', 'é livre, pois faltam mais de três meses;', 'é livre, se o novo prefeito for do mesmo partido;', 'depende só de autorização do Tribunal de Contas;', 'exige dinheiro em caixa para as parcelas de janeiro.'], gab: 4, com: 'A proibição existe para não deixar <b>conta sem dinheiro</b> ao sucessor.', ex: ['A lei admite, se houver dinheiro em caixa.', 'A restrição alcança os últimos oito meses.', 'A lei não faz essa distinção.', 'A lei não prevê essa autorização.', ''] },
    { id: 'wt-fgv04', b: 'FGV', tipo: 'ME', s: 'sup', d: 3, k: 'wt-c13', l: ['d45'], pg: 'cc-cc', q: 'O carro oficial quebrou em uma estrada, durante uma viagem de serviço. O servidor precisa pagar o conserto na hora. A forma adequada de custear esse gasto é:',
      alt: ['inscrever o gasto em restos a pagar;', 'usar despesa de exercícios anteriores;', 'conceder suprimento de fundos;', 'emitir empenho global;', 'abrir crédito extraordinário.'], gab: 2, com: 'A despesa é <b>eventual</b> e exige <b>pronto pagamento</b>.', ex: ['Eles são de despesa não paga no fim do ano.', 'O gasto é do ano atual.', '', 'Ele é para despesa parcelada.', 'Ele serve para situações como guerra e calamidade.'] },
    { id: 'wt-fgv05', b: 'FGV', tipo: 'ME', s: 'ins', d: 3, k: 'wt-c6', l: ['d68'], pg: 'k-kkk', q: 'Uma despesa federal comum foi inscrita em restos a pagar não processados no fim de 2026. Ela continua sem liquidação e não está nas exceções do decreto. O saldo será bloqueado em 30 de junho de:',
      alt: ['2027;', '2028;', '2029;', '2030;', '2031.'], gab: 1, com: 'Conta-se o <b>segundo ano</b> seguinte ao da inscrição.', ex: ['É o primeiro ano seguinte.', '', 'É o terceiro ano seguinte.', 'É o quarto ano seguinte.', 'O prazo de cinco anos não é o do bloqueio.'] },
    { id: 'wt-fgv06', b: 'FGV', tipo: 'ME', s: 'vol', d: 3, k: 'wt-c15', l: ['d45'], pg: '-rrrr', q: 'Em uma repartição com vinte servidores, o chefe do almoxarifado, que guarda o material de limpeza, pediu suprimento de fundos para comprar esse mesmo material. O pedido deve ser:',
      alt: ['negado, porque há outros servidores na repartição;', 'aceito, porque ele conhece o estoque;', 'aceito, se ele já tiver dois suprimentos;', 'aceito, por ser despesa pequena;', 'negado, porque só o ordenador recebe suprimento.'], gab: 0, com: 'Quem <b>compra</b> não deve ser quem <b>guarda</b>.', ex: ['', 'Esse é justamente o motivo da proibição.', 'Essa seria outra causa de proibição.', 'O valor não afasta essa proibição.', 'A lei não reserva o suprimento ao ordenador.'] },
    { id: 'wt-fgv07', b: 'FGV', tipo: 'ME', s: 'dea', d: 3, k: 'wt-c9', l: ['d22'], pg: 'ccc-c', q: 'Um resto a pagar foi cancelado. Depois, o credor provou que entregou o material e que seu direito ainda vale. O pagamento poderá ser feito com dotação para:',
      alt: ['operações de crédito;', 'reserva de contingência;', 'transferências voluntárias;', 'despesas de exercícios anteriores;', 'suprimento de fundos.'], gab: 3, com: 'É o caso do resto a pagar <b>com prescrição interrompida</b>.', ex: ['Elas são receita.', 'Ela cobre riscos e eventos imprevistos.', 'Elas vão de um ente a outro.', '', 'Ele é adiantamento a servidor.'] },
    { id: 'wt-fcc01', b: 'FCC', tipo: 'ME', s: 'res', d: 2, k: 'wt-c2', l: ['d67'], pg: 'c-ccc', q: 'Restos a pagar processados são as despesas',
      alt: ['empenhadas e não liquidadas.', 'empenhadas, liquidadas e não pagas.', 'pagas antes da liquidação.', 'não empenhadas e não pagas.', 'reconhecidas após o fim do exercício.'], gab: 1, com: 'Falta <b>só o pagamento</b>.', ex: ['São os não processados.', '', 'A lei não permite esse pagamento.', 'Sem empenho, não há restos a pagar.', 'São despesas de exercícios anteriores.'] },
    { id: 'wt-fcc02', b: 'FCC', tipo: 'ME', s: 'res', d: 2, k: 'wt-c4', l: ['d67'], pg: 'rrrr-', q: 'O registro dos restos a pagar é feito por',
      alt: ['data de pagamento.', 'função e programa.', 'fonte e região.', 'ordem de valor.', 'exercício e credor.'], gab: 4, com: 'Assim, sabe-se <b>de quando</b> é a dívida e <b>a quem</b> se deve.', ex: ['Eles ainda não foram pagos.', 'O decreto não adota esse critério.', 'O decreto não adota esse critério.', 'O decreto não adota esse critério.', ''] },
    { id: 'wt-fcc03', b: 'FCC', tipo: 'ME', s: 'sup', d: 2, k: 'wt-c13', l: ['d45'], pg: 'cc-cc', q: 'Na União, cabe suprimento de fundos para',
      alt: ['obra de grande valor.', 'folha de pagamento mensal.', 'despesa de pequeno vulto.', 'compra planejada de veículos.', 'amortização da dívida.'], gab: 2, com: 'Nesses casos, a despesa <b>não segue</b> o caminho normal.', ex: ['Ela segue o processo normal.', 'Ela segue o processo normal.', '', 'Ela segue o processo normal.', 'Ela segue o processo normal.'] },
    { id: 'wt-fcc04', b: 'FCC', tipo: 'ME', s: 'vol', d: 2, k: 'wt-c17', l: ['d45'], pg: '-rrrr', q: 'O servidor que não presta contas do suprimento de fundos no prazo fica sujeito',
      alt: ['à tomada de contas.', 'à perda imediata do cargo.', 'à transferência para outro órgão.', 'à renovação do suprimento.', 'a nenhuma medida.'], gab: 0, com: 'A medida é <b>automática</b>.', ex: ['', 'O decreto não prevê essa consequência automática.', 'O decreto não prevê isso.', 'Ele fica proibido de receber outro.', 'Há apuração de responsabilidade.'] },
    { id: 'wt-fcc05', b: 'FCC', tipo: 'ME', s: 'dea', d: 3, k: 'wt-c10', pg: 'ccc-c', q: 'A despesa de exercícios anteriores e os restos a pagar diferem porque, na primeira,',
      alt: ['não há necessidade de empenho.', 'a dívida ainda não existe.', 'o credor é sempre um servidor.', 'o empenho é feito no exercício atual.', 'o valor é sempre pequeno.'], gab: 3, com: 'Nos restos a pagar, o empenho é do <b>ano anterior</b>.', ex: ['Toda despesa exige empenho.', 'A dívida vem de ano já encerrado.', 'A lei não faz essa limitação.', '', 'A lei não fixa esse limite.'] },
    { id: 'wt-fcc06', b: 'FCC', tipo: 'ME', s: 'ins', d: 2, k: 'wt-c7', l: ['r42'], pg: 'k-kkk', q: 'A restrição da LRF para assumir despesas sem poder pagá-las no fim do mandato começa a valer, para mandato que termina em 31 de dezembro, em',
      alt: ['1º de março.', '1º de maio.', '1º de julho.', '1º de setembro.', '1º de outubro.'], gab: 1, com: 'São os <b>dois últimos quadrimestres</b>: maio a agosto e setembro a dezembro.', ex: ['Seriam dez meses.', '', 'Seriam seis meses.', 'Seria só um quadrimestre.', 'Seriam três meses.'] },
    { id: 'wt-fcc07', b: 'FCC', tipo: 'ME', s: 'sup', d: 1, k: 'wt-c12', l: ['l68'], pg: 'rrrr-', q: 'O regime de adiantamento consiste na entrega de dinheiro a servidor, sempre precedida de',
      alt: ['licitação.', 'autorização do Legislativo.', 'parecer do Tribunal de Contas.', 'liquidação da despesa.', 'empenho na dotação própria.'], gab: 4, com: 'Nenhuma despesa se faz <b>sem empenho</b>.', ex: ['A lei não faz essa exigência para o adiantamento.', 'A lei não faz essa exigência.', 'A lei não faz essa exigência.', 'A despesa ainda será feita.', ''] },
    { id: 'wt-fcc08', b: 'FCC', tipo: 'ME', s: 'vol', d: 3, k: 'wt-c16', l: ['d45'], pg: 'cc-cc', q: 'O servidor devolveu, no mesmo exercício, a parte não usada do suprimento de fundos. Essa devolução constitui',
      alt: ['receita extraorçamentária.', 'receita orçamentária.', 'anulação de despesa.', 'operação de crédito.', 'restos a pagar.'], gab: 2, com: 'A despesa daquele ano <b>diminui</b>.', ex: ['O decreto não prevê essa classificação.', 'Seria, se devolvida após o fim do exercício.', '', 'Não houve empréstimo.', 'A despesa já foi paga.'] }
  ]
});
})();
