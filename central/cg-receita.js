/* Central de Estudos — Contabilidade Geral › Receita de contrato e arrendamentos. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-receita', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, arts. 179 e 187, conferidos no Planalto; CPC 47 e CPC 06 (NBC TG 47 e 06), em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '👣 Cinco passos da receita', ini: 'a receita nasce quando a empresa entrega o que prometeu, e não quando recebe.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Passo</th><th>Pergunta</th></tr></thead><tbody>
      <tr><td><b>1. Contrato</b></td><td>Há acordo, e é <b>provável</b> receber?</td></tr>
      <tr><td><b>2. Promessas</b></td><td>O que será entregue? São coisas <b>separadas</b>?</td></tr>
      <tr><td><b>3. Preço</b></td><td>Quanto a empresa espera ter <b>direito</b> a receber?</td></tr>
      <tr><td><b>4. Divisão</b></td><td>Quanto do preço cabe a <b>cada promessa</b>?</td></tr>
      <tr><td><b>5. Receita</b></td><td>A promessa foi <b>cumprida</b>?</td></tr></tbody></table></div>
      <p><b>A norma chama</b> cada promessa de <b>obrigação de performance</b>.</p>
      <p><b>O contrato pode ser</b> escrito, verbal ou de costume.</p>
      <p><b>Cliente pagou antes?</b> Ainda não há receita. É <b>passivo</b>: a empresa deve a entrega.</p>` },
    { t: '⏱️ De uma vez ou aos poucos', ini: 'a promessa é cumprida quando o cliente passa a ter o controle.', h: `
      <p><b>Aos poucos</b>, se ocorrer <b>um</b> destes casos:</p>
      <ul><li>o cliente <b>recebe e usa</b> enquanto a empresa trabalha, como na limpeza;</li><li>a empresa melhora algo que <b>já é do cliente</b>, como obra no terreno dele;</li><li>o item <b>não serve para outro</b> cliente, e a empresa pode cobrar pelo que já fez.</li></ul>
      <p><b>Fora disso</b>, a receita vem <b>de uma vez</b>, na entrega.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Exemplo de obra</th><th>Valor</th></tr></thead><tbody>
      <tr><td>Preço</td><td>500.000</td></tr>
      <tr><td>Custo total previsto</td><td>400.000</td></tr>
      <tr><td>Custo até agora</td><td>100.000</td></tr>
      <tr><td><b>Andamento</b></td><td>25%</td></tr>
      <tr><td><b>Receita</b></td><td><b>125.000</b></td></tr></tbody></table></div>` },
    { t: '🧾 Qual é o valor', ini: 'a receita é o que a empresa espera ganhar por conta própria.', h: `
      <p><b>Pacote com várias promessas:</b> divida pelo preço de cada uma <b>em separado</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Item</th><th>Preço sozinho</th><th>No pacote de 900</th></tr></thead><tbody>
      <tr><td>Máquina</td><td>800 (80%)</td><td><b>720</b></td></tr>
      <tr><td>Suporte</td><td>200 (20%)</td><td><b>180</b></td></tr></tbody></table></div>
      <p><b>Outros casos:</b></p>
      <ul><li><b>Bônus ou multa incerta:</b> estime, e só conte o que for <b>altamente provável</b> não perder.</li><li><b>Devolução esperada:</b> <b>não</b> é receita. Fica no passivo.</li><li><b>Prazo longo:</b> separe os <b>juros</b>.</li><li><b>Intermediário:</b> a receita é só a <b>comissão</b>.</li></ul>
      <p><b>Comissão do vendedor</b> paga só porque o contrato saiu: vira <b>ativo</b>, se puder ser recuperada. Se durar até <b>1 ano</b>, pode ir direto para despesa.</p>` },
    { t: '🔑 Quem aluga para usar', ini: 'em regra, o contrato de aluguel de um bem vai para o balanço.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>No início</th><th>Depois</th></tr></thead><tbody>
      <tr><td>Ativo: <b>direito de uso</b></td><td><b>Depre&shy;ciação</b></td></tr>
      <tr><td>Passivo: parcelas a <b>valor presente</b></td><td><b>Juros</b> somam, paga&shy;mentos reduzem</td></tr></tbody></table></div>
      <p><b>Custo do direito de uso:</b></p>
      <ul><li>o valor do <b>passivo</b>;</li><li>+ o que foi <b>pago até o início</b>;</li><li>+ custos <b>diretos</b> do contrato;</li><li>+ gasto previsto para <b>devolver</b> o bem como combinado;</li><li>− <b>incentivos</b> recebidos.</li></ul>
      <p><b>Pode ficar fora do balanço:</b> contrato de até <b>12 meses</b>, sem opção de compra, ou bem de <b>baixo valor</b>. Aí é só <b>despesa</b>.</p>` },
    { t: '🏠 Quem é o dono do bem', ini: 'o dono, chamado arrendador, ainda separa dois tipos.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Riscos e benefícios</th><th>No balanço do dono</th></tr></thead><tbody>
      <tr><td><b>Finan&shy;ceiro</b></td><td><b>Passam</b> ao outro</td><td>Valor a <b>receber</b></td></tr>
      <tr><td><b>Opera&shy;cional</b></td><td><b>Ficam</b> com o dono</td><td>O <b>próprio bem</b></td></tr></tbody></table></div>
      <p><b>Sinais de financeiro:</b></p>
      <ul><li>o bem <b>passa</b> para quem usa no fim;</li><li>há opção de compra <b>barata</b>;</li><li>o prazo cobre a <b>maior parte</b> da vida do bem;</li><li>as parcelas somam <b>quase todo</b> o valor justo;</li><li>o bem é <b>feito sob medida</b>.</li></ul>
      <p><b>Vale a essência</b>, e não o nome do contrato.</p>
      <p><b>No operacional</b>, o dono registra a <b>receita</b> do aluguel e a <b>depreciação</b> do bem.</p>` }
  ],
  bizus: ['Entregou, reconheceu. Recebeu antes, deve.', 'Usa enquanto faz: receita aos poucos.', 'Intermediário só ganha a comissão.', 'Alugou para usar: ativo de um lado, passivo do outro.', 'Dono: quem ficou com o risco?'],
  jogos: [
    { id: 'jw-j1', tipo: 'liga', t: 'Já é receita?', op: ['Já é', 'Ainda não'], itens: [
      { q: 'O cliente pagou, mas nada foi entregue', r: 1, e: 'É passivo.' }, { q: 'O produto foi entregue, e o cliente pagará depois', r: 0, e: 'O caixa não define a receita.' }] },
    { id: 'jw-j2', tipo: 'liga', t: 'De uma vez ou aos poucos?', op: ['De uma vez', 'Aos poucos'], itens: [
      { q: 'Limpeza mensal de escritório', r: 1, e: 'O cliente usa enquanto recebe.' }, { q: 'Venda de uma geladeira', r: 0, e: 'O controle passa na entrega.' }] },
    { id: 'jw-j3', tipo: 'liga', t: 'Entra na receita?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Valor que o intermediário repassa ao dono', r: 1, e: 'Só a comissão é dele.' }, { q: 'Comissão do intermediário', r: 0, e: 'É o ganho dele.' }] },
    { id: 'jw-j4', tipo: 'liga', t: 'Aluguel: o que fazer?', op: ['Balanço', 'Só despesa'], itens: [
      { q: 'Contrato de 10 meses, com a dispensa', r: 1, e: 'É de curto prazo.' }, { q: 'Loja alugada por 5 anos', r: 0, e: 'Tem direito de uso e passivo.' }] },
    { id: 'jw-j5', tipo: 'liga', t: 'Para o dono do bem', op: ['Financeiro', 'Operacional'], itens: [
      { q: 'Aluguel de carro por 2 dias', r: 1, e: 'Os riscos ficam com o dono.' }, { q: 'O bem passa ao usuário no fim', r: 0, e: 'É quase uma venda a prazo.' }] }
  ],
  fonte: {
    w187: { r: 'Lei 6.404/1976, art. 187, § 1º', u: S, t: '§ 1º Na determinação do resultado do exercício serão computados: a) as <b>receitas e os rendimentos ganhos</b> no período, <b>independentemente da sua realização em moeda</b>; e b) os custos, despesas, encargos e perdas, pagos ou <b>incorridos</b>, correspondentes a essas receitas e rendimentos.' },
    w179: { r: 'Lei 6.404/1976, art. 179, IV', u: S, t: 'IV – no ativo <b>imobilizado</b>: os direitos que tenham por objeto bens corpóreos destinados à manutenção das atividades da companhia ou da empresa ou exercidos com essa finalidade, <b>inclusive</b> os decorrentes de operações que transfiram à companhia os <b>benefícios, riscos e controle</b> desses bens;' }
  },
  lei: [['w187'], [], [], ['w179'], []],
  subs: [['pas', 'Os cinco passos'], ['mom', 'Quando reconhecer'], ['val', 'Qual é o valor'], ['usa', 'Arrendamento: quem usa'], ['don', 'Arrendamento: o dono']],
  tec: [],
  cards: [
    { id: 'jw-c1', f: 'Cinco passos da receita?', v: 'Contrato, promessas, preço, <b>divisão</b>, receita' },
    { id: 'jw-c2', f: 'Cliente pagou antes da entrega?', v: '<b>Passivo</b>, e não receita' },
    { id: 'jw-c3', f: 'Quando a promessa é cumprida?', v: 'Quando o cliente obtém o <b>controle</b>' },
    { id: 'jw-c4', f: 'Quando a receita vem aos poucos?', v: 'Usa enquanto recebe, bem já é <b>dele</b>, ou item <b>sem outro uso</b> com direito a cobrar' },
    { id: 'jw-c5', f: 'Como medir o andamento pelo custo?', v: 'Custo até agora <b>÷</b> custo total previsto' },
    { id: 'jw-c6', f: 'Como dividir o preço do pacote?', v: 'Pelo preço de cada item <b>em separado</b>' },
    { id: 'jw-c7', f: 'Produtos que devem ser devolvidos?', v: '<b>Não</b> são receita<br>Ficam no passivo' },
    { id: 'jw-c8', f: 'Receita do intermediário?', v: 'Só a <b>comissão</b>' },
    { id: 'jw-c9', f: 'Bônus incerto entra na receita?', v: 'Só se for <b>altamente provável</b> não perder' },
    { id: 'jw-c10', f: 'O que registra quem aluga para usar?', v: 'Ativo de <b>direito de uso</b> e <b>passivo</b>' },
    { id: 'jw-c11', f: 'O que forma o custo do direito de uso?', v: 'Passivo + pago até o início + custos diretos + devolução <b>− incentivos</b>' },
    { id: 'jw-c12', f: 'Como o passivo do arrendamento muda?', v: '<b>+</b> juros<br><b>−</b> pagamentos' },
    { id: 'jw-c13', f: 'Quais arrendamentos podem ficar fora do balanço?', v: 'Até <b>12 meses</b>, sem opção de compra, ou de <b>baixo valor</b>' },
    { id: 'jw-c14', f: 'Financeiro × operacional, para o dono?', v: '• Financeiro: riscos <b>passam</b><br>• Operacional: riscos <b>ficam</b>' },
    { id: 'jw-c15', f: 'Comissão paga para obter o contrato?', v: '<b>Ativo</b>, se recuperável<br>Até 1 ano, pode ser despesa' }
  ],
  questoes: [
    { id: 'jw-ce01', b: 'Cebraspe', tipo: 'CE', s: 'pas', d: 2, k: 'jw-c2', l: ['w187'], pg: 'i', q: 'O valor recebido do cliente antes da entrega é registrado como receita.', gab: 'E', x: ['receita', 'passivo'], com: '<b>O correto seria:</b> a empresa ainda <b>deve</b> o produto ou o serviço.' },
    { id: 'jw-ce02', b: 'Cebraspe', tipo: 'CE', s: 'mom', d: 3, k: 'jw-c3', q: 'A obrigação de performance é satisfeita quando o cliente obtém o controle do bem ou do serviço.', gab: 'C', com: 'Controle é poder <b>decidir</b> o uso e ficar com os benefícios.' },
    { id: 'jw-ce03', b: 'Cebraspe', tipo: 'CE', s: 'mom', d: 3, k: 'jw-c4', q: 'Na reforma de um prédio que pertence ao cliente, a receita é reconhecida ao longo do tempo.', gab: 'C', com: 'A melhoria já nasce sob o <b>controle</b> dele.' },
    { id: 'jw-ce04', b: 'Cebraspe', tipo: 'CE', s: 'val', d: 3, k: 'jw-c8', pg: 'x', q: 'O site que só intermedeia a venda de passagens reconhece como receita o valor total da passagem.', gab: 'E', x: ['o valor total da passagem', 'apenas a sua comissão'], com: '<b>O correto seria:</b> quem vende o transporte é a <b>companhia aérea</b>.' },
    { id: 'jw-ce05', b: 'Cebraspe', tipo: 'CE', s: 'val', d: 3, k: 'jw-c7', q: 'O valor dos produtos que a empresa espera receber de volta não é reconhecido como receita.', gab: 'C', com: 'Ele fica como <b>passivo</b> de restituição.' },
    { id: 'jw-ce06', b: 'Cebraspe', tipo: 'CE', s: 'usa', d: 3, k: 'jw-c10', q: 'Em regra, o arrendatário registra um ativo de direito de uso e um passivo de arrendamento.', gab: 'C', com: 'Arrendatário é quem <b>usa</b> o bem alugado.' },
    { id: 'jw-ce07', b: 'Cebraspe', tipo: 'CE', s: 'usa', d: 3, k: 'jw-c13', pg: 't', q: 'O arrendamento de 10 meses com opção de compra pode ser tratado como de curto prazo.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> a <b>opção de compra</b> afasta a dispensa.' },
    { id: 'jw-ce08', b: 'Cebraspe', tipo: 'CE', s: 'don', d: 3, k: 'jw-c14', pg: 'c', q: 'Para o arrendador, o arrendamento é operacional quando os riscos e benefícios do bem passam para o arrendatário.', gab: 'E', x: ['passam para o', 'não passam para o'], com: '<b>O correto seria:</b> se eles passam, o arrendamento é <b>financeiro</b>.' },
    { id: 'jw-ce09', b: 'Cebraspe', tipo: 'CE', s: 'val', d: 3, k: 'jw-c15', q: 'A comissão paga ao vendedor só porque o contrato foi fechado pode ser registrada como ativo.', gab: 'C', com: 'Exige-se que a empresa espere <b>recuperar</b> esse custo.' },
    { id: 'jw-fgv01', b: 'FGV', tipo: 'ME', s: 'val', d: 3, k: 'jw-c6', pg: 'cc-cc', q: 'Uma loja vendeu, por R$ 2.700, um pacote com um aparelho e dois anos de suporte. Sozinhos, eles custam R$ 2.400 e R$ 600. O aparelho foi entregue, e o suporte ainda não começou. A receita a reconhecer na entrega é de:',
      alt: ['R$ 540;', 'R$ 2.100;', 'R$ 2.160;', 'R$ 2.400;', 'R$ 2.700.'], gab: 2, com: 'O aparelho vale <b>80%</b> do pacote.', ex: ['É a parte do suporte.', 'Tira do pacote o preço cheio do suporte.', '', 'Ignora o desconto do pacote.', 'Inclui o suporte ainda não prestado.'] },
    { id: 'jw-fgv02', b: 'FGV', tipo: 'ME', s: 'mom', d: 3, k: 'jw-c5', pg: 'ccc-c', q: 'Uma construtora fechou por R$ 800.000 uma obra no terreno do cliente. O custo total previsto é de R$ 600.000. Até o fim do ano, ela gastou R$ 240.000, e o avanço é medido pelos custos. A receita acumulada é de:',
      alt: ['R$ 80.000;', 'R$ 180.000;', 'R$ 240.000;', 'R$ 320.000;', 'R$ 480.000.'], gab: 3, com: '<b>40%</b> de 800.000.', ex: ['É o lucro correspondente.', 'Inverte o preço e o custo total.', 'É o custo já gasto.', '', 'É a parte que ainda falta.'] },
    { id: 'jw-fgv03', b: 'FGV', tipo: 'ME', s: 'val', d: 3, k: 'jw-c7', pg: 'cc-cc', q: 'Uma empresa vendeu 100 peças por R$ 50 cada, com direito de devolução. Cada peça custou R$ 30. Ela espera, com base na experiência, que 4 peças sejam devolvidas. A receita a reconhecer é de:',
      alt: ['R$ 200;', 'R$ 2.880;', 'R$ 4.800;', 'R$ 4.880;', 'R$ 5.000.'], gab: 2, com: '<b>96</b> peças a R$ 50.', ex: ['É o valor das peças que voltam.', 'Usa o custo, e não o preço.', '', 'Tira o custo das peças, e não o preço.', 'Ignora as devoluções esperadas.'] },
    { id: 'jw-fgv04', b: 'FGV', tipo: 'ME', s: 'val', d: 3, k: 'jw-c8', pg: 'c-ccc', q: 'Um aplicativo só intermedeia reservas de um hotel. O hóspede paga R$ 1.000 ao aplicativo, que repassa R$ 850 ao hotel. A receita do aplicativo é de:',
      alt: ['R$ 127,50;', 'R$ 150,00;', 'R$ 850,00;', 'R$ 1.000,00;', 'R$ 1.150,00.'], gab: 1, com: '1.000 − <b>850</b>.', ex: ['Calcula 15% sobre o valor repassado.', '', 'É a parte do hotel.', 'Trata o aplicativo como dono do serviço.', 'Soma a comissão ao preço.'] },
    { id: 'jw-fgv05', b: 'FGV', tipo: 'ME', s: 'usa', d: 3, k: 'jw-c11', pg: 'ccc-c', q: 'Uma empresa alugou um galpão por seis anos. O passivo inicial foi de R$ 90.000. Ela já tinha pago R$ 10.000 de aluguel antecipado e R$ 4.000 de custos diretos, e recebeu R$ 3.000 de incentivo. O ativo de direito de uso é de:',
      alt: ['R$ 90.000;', 'R$ 91.000;', 'R$ 97.000;', 'R$ 101.000;', 'R$ 104.000.'], gab: 3, com: '90.000 + 10.000 + 4.000 − <b>3.000</b>.', ex: ['Só considera o passivo.', 'Esquece o aluguel antecipado.', 'Esquece os custos diretos.', '', 'Esquece o incentivo.'] },
    { id: 'jw-fgv06', b: 'FGV', tipo: 'ME', s: 'usa', d: 3, k: 'jw-c12', pg: 'cc-cc', q: 'O passivo de um arrendamento é de R$ 100.000, com juros de 10% ao ano. No fim do primeiro ano, a empresa paga a primeira parcela, de R$ 25.000. O saldo do passivo depois do pagamento é de:',
      alt: ['R$ 65.000;', 'R$ 75.000;', 'R$ 85.000;', 'R$ 110.000;', 'R$ 135.000.'], gab: 2, com: '100.000 + 10.000 − <b>25.000</b>.', ex: ['Subtrai os juros em vez de somar.', 'Esquece os juros.', '', 'Esquece o pagamento.', 'Soma os juros e a parcela.'] },
    { id: 'jw-fgv07', b: 'FGV', tipo: 'ME', s: 'usa', d: 3, k: 'jw-c13', pg: 'c-ccc', q: 'Uma empresa alugou uma empilhadeira por 8 meses, sem opção de compra, e escolheu a dispensa da norma para contratos curtos. Os pagamentos devem ser registrados como:',
      alt: ['ativo de direito de uso, com depreciação;', 'despesa ao longo do contrato;', 'passivo a valor presente;', 'empilhadeira no imobilizado próprio;', 'redução do patrimônio líquido, sem passar pelo resultado.'], gab: 1, com: 'O contrato tem até <b>12 meses</b>.', ex: ['É a regra geral, afastada pela dispensa.', '', 'É a regra geral, afastada pela dispensa.', 'A empresa não comprou o bem.', 'Passam pelo resultado.'] },
    { id: 'jw-fcc01', b: 'FCC', tipo: 'ME', s: 'pas', d: 2, k: 'jw-c1', pg: 'cccc-', q: 'O primeiro passo para reconhecer a receita, segundo o CPC 47, é',
      alt: ['dividir o preço entre as promessas.', 'definir o preço da transação.', 'reconhecer a receita.', 'receber o pagamento.', 'identificar o contrato com o cliente.'], gab: 4, com: 'Sem ele, não há <b>o que cumprir</b>.', ex: ['É o quarto passo.', 'É o terceiro passo.', 'É o último passo.', 'Não é passo da norma.', ''] },
    { id: 'jw-fcc02', b: 'FCC', tipo: 'ME', s: 'mom', d: 2, k: 'jw-c3', pg: 'cc-cc', q: 'Na venda comum de mercadoria, a receita é reconhecida quando',
      alt: ['o pedido é feito.', 'o pagamento é feito, mesmo sem entrega.', 'o controle da mercadoria passa ao cliente.', 'a mercadoria é produzida.', 'o exercício termina.'], gab: 2, com: 'É o momento em que o cliente passa a <b>mandar</b> no bem.', ex: ['Ainda nada foi entregue.', 'Antes da entrega, há passivo.', '', 'Ela ainda é da empresa.', 'A data do balanço não cria receita.'] },
    { id: 'jw-fcc03', b: 'FCC', tipo: 'ME', s: 'mom', d: 3, k: 'jw-c4', pg: '-cccc', q: 'É exemplo de serviço cuja receita se reconhece ao longo do tempo',
      alt: ['a vigilância mensal de um prédio.', 'a venda de um computador.', 'a venda de um livro.', 'a venda de um terreno pronto.', 'a venda de um carro usado.'], gab: 0, com: 'O cliente recebe e <b>consome</b> ao mesmo tempo.', ex: ['', 'O controle passa na entrega.', 'O controle passa na entrega.', 'O controle passa em um momento só.', 'O controle passa na entrega.'] },
    { id: 'jw-fcc04', b: 'FCC', tipo: 'ME', s: 'val', d: 3, k: 'jw-c9', pg: 'ccc-c', q: 'O bônus que a empresa pode ganhar por entregar a obra antes do prazo só entra na receita se for',
      alt: ['combinado por escrito, em qualquer caso.', 'possível de receber.', 'menor que o custo da obra.', 'altamente provável que não precise ser revertido.', 'pago em dinheiro.'], gab: 3, com: 'A ideia é evitar receita que depois precise ser <b>desfeita</b>.', ex: ['A forma não elimina a incerteza.', 'Possível é pouco.', 'O custo não é critério.', '', 'A forma do pagamento não decide.'] },
    { id: 'jw-fcc05', b: 'FCC', tipo: 'ME', s: 'usa', d: 2, k: 'jw-c12', pg: 'c-ccc', q: 'Depois do início do contrato, o arrendatário deve',
      alt: ['manter o ativo e o passivo sem mudanças.', 'depreciar o direito de uso e reconhecer os juros do passivo.', 'reavaliar o bem todo mês pelo preço de mercado.', 'lançar o passivo todo como despesa.', 'transferir o passivo para o patrimônio líquido.'], gab: 1, com: 'O passivo rende <b>juros</b>, e o ativo se gasta.', ex: ['Os dois mudam com o tempo.', '', 'Não é a regra da norma.', 'A despesa é dividida no tempo.', 'Ele continua sendo dívida.'] },
    { id: 'jw-fcc06', b: 'FCC', tipo: 'ME', s: 'don', d: 3, k: 'jw-c14', pg: 'cccc-', q: 'No arrendamento operacional, o bem arrendado',
      alt: ['sai do balanço do arrendador, que registra um valor a receber.', 'passa ao imobilizado do arrendatário como bem próprio.', 'some do balanço dos dois.', 'vira estoque do arrendador.', 'continua no balanço do arrendador.'], gab: 4, com: 'Os <b>riscos</b> não saíram do dono.', ex: ['É o arrendamento financeiro.', 'O arrendatário não é o dono.', 'O dono continua com o bem.', 'O bem não está à venda.', ''] },
    { id: 'jw-fcc07', b: 'FCC', tipo: 'ME', s: 'don', d: 3, k: 'jw-c14', pg: 'cc-cc', q: 'É sinal de arrendamento financeiro',
      alt: ['a devolução do bem sem multa a qualquer momento.', 'o prazo de uma semana para um bem que dura vinte anos.', 'a transferência do bem ao arrendatário no fim do prazo.', 'o pagamento de pequena parte do valor do bem.', 'a troca do bem por outro sempre que o dono quiser.'], gab: 2, com: 'O contrato se parece com uma <b>venda a prazo</b>.', ex: ['O risco fica com o dono.', 'O prazo é mínimo perto da vida do bem.', '', 'O sinal é pagar quase todo o valor.', 'O risco fica com o dono.'] },
    { id: 'jw-fcc08', b: 'FCC', tipo: 'ME', s: 'pas', d: 1, k: 'jw-c2', l: ['w187'], pg: '-cccc', q: 'Pela Lei 6.404, as receitas do período são computadas no resultado',
      alt: ['mesmo que ainda não realizadas em moeda.', 'só quando recebidas em dinheiro.', 'só se houver lucro.', 'só depois da aprovação da assembleia.', 'quando o cliente assina o pedido.'], gab: 0, com: 'É o regime de <b>competência</b>.', ex: ['', 'Seria o regime de caixa.', 'O lucro é consequência.', 'A lei não exige isso.', 'É preciso que a receita tenha sido ganha.'] }
  ]
});
})();
