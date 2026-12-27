/* Nivelamento — Contabilidade de Custos. Itens autorais de Certo/Errado. Conceitos consagrados; contas próprias, conferidas por cálculo.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'cc', conferido: '2026-12-26',
  itens: {
    'cc-conceitos': [
      ['O salário do vendedor é custo de produção.', 'E', 'O correto seria: é despesa, porque se liga à venda, e não à produção.', 'Doutrina'],
      ['Quando a produção aumenta, dentro da capacidade instalada, o custo fixo unitário diminui.', 'C', 'O total não muda e é dividido por mais unidades.', 'Doutrina'],
      ['A matéria-prima comprada e ainda não usada é custo do período.', 'E', 'O correto seria: é investimento, em estoque. Vira custo quando é consumida na produção.', 'Doutrina']
    ],
    'cc-apuracao': [
      ['O custo de produção do período reúne material direto, mão de obra direta e custos indiretos de fabricação.', 'C', 'São os três componentes consumidos no período.', 'Doutrina'],
      ['O custo da produção acabada é igual ao custo de produção do período mais o estoque final de produtos em elaboração.', 'E', 'O correto seria: soma-se o estoque inicial em elaboração e subtrai-se o final.', 'Doutrina'],
      ['Com estoque inicial de acabados de R$ 20 mil, produção acabada de R$ 90 mil e estoque final de R$ 30 mil, o custo dos produtos vendidos é de R$ 80 mil.', 'C', '20 + 90 − 30 = 80.', 'Cálculo']
    ],
    'cc-materiais': [
      ['Com preços em alta, o PEPS deixa no estoque as unidades compradas mais recentemente.', 'C', 'Saem primeiro as mais antigas.', 'Doutrina'],
      ['O tempo ocioso normal da mão de obra da fábrica deve ser tratado como perda do período.', 'E', 'O correto seria: a ociosidade normal integra o custo de produção, em geral como custo indireto. A anormal é que vai para o resultado.', 'Doutrina'],
      ['Com 100 unidades a R$ 10 e compra de 300 unidades a R$ 14, a baixa de 200 unidades pela média ponderada soma R$ 2.600.', 'C', 'Média: (1.000 + 4.200) ÷ 400 = 13. Baixa: 200 × 13.', 'Cálculo']
    ],
    'cc-absorcao': [
      ['No custeio variável, o aluguel da fábrica faz parte do custo do estoque.', 'E', 'O correto seria: o custo fixo vai inteiro para o resultado do período.', 'Doutrina'],
      ['Sem estoque inicial, se a produção for maior que as vendas, o lucro por absorção será maior que o do custeio variável, havendo custos fixos.', 'C', 'Parte do custo fixo fica no estoque.', 'Doutrina'],
      ['Sem estoque inicial, com custos fixos de R$ 60 mil, produção de 3.000 unidades e venda de 2.500, os lucros dos dois métodos diferem em R$ 12 mil.', 'E', 'O correto seria: R$ 10 mil. São 60.000 ÷ 3.000 = 20 por unidade, vezes 500 em estoque.', 'Cálculo']
    ],
    'cc-abc': [
      ['No custeio ABC, os custos indiretos são atribuídos primeiro às atividades e depois aos produtos.', 'C', 'Os direcionadores fazem essa ligação.', 'Doutrina'],
      ['No ABC, o direcionador de atividade mostra como os recursos são consumidos pelas atividades.', 'E', 'O correto seria: esse é o direcionador de recursos. O de atividade mostra como os produtos consomem as atividades.', 'Doutrina'],
      ['Na departamentalização, os custos dos departamentos produtivos são rateados aos departamentos de serviços.', 'E', 'O correto seria: é o contrário. Os de serviços são rateados aos produtivos, e destes vão aos produtos.', 'Doutrina']
    ],
    'cc-producao': [
      ['A produção por ordem é típica de produtos padronizados, feitos sem parar.', 'E', 'O correto seria: isso é a produção contínua, por processo. A por ordem atende encomendas ou lotes específicos.', 'Doutrina'],
      ['A receita esperada com a venda de subprodutos é tratada como receita bruta de vendas do produto principal.', 'E', 'O correto seria: ela reduz o custo de produção dos produtos principais.', 'Doutrina'],
      ['Com 800 unidades acabadas e 200 em processo com 50% de acabamento, sem estoque inicial, a produção equivalente é de 900 unidades.', 'C', '800 + 200 × 50% = 900.', 'Cálculo']
    ],
    'cc-cvl': [
      ['A margem de contribuição unitária é o preço de venda menos os custos e despesas variáveis unitários.', 'C', 'Os gastos fixos ficam fora.', 'Doutrina'],
      ['Com gastos fixos de R$ 24 mil e margem de contribuição unitária de R$ 12, o ponto de equilíbrio contábil é de 2.000 unidades.', 'C', '24.000 ÷ 12 = 2.000.', 'Cálculo'],
      ['Quem vende 1.000 unidades e tem ponto de equilíbrio de 800 tem margem de segurança de 25%.', 'E', 'O correto seria: 20%. Divide-se a folga de 200 pelas vendas atuais, de 1.000.', 'Cálculo']
    ],
    'cc-padrao': [
      ['O custo-padrão é o custo efetivamente apurado ao fim do período.', 'E', 'O correto seria: é a meta fixada antes, para comparar com o custo real.', 'Doutrina'],
      ['Se o custo real for maior que o padrão, a variação é desfavorável.', 'C', 'Gastou-se mais do que o previsto.', 'Doutrina'],
      ['Havendo um fator que limita a produção, deve-se priorizar o produto com maior margem de contribuição por unidade desse fator.', 'C', 'A margem unitária sozinha pode enganar.', 'Doutrina']
    ]
  }
});
