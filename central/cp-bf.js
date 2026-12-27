/* Central de Estudos — Contabilidade Pública › Balanço Financeiro. Conteúdo autoral; ids FIXOS. */
(() => {
const L43 = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm';
centralAdd({
  id: 'cp-bf', revisado: '2026-12-26', conferido: '2026-12-26',
  fontes: 'Lei 4.320/1964, arts. 3º, 43 e 103, conferidos no Planalto; estrutura do MCASP, em resumo nosso; contas próprias, conferidas por cálculo',
  resumo: [
    { t: '💧 Para que serve', ini: 'é o extrato do ano: quanto dinheiro havia, quanto entrou, quanto saiu e quanto sobrou.', h: `
      <p>O <b>Balanço Financeiro (BF)</b> mostra:</p>
      <ul><li>a receita e a despesa <b>orçamentárias</b>;</li><li>os recebimentos e pagamentos <b>extraorçamentários</b>;</li><li>o saldo em espécie que <b>veio do ano anterior</b>;</li><li>o saldo que <b>passa ao ano seguinte</b>.</li></ul>
      <p><b>Dois lados, com total igual:</b> <b>ingressos</b> (de onde veio) = <b>dispêndios</b> (para onde foi).</p>
      <p>No MCASP, receitas e despesas aparecem por <b>fonte ou destinação de recursos</b>: <b>ordinária</b> (uso livre) ou <b>vinculada</b> (uso definido).</p>` },
    { t: '🧱 A estrutura', ini: 'as mesmas linhas aparecem dos dois lados: uma para o que entrou, outra para o que saiu.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ingressos</th><th>Dispêndios</th></tr></thead><tbody>
      <tr><td>Receita orçamentária <b>arrecadada</b></td><td>Despesa orçamentária <b>empenhada</b></td></tr>
      <tr><td>Transferências financeiras <b>recebidas</b></td><td>Transferências financeiras <b>concedidas</b></td></tr>
      <tr><td>Recebimentos <b>extraorçamentários</b></td><td>Pagamentos <b>extraorçamentários</b></td></tr>
      <tr><td>Saldo do exercício <b>anterior</b></td><td>Saldo para o exercício <b>seguinte</b></td></tr></tbody></table></div>
      <p><b>Transferência financeira:</b> dinheiro que passa entre órgãos <b>do mesmo ente</b>. <b>Não</b> é receita nem despesa orçamentária.</p>
      <p><b>Extraorçamentários comuns:</b> depósitos em garantia, consignações descontadas da folha e restos a pagar.</p>` },
    { t: '🔁 O truque dos restos a pagar', ini: 'a despesa entra inteira, até a parte não paga. Para o saldo fechar, essa parte volta como se fosse entrada.', h: `
      <p>A despesa entra pelo valor <b>empenhado</b>. Mas parte dela <b>ainda não saiu</b> do caixa.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Restos a pagar</th><th>Vai para</th></tr></thead><tbody>
      <tr><td><b>Inscritos</b> neste ano</td><td><b>Ingresso</b> extraorçamentário</td></tr>
      <tr><td>De anos anteriores, <b>pagos</b> neste ano</td><td><b>Dispêndio</b> extraorçamentário</td></tr></tbody></table></div>
      <p><b>Inscritos</b> = despesa empenhada − despesa paga.</p>
      <p><b>Exemplo:</b> empenhou 100 e pagou 80. Sai 100 e volta 20. Efeito no caixa: <b>−80</b>.</p>` },
    { t: '🧮 Resultado financeiro', ini: 'é quanto o dinheiro em caixa aumentou ou diminuiu no ano. Há dois caminhos, e os dois dão o mesmo número.', h: `
      <p><b>Caminho 1:</b> saldo para o exercício <b>seguinte</b> − saldo do exercício <b>anterior</b>.</p>
      <p><b>Caminho 2:</b> (receitas + transferências recebidas + recebimentos extra) − (despesas + transferências concedidas + pagamentos extra).</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ingressos</th><th>Dispêndios</th></tr></thead><tbody>
      <tr><td>Receita: 500</td><td>Despesa empenhada: 460</td></tr>
      <tr><td>RP inscritos: 40</td><td>RP pagos: 30</td></tr>
      <tr><td>Saldo anterior: 70</td><td>Saldo seguinte: <b>120</b></td></tr>
      <tr><td>Total: <b>610</b></td><td>Total: <b>610</b></td></tr></tbody></table></div>
      <p><b>Resultado:</b> 120 − 70 = <b>50</b>. Ou 540 − 490 = <b>50</b>.</p>` },
    { t: '🕵️ Como interpretar', ini: 'caixa maior não quer dizer que as contas vão bem. Pode ser só conta que ainda não foi paga.', h: `
      <p>Resultado financeiro <b>positivo</b> costuma indicar equilíbrio, mas <b>não prova</b> boa gestão. Ele pode vir de <b>mais restos a pagar</b> ou de dívida nova.</p>
      <p><b>Não confunda:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nome</th><th>Conta</th><th>Onde</th></tr></thead><tbody>
      <tr><td><b>Resultado financeiro</b></td><td>Saldo final − saldo inicial de caixa</td><td><b>BF</b></td></tr>
      <tr><td><b>Superavit financeiro</b></td><td>Ativo financeiro − passivo financeiro</td><td><b>Balanço Patrimonial</b></td></tr>
      <tr><td><b>Resultado orçamentário</b></td><td>Receita arrecadada − despesa empenhada</td><td><b>Balanço Orçamentário</b></td></tr></tbody></table></div>
      <p>Só o <b>superavit financeiro</b> é fonte para abrir <b>crédito adicional</b>.</p>` }
  ],
  bizus: ['Tinha, entrou, saiu, sobrou.', 'Recebida à esquerda, concedida à direita.', 'Inscreveu, entra; pagou, sai.', 'Resultado: o que sobrou menos o que havia.', 'Resultado é do BF; superavit é do BP.'],
  jogos: [
    { id: 'bf-j1', tipo: 'separa', t: 'O Balanço Financeiro mostra?', op: ['Mostra', 'Não mostra'], itens: [
      { q: 'Saldo de caixa do ano anterior', r: 0, e: 'Está do lado dos ingressos.' }, { q: 'Valor dos prédios públicos', r: 1, e: 'Está no Balanço Patrimonial.' }] },
    { id: 'bf-j2', tipo: 'separa', t: 'É ingresso ou dispêndio?', op: ['Ingresso', 'Dispêndio'], itens: [
      { q: 'Transferência financeira recebida', r: 0, e: 'O dinheiro entrou no órgão.' }, { q: 'Saldo para o exercício seguinte', r: 1, e: 'Fica nesse lado para fechar o total.' }, { q: 'Depósito em garantia recebido', r: 0, e: 'É recebimento extraorçamentário.' }] },
    { id: 'bf-j3', tipo: 'liga', t: 'Para onde vai?', op: ['Ingresso extra', 'Dispêndio extra'], itens: [
      { q: 'Restos a pagar inscritos no ano', r: 0, e: 'Compensam a despesa não paga.' }, { q: 'Restos a pagar de anos anteriores, pagos agora', r: 1, e: 'O dinheiro saiu.' }] },
    { id: 'bf-j4', tipo: 'separa', t: 'O caixa era 30 e terminou em 45. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'O resultado financeiro foi 15', r: 0, e: '45 − 30 = 15.' }, { q: 'O resultado financeiro foi 75', r: 1, e: 'Os saldos são subtraídos, e não somados.' }] },
    { id: 'bf-j5', tipo: 'liga', t: 'Em qual balanço se apura?', op: ['Financeiro', 'Patrimonial', 'Orçamentário'], itens: [
      { q: 'Superavit financeiro', r: 1, e: 'Ativo menos passivo financeiros.' }, { q: 'Resultado financeiro', r: 0, e: 'Variação do caixa no ano.' }, { q: 'Receita arrecadada menos despesa empenhada', r: 2, e: 'É o resultado orçamentário.' }] }
  ],
  fonte: {
    l103: { r: 'Lei 4.320/1964, art. 103, caput', u: L43, t: 'O Balanço Financeiro demonstrará a <b>receita e a despesa orçamentárias</b> bem como os recebimentos e os pagamentos de natureza <b>extra-orçamentária</b>, conjugados com os <b>saldos em espécie</b> provenientes do exercício <b>anterior</b>, e os que se transferem para o exercício <b>seguinte</b>.' },
    l103p: { r: 'Lei 4.320/1964, art. 103, parágrafo único', u: L43, t: 'Os <b>Restos a Pagar</b> do exercício serão computados na <b>receita extra-orçamentária</b> para <b>compensar</b> sua inclusão na despesa orçamentária.' },
    l43: { r: 'Lei 4.320/1964, art. 43, § 2º', u: L43, t: 'Entende-se por <b>superavit financeiro</b> a diferença positiva entre o <b>ativo financeiro e o passivo financeiro</b>, conjugando-se, ainda, os saldos dos créditos adicionais transferidos e as operações de crédito a eles vinculadas.' }
  },
  lei: [['l103'], [], ['l103p'], [], ['l43']],
  subs: [['con', 'Conceito e finalidade'], ['est', 'Estrutura'], ['rp', 'Restos a pagar no BF'], ['res', 'Resultado financeiro'], ['ana', 'Análise e diferenças']],
  tec: [],
  cards: [
    { id: 'bf-c1', f: 'O que o Balanço Financeiro mostra?', v: '• Entradas e saídas do ano<br>• Saldo <b>anterior</b> e <b>seguinte</b>' },
    { id: 'bf-c2', f: 'Por que valor a despesa entra no BF?', v: '<b>Empenhado</b>' },
    { id: 'bf-c3', f: 'Transferência financeira é receita orçamentária?', v: '<b>Não.</b><br>É dinheiro entre órgãos do mesmo ente.' },
    { id: 'bf-c4', f: 'Restos a pagar inscritos no ano: que lado?', v: '<b>Ingresso</b> extraorçamentário' },
    { id: 'bf-c5', f: 'Restos a pagar pagos no ano: que lado?', v: '<b>Dispêndio</b> extraorçamentário' },
    { id: 'bf-c6', f: 'Como achar os restos a pagar inscritos?', v: 'Empenhado − <b>pago</b>' },
    { id: 'bf-c7', f: 'Como achar o resultado financeiro?', v: 'Saldo seguinte − saldo <b>anterior</b>' },
    { id: 'bf-c8', f: 'Resultado financeiro × superavit financeiro?', v: '• Resultado: <b>BF</b><br>• Superavit: <b>Balanço Patrimonial</b>' },
    { id: 'bf-c9', f: 'Resultado positivo prova boa gestão?', v: '<b>Não.</b><br>Pode vir de contas não pagas.' },
    { id: 'bf-c10', f: 'Depósito em garantia recebido: que lado?', v: '<b>Ingresso</b> extraorçamentário' }
  ],
  questoes: [
    { id: 'bf-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 1, k: 'bf-c1', l: ['l103'], pg: 'x', q: 'O Balanço Financeiro demonstra apenas as receitas e despesas orçamentárias do exercício.', gab: 'E', x: ['apenas as', 'as'], com: '<b>O correto seria:</b> ele demonstra <b>também</b> os recebimentos e pagamentos extraorçamentários e os saldos em espécie.' },
    { id: 'bf-ce02', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 2, k: 'bf-c3', q: 'As transferências financeiras concedidas a outro órgão do mesmo ente figuram no Balanço Financeiro do lado dos dispêndios.', gab: 'C', com: 'Para quem <b>concede</b>, o dinheiro sai. Para quem recebe, a linha fica nos <b>ingressos</b>.' },
    { id: 'bf-ce03', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 3, k: 'bf-c2', pg: 'c', q: 'No Balanço Financeiro, a despesa orçamentária é apresentada pelo valor pago, o que torna necessário incluir os restos a pagar inscritos entre os ingressos.', gab: 'E', x: ['pago', 'empenhado'], com: '<b>O correto seria:</b> a despesa entra pelo valor <b>empenhado</b>. Se entrasse pelo valor pago, a compensação dos restos a pagar não seria necessária.' },
    { id: 'bf-ce04', b: 'Cebraspe', tipo: 'CE', s: 'rp', d: 2, k: 'bf-c4', l: ['l103p'], q: 'A inclusão dos restos a pagar do exercício na receita extraorçamentária tem a finalidade de compensar a sua inclusão na despesa orçamentária.', gab: 'C', com: 'É o art. 103, parágrafo único, da Lei nº 4.320/1964.' },
    { id: 'bf-ce05', b: 'Cebraspe', tipo: 'CE', s: 'rp', d: 2, k: 'bf-c5', pg: 'i', q: 'O pagamento, no exercício, de restos a pagar inscritos em anos anteriores é apresentado no Balanço Financeiro como ingresso extraorçamentário.', gab: 'E', x: ['ingresso', 'dispêndio'], com: '<b>O correto seria:</b> o dinheiro <b>saiu</b>: é dispêndio. O ingresso é a <b>inscrição</b> dos restos do próprio exercício.' },
    { id: 'bf-ce06', b: 'Cebraspe', tipo: 'CE', s: 'res', d: 2, k: 'bf-c7', q: 'Se o saldo em espécie passou de R$ 80 mil para R$ 65 mil no exercício, o resultado financeiro foi negativo em R$ 15 mil.', gab: 'C', com: 'Saldo seguinte − saldo anterior: 65 − 80 = <b>−15</b>.' },
    { id: 'bf-ce07', b: 'Cebraspe', tipo: 'CE', s: 'res', d: 3, k: 'bf-c4', pg: 'r', q: 'A receita foi de R$ 900 mil, e a despesa empenhada, de R$ 900 mil, da qual R$ 850 mil foram pagos. Sem outros fatos, o caixa ficou igual.', gab: 'E', x: ['ficou igual', 'aumentou R$ 50 mil'], com: '<b>O correto seria:</b> entraram 900 e saíram <b>850</b>. No BF: 900 + 50 (restos inscritos) − 900 = <b>50</b>.' },
    { id: 'bf-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ana', d: 2, k: 'bf-c8', l: ['l43'], pg: 'c', q: 'O superavit financeiro que serve de fonte para créditos adicionais é apurado no Balanço Financeiro.', gab: 'E', x: ['Financeiro', 'Patrimonial'], com: '<b>O correto seria:</b> ele é a diferença positiva entre o ativo e o passivo <b>financeiros</b>, apurada no Balanço <b>Patrimonial</b>.' },
    { id: 'bf-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ana', d: 3, k: 'bf-c9', q: 'O aumento das disponibilidades no exercício pode decorrer do crescimento dos restos a pagar, sem que isso revele bom desempenho da gestão financeira.', gab: 'C', com: 'Deixar de pagar contas também <b>mantém dinheiro em caixa</b>.' },
    { id: 'bf-fgv01', b: 'FGV', tipo: 'ME', s: 'res', d: 2, k: 'bf-c7', l: ['l103'], pg: 'kkk-k', q: 'Um município apresentou, em R$ mil: receita orçamentária, 800; despesa empenhada, 750; restos a pagar inscritos, 60; restos a pagar de anos anteriores pagos, 40; saldo do exercício anterior, 100. O saldo para o exercício seguinte é de:',
      alt: ['R$ 70 mil;', 'R$ 130 mil;', 'R$ 150 mil;', 'R$ 170 mil;', 'R$ 210 mil.'], gab: 3, com: 'Ingressos: 800 + 60 + 100 = <b>960</b>. Dispêndios: 750 + 40 = <b>790</b>. Saldo: 960 − 790 = <b>170</b>.', ex: ['É o resultado financeiro, sem o saldo anterior.', 'Inverteu os restos a pagar inscritos e os pagos.', 'Ignorou os restos a pagar inscritos e pagos.', '', 'Esqueceu os restos a pagar pagos.'] },
    { id: 'bf-fgv02', b: 'FGV', tipo: 'ME', s: 'res', d: 3, k: 'bf-c7', pg: 'kkkk-', q: 'Em um exercício, em R$ mil: receita orçamentária, 1.200; transferências financeiras recebidas, 100; depósitos em garantia recebidos, 30; restos a pagar inscritos, 70; despesa empenhada, 1.150; transferências financeiras concedidas, 90; depósitos devolvidos, 20; restos a pagar pagos, 50. O resultado financeiro é de:',
      alt: ['R$ 50 mil;', 'R$ 60 mil;', 'R$ 70 mil;', 'R$ 80 mil;', 'R$ 90 mil.'], gab: 4, com: 'Ingressos: 1.200 + 100 + 30 + 70 = <b>1.400</b>. Dispêndios: 1.150 + 90 + 20 + 50 = <b>1.310</b>. Resultado: <b>90</b>.', ex: ['É só o resultado orçamentário: 1.200 − 1.150.', 'Considerou só o orçamento e as transferências.', 'Esqueceu os restos a pagar inscritos e pagos.', 'Esqueceu as transferências recebidas e concedidas.', ''] },
    { id: 'bf-fgv03', b: 'FGV', tipo: 'ME', s: 'rp', d: 2, k: 'bf-c6', pg: 'kk-kk', q: 'Uma autarquia empenhou R$ 500 mil no ano. Liquidou R$ 460 mil e pagou R$ 430 mil. O valor inscrito em restos a pagar, que aparece como ingresso no Balanço Financeiro, é de:',
      alt: ['R$ 30 mil;', 'R$ 40 mil;', 'R$ 70 mil;', 'R$ 430 mil;', 'R$ 460 mil.'], gab: 2, com: 'Inscreve-se o <b>empenhado e não pago</b>: 500 − 430 = <b>70</b>. São 30 de processados e 40 de não processados.', ex: ['São só os processados: liquidados e não pagos.', 'São só os não processados: empenhados e não liquidados.', '', 'É a despesa paga.', 'É a despesa liquidada.'] },
    { id: 'bf-fgv04', b: 'FGV', tipo: 'ME', s: 'est', d: 2, k: 'bf-c10', l: ['l103'], pg: '-xxxx', q: 'Uma empresa entregou R$ 20 mil em dinheiro a um órgão, como garantia de um contrato. O valor será devolvido no fim. No Balanço Financeiro, o recebimento aparece como:',
      alt: ['recebimento extraorçamentário;', 'receita orçamentária de capital;', 'receita orçamentária corrente;', 'transferência financeira recebida;', 'redução da despesa orçamentária.'], gab: 0, com: 'O órgão é só <b>depositário</b>: o valor é de terceiro e tem caráter temporário.', ex: ['', 'O valor não pertence ao órgão.', 'O valor não pertence ao órgão.', 'Essa linha é de recursos entre órgãos do ente.', 'A garantia não altera a despesa.'] },
    { id: 'bf-fgv05', b: 'FGV', tipo: 'ME', s: 'ana', d: 3, k: 'bf-c9', pg: 'xxx-x', q: 'O caixa de uma prefeitura cresceu R$ 2 milhões no ano. No mesmo período, a arrecadação caiu, e a inscrição de restos a pagar cresceu R$ 5 milhões. A análise mais adequada é que:',
      alt: ['a gestão financeira melhorou, pois o resultado foi positivo;', 'houve superavit orçamentário de R$ 2 milhões;', 'o Balanço Financeiro está errado, pois a arrecadação caiu;', 'o aumento do caixa pode refletir despesas empenhadas e não pagas;', 'a dívida do município caiu R$ 5 milhões.'], gab: 3, com: 'O caixa cresceu porque <b>contas deixaram de ser pagas</b>. O resultado positivo, sozinho, não prova boa gestão.', ex: ['É preciso ver a origem do aumento.', 'O resultado orçamentário compara receita arrecadada e despesa empenhada.', 'As duas coisas podem ocorrer juntas.', '', 'Mais restos a pagar significa mais obrigações.'] },
    { id: 'bf-fgv06', b: 'FGV', tipo: 'ME', s: 'con', d: 2, k: 'bf-c1', l: ['l103'], pg: 'c-ccc', q: 'Uma vereadora quer saber, em um só demonstrativo, quanto havia em caixa no início do ano, o que entrou, o que saiu e quanto sobrou. O contador deve entregar a ela o:',
      alt: ['Balanço Orçamentário;', 'Balanço Financeiro;', 'Balanço Patrimonial;', 'Demonstrativo das Variações Patrimoniais;', 'Relatório de Gestão Fiscal.'], gab: 1, com: 'Só o BF une os <b>saldos em espécie</b> às entradas e saídas orçamentárias e extraorçamentárias, na forma do art. 103.', ex: ['Ele compara o previsto com o realizado.', '', 'Ele mostra bens, direitos e obrigações em uma data.', 'Ele mostra o que alterou o patrimônio.', 'Ele trata dos limites da LRF.'] },
    { id: 'bf-fgv07', b: 'FGV', tipo: 'ME', s: 'ana', d: 3, k: 'bf-c8', l: ['l43'], pg: '-kxkk', q: 'Em 31/12, uma entidade tinha, em R$ mil: ativo financeiro, 300; passivo financeiro, 220; caixa no fim do ano, 280; caixa no início do ano, 250. O resultado financeiro do exercício e o superavit financeiro são, respectivamente:',
      alt: ['R$ 30 mil e R$ 80 mil;', 'R$ 30 mil e R$ 60 mil;', 'R$ 50 mil e R$ 80 mil;', 'R$ 80 mil e R$ 30 mil;', 'R$ 280 mil e R$ 300 mil.'], gab: 0, com: 'Resultado: 280 − 250 = <b>30</b> (BF). Superavit: 300 − 220 = <b>80</b> (Balanço Patrimonial).', ex: ['', 'Usou o caixa final no lugar do ativo financeiro.', 'Usou 300 − 250 no resultado financeiro.', 'Os conceitos estão trocados.', 'Apresentou os valores finais, sem calcular as diferenças.'] },
    { id: 'bf-fcc01', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'bf-c1', l: ['l103'], pg: 'xxxx-', q: 'De acordo com a Lei nº 4.320/1964, o Balanço Financeiro demonstrará a receita e a despesa orçamentárias, bem como',
      alt: ['as receitas e despesas previstas, em confronto com as realizadas.', 'o ativo e o passivo financeiros e permanentes.', 'as alterações no patrimônio e o resultado patrimonial.', 'a dívida ativa inscrita e a cancelada.', 'os recebimentos e pagamentos extraorçamentários, conjugados com os saldos em espécie do exercício anterior e do seguinte.'], gab: 4, com: 'É o art. 103, caput.', ex: ['É o Balanço Orçamentário.', 'É o Balanço Patrimonial.', 'É a Demonstração das Variações Patrimoniais.', 'Não é o objeto do Balanço Financeiro.', ''] },
    { id: 'bf-fcc02', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'bf-c10', pg: 'xx-xx', q: 'É item apresentado como ingresso no Balanço Financeiro',
      alt: ['a despesa orçamentária empenhada.', 'a transferência financeira concedida.', 'o saldo do exercício anterior.', 'a devolução de depósito em garantia.', 'o saldo para o exercício seguinte.'], gab: 2, com: 'O saldo inicial é dinheiro <b>disponível</b> no ano: fica do lado dos ingressos.', ex: ['É dispêndio.', 'É dispêndio.', '', 'É dispêndio extraorçamentário.', 'Fica do lado dos dispêndios.'] },
    { id: 'bf-fcc03', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'bf-c2', pg: '-xxxx', q: 'No MCASP, as receitas e as despesas orçamentárias são apresentadas, no Balanço Financeiro, por',
      alt: ['fonte ou destinação de recursos.', 'função e subfunção.', 'órgão e unidade orçamentária.', 'ordem de data do pagamento.', 'nome do credor.'], gab: 0, com: 'A destinação mostra a <b>origem e a aplicação</b> dos recursos, sejam ordinários ou vinculados.', ex: ['', 'É a classificação funcional.', 'É a classificação institucional.', 'O balanço não adota essa ordem.', 'O balanço não identifica credores.'] },
    { id: 'bf-fcc04', b: 'FCC', tipo: 'ME', s: 'rp', d: 1, k: 'bf-c4', l: ['l103p'], pg: 'cxx-x', q: 'Os restos a pagar inscritos no exercício são computados, no Balanço Financeiro, como',
      alt: ['despesa extraorçamentária.', 'receita orçamentária.', 'saldo do exercício anterior.', 'receita extraorçamentária.', 'transferência financeira.'], gab: 3, com: 'É o art. 103, parágrafo único: servem para <b>compensar</b> a despesa ainda não paga.', ex: ['Esse é o tratamento do pagamento de restos de anos anteriores.', 'Não há arrecadação nova.', 'O saldo é dinheiro que já estava em caixa.', '', 'Não há repasse entre órgãos.'] },
    { id: 'bf-fcc05', b: 'FCC', tipo: 'ME', s: 'rp', d: 3, k: 'bf-c6', pg: 'kk-kk', q: 'Em um exercício, a despesa empenhada foi de R$ 640 mil. No Balanço Financeiro, os restos a pagar inscritos somaram R$ 90 mil, e os pagos, de anos anteriores, R$ 35 mil. A saída de caixa com despesas do próprio exercício e com restos a pagar foi de:',
      alt: ['R$ 515 mil.', 'R$ 550 mil.', 'R$ 585 mil.', 'R$ 640 mil.', 'R$ 675 mil.'], gab: 2, com: 'Do exercício: 640 − 90 = <b>550</b>. Mais os restos pagos: 550 + 35 = <b>585</b>.', ex: ['Subtraiu os restos pagos, em vez de somar.', 'Esqueceu os restos a pagar de anos anteriores.', '', 'É o valor empenhado, e não o pago.', 'Somou os restos pagos ao total empenhado.'] },
    { id: 'bf-fcc06', b: 'FCC', tipo: 'ME', s: 'res', d: 2, k: 'bf-c7', pg: 'kkk-k', q: 'O saldo em espécie do exercício anterior era de R$ 45 mil. Durante o ano, sem contar esse saldo, os ingressos foram de R$ 310 mil, e os dispêndios, de R$ 285 mil. O saldo para o exercício seguinte é de:',
      alt: ['R$ 20 mil.', 'R$ 25 mil.', 'R$ 45 mil.', 'R$ 70 mil.', 'R$ 355 mil.'], gab: 3, com: '45 + 310 − 285 = <b>70</b>. O resultado financeiro foi de 25.', ex: ['Subtraiu o resultado do saldo inicial.', 'É o resultado financeiro, sem o saldo anterior.', 'É o saldo do exercício anterior.', '', 'Somou o saldo e os ingressos, sem os dispêndios.'] },
    { id: 'bf-fcc07', b: 'FCC', tipo: 'ME', s: 'ana', d: 2, k: 'bf-c8', l: ['l43'], pg: 'c-xxx', q: 'O superavit financeiro, que pode ser fonte de recursos para créditos adicionais, corresponde à diferença positiva entre',
      alt: ['o saldo de caixa final e o inicial.', 'o ativo financeiro e o passivo financeiro.', 'a receita prevista e a arrecadada.', 'as variações aumentativas e as diminutivas.', 'o ativo total e o passivo total.'], gab: 1, com: 'É o art. 43, § 2º, da Lei nº 4.320/1964. Não se confunde com o <b>resultado financeiro</b> do BF.', ex: ['É o resultado financeiro do exercício.', '', 'Mostra frustração de arrecadação, se positiva.', 'É o resultado patrimonial.', 'É o patrimônio líquido.'] },
    { id: 'bf-fcc08', b: 'FCC', tipo: 'ME', s: 'est', d: 3, k: 'bf-c3', pg: 'xxxx-', q: 'Uma secretaria estadual recebeu do tesouro do mesmo Estado recursos para pagar suas despesas. No Balanço Financeiro da secretaria, o valor aparece como',
      alt: ['receita orçamentária de transferência corrente.', 'receita orçamentária de capital.', 'recebimento extraorçamentário de depósito.', 'saldo do exercício anterior.', 'transferência financeira recebida.'], gab: 4, com: 'O dinheiro só <b>mudou de órgão</b> dentro do ente. A receita já foi reconhecida na arrecadação.', ex: ['Essa receita vem de outro ente ou entidade.', 'Não há arrecadação nova.', 'O valor não será devolvido a terceiro.', 'O recurso foi recebido no ano.', ''] }
  ]
});
})();
