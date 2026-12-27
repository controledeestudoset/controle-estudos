/* Nivelamento — Economia e Finanças Públicas. Itens autorais de Certo/Errado. Teoria consagrada; contas próprias, conferidas por cálculo.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'eco', conferido: '2026-12-26',
  itens: {
    'eco-demanda': [
      ['Em regra, quando o preço de um bem sobe, a quantidade demandada cai.', 'C', 'É a lei da demanda.', 'Definição'],
      ['Preço máximo fixado acima do equilíbrio causa falta de produto.', 'E', 'O correto seria: não tem efeito. Ele só causa escassez se ficar abaixo do equilíbrio.', 'Definição'],
      ['Com Qd = 100 − 2P e Qo = 3P, o preço de equilíbrio é 20.', 'C', '100 − 2P = 3P, então 5P = 100.', 'Cálculo']
    ],
    'eco-elasticidade': [
      ['Demanda elástica é a que quase não reage ao preço.', 'E', 'O correto seria: elástica é a que reage muito. A que reage pouco é inelástica.', 'Definição'],
      ['Se o preço sobe 10% e a quantidade demandada cai 5%, a demanda é inelástica.', 'C', '5% ÷ 10% = 0,5, menor que 1.', 'Cálculo'],
      ['Se a demanda é inelástica, aumentar o preço reduz a receita do vendedor.', 'E', 'O correto seria: aumenta a receita. A quantidade cai menos do que o preço sobe.', 'Definição']
    ],
    'eco-consumidor': [
      ['A restrição orçamentária mostra o que o consumidor pode comprar com sua renda.', 'C', 'Depende da renda e dos preços.', 'Definição'],
      ['Se a renda dobra e os preços não mudam, a reta orçamentária fica mais inclinada.', 'E', 'O correto seria: ela se desloca para fora, com a mesma inclinação. A inclinação depende dos preços.', 'Definição'],
      ['Em curvas de indiferença usuais, no ponto ótimo, a taxa marginal de substituição é igual à razão entre os preços.', 'C', 'A curva de indiferença toca a reta orçamentária.', 'Definição']
    ],
    'eco-producao': [
      ['Custo fixo não muda com a quantidade produzida, no curto prazo.', 'C', 'Um exemplo é o aluguel.', 'Definição'],
      ['Com custo fixo de 100 e custo variável de 5 por unidade, o custo total de 20 unidades é 200.', 'C', '100 + 5 × 20 = 200.', 'Cálculo'],
      ['Quando o custo marginal é menor que o custo médio, o custo médio está subindo.', 'E', 'O correto seria: está caindo. O marginal abaixo puxa a média para baixo.', 'Propriedade']
    ],
    'eco-mercados': [
      ['Na concorrência perfeita, cada empresa escolhe livremente o preço de mercado.', 'E', 'O correto seria: cada uma aceita o preço de mercado. São muitas, e o produto é igual.', 'Definição'],
      ['Oligopólio é o mercado dominado por poucas empresas.', 'C', 'A decisão de uma afeta as outras.', 'Definição'],
      ['O monopolista que maximiza o lucro produz a quantidade em que a receita marginal é igual ao custo marginal.', 'C', 'Como o preço fica acima do custo marginal, produz menos que a concorrência.', 'Definição']
    ],
    'eco-contas': [
      ['O PIB mede os bens e serviços finais produzidos no país em um período.', 'C', 'Só os finais, para não contar duas vezes.', 'Definição'],
      ['Com consumo 60, investimento 20, gasto do governo 15, exportação 10 e importação 5, o PIB é 110.', 'E', 'O correto seria: 100. A importação é subtraída: 60 + 20 + 15 + 10 − 5.', 'Cálculo'],
      ['Se os residentes enviam ao exterior mais renda do que recebem, o PNB é menor que o PIB.', 'C', 'PNB = PIB − renda líquida enviada ao exterior.', 'Definição']
    ],
    'eco-moeda': [
      ['Uma função da moeda é servir de meio de troca.', 'C', 'As outras são unidade de conta e reserva de valor.', 'Definição'],
      ['Quando o Banco Central vende títulos públicos, retira dinheiro da economia.', 'C', 'O comprador entrega moeda. É política contracionista.', 'Definição'],
      ['Aumentar o depósito compulsório aumenta o multiplicador monetário.', 'E', 'O correto seria: diminui. O banco empresta uma parte menor dos depósitos.', 'Definição']
    ],
    'eco-modelos': [
      ['No modelo keynesiano, o gasto do governo não afeta a produção no curto prazo.', 'E', 'O correto seria: afeta. O gasto maior aumenta a demanda e a produção.', 'Definição'],
      ['Se a propensão marginal a consumir é 0,8, em economia fechada e sem tributo sobre a renda, o multiplicador do gasto é 5.', 'C', '1 ÷ (1 − 0,8) = 5.', 'Cálculo'],
      ['No modelo IS-LM, o aumento do gasto público, com a política monetária constante, reduz a taxa de juros.', 'E', 'O correto seria: aumenta a taxa de juros. A curva IS vai para a direita.', 'Definição']
    ],
    'eco-inflacao': [
      ['Inflação é a alta contínua e generalizada dos preços.', 'C', 'A alta de um só produto não é inflação.', 'Definição'],
      ['Pela curva de Phillips de curto prazo, menos desemprego tende a vir com mais inflação.', 'C', 'É uma relação inversa.', 'Definição'],
      ['No modelo de Solow, sem progresso técnico, a poupança maior eleva o nível de renda por trabalhador, mas não a taxa de crescimento de longo prazo.', 'C', 'O crescimento permanente por trabalhador vem do progresso técnico.', 'Definição']
    ],
    'eco-falhas': [
      ['Bem público, em economia, é todo bem produzido pelo governo.', 'E', 'O correto seria: é o bem não rival e não excludente.', 'Definição'],
      ['Com externalidade negativa, o mercado produz menos do que o ideal.', 'E', 'O correto seria: produz mais. Quem polui ignora o custo dos outros.', 'Definição'],
      ['Contratar seguro e passar a cuidar menos do bem é exemplo de risco moral.', 'C', 'A mudança ocorre depois do contrato.', 'Definição']
    ],
    'eco-tributacao': [
      ['Imposto progressivo cobra percentual maior de quem ganha mais.', 'C', 'É ligado à capacidade de pagar.', 'Definição'],
      ['Pela curva de Laffer, a partir de certo ponto, aumentar a alíquota reduz a arrecadação.', 'C', 'A alíquota muito alta desestimula a atividade e estimula a sonegação.', 'Definição'],
      ['O resultado primário inclui os juros da dívida pública.', 'E', 'O correto seria: exclui os juros. O nominal é que os inclui.', 'Definição']
    ],
    'eco-federalismo': [
      ['Descentralizar serviços pode aproximar a decisão das necessidades locais.', 'C', 'Quem está perto conhece melhor a demanda.', 'Definição'],
      ['Transferência condicionada é a que o Município gasta como quiser.', 'E', 'O correto seria: ela vem com uso definido. A livre é a incondicional.', 'Definição'],
      ['A função de estabilizar a economia é, em regra, mais bem exercida pelos Municípios.', 'E', 'O correto seria: pelo governo central. Ele controla a moeda e a política fiscal mais ampla.', 'Definição']
    ]
  }
});
