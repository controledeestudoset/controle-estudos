/* Nivelamento — Contabilidade Geral e Avançada. Itens autorais de Certo/Errado. Lei 6.404 e NBC TG 16 conferidas em 26/12/2026.
   Os itens apoiados nos demais pronunciamentos (CPC) seguem o conteúdo consolidado deles, sem releitura do texto oficial nesta data.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'cg', conferido: '2026-12-26',
  itens: {
    'cg-patrimonio': [
      ['O patrimônio líquido é a soma do ativo com o passivo.', 'E', 'O correto seria: é a diferença entre eles. Ativo − passivo = patrimônio líquido.', 'Teoria contábil'],
      ['Uma empresa com ativo de R$ 80 mil e passivo de R$ 100 mil tem passivo a descoberto de R$ 20 mil.', 'C', 'As obrigações superam os bens e direitos: 80 − 100 = −20.', 'Teoria contábil'],
      ['A conta duplicatas descontadas tem saldo devedor, por representar direito da empresa.', 'E', 'O correto seria: tem saldo credor. Ela representa obrigação com o banco e hoje é classificada no passivo.', 'Teoria contábil']
    ],
    'cg-lancamentos': [
      ['No método das partidas dobradas, a soma dos débitos é igual à soma dos créditos.', 'C', 'Todo débito tem um ou mais créditos de mesmo valor total.', 'Teoria contábil'],
      ['O aumento de uma conta do passivo é registrado a débito.', 'E', 'O correto seria: é registrado a crédito, pois as contas do passivo têm natureza credora.', 'Teoria contábil'],
      ['O balancete de verificação com totais iguais garante que não há erro de lançamento.', 'E', 'O correto seria: ele não revela todos os erros. Um lançamento em conta errada, por exemplo, mantém os totais iguais.', 'Teoria contábil']
    ],
    'cg-fatos': [
      ['A compra de mercadorias à vista reduz o patrimônio líquido.', 'E', 'O correto seria: não altera o patrimônio líquido. É fato permutativo, pois troca dinheiro por estoque.', 'Teoria contábil'],
      ['O pagamento de fornecedor com desconto obtido é fato misto aumentativo.', 'C', 'Há troca entre contas patrimoniais e, ao mesmo tempo, uma receita.', 'Teoria contábil'],
      ['O aumento de capital com reservas de lucros é fato modificativo aumentativo.', 'E', 'O correto seria: é fato permutativo, pois a troca ocorre dentro do próprio patrimônio líquido.', 'Teoria contábil']
    ],
    'cg-competencia': [
      ['Pelo regime de competência, a despesa é reconhecida somente quando é paga.', 'E', 'O correto seria: é reconhecida quando incorrida, independentemente do pagamento.', 'Lei 6.404/1976, arts. 177 e 187, § 1º'],
      ['O seguro pago antecipadamente por doze meses é registrado, no pagamento, como ativo.', 'C', 'Ele vira despesa mês a mês, conforme a cobertura é usada.', 'Lei 6.404/1976, art. 179, I'],
      ['Em 1º de outubro, a empresa pagou R$ 12 mil por seguro de doze meses. Na apuração de 31 de dezembro, a despesa do ano é de R$ 9 mil.', 'E', 'O correto seria: R$ 3 mil, referentes a outubro, novembro e dezembro. Os R$ 9 mil restantes continuam no ativo.', 'Lei 6.404/1976, arts. 177 e 179, I']
    ],
    'cg-conceitual': [
      ['Relevância e representação fidedigna são características qualitativas fundamentais da informação contábil.', 'C', 'As demais são características de melhoria.', 'CPC 00 (R2)'],
      ['A comparabilidade é característica qualitativa fundamental da informação contábil.', 'E', 'O correto seria: é característica de melhoria, como verificabilidade, tempestividade e compreensibilidade.', 'CPC 00 (R2)'],
      ['Ativo é um recurso econômico presente controlado pela entidade como resultado de eventos passados, ainda que ela não seja sua proprietária.', 'C', 'O que importa é o controle, e não a propriedade formal.', 'CPC 00 (R2)']
    ],
    'cg-bp': [
      ['No ativo, as contas são dispostas em ordem crescente de grau de liquidez.', 'E', 'O correto seria: em ordem decrescente. Por isso, o caixa vem antes do imobilizado.', 'Lei 6.404/1976, art. 178, § 1º'],
      ['O empréstimo concedido a sociedade controlada, fora dos negócios usuais, é classificado no ativo circulante quando vence em seis meses.', 'E', 'O correto seria: vai para o realizável a longo prazo, mesmo que o vencimento seja próximo.', 'Lei 6.404/1976, art. 179, II'],
      ['Se o ciclo operacional da empresa for maior que o exercício social, a classificação em circulante ou longo prazo toma por base o prazo desse ciclo.', 'C', 'É o caso, por exemplo, da construção de navios.', 'Lei 6.404/1976, art. 179, parágrafo único']
    ],
    'cg-dre': [
      ['O lucro bruto é a receita líquida menos as despesas administrativas.', 'E', 'O correto seria: é a receita líquida menos o custo das mercadorias e serviços vendidos. As despesas vêm depois.', 'Lei 6.404/1976, art. 187'],
      ['As devoluções de vendas são registradas como despesas com vendas.', 'E', 'O correto seria: são deduções da receita bruta, assim como os abatimentos e os impostos sobre vendas.', 'Lei 6.404/1976, art. 187, I'],
      ['Os outros resultados abrangentes fazem parte do lucro líquido do exercício.', 'E', 'O correto seria: ficam fora do lucro líquido e aparecem na demonstração do resultado abrangente, diretamente no patrimônio líquido.', 'CPC 26']
    ],
    'cg-dfc': [
      ['A demonstração dos fluxos de caixa separa os fluxos das operações, dos investimentos e dos financiamentos.', 'C', 'São os três fluxos mínimos exigidos por lei.', 'Lei 6.404/1976, art. 188, I'],
      ['A compra de máquina à vista é classificada como atividade de financiamento.', 'E', 'O correto seria: é atividade de investimento. Financiamento envolve, por exemplo, empréstimos obtidos e aumento de capital.', 'CPC 03'],
      ['No método indireto, a depreciação do período é somada ao resultado para chegar ao caixa das operações.', 'C', 'A depreciação reduziu o lucro, mas não consumiu caixa.', 'CPC 03']
    ],
    'cg-dmpl': [
      ['A demonstração do valor adicionado é obrigatória, por lei, para as companhias abertas.', 'C', 'Ela mostra a riqueza gerada e como foi distribuída.', 'Lei 6.404/1976, art. 176, V'],
      ['A demonstração de lucros ou prejuízos acumulados pode ser incluída na demonstração das mutações do patrimônio líquido.', 'C', 'A DMPL é mais completa, pois abrange todas as contas do patrimônio líquido.', 'Lei 6.404/1976, art. 186, § 2º'],
      ['A retificação de erro de exercício anterior é registrada como despesa do exercício em que o erro foi descoberto.', 'E', 'O correto seria: é ajuste de exercícios anteriores e vai direto para lucros ou prejuízos acumulados.', 'Lei 6.404/1976, art. 186, § 1º']
    ],
    'cg-estoques': [
      ['Os estoques são mensurados pelo custo ou pelo valor realizável líquido, dos dois o menor.', 'C', 'O ativo não pode superar o que se espera recuperar com ele.', 'NBC TG 16, item 9'],
      ['O ICMS recuperável pago na compra integra o custo da mercadoria.', 'E', 'O correto seria: tributo recuperável não integra o custo. Ele é registrado como direito perante o Fisco.', 'NBC TG 16, item 11'],
      ['Com preços em alta, o PEPS gera custo das mercadorias vendidas maior que o da média ponderada.', 'E', 'O correto seria: gera custo menor, porque saem primeiro as unidades mais antigas e baratas.', 'NBC TG 16, item 27']
    ],
    'cg-imobilizado': [
      ['Os terrenos, em regra, são depreciados como os edifícios.', 'E', 'O correto seria: em regra, eles não são depreciados, pois têm vida útil ilimitada. As pedreiras são exceção.', 'CPC 27'],
      ['Máquina de R$ 100 mil, com valor residual de R$ 10 mil e vida útil de cinco anos, tem depreciação linear anual de R$ 18 mil.', 'C', 'Conta: (100 − 10) ÷ 5 = 18.', 'CPC 27'],
      ['A depreciação do ativo cessa quando ele fica ocioso ou é retirado do uso normal.', 'E', 'O correto seria: a ociosidade não interrompe a depreciação, salvo se o ativo já estiver totalmente depreciado ou se o método for por unidades produzidas.', 'CPC 27']
    ],
    'cg-impairment': [
      ['Há perda por redução ao valor recuperável quando o valor contábil do ativo supera o valor recuperável.', 'C', 'O ativo não pode valer, no balanço, mais do que rende pelo uso ou pela venda.', 'CPC 01'],
      ['O valor recuperável é o menor entre o valor em uso e o valor justo líquido das despesas de venda.', 'E', 'O correto seria: é o maior dos dois, pois a empresa escolheria a melhor alternativa.', 'CPC 01'],
      ['A perda por redução ao valor recuperável do ágio por expectativa de rentabilidade futura pode ser revertida em período posterior.', 'E', 'O correto seria: a perda do ágio não pode ser revertida. Para os demais ativos, a reversão é possível.', 'CPC 01']
    ],
    'cg-intangivel': [
      ['Ativo intangível é um ativo não monetário identificável sem substância física.', 'C', 'São exemplos o software, a patente e os direitos autorais.', 'CPC 04'],
      ['Os gastos com a fase de pesquisa de um projeto interno são reconhecidos como ativo intangível.', 'E', 'O correto seria: são despesa quando incorridos. Só na fase de desenvolvimento pode surgir ativo, se cumpridos os critérios.', 'CPC 04'],
      ['O intangível com vida útil indefinida não é amortizado, mas deve ser testado, ao menos uma vez por ano, quanto à redução ao valor recuperável.', 'C', 'Indefinida não quer dizer infinita. Por isso o teste periódico.', 'CPC 04 e CPC 01']
    ],
    'cg-provisoes': [
      ['Provisão é um passivo de prazo e valor certos.', 'E', 'O correto seria: é um passivo de prazo ou valor incertos. É isso que a diferencia das contas a pagar comuns.', 'CPC 25'],
      ['O passivo contingente com perda considerada possível deve ser reconhecido no balanço.', 'E', 'O correto seria: ele é apenas divulgado em nota explicativa. Reconhece-se a provisão quando a perda é provável e estimável com confiança.', 'CPC 25'],
      ['O ativo contingente é reconhecido no balanço quando a entrada de benefícios econômicos é provável.', 'E', 'O correto seria: nesse caso, ele é só divulgado. O reconhecimento exige ganho praticamente certo, quando deixa de ser contingente.', 'CPC 25']
    ],
    'cg-pl': [
      ['A reserva legal é constituída com 5% do lucro líquido do exercício, antes de qualquer outra destinação.', 'C', 'Ela não pode passar de 20% do capital social.', 'Lei 6.404/1976, art. 193'],
      ['A reserva legal pode ser usada para pagar dividendos aos acionistas.', 'E', 'O correto seria: ela só pode compensar prejuízos ou aumentar o capital.', 'Lei 6.404/1976, art. 193, § 2º'],
      ['O ágio na emissão de ações é registrado como receita na demonstração do resultado.', 'E', 'O correto seria: é reserva de capital, diretamente no patrimônio líquido, sem passar pelo resultado.', 'Lei 6.404/1976, art. 182, § 1º']
    ],
    'cg-investimentos': [
      ['O investimento em controlada é avaliado pelo método da equivalência patrimonial no balanço individual da controladora.', 'C', 'A mesma regra vale para as coligadas.', 'Lei 6.404/1976, art. 248'],
      ['Presume-se influência significativa quando a investidora tem 20% ou mais dos votos conferidos pelo capital da investida, sem controlá-la.', 'C', 'A presunção admite prova em contrário.', 'Lei 6.404/1976, art. 243, § 5º'],
      ['Na equivalência patrimonial, os dividendos recebidos da investida são registrados como receita da investidora.', 'E', 'O correto seria: eles reduzem o valor do investimento, pois o lucro já foi reconhecido na equivalência.', 'CPC 18']
    ],
    'cg-consolidacao': [
      ['A consolidação apresenta a controladora e suas controladas como se fossem uma única entidade econômica.', 'C', 'Por isso, somam-se os saldos e eliminam-se as operações entre elas.', 'CPC 36'],
      ['Na consolidação, as vendas entre a controladora e a controlada são mantidas, por serem receitas reais de cada empresa.', 'E', 'O correto seria: as operações entre empresas do grupo são eliminadas.', 'CPC 36'],
      ['No balanço consolidado, a participação dos não controladores é apresentada no patrimônio líquido, separada da parte dos controladores.', 'C', 'Ela não é passivo nem fica fora do balanço.', 'CPC 36']
    ],
    'cg-financeiros': [
      ['O valor justo é o preço que seria recebido pela venda de um ativo em transação não forçada entre participantes do mercado.', 'C', 'É um preço de saída, visto pelo mercado, e não pela empresa.', 'CPC 46'],
      ['Preços cotados em mercado ativo para ativos idênticos são informações de nível 3 na hierarquia do valor justo.', 'E', 'O correto seria: são de nível 1, o mais confiável. O nível 3 usa dados não observáveis.', 'CPC 46'],
      ['As perdas de crédito em instrumentos financeiros só são reconhecidas depois que o devedor deixa de pagar.', 'E', 'O correto seria: o modelo é o de perdas esperadas, reconhecidas antes do inadimplemento.', 'CPC 48']
    ],
    'cg-receita': [
      ['A receita de venda só é reconhecida quando o cliente paga.', 'E', 'O correto seria: é reconhecida quando o controle do bem ou serviço é transferido ao cliente, mesmo antes do pagamento.', 'CPC 47'],
      ['A primeira etapa do reconhecimento da receita é identificar o contrato com o cliente.', 'C', 'Depois vêm: obrigações de desempenho, preço, alocação do preço e reconhecimento.', 'CPC 47'],
      ['O arrendatário não registra no balanço os contratos de arrendamento de longo prazo, apenas a despesa mensal.', 'E', 'O correto seria: ele reconhece o ativo de direito de uso e o passivo de arrendamento. A dispensa é só para contratos curtos ou de baixo valor.', 'CPC 06 (R2)']
    ],
    'cg-analise': [
      ['A liquidez corrente é o ativo total dividido pelo passivo circulante.', 'E', 'O correto seria: é o ativo circulante dividido pelo passivo circulante.', 'Análise de balanços'],
      ['A liquidez seca inclui os estoques no numerador.', 'E', 'O correto seria: ela exclui os estoques do ativo circulante.', 'Análise de balanços'],
      ['Se a liquidez corrente for maior que 1, o pagamento à vista de um fornecedor aumenta esse índice.', 'C', 'Exemplo: 200 ÷ 100 = 2. Pagando 50, fica 150 ÷ 50 = 3.', 'Análise de balanços']
    ]
  }
});
