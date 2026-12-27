/* Central de Estudos — Contabilidade Pública › PCASP. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cp-pcasp', revisado: '2026-12-26',
  fontes: 'Regras do MCASP, Parte IV – PCASP (STN), em resumo nosso; exemplos e valores próprios',
  resumo: [
    { t: '🗂️ O que é o PCASP', ini: 'é uma lista única de contas para todos os governos. Assim, a conta “caixa” tem o mesmo código na prefeitura, no Estado e na União, e dá para somar tudo.', h: `
      <p>O <b>Plano de Contas Aplicado ao Setor Público</b> é editado pela <b>STN</b>.</p>
      <p><b>Objetivos:</b></p>
      <ul><li><b>padronizar</b> os registros;</li><li><b>separar</b> as informações patrimonial, orçamentária e de controle;</li><li>permitir a <b>consolidação nacional</b> das contas.</li></ul>
      <p><b>Alcança</b> a administração direta e a indireta das três esferas, inclusive as empresas estatais <b>dependentes</b>.</p>
      <p><b>Níveis da conta:</b> classe, grupo, subgrupo, título, subtítulo, item e subitem. São <b>7</b>. O ente pode detalhar <b>além</b> do que a STN trouxe, mas não pode mudar o que já veio pronto.</p>` },
    { t: '🔢 As 8 classes', ini: 'o primeiro número do código diz a família da conta. São oito famílias, organizadas em pares.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Classe</th><th>Nome</th><th>Natureza</th></tr></thead><tbody>
      <tr><td><b>1</b></td><td>Ativo</td><td rowspan="4"><b>Patrimonial</b></td></tr><tr><td><b>2</b></td><td>Passivo e PL</td></tr>
      <tr><td><b>3</b></td><td>VPD</td></tr><tr><td><b>4</b></td><td>VPA</td></tr>
      <tr><td><b>5</b></td><td>Aprovação do planejamento e orçamento</td><td rowspan="2"><b>Orçamentária</b></td></tr><tr><td><b>6</b></td><td>Execução do planejamento e orçamento</td></tr>
      <tr><td><b>7</b></td><td>Controles devedores</td><td rowspan="2"><b>Controle</b></td></tr><tr><td><b>8</b></td><td>Controles credores</td></tr></tbody></table></div>
      <p><b>Saldo, em regra:</b> as classes <b>ímpares</b> são <b>devedoras</b>; as <b>pares</b>, <b>credoras</b>.</p>
      <p><b>VPD e VPA</b> são as variações patrimoniais <b>diminutivas</b> e <b>aumentativas</b>.</p>` },
    { t: '🔒 Lançamento fechado na mesma natureza', ini: 'cada natureza é uma caixa separada. O débito e o crédito precisam ficar dentro da mesma caixa.', h: `
      <p>Débito e crédito usam contas da <b>mesma natureza</b>:</p>
      <ul><li><b>1 a 4</b> só com 1 a 4;</li><li><b>5 e 6</b> só entre si;</li><li><b>7 e 8</b> só entre si.</li></ul>
      <p><b>Exemplo proibido:</b> debitar o caixa (classe 1) e creditar a receita realizada (classe 6).</p>
      <p><b>Um mesmo fato</b> pode gerar lançamentos nas <b>três naturezas</b>, cada um fechado na sua.</p>` },
    { t: '✍️ Lançamentos que mais caem', ini: 'o orçamento anda dentro da classe 6: o valor sai de uma etapa e entra na seguinte, como uma peça que muda de caixinha.', h: `
      <p><b>Aprovação da LOA</b> (classes 5 e 6):</p>
      <ul><li>Receita: D previsão inicial / C <b>receita a realizar</b>.</li><li>Despesa: D dotação inicial / C <b>crédito disponível</b>.</li></ul>
      <p><b>Arrecadação</b> (orçamentária): D receita a realizar / C <b>receita realizada</b>.</p>
      <p><b>Despesa</b> (orçamentária, classe 6):</p>
      <ol><li><b>Empenho:</b> D crédito disponível / C <b>empenhado a liquidar</b>.</li><li><b>Liquidação:</b> D empenhado a liquidar / C <b>liquidado a pagar</b>.</li><li><b>Pagamento:</b> D liquidado a pagar / C <b>liquidado pago</b>.</li></ol>
      <p><b>Em liquidação:</b> etapa usada quando o <b>fato gerador já ocorreu</b>, mas a liquidação ainda não terminou.</p>
      <p><b>No patrimônio</b>, vale a <b>competência</b>: a VPD surge com o <b>fato gerador</b>, e não com o empenho.</p>` },
    { t: '🏷️ Atributo F/P e consolidação', ini: 'uma letra mostra se o valor é financeiro ou permanente. E um número no quinto nível avisa com quem foi a operação, para não contar duas vezes.', h: `
      <p><b>Atributo:</b> <b>F</b> (financeiro) ou <b>P</b> (permanente). Serve para calcular o <b>superavit financeiro</b>.</p>
      <p><b>5º nível (subtítulo):</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Dígito</th><th>Significado</th></tr></thead><tbody>
      <tr><td><b>1</b></td><td>Consolidação</td></tr><tr><td><b>2</b></td><td><b>Intra</b> OFSS: dentro do mesmo ente</td></tr>
      <tr><td><b>3, 4 e 5</b></td><td><b>Inter</b> OFSS: com União, Estado e Município</td></tr></tbody></table></div>
      <ul><li><b>Consolidar o ente:</b> exclui o <b>2</b>.</li><li><b>Consolidar o país:</b> exclui o <b>2, 3, 4 e 5</b>.</li></ul>
      <p><b>OFSS</b> é o Orçamento Fiscal e da Seguridade Social.</p>` }
  ],
  bizus: ['Sete níveis, uma língua só.', '1 a 4 patrimônio; 5 e 6 orçamento; 7 e 8 controle.', 'Caixa não conversa com receita realizada.', 'A etapa anterior sai no débito; a nova entra no crédito.', 'Intra é dentro de casa: some na conta do ente.'],
  jogos: [
    { id: 'pc-j1', tipo: 'separa', t: 'Isso é verdade sobre o PCASP?', op: ['Sim', 'Não'], itens: [
      { q: 'Permite consolidar as contas do país', r: 0, e: 'É um dos objetivos.' }, { q: 'Vale só para a União', r: 1, e: 'Alcança as três esferas.' }, { q: 'O ente pode detalhar mais as contas', r: 0, e: 'Sem alterar os níveis já fixados.' }] },
    { id: 'pc-j2', tipo: 'separa', t: 'Qual é a natureza da informação?', op: ['Patrimonial', 'Orçamentária', 'Controle'], itens: [
      { q: 'Classe 3 (VPD)', r: 0, e: 'Classes 1 a 4.' }, { q: 'Classe 6 (execução)', r: 1, e: 'Classes 5 e 6.' }, { q: 'Classe 8', r: 2, e: 'Classes 7 e 8.' }] },
    { id: 'pc-j3', tipo: 'separa', t: 'O lançamento pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'D classe 3 / C classe 2', r: 0, e: 'As duas são patrimoniais.' }, { q: 'D classe 1 / C classe 6', r: 1, e: 'Mistura patrimonial com orçamentária.' }, { q: 'D classe 7 / C classe 8', r: 0, e: 'As duas são de controle.' }] },
    { id: 'pc-j4', tipo: 'liga', t: 'O que se credita na natureza orçamentária?', op: ['Empenhado a liquidar', 'Liquidado a pagar', 'Liquidado pago'], itens: [
      { q: 'No empenho', r: 0, e: 'Sai do crédito disponível.' }, { q: 'Na liquidação', r: 1, e: 'Sai do empenhado a liquidar.' }, { q: 'No pagamento', r: 2, e: 'Sai do liquidado a pagar.' }] },
    { id: 'pc-j5', tipo: 'separa', t: 'Na consolidação do ente, a conta entra?', op: ['Entra', 'Sai'], itens: [
      { q: 'Dígito 1 (consolidação)', r: 0, e: 'Sempre entra.' }, { q: 'Dígito 2 (intra)', r: 1, e: 'Operação dentro do próprio ente.' }, { q: 'Dígito 3 (inter, União)', r: 0, e: 'Só sai na consolidação nacional.' }] }
  ],
  lei: [],
  subs: [['base', 'Conceito e níveis'], ['cla', 'Classes e naturezas'], ['lan', 'Lançamentos'], ['con', 'Atributos e consolidação']],
  tec: [],
  cards: [
    { id: 'pc-c1', f: 'Quem edita o PCASP e quantos níveis tem a conta?', v: '<b>STN</b>; <b>7</b> níveis' },
    { id: 'pc-c2', f: 'Classes de natureza patrimonial?', v: '<b>1 a 4</b><br>Ativo, Passivo/PL, VPD e VPA' },
    { id: 'pc-c3', f: 'Classes de natureza orçamentária?', v: '• <b>5</b>: aprovação<br>• <b>6</b>: execução' },
    { id: 'pc-c4', f: 'Classes de natureza de controle?', v: '<b>7</b> (devedores) e <b>8</b> (credores)' },
    { id: 'pc-c5', f: 'Regra dos lançamentos no PCASP?', v: 'Débito e crédito na <b>mesma natureza</b>.' },
    { id: 'pc-c6', f: 'Empenho na natureza orçamentária?', v: 'D <b>crédito disponível</b><br>C <b>empenhado a liquidar</b>' },
    { id: 'pc-c7', f: 'Arrecadação na natureza orçamentária?', v: 'D <b>receita a realizar</b><br>C <b>receita realizada</b>' },
    { id: 'pc-c8', f: 'Quando se reconhece a VPD?', v: 'No <b>fato gerador</b>, e não no empenho.' },
    { id: 'pc-c9', f: 'Para que serve o atributo F/P?', v: 'Calcular o <b>superavit financeiro</b>.' },
    { id: 'pc-c10', f: 'O que sai na consolidação do ente × nacional?', v: '• Ente: <b>2</b><br>• Nacional: <b>2, 3, 4 e 5</b>' }
  ],
  questoes: [
    { id: 'pc-ce01', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 2, k: 'pc-c2', q: 'As contas das classes 1, 2, 3 e 4 do PCASP registram informações de natureza patrimonial.', gab: 'C', com: 'São Ativo, Passivo e PL, VPD e VPA.' },
    { id: 'pc-ce02', b: 'Cebraspe', tipo: 'CE', s: 'lan', d: 2, k: 'pc-c5', pg: 'r', q: 'O PCASP admite o lançamento em que o débito é feito em caixa e o crédito, em receita realizada.', gab: 'E', x: ['admite', 'veda'], com: '<b>O correto seria:</b> esse lançamento é <b>vedado</b>. Caixa é da classe 1 (patrimonial), e receita realizada, da classe 6 (orçamentária). As naturezas não se misturam.' },
    { id: 'pc-ce03', b: 'Cebraspe', tipo: 'CE', s: 'base', d: 2, k: 'pc-c1', pg: 'r', q: 'O ente da Federação não pode detalhar contas em níveis posteriores aos fixados pela STN.', gab: 'E', x: ['não pode', 'pode'], com: '<b>O correto seria:</b> o ente <b>pode</b> detalhar mais, conforme sua necessidade. O que ele não pode é <b>alterar</b> os níveis que já vieram fixados.' },
    { id: 'pc-ce04', b: 'Cebraspe', tipo: 'CE', s: 'lan', d: 2, k: 'pc-c6', q: 'O empenho da despesa, na natureza orçamentária, é registrado com débito em crédito disponível e crédito em crédito empenhado a liquidar.', gab: 'C', com: 'O valor sai da dotação <b>disponível</b> e passa para a etapa de <b>empenhado</b>. As duas contas são da classe 6.' },
    { id: 'pc-ce05', b: 'Cebraspe', tipo: 'CE', s: 'lan', d: 3, k: 'pc-c8', pg: 'c', q: 'A variação patrimonial diminutiva relativa a um serviço contratado deve ser reconhecida no momento do empenho, ainda que o serviço não tenha sido prestado.', gab: 'E', x: ['no momento do empenho, ainda que o serviço não tenha sido prestado', 'no momento em que o serviço é prestado'], com: '<b>O correto seria:</b> a VPD segue a <b>competência</b> e surge com o <b>fato gerador</b>: a prestação do serviço. O empenho é registro orçamentário.' },
    { id: 'pc-ce06', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'pc-c9', q: 'O atributo que classifica contas em financeiras (F) ou permanentes (P) permite a apuração do superavit financeiro.', gab: 'C', com: 'A Lei nº 4.320/1964 usa o ativo e o passivo <b>financeiros</b> nessa conta. O atributo identifica quais contas entram.' },
    { id: 'pc-ce07', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'pc-c10', pg: 'x', q: 'Na consolidação das contas de um mesmo ente, excluem-se as contas intra OFSS e inter OFSS.', gab: 'E', x: ['intra OFSS e inter OFSS', 'intra OFSS, mantidas as inter OFSS'], com: '<b>O correto seria:</b> saem só as <b>intra OFSS</b> (dígito 2). As inter OFSS saem apenas na consolidação <b>nacional</b>.' },
    { id: 'pc-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cla', d: 3, k: 'pc-c3', pg: 'i', q: 'No PCASP, as contas da classe 5 registram a execução do orçamento, e as da classe 6, a sua aprovação.', gab: 'E', x: ['5 registram a execução do orçamento, e as da classe 6, a sua aprovação', '5 registram a aprovação do orçamento, e as da classe 6, a sua execução'], com: '<b>O correto seria:</b> a classe <b>5</b> registra a <b>aprovação</b>, e a <b>6</b>, a <b>execução</b>. As etapas da despesa, como empenho e liquidação, estão na 6.' },
    { id: 'pc-ce09', b: 'Cebraspe', tipo: 'CE', s: 'lan', d: 3, k: 'pc-c5', q: 'Um único fato, como a arrecadação de um imposto, pode gerar lançamentos nas naturezas patrimonial, orçamentária e de controle.', gab: 'C', com: 'Cada lançamento fica <b>fechado</b> em sua natureza. Aumenta o caixa, realiza a receita e registra a disponibilidade por destinação.' },
    { id: 'pc-fgv01', b: 'FGV', tipo: 'ME', s: 'lan', d: 2, k: 'pc-c7', pg: 'c-ccm', q: 'Um Município arrecadou R$ 80 mil de imposto já lançado e reconhecido. Quanto à natureza orçamentária da informação, o registro é:',
      alt: ['D caixa e equivalentes de caixa; C créditos tributários a receber;', 'D receita a realizar; C receita realizada;', 'D controle da disponibilidade de recursos; C disponibilidade por destinação de recursos;', 'D previsão inicial da receita; C receita a realizar;', 'D caixa e equivalentes de caixa; C receita realizada.'], gab: 1, com: 'A receita sai de <b>a realizar</b> e passa a <b>realizada</b>. As duas contas estão na classe 6.', ex: ['É o registro de natureza patrimonial.', '', 'É o registro de natureza de controle.', 'É o registro da aprovação da LOA.', 'Mistura as naturezas patrimonial e orçamentária.'] },
    { id: 'pc-fgv02', b: 'FGV', tipo: 'ME', s: 'cla', d: 2, k: 'pc-c4', pg: 'cccc-', q: 'O contador de um Estado precisa registrar a disponibilidade de recursos por destinação, informação que não altera o patrimônio nem a execução do orçamento. As classes de contas adequadas são:',
      alt: ['1 e 2;', '3 e 4;', '5 e 6;', '6 e 7;', '7 e 8.'], gab: 4, com: 'As classes <b>7 e 8</b> são de natureza de <b>controle</b>: registram informações que não alteram o patrimônio nem são etapas do orçamento.', ex: ['São de natureza patrimonial.', 'São de natureza patrimonial.', 'São de natureza orçamentária.', 'Mistura naturezas diferentes.', ''] },
    { id: 'pc-fgv03', b: 'FGV', tipo: 'ME', s: 'lan', d: 3, k: 'pc-c6', pg: 'x-xxc', q: 'Uma autarquia tem dotação de R$ 500 mil. Empenhou R$ 300 mil, liquidou R$ 200 mil e pagou R$ 150 mil. Não houve outros registros, nem uso da etapa “em liquidação”. O saldo da conta crédito empenhado a liquidar é de:',
      alt: ['R$ 50 mil;', 'R$ 100 mil;', 'R$ 150 mil;', 'R$ 200 mil;', 'R$ 300 mil.'], gab: 1, com: 'O empenho leva 300 para a conta, e a liquidação retira 200. Restam <b>R$ 100 mil</b>.', ex: ['É o valor liquidado a pagar: 200 − 150.', '', 'É o valor pago.', 'É o crédito disponível (500 − 300) e também o total liquidado.', 'É o total empenhado, sem descontar o que foi liquidado.'] },
    { id: 'pc-fgv04', b: 'FGV', tipo: 'ME', s: 'lan', d: 3, k: 'pc-c8', pg: 'xxix-', q: 'Em dezembro, uma empresa prestou serviço de limpeza a um órgão. A despesa estava empenhada, mas a liquidação só foi concluída em janeiro. Em dezembro, o órgão deve:',
      alt: ['aguardar janeiro, pois a VPD depende da conclusão da liquidação;', 'registrar apenas nota explicativa, por não haver obrigação;', 'cancelar o empenho, pois o serviço foi prestado antes da liquidação;', 'reconhecer a VPD somente no pagamento, pelo regime de caixa;', 'reconhecer a VPD e o passivo, e passar o crédito empenhado para em liquidação.'], gab: 4, com: 'O <b>fato gerador</b> ocorreu em dezembro. Por competência, já existem a VPD e a obrigação. No orçamento, o valor passa para <b>em liquidação</b>.', ex: ['A VPD depende do fato gerador, e não da liquidação.', 'O serviço foi prestado: há obrigação.', 'A prestação do serviço vem mesmo antes da liquidação.', 'No patrimônio, vale o regime de competência.', ''] },
    { id: 'pc-fgv05', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'pc-c10', pg: 'ix-xk', q: 'No PCASP, o 5º nível identifica as operações entre entidades. Uma transferência de um Estado para um de seus Municípios foi registrada em conta inter OFSS. Essa conta:',
      alt: ['é excluída da consolidação do Estado e mantida na nacional;', 'é excluída das duas consolidações;', 'é mantida na consolidação do Estado e excluída da nacional;', 'é mantida nas duas consolidações;', 'deve ser registrada com o dígito 2.'], gab: 2, com: 'Estado e Município são entes <b>diferentes</b>. Para o Estado, a operação é real; para o <b>país</b>, seria contada duas vezes.', ex: ['É o contrário.', 'Só a intra OFSS sai das duas.', '', 'A conta de dígito 1 é que fica nas duas.', 'O dígito 2 indica operação dentro do mesmo ente.'] },
    { id: 'pc-fgv06', b: 'FGV', tipo: 'ME', s: 'cla', d: 2, k: 'pc-c2', pg: 'cc-cc', q: 'A depreciação de veículos de uma prefeitura foi registrada no mês. As classes do PCASP usadas no débito e no crédito são, respectivamente:',
      alt: ['1 e 4;', '1 e 3;', '3 e 1;', '3 e 6;', '5 e 6.'], gab: 2, com: 'A depreciação é <b>VPD</b> (classe 3) e reduz o ativo por conta <b>retificadora</b> (classe 1).', ex: ['Aumentaria o ativo e o resultado.', 'A ordem está invertida.', '', 'Mistura as naturezas patrimonial e orçamentária.', 'A depreciação não é registro orçamentário.'] },
    { id: 'pc-fgv07', b: 'FGV', tipo: 'ME', s: 'base', d: 2, k: 'pc-c1', pg: '-rxrx', q: 'A equipe de um Município quer adaptar o PCASP à sua realidade. De acordo com as regras do plano, a equipe pode:',
      alt: ['detalhar contas em níveis posteriores aos fixados pela STN;', 'deixar de adotar o PCASP, por ter autonomia municipal;', 'trocar o código das classes, desde que informe a STN;', 'reunir em uma classe as informações patrimoniais e orçamentárias;', 'alterar o nome e a função das contas já detalhadas pela STN.'], gab: 0, com: 'O ente pode abrir <b>níveis a mais</b>. Assim ele atende às suas necessidades sem quebrar o padrão nacional.', ex: ['', 'O plano alcança as três esferas.', 'As classes são padronizadas.', 'As naturezas são separadas.', 'O que veio fixado não pode ser alterado.'] },
    { id: 'pc-fcc01', b: 'FCC', tipo: 'ME', s: 'cla', d: 2, k: 'pc-c2', pg: 'cc-cc', q: 'No PCASP, as Variações Patrimoniais Aumentativas estão na classe',
      alt: ['2.', '3.', '4.', '5.', '6.'], gab: 2, com: 'As patrimoniais são: 1 Ativo, 2 Passivo e PL, 3 VPD e <b>4 VPA</b>.', ex: ['É a de Passivo e Patrimônio Líquido.', 'É a de Variações Patrimoniais Diminutivas.', '', 'É a de aprovação do planejamento e orçamento.', 'É a de execução do planejamento e orçamento.'] },
    { id: 'pc-fcc02', b: 'FCC', tipo: 'ME', s: 'lan', d: 2, k: 'pc-c5', pg: 'm-mmm', q: 'É compatível com a regra de integridade do PCASP o lançamento com débito e crédito, respectivamente, em contas das classes',
      alt: ['1 e 6.', '3 e 2.', '5 e 8.', '6 e 3.', '7 e 4.'], gab: 1, com: 'Débito e crédito precisam ser da <b>mesma natureza</b>. As classes 3 e 2 são patrimoniais.', ex: ['Mistura patrimonial e orçamentária.', '', 'Mistura orçamentária e controle.', 'Mistura orçamentária e patrimonial.', 'Mistura controle e patrimonial.'] },
    { id: 'pc-fcc03', b: 'FCC', tipo: 'ME', s: 'lan', d: 2, k: 'pc-c6', pg: 'cci-i', q: 'No registro da dotação inicial da despesa, por ocasião da aprovação da Lei Orçamentária Anual, credita-se a conta',
      alt: ['crédito empenhado a liquidar.', 'crédito empenhado liquidado a pagar.', 'dotação inicial.', 'crédito disponível.', 'receita a realizar.'], gab: 3, com: 'A LOA gera <b>crédito disponível</b> (classe 6), em contrapartida à dotação inicial (classe 5).', ex: ['É creditada no empenho.', 'É creditada na liquidação.', 'É a conta debitada.', '', 'É creditada no registro da previsão da receita.'] },
    { id: 'pc-fcc04', b: 'FCC', tipo: 'ME', s: 'cla', d: 2, k: 'pc-c4', pg: 'icx-c', q: 'Quanto à natureza do saldo, em regra, são credoras as contas das classes',
      alt: ['1, 3, 5 e 7.', '1, 2, 3 e 4.', '1, 4, 5 e 8.', '2, 4, 6 e 8.', '5, 6, 7 e 8.'], gab: 3, com: 'As <b>pares</b> são credoras: Passivo e PL, VPA, execução do orçamento e controles credores.', ex: ['São as devedoras.', 'São as de natureza patrimonial.', 'Mistura devedoras e credoras.', '', 'São as orçamentárias e as de controle.'] },
    { id: 'pc-fcc05', b: 'FCC', tipo: 'ME', s: 'lan', d: 3, k: 'pc-c6', pg: 'i-icc', q: 'Um órgão liquidou despesa antes registrada como crédito empenhado a liquidar. O registro de natureza orçamentária dessa liquidação é',
      alt: ['D crédito disponível e C crédito empenhado a liquidar.', 'D crédito empenhado a liquidar e C crédito empenhado liquidado a pagar.', 'D crédito empenhado liquidado a pagar e C crédito empenhado a liquidar.', 'D crédito empenhado liquidado a pagar e C crédito empenhado liquidado pago.', 'D dotação inicial e C crédito disponível.'], gab: 1, com: 'Na liquidação, o valor sai de <b>a liquidar</b> e passa para <b>liquidado a pagar</b>.', ex: ['É o registro do empenho.', '', 'As contas estão invertidas.', 'É o registro do pagamento.', 'É o registro da aprovação da LOA.'] },
    { id: 'pc-fcc06', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'pc-c9', pg: 'xcxc-', q: 'Os atributos financeiro (F) e permanente (P) das contas do PCASP têm por finalidade',
      alt: ['indicar se a conta tem saldo devedor ou credor.', 'separar as naturezas patrimonial, orçamentária e de controle.', 'distinguir receitas correntes e de capital.', 'identificar operações entre entes diferentes.', 'permitir o cálculo do superavit financeiro.'], gab: 4, com: 'A Lei nº 4.320/1964 calcula o <b>superavit financeiro</b> com o ativo e o passivo financeiros.', ex: ['Isso é a natureza do saldo.', 'Isso é feito pelas classes.', 'Isso é classificação da receita orçamentária.', 'Isso é feito pelo 5º nível.', ''] },
    { id: 'pc-fcc07', b: 'FCC', tipo: 'ME', s: 'con', d: 3, k: 'pc-c10', pg: '-xxxx', q: 'Na consolidação nacional das contas públicas, quanto ao dígito do 5º nível das contas do PCASP, incluem-se apenas as contas com o dígito',
      alt: ['1.', '2.', '3.', '4.', '5.'], gab: 0, com: 'Para o país, só fica a conta de <b>consolidação</b>. Todas as operações entre entidades públicas do OFSS são excluídas.', ex: ['', 'É a intra OFSS, excluída.', 'É a inter OFSS com a União, excluída da nacional.', 'É a inter OFSS com Estado, excluída da nacional.', 'É a inter OFSS com Município, excluída da nacional.'] },
    { id: 'pc-fcc08', b: 'FCC', tipo: 'ME', s: 'lan', d: 3, k: 'pc-c7', pg: 'kx-xk', q: 'A LOA de um Município previu receita de R$ 900 mil. No ano, foram arrecadados R$ 700 mil. Sem outros registros, os saldos das contas receita a realizar e receita realizada são, respectivamente,',
      alt: ['R$ 900 mil e R$ 700 mil.', 'R$ 700 mil e R$ 200 mil.', 'R$ 200 mil e R$ 700 mil.', 'R$ 200 mil e R$ 900 mil.', 'zero e R$ 700 mil.'], gab: 2, com: 'A arrecadação tira 700 de <b>a realizar</b> (900 − 700 = 200) e põe em <b>realizada</b>.', ex: ['Não baixou a receita a realizar.', 'Os valores estão trocados.', '', 'A realizada é o que foi arrecadado, e não o previsto.', 'A diferença não arrecadada continua a realizar.'] }
  ]
});
