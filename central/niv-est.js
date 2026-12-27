/* Nivelamento — Estatística. Itens autorais de Certo/Errado. Conceitos consagrados; contas próprias, conferidas por cálculo.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'est', conferido: '2026-12-26',
  itens: {
    'est-posicao': [
      ['A mediana é o valor que mais se repete em um conjunto de dados.', 'E', 'O correto seria: esse é o conceito de moda. A mediana é o valor central dos dados ordenados.', 'Definição'],
      ['Se todos os valores forem multiplicados por 2 e depois somados a 3, uma média de 10 passa a ser 23.', 'C', '10 × 2 + 3 = 23.', 'Cálculo'],
      ['Se 40% de um grupo tem média 5 e os outros 60% têm média 10, a média geral é 7,5.', 'E', 'O correto seria: 8. São 0,4 × 5 + 0,6 × 10 = 2 + 6.', 'Cálculo']
    ],
    'est-dispersao': [
      ['O desvio padrão é a raiz quadrada da variância.', 'C', 'Por isso, ele volta à unidade dos dados.', 'Definição'],
      ['Somar 10 a todos os valores aumenta a variância em 100.', 'E', 'O correto seria: a variância não muda. Somar uma constante só desloca os dados.', 'Propriedade'],
      ['Um conjunto com média 20 e variância 16 tem coeficiente de variação de 20%.', 'C', 'Desvio padrão: √16 = 4. CV: 4 ÷ 20 = 20%.', 'Cálculo']
    ],
    'est-forma': [
      ['No box plot, a linha dentro da caixa indica a mediana.', 'C', 'As bordas da caixa são o primeiro e o terceiro quartis.', 'Definição'],
      ['Na assimetria positiva, a cauda mais longa fica à esquerda.', 'E', 'O correto seria: à direita. A média é puxada para os valores altos.', 'Definição'],
      ['Com Q1 = 10 e Q3 = 18, pelo critério usual de 1,5 vez a amplitude interquartílica, o valor 32 é discrepante.', 'C', 'Limite superior: 18 + 1,5 × 8 = 30. O valor 32 passa dele.', 'Cálculo']
    ],
    'est-combinatoria': [
      ['Quando a ordem dos escolhidos não importa, usa-se combinação.', 'C', 'Uma comissão com Ana e Beto é a mesma que com Beto e Ana.', 'Definição'],
      ['O número de comissões de 3 pessoas que podem ser formadas com 6 candidatos é 120.', 'E', 'O correto seria: 20. São (6 × 5 × 4) ÷ (3 × 2 × 1). O valor 120 conta a ordem.', 'Cálculo'],
      ['A palavra ARARA tem 10 anagramas.', 'C', 'São 5 letras, com A repetido 3 vezes e R, 2 vezes: 5! ÷ (3! × 2!) = 10.', 'Cálculo']
    ],
    'est-probabilidade': [
      ['Se a chance de chover é de 30%, a chance de não chover é de 70%.', 'C', 'São eventos complementares: somam 100%.', 'Definição'],
      ['Se A e B são independentes, com P(A) = 0,5 e P(B) = 0,4, então P(A ∪ B) = 0,9.', 'E', 'O correto seria: 0,7. É preciso descontar a interseção: 0,5 + 0,4 − 0,2.', 'Cálculo'],
      ['Uma máquina A faz 50% das peças, com 2% de defeito, e a B faz 50%, com 8%. Se uma peça tem defeito, a chance de ter vindo da B é de 80%.', 'C', '0,04 ÷ (0,01 + 0,04) = 80%.', 'Cálculo']
    ],
    'est-discretas': [
      ['A distribuição binomial conta o número de sucessos em um número fixo de tentativas independentes.', 'C', 'A probabilidade de sucesso é a mesma em todas.', 'Definição'],
      ['Em uma binomial com 100 tentativas e probabilidade de sucesso de 0,2, a variância é 20.', 'E', 'O correto seria: 16. A variância é 100 × 0,2 × 0,8. O valor 20 é a média.', 'Cálculo'],
      ['Se X segue uma distribuição de Poisson com média 4, o desvio padrão de X é 4.', 'E', 'O correto seria: 2. Na Poisson, a variância é igual à média, e o desvio padrão é √4.', 'Cálculo']
    ],
    'est-continuas': [
      ['A curva da distribuição normal é simétrica em torno da média.', 'C', 'Por isso, média, mediana e moda são iguais.', 'Definição'],
      ['Em uma variável contínua, a probabilidade de ela assumir exatamente um valor específico é zero.', 'C', 'A probabilidade é uma área, e um ponto não tem área.', 'Propriedade'],
      ['Se X é normal com média 50 e variância 25, o valor 60 corresponde a Z = 0,4.', 'E', 'O correto seria: Z = 2. Divide-se pelo desvio padrão, que é 5: (60 − 50) ÷ 5.', 'Cálculo']
    ],
    'est-conjuntas': [
      ['O coeficiente de correlação linear varia de 0 a 1.', 'E', 'O correto seria: de −1 a 1. O sinal mostra o sentido da relação.', 'Definição'],
      ['Se X e Y são independentes, a variância de X + Y é a soma das variâncias.', 'C', 'Na independência, a covariância é zero.', 'Propriedade'],
      ['Se a covariância entre X e Y é zero, então X e Y são necessariamente independentes.', 'E', 'O correto seria: covariância zero só afasta a relação linear. Pode haver outro tipo de dependência.', 'Propriedade']
    ],
    'est-amostragem': [
      ['Na amostragem aleatória simples, todos os elementos têm a mesma chance de serem escolhidos.', 'C', 'É como um sorteio.', 'Definição'],
      ['Na amostragem estratificada, sorteiam-se grupos inteiros e pesquisam-se todos os seus elementos.', 'E', 'O correto seria: isso é a amostragem por conglomerados. Na estratificada, sorteiam-se elementos dentro de cada estrato.', 'Definição'],
      ['Se o tamanho da amostra for multiplicado por 4, o erro padrão da média amostral cai pela metade.', 'C', 'O erro padrão é σ ÷ √n, e √4 = 2.', 'Cálculo']
    ],
    'est-estimacao': [
      ['Um estimador é não viesado quando sua esperança é igual ao parâmetro que ele estima.', 'C', 'Em média, ele acerta o alvo.', 'Definição'],
      ['Mantidos os demais dados, aumentar o nível de confiança estreita o intervalo de confiança.', 'E', 'O correto seria: alarga o intervalo. Mais confiança exige mais margem.', 'Propriedade'],
      ['Com desvio padrão populacional 10, amostra de 25 e Z = 2, a margem de erro para a média é 4.', 'C', '2 × 10 ÷ √25 = 4.', 'Cálculo']
    ],
    'est-hipoteses': [
      ['O erro do tipo I consiste em não rejeitar a hipótese nula quando ela é falsa.', 'E', 'O correto seria: esse é o erro do tipo II. O tipo I é rejeitar a hipótese nula verdadeira.', 'Definição'],
      ['Se o valor-p é 0,03, a hipótese nula é rejeitada ao nível de significância de 5%.', 'C', 'O valor-p é menor que o nível de significância.', 'Regra de decisão'],
      ['O poder do teste é a probabilidade de rejeitar a hipótese nula quando ela é falsa.', 'C', 'É igual a 1 menos a probabilidade do erro do tipo II.', 'Definição']
    ],
    'est-regressao': [
      ['O coeficiente de determinação mostra a parte da variação de Y explicada pelo modelo.', 'C', 'É o R², que vai de 0 a 1 no modelo com intercepto.', 'Definição'],
      ['Na regressão linear simples com correlação de 0,8, o coeficiente de determinação é 0,8.', 'E', 'O correto seria: 0,64. Na regressão simples, R² é o quadrado da correlação.', 'Cálculo'],
      ['A ANOVA de um fator testa a hipótese nula de que as variâncias dos grupos são iguais.', 'E', 'O correto seria: ela testa se as médias dos grupos são iguais. A igualdade de variâncias é uma suposição.', 'Definição']
    ]
  }
});
