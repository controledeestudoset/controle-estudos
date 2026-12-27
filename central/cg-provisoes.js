/* Central de Estudos — Contabilidade Geral › Provisões e contingências. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-provisoes', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, arts. 184 e 195, conferidos no Planalto; CPC 25 (NBC TG 25), em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '🧾 O que é uma provisão', ini: 'é uma dívida real, mas com prazo ou valor incerto.', h: `
      <p><b>Só se registra se os três testes derem sim:</b></p>
      <ul><li>já existe uma <b>obrigação</b>, por algo que <b>aconteceu</b>;</li><li>é <b>provável</b> que a empresa tenha de pagar;</li><li>dá para <b>estimar</b> o valor com confiança.</li></ul>
      <p><b>Provável</b> quer dizer: mais <b>sim</b> do que não.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Dívida</th><th>Prazo e valor</th></tr></thead><tbody>
      <tr><td><b>Conta a pagar</b></td><td>Certos</td></tr>
      <tr><td><b>Provisão</b></td><td>Um deles é <b>incerto</b></td></tr></tbody></table></div>
      <p><b>A obrigação pode não estar escrita.</b> Se a empresa sempre troca produto com defeito e divulga isso, criou uma <b>expectativa</b> nos clientes.</p>` },
    { t: '🚦 Provável, possível ou remota', ini: 'o que fazer depende da chance de a empresa ter de pagar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Chance de pagar</th><th>Balanço</th><th>Nota explicativa</th></tr></thead><tbody>
      <tr><td><b>Provável</b></td><td><b>Registra</b></td><td><b>Sim</b></td></tr>
      <tr><td><b>Possível</b></td><td>Não</td><td><b>Sim</b></td></tr>
      <tr><td><b>Remota</b></td><td>Não</td><td>Não</td></tr></tbody></table></div>
      <p><b>Provável, mas sem estimativa confiável?</b> É <b>raro</b>. Aí não se registra: só vai para a nota.</p>
      <p><b>Passivo contingente</b> é o que <b>não</b> passou nos testes. Ele nunca vai para o balanço.</p>
      <p><b>Reveja sempre.</b> O processo que era possível pode virar <b>provável</b>. Nesse momento, nasce a provisão.</p>` },
    { t: '🎁 E quando é um ganho?', ini: 'para ganho incerto, a regra é mais rígida.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Chance de receber</th><th>O que fazer</th></tr></thead><tbody>
      <tr><td><b>Pratica&shy;mente certa</b></td><td><b>Registra</b> o ativo</td></tr>
      <tr><td><b>Provável</b></td><td>Só <b>nota</b></td></tr>
      <tr><td>Possível ou remota</td><td><b>Nada</b></td></tr></tbody></table></div>
      <p><b>Exemplo:</b> a empresa processa um fornecedor e deve ganhar. Se é só <b>provável</b>, conta na nota. O ativo fica para quando for <b>praticamente certo</b>.</p>
      <p><b>Compare:</b> com a mesma palavra, <b>provável</b>, a dívida entra no balanço e o ganho <b>não</b>.</p>` },
    { t: '🎯 Por quanto registrar', ini: 'vale a melhor estimativa na data do balanço.', h: `
      <p><b>Muitos itens</b>, como garantias: use o <b>valor esperado</b>. Multiplique cada gasto pela sua chance e some.</p>
      <p><b>Exemplo:</b> se todos os produtos tivessem defeito leve, o gasto seria de 50.000. Se fosse grave, de 300.000.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Defeito</th><th>Chance</th><th>Conta</th></tr></thead><tbody>
      <tr><td>Nenhum</td><td>70%</td><td>0</td></tr>
      <tr><td>Leve</td><td>20%</td><td>10.000</td></tr>
      <tr><td>Grave</td><td>10%</td><td>30.000</td></tr>
      <tr><td><b>Provisão</b></td><td></td><td><b>40.000</b></td></tr></tbody></table></div>
      <p><b>Seguro vai devolver parte?</b> Só se for <b>praticamente certo</b>. Entra como <b>ativo separado</b>, até o valor da provisão.</p>
      <p><b>Longo prazo:</b> use o <b>valor presente</b>. O aumento com o tempo é despesa <b>financeira</b>.</p>
      <p><b>Não é mais provável pagar?</b> A provisão é <b>revertida</b>.</p>` },
    { t: '🧪 Casos que mais caem', ini: 'procure o fato que já aconteceu.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Provisão?</th></tr></thead><tbody>
      <tr><td>Garantia de produto <b>já vendido</b></td><td><b>Sim</b></td></tr>
      <tr><td>Dano ambiental <b>já causado</b> que se deve reparar</td><td><b>Sim</b></td></tr>
      <tr><td>Contrato <b>oneroso</b>: custa mais do que rende</td><td><b>Sim</b></td></tr>
      <tr><td>Prejuízo <b>futuro</b> da operação</td><td><b>Não</b></td></tr>
      <tr><td>Reforma ou equipamento <b>futuro</b></td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>Fechar uma fábrica:</b> só há provisão com <b>plano detalhado</b> e se os afetados já <b>sabem</b> ou o plano já <b>começou</b>.</p>
      <p><b>Não confunda:</b></p>
      <ul><li><b>provisão</b> é passivo e vira <b>despesa</b>;</li><li><b>reserva para contingências</b> é parte do <b>lucro</b> guardada no patrimônio líquido.</li></ul>` }
  ],
  bizus: ['Aconteceu, é provável, dá para estimar: provisão.', 'Provável registra; possível conta; remota esquece.', 'Ganho só entra se for praticamente certo.', 'Muitos itens: valor esperado.', 'Prejuízo futuro não é provisão.'],
  jogos: [
    { id: 'jn-j1', tipo: 'liga', t: 'Conta a pagar ou provisão?', op: ['Conta a pagar', 'Provisão'], itens: [
      { q: 'Valor de um processo ainda sem decisão', r: 1, e: 'O valor é incerto.' }, { q: 'Boleto de fornecedor com data e valor', r: 0, e: 'Tudo é certo.' }] },
    { id: 'jn-j2', tipo: 'liga', t: 'Chance de ter de pagar', op: ['Registra', 'Só nota', 'Nada'], itens: [
      { q: 'Remota', r: 2, e: 'Nem nota é preciso.' }, { q: 'Provável, com valor estimado', r: 0, e: 'É provisão.' }, { q: 'Possível', r: 1, e: 'Só se divulga.' }] },
    { id: 'jn-j3', tipo: 'liga', t: 'Chance de receber', op: ['Registra', 'Só nota'], itens: [
      { q: 'Provável', r: 1, e: 'Para ganho, ainda não basta.' }, { q: 'Praticamente certa', r: 0, e: 'Deixou de ser contingente.' }] },
    { id: 'jn-j4', tipo: 'liga', t: 'O que fazer com a provisão?', op: ['Aumentar', 'Reverter'], itens: [
      { q: 'Não é mais provável pagar', r: 1, e: 'A obrigação não se sustenta.' }, { q: 'A estimativa subiu', r: 0, e: 'Vale a melhor estimativa atual.' }] },
    { id: 'jn-j5', tipo: 'liga', t: 'Tem provisão?', op: ['Tem', 'Não tem'], itens: [
      { q: 'Prejuízo previsto para o ano que vem', r: 1, e: 'Não vem de fato passado.' }, { q: 'Garantia de produtos já vendidos', r: 0, e: 'A venda já ocorreu.' }] }
  ],
  fonte: {
    n184: { r: 'Lei 6.404/1976, art. 184, I e III', u: S, t: 'No balanço, os elementos do passivo serão avaliados de acordo com os seguintes critérios: I - as <b>obrigações, encargos e riscos, conhecidos ou calculáveis</b>, inclusive Imposto sobre a Renda a pagar com base no resultado do exercício, serão computados pelo valor <b>atualizado até a data do balanço</b>; […] III – as obrigações, os encargos e os riscos classificados no passivo não circulante serão ajustados ao seu <b>valor presente</b>, sendo os demais ajustados quando houver efeito relevante.' },
    n195: { r: 'Lei 6.404/1976, art. 195', u: S, t: 'A assembléia-geral poderá, por proposta dos órgãos da administração, destinar <b>parte do lucro líquido</b> à formação de reserva com a finalidade de compensar, em <b>exercício futuro</b>, a diminuição do lucro decorrente de <b>perda julgada provável</b>, cujo valor possa ser estimado. […] § 2º A reserva será <b>revertida</b> no exercício em que deixarem de existir as razões que justificaram a sua constituição ou em que ocorrer a perda.' }
  },
  lei: [['n184'], [], [], ['n184'], ['n195']],
  subs: [['tes', 'O que é provisão'], ['cha', 'Provável, possível e remota'], ['gan', 'Ganho incerto'], ['qua', 'Por quanto registrar'], ['cas', 'Casos de prova']],
  tec: [],
  cards: [
    { id: 'jn-c1', f: 'Três condições da provisão?', v: 'Obrigação de fato <b>passado</b>, saída <b>provável</b>, estimativa <b>confiável</b>' },
    { id: 'jn-c2', f: 'Provisão × conta a pagar?', v: 'Na provisão, prazo ou valor é <b>incerto</b>' },
    { id: 'jn-c3', f: 'A obrigação precisa estar em lei ou contrato?', v: '<b>Não</b><br>A prática da empresa pode criá-la' },
    { id: 'jn-c4', f: 'Perda possível?', v: 'Só <b>nota</b> explicativa' },
    { id: 'jn-c5', f: 'Perda remota?', v: '<b>Nada</b>' },
    { id: 'jn-c6', f: 'O passivo contingente vai para o balanço?', v: '<b>Não</b>' },
    { id: 'jn-c7', f: 'Ganho provável?', v: 'Só <b>nota</b>' },
    { id: 'jn-c8', f: 'Ganho praticamente certo?', v: '<b>Registra</b> o ativo' },
    { id: 'jn-c9', f: 'O que é valor esperado?', v: 'Cada gasto <b>×</b> a sua chance, e soma' },
    { id: 'jn-c10', f: 'Reembolso do seguro?', v: '<b>Ativo separado</b>, se praticamente certo' },
    { id: 'jn-c11', f: 'Aumento da provisão pelo tempo?', v: 'Despesa <b>financeira</b>' },
    { id: 'jn-c12', f: 'Prejuízo operacional futuro?', v: '<b>Sem</b> provisão' },
    { id: 'jn-c13', f: 'O que é contrato oneroso?', v: 'Custa mais do que <b>rende</b><br>Tem provisão' },
    { id: 'jn-c14', f: 'Provisão × reserva para contingências?', v: '• Provisão: <b>passivo</b><br>• Reserva: parte do <b>lucro</b>, no PL' },
    { id: 'jn-c15', f: 'Reestruturação: quando há provisão?', v: 'Com plano <b>detalhado</b> e já <b>anunciado</b> ou iniciado' }
  ],
  questoes: [
    { id: 'jn-ce01', b: 'Cebraspe', tipo: 'CE', s: 'tes', d: 3, k: 'jn-c3', pg: 'i', q: 'A provisão só pode nascer de lei ou contrato escrito.', gab: 'E', x: ['só pode nascer de lei ou contrato escrito', 'também pode nascer da prática conhecida da empresa'], com: '<b>O correto seria:</b> a conduta habitual pode criar <b>expectativa válida</b> em outras pessoas.' },
    { id: 'jn-ce02', b: 'Cebraspe', tipo: 'CE', s: 'tes', d: 2, k: 'jn-c2', q: 'A provisão é um passivo de prazo ou de valor incerto.', gab: 'C', com: 'Na conta a pagar comum, os dois são <b>conhecidos</b>.' },
    { id: 'jn-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cha', d: 2, k: 'jn-c4', q: 'Se a chance de perder um processo é apenas possível, a empresa divulga o caso em nota, sem registrar provisão.', gab: 'C', com: 'Só a perda <b>provável</b> vai para o balanço.' },
    { id: 'jn-ce04', b: 'Cebraspe', tipo: 'CE', s: 'cha', d: 3, k: 'jn-c6', pg: 'x', q: 'O passivo contingente é registrado no passivo não circulante.', gab: 'E', x: ['é registrado no passivo não circulante', 'não é registrado no balanço'], com: '<b>O correto seria:</b> ele é o que <b>não</b> passou nos testes da provisão.' },
    { id: 'jn-ce05', b: 'Cebraspe', tipo: 'CE', s: 'gan', d: 3, k: 'jn-c7', pg: 't', q: 'Quando é provável que a empresa vença a ação que move contra um fornecedor, ela registra o ativo no balanço.', gab: 'E', x: ['registra o ativo no balanço', 'divulga o caso em nota, sem registrar o ativo'], com: '<b>O correto seria:</b> para ganho, é preciso ser <b>praticamente certo</b>.' },
    { id: 'jn-ce06', b: 'Cebraspe', tipo: 'CE', s: 'qua', d: 3, k: 'jn-c11', q: 'O aumento da provisão causado só pela passagem do tempo é reconhecido como despesa financeira.', gab: 'C', com: 'Ocorre quando ela foi medida a <b>valor presente</b>.' },
    { id: 'jn-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cas', d: 3, k: 'jn-c12', q: 'A empresa que prevê prejuízo na operação do próximo ano não deve registrar provisão por causa disso.', gab: 'C', com: 'Não há obrigação vinda de fato <b>passado</b>.' },
    { id: 'jn-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cas', d: 3, k: 'jn-c14', l: ['n195'], pg: 'c', q: 'A reserva para contingências, prevista na Lei 6.404, é formada com lançamento em despesa.', gab: 'E', x: ['com lançamento em despesa', 'com parte do lucro líquido'], com: '<b>O correto seria:</b> ela fica no <b>patrimônio líquido</b>, e não no passivo.' },
    { id: 'jn-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cas', d: 3, k: 'jn-c15', q: 'A simples decisão interna da diretoria de fechar uma filial, ainda não comunicada nem iniciada, não gera provisão.', gab: 'C', com: 'Falta criar <b>expectativa</b> em quem será afetado.' },
    { id: 'jn-fgv01', b: 'FGV', tipo: 'ME', s: 'cha', d: 3, k: 'jn-c1', pg: '-cccc', q: 'Uma empresa responde a quatro processos: um de R$ 40.000, com perda provável; um de R$ 25.000, possível; um de R$ 10.000, remota; e um de R$ 30.000, provável, mas sem estimativa confiável, por motivo raro e explicado. O valor da provisão é de:',
      alt: ['R$ 40.000;', 'R$ 65.000;', 'R$ 70.000;', 'R$ 75.000;', 'R$ 105.000.'], gab: 0, com: 'Só o <b>primeiro</b> passa nos três testes.', ex: ['', 'Inclui a perda possível.', 'Inclui o processo sem estimativa confiável.', 'Inclui a possível e a remota.', 'Inclui todos.'] },
    { id: 'jn-fgv02', b: 'FGV', tipo: 'ME', s: 'qua', d: 3, k: 'jn-c9', pg: 'c-ccc', q: 'Uma loja dá garantia do que já vendeu. Se todos os produtos tivessem defeito leve, gastaria R$ 200.000; se fosse grave, R$ 600.000. Ela estima 80% sem defeito, 15% com defeito leve e 5% com defeito grave. A provisão pelo valor esperado é de:',
      alt: ['R$ 30.000;', 'R$ 60.000;', 'R$ 160.000;', 'R$ 200.000;', 'R$ 800.000.'], gab: 1, com: '15% de 200.000 mais 5% de 600.000.', ex: ['Conta só um dos tipos de defeito.', '', 'Aplica 20% sobre a soma dos gastos.', 'Supõe defeito leve em tudo.', 'Soma os gastos sem usar as chances.'] },
    { id: 'jn-fgv03', b: 'FGV', tipo: 'ME', s: 'qua', d: 3, k: 'jn-c10', pg: 'cc-cc', q: 'Uma empresa deve registrar provisão de R$ 70.000 por um acidente. É praticamente certo que a seguradora vai reembolsar R$ 55.000. No balanço, devem aparecer:',
      alt: ['passivo de R$ 15.000, já descontado o seguro;', 'passivo de R$ 70.000, e o seguro só em nota;', 'passivo de R$ 70.000 e ativo de R$ 55.000;', 'passivo de R$ 55.000 e ativo de R$ 70.000;', 'nenhum valor, pois há seguro.'], gab: 2, com: 'O reembolso é um <b>ativo separado</b>.', ex: ['A compensação no balanço não é aceita.', 'O reembolso praticamente certo é registrado.', '', 'Os valores estão trocados.', 'A obrigação continua sendo da empresa.'] },
    { id: 'jn-fgv04', b: 'FGV', tipo: 'ME', s: 'cas', d: 3, k: 'jn-c13', pg: '-cccc', q: 'Uma empresa tem um contrato que não rende mais. Cumpri-lo custará R$ 90.000 e trará R$ 60.000. Para cancelar, a multa é de R$ 20.000. A provisão pelo contrato oneroso é de:',
      alt: ['R$ 20.000;', 'R$ 30.000;', 'R$ 50.000;', 'R$ 60.000;', 'R$ 90.000.'], gab: 0, com: 'Vale o <b>menor</b> custo para sair: a multa.', ex: ['', 'É a perda ao cumprir, maior que a multa.', 'Soma a perda e a multa.', 'É o benefício esperado.', 'É o custo total, sem o benefício.'] },
    { id: 'jn-fgv05', b: 'FGV', tipo: 'ME', s: 'cas', d: 3, k: 'jn-c12', pg: '-cccc', q: 'Uma lei vai exigir filtros nas chaminés a partir do ano que vem. No balanço deste ano, uma fábrica que ainda não comprou os filtros deve:',
      alt: ['não registrar provisão pelos filtros;', 'registrar os filtros no imobilizado;', 'registrar provisão só pela metade;', 'registrar a multa futura como passivo;', 'registrar provisão pelo custo dos filtros.'], gab: 0, com: 'Ela ainda pode mudar a forma de <b>operar</b> no futuro.', ex: ['', 'Eles ainda não foram comprados.', 'Ou há obrigação, ou não há.', 'Nenhuma infração ocorreu.', 'Não há obrigação de fato passado.'] },
    { id: 'jn-fgv06', b: 'FGV', tipo: 'ME', s: 'gan', d: 3, k: 'jn-c8', pg: 'ccc-c', q: 'Uma empresa venceu em definitivo uma ação, e o pagamento, de valor já fixado, tornou-se praticamente certo. Nesse momento, ela deve:',
      alt: ['continuar só com a nota explicativa;', 'não fazer nada até o dinheiro entrar;', 'registrar uma provisão;', 'registrar o ativo e o ganho;', 'registrar uma reserva de capital.'], gab: 3, com: 'O ganho <b>deixou</b> de ser contingente.', ex: ['Isso vale para o ganho provável.', 'A competência não espera o caixa.', 'Provisão é passivo.', '', 'O ganho passa pelo resultado.'] },
    { id: 'jn-fgv07', b: 'FGV', tipo: 'ME', s: 'cha', d: 3, k: 'jn-c5', pg: 'c-ccc', q: 'O advogado mudou a avaliação de um processo contra a empresa: a chance de perda passou de provável para remota. Havia provisão registrada. A empresa deve:',
      alt: ['manter a provisão, por cautela;', 'reverter a provisão;', 'passar a provisão para reserva legal;', 'dobrar a provisão;', 'transformar a provisão em conta a pagar.'], gab: 1, com: 'Sem saída <b>provável</b>, a provisão não se sustenta.', ex: ['A cautela não autoriza passivo sem base.', '', 'Reserva legal sai do lucro líquido.', 'A chance diminuiu.', 'Não há dívida certa.'] },
    { id: 'jn-fcc01', b: 'FCC', tipo: 'ME', s: 'tes', d: 2, k: 'jn-c1', pg: 'cccc-', q: 'Entre as condições para reconhecer uma provisão está a existência de',
      alt: ['prejuízo esperado no próximo exercício.', 'lucro suficiente no exercício.', 'decisão judicial definitiva.', 'dinheiro em caixa para o pagamento.', 'obrigação presente, como resultado de evento passado.'], gab: 4, com: 'O fato precisa ter <b>acontecido</b>.', ex: ['Perda futura não gera provisão.', 'A provisão não depende do lucro.', 'A saída provável já basta.', 'O caixa não define a obrigação.', ''] },
    { id: 'jn-fcc02', b: 'FCC', tipo: 'ME', s: 'cha', d: 2, k: 'jn-c5', pg: 'cc-cc', q: 'Quando a saída de recursos é remota, a empresa deve',
      alt: ['registrar provisão.', 'registrar provisão e divulgar em nota.', 'não registrar nem divulgar.', 'divulgar em nota explicativa.', 'criar uma reserva obrigatória.'], gab: 2, com: 'É o único caso em que <b>nem a nota</b> é exigida.', ex: ['Exige saída provável.', 'Exige saída provável.', '', 'É o caso da possível.', 'Não há essa exigência.'] },
    { id: 'jn-fcc03', b: 'FCC', tipo: 'ME', s: 'cas', d: 2, k: 'jn-c1', pg: '-cccc', q: 'Deve gerar provisão, se o valor puder ser estimado,',
      alt: ['a garantia de consertar produtos já vendidos, com defeitos prováveis.', 'a reforma da loja prevista para o ano que vem.', 'a perda esperada na operação do próximo ano.', 'a compra de máquinas em estudo.', 'o aumento de salários que será discutido.'], gab: 0, com: 'A <b>venda</b> já criou a obrigação.', ex: ['', 'É gasto futuro.', 'Perda futura não gera provisão.', 'Não há obrigação.', 'Ainda não há obrigação.'] },
    { id: 'jn-fcc04', b: 'FCC', tipo: 'ME', s: 'gan', d: 2, k: 'jn-c7', pg: 'ccc-c', q: 'O ativo contingente cuja entrada de benefícios é provável deve ser',
      alt: ['registrado no ativo circulante.', 'ignorado por completo.', 'registrado como receita.', 'divulgado em nota explicativa.', 'registrado como provisão.'], gab: 3, com: 'O balanço espera a <b>certeza prática</b>.', ex: ['Só se for praticamente certo.', 'A divulgação é exigida.', 'Só se for praticamente certo.', '', 'Provisão é passivo.'] },
    { id: 'jn-fcc05', b: 'FCC', tipo: 'ME', s: 'qua', d: 3, k: 'jn-c9', pg: 'c-ccc', q: 'Quando a provisão envolve grande quantidade de itens, como garantias, a estimativa usa',
      alt: ['o maior gasto possível.', 'o valor esperado.', 'o gasto do ano anterior, sem ajuste.', 'o preço de venda dos produtos.', 'o menor gasto possível.'], gab: 1, com: 'Pesa cada resultado pela sua <b>probabilidade</b>.', ex: ['Exagera a obrigação.', '', 'A estimativa deve ser a atual.', 'Ele não mede o gasto.', 'Reduz demais a obrigação.'] },
    { id: 'jn-fcc06', b: 'FCC', tipo: 'ME', s: 'cas', d: 3, k: 'jn-c14', l: ['n195'], pg: 'cccc-', q: 'A provisão para contingências e a reserva para contingências diferem porque',
      alt: ['a provisão fica no ativo, e a reserva, no passivo.', 'as duas são reservas de lucros.', 'a provisão sai do lucro líquido, e a reserva é despesa.', 'as duas são passivos com prazos diferentes.', 'a provisão é passivo, e a reserva é parte do patrimônio líquido.'], gab: 4, com: 'Uma é <b>dívida</b>, e a outra é lucro guardado.', ex: ['Nenhuma fica nesses lugares.', 'A provisão é passivo.', 'Está invertido.', 'A reserva não é passivo.', ''] },
    { id: 'jn-fcc07', b: 'FCC', tipo: 'ME', s: 'cas', d: 3, k: 'jn-c13', pg: 'cc-cc', q: 'Contrato oneroso é aquele em que',
      alt: ['o prazo passa de cinco anos.', 'o pagamento é feito em moeda estrangeira.', 'os custos inevitáveis superam os benefícios esperados.', 'uma das partes é o governo.', 'o preço é reajustado todo ano.'], gab: 2, com: 'Cumprir dá <b>prejuízo</b>, e não há como escapar sem custo.', ex: ['O prazo não define.', 'A moeda não define.', '', 'A parte não define.', 'O reajuste não define.'] },
    { id: 'jn-fcc08', b: 'FCC', tipo: 'ME', s: 'qua', d: 1, k: 'jn-c11', l: ['n184'], pg: '-cccc', q: 'Quando o efeito do tempo é relevante, a provisão de longo prazo deve ser medida',
      alt: ['pelo valor presente.', 'pelo dobro do valor estimado.', 'pelo custo histórico.', 'pelo valor de venda dos bens da empresa.', 'pelo valor do seguro contratado.'], gab: 0, com: 'Um pagamento distante vale <b>menos</b> hoje.', ex: ['', 'Não há base para isso.', 'A provisão usa a melhor estimativa.', 'Ele não mede a obrigação.', 'O reembolso é tratado em separado.'] }
  ]
});
})();
