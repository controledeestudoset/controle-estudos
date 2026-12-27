/* Nivelamento — Matemática Financeira. Itens autorais de Certo/Errado. Fórmulas consagradas; contas próprias, conferidas por cálculo.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'mf', conferido: '2026-12-26',
  itens: {
    'mf-juros': [
      ['Nos juros simples, a taxa incide sempre sobre o capital inicial.', 'C', 'Por isso, os juros de cada período são iguais.', 'Definição'],
      ['O capital de R$ 1.000, a juros compostos de 10% ao mês, gera montante de R$ 1.200 em 2 meses.', 'E', 'O correto seria: R$ 1.210. São 1.000 × 1,1².', 'Cálculo'],
      ['Para prazo menor que um período de capitalização, o montante a juros simples é maior que a juros compostos, à mesma taxa.', 'C', 'Só a partir de um período inteiro o composto alcança o simples.', 'Propriedade']
    ],
    'mf-taxas': [
      ['Nos juros simples, 24% ao ano equivalem a 2% ao mês.', 'C', '24% ÷ 12 = 2%.', 'Cálculo'],
      ['A taxa de 20% ao ano, com capitalização semestral, corresponde à taxa efetiva de 21% ao ano.', 'C', '10% ao semestre; 1,1² = 1,21.', 'Cálculo'],
      ['Nos juros compostos, a taxa mensal equivalente a 44% ao bimestre é de 22%.', 'E', 'O correto seria: 20%. Tira-se a raiz: √1,44 = 1,2.', 'Cálculo']
    ],
    'mf-inflacao': [
      ['A taxa real é a que desconta o efeito da inflação.', 'C', 'Ela mostra o ganho de poder de compra.', 'Definição'],
      ['Se a taxa aparente é de 21% e a inflação é de 10%, a taxa real é de 11%.', 'E', 'O correto seria: 10%. Divide-se: 1,21 ÷ 1,10 = 1,10.', 'Cálculo'],
      ['Se a inflação supera a taxa aparente do período, a taxa real é negativa.', 'C', 'O dinheiro cresce menos do que os preços.', 'Propriedade']
    ],
    'mf-descontos': [
      ['No desconto comercial simples, a taxa incide sobre o valor nominal do título.', 'C', 'É o chamado desconto “por fora”.', 'Definição'],
      ['Um título de R$ 1.000, com desconto comercial simples de 2% ao mês e 3 meses de antecipação, tem valor atual de R$ 960.', 'E', 'O correto seria: R$ 940. O desconto é 1.000 × 0,02 × 3 = 60.', 'Cálculo'],
      ['Para o mesmo título, a mesma taxa e o mesmo prazo, o desconto racional simples é maior que o comercial simples.', 'E', 'O correto seria: é menor. O racional incide sobre o valor atual, que é menor que o nominal.', 'Propriedade']
    ],
    'mf-rendas': [
      ['Na renda antecipada, o primeiro pagamento ocorre no fim do primeiro período.', 'E', 'O correto seria: no início do primeiro período. No fim é a renda postecipada.', 'Definição'],
      ['A renda perpétua postecipada de R$ 500 por mês, à taxa de 1% ao mês, tem valor atual de R$ 50.000.', 'C', 'Parcela ÷ taxa = 500 ÷ 0,01.', 'Cálculo'],
      ['Com a mesma parcela, a mesma taxa e o mesmo número de pagamentos, o valor atual da renda antecipada é igual ao da postecipada dividido por (1 + i).', 'E', 'O correto seria: multiplicado por (1 + i). Receber antes vale mais.', 'Propriedade']
    ],
    'mf-amortizacao': [
      ['No SAC, as prestações são constantes.', 'E', 'O correto seria: a amortização é constante, e as prestações diminuem.', 'Definição'],
      ['Uma dívida de R$ 10.000 paga em 10 parcelas mensais pelo SAC, a 2% ao mês, tem primeira prestação de R$ 1.200.', 'C', 'Amortização de 1.000 mais juros de 200.', 'Cálculo'],
      ['No sistema Price, à taxa de 10% ao período, se a primeira amortização é de R$ 500, a segunda é de R$ 550.', 'C', 'Cada amortização é a anterior vezes (1 + i).', 'Cálculo']
    ],
    'mf-vpl': [
      ['A TIR é a taxa que torna o VPL igual a zero.', 'C', 'É a taxa que iguala entradas e saídas a valor de hoje.', 'Definição'],
      ['Um projeto que exige R$ 1.000 hoje e devolve apenas R$ 1.210 em 2 anos tem VPL positivo à taxa de 10% ao ano.', 'E', 'O correto seria: VPL igual a zero. Hoje, 1.210 ÷ 1,21 = 1.000.', 'Cálculo'],
      ['O payback simples considera o valor do dinheiro no tempo.', 'E', 'O correto seria: ele só soma os valores até recuperar o investimento. Quem considera o tempo é o payback descontado.', 'Definição']
    ]
  }
});
