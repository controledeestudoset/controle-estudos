/* Nivelamento — Raciocínio Lógico. Itens autorais de Certo/Errado. Regras consagradas; contas próprias, conferidas por cálculo.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'rl', conferido: '2026-12-26',
  itens: {
    'rl-proposicoes': [
      ['A frase “Feche a porta” é uma proposição lógica.', 'E', 'O correto seria: não é proposição. Ordem não pode ser classificada como verdadeira ou falsa.', 'Definição'],
      ['Se P é falsa, a proposição “Se P, então Q” é verdadeira, qualquer que seja o valor de Q.', 'C', 'A condicional só é falsa em V → F.', 'Tabela-verdade'],
      ['A tabela-verdade de (P ∨ Q) → (R ∧ ¬Q) tem 16 linhas.', 'E', 'O correto seria: 8 linhas. São 3 proposições simples diferentes: 2³.', 'Cálculo']
    ],
    'rl-equivalencias': [
      ['A negação de “Ana canta e dança” é “Ana não canta ou não dança”.', 'C', 'Nega as duas partes e troca “e” por “ou”.', 'De Morgan'],
      ['“Se estudo, passo” é equivalente a “Se passo, estudo”.', 'E', 'O correto seria: “Se não passo, não estudo”. É preciso inverter e negar.', 'Contrapositiva'],
      ['A negação de “Se chove, a rua alaga” é “Se não chove, a rua não alaga”.', 'E', 'O correto seria: “Chove e a rua não alaga”.', 'Negação da condicional']
    ],
    'rl-diagramas': [
      ['Se todo auditor é concursado, então todo concursado é auditor.', 'E', 'O correto seria: o “todo” não tem volta. Só se conclui que quem não é concursado não é auditor.', 'Diagramas'],
      ['Se algum médico é músico e todo músico é artista, então algum médico é artista.', 'C', 'O médico que é músico está dentro do conjunto dos artistas.', 'Diagramas'],
      ['Se todo fiscal é atento e algum atento é tímido, então algum fiscal é tímido.', 'E', 'O correto seria: nada se conclui. O atento que é tímido pode não ser fiscal.', 'Diagramas']
    ],
    'rl-argumentos': [
      ['Um argumento é válido quando a conclusão decorre necessariamente das premissas.', 'C', 'Se as premissas forem verdadeiras, a conclusão também será.', 'Definição'],
      ['É válido o argumento: “Se chove, a rua molha. A rua está molhada. Logo, choveu.”', 'E', 'O correto seria: é inválido. A rua pode ter sido molhada de outro modo.', 'Afirmação do consequente'],
      ['Um argumento válido pode ter conclusão falsa.', 'C', 'Isso ocorre se alguma premissa for falsa. A validade trata da forma, e não do conteúdo.', 'Definição']
    ],
    'rl-associacao': [
      ['Ana, Bia e Caio têm profissões diferentes: médico, juiz e professor. Ana não é médica nem juíza. Então, Ana é professora.', 'C', 'Sobra só uma profissão para ela.', 'Dedução'],
      ['Ana é mais velha que Bia, e Caio é mais novo que Bia. Então, Bia é a mais nova dos três.', 'E', 'O correto seria: Caio é o mais novo. A ordem é Ana, Bia e Caio.', 'Dedução'],
      ['Só um entre Ana, Bia e Caio diz a verdade. Ana diz: “Bia mente”. Bia diz: “Caio mente”. Caio diz: “Ana e Bia mentem”. Então, quem diz a verdade é Bia.', 'C', 'Se fosse Ana, Bia mentiria e Caio diria a verdade: seriam dois. Se fosse Caio, a fala de Ana seria verdadeira. Com Bia, só ela acerta.', 'Dedução']
    ],
    'rl-aritmetica': [
      ['O MMC de 4 e 6 é 12.', 'C', '12 é o menor número divisível pelos dois.', 'Cálculo'],
      ['Dois ônibus saem juntos às 8 h. Um sai a cada 12 minutos, e o outro, a cada 18. Eles voltam a sair juntos às 8 h 36 min.', 'C', 'MMC de 12 e 18 = 36.', 'Cálculo'],
      ['Um reservatório de 2,5 m³ comporta 250 litros.', 'E', 'O correto seria: 2.500 litros. Cada metro cúbico tem 1.000 litros.', 'Unidades']
    ],
    'rl-proporcao': [
      ['Um produto de R$ 80 com 25% de desconto passa a custar R$ 60.', 'C', '80 × 0,75 = 60.', 'Cálculo'],
      ['Se 6 pessoas fazem um serviço em 10 dias, 12 pessoas, no mesmo ritmo, fazem em 20 dias.', 'E', 'O correto seria: 5 dias. As grandezas são inversas: o dobro de pessoas leva metade do tempo.', 'Regra de três'],
      ['Um preço que sobe 20% e depois cai 20% volta ao valor inicial.', 'E', 'O correto seria: fica 4% menor. São 1,2 × 0,8 = 0,96.', 'Cálculo']
    ],
    'rl-conjuntos': [
      ['A interseção de {1, 2, 3} e {2, 3, 4} é {2, 3}.', 'C', 'São os elementos comuns aos dois.', 'Definição'],
      ['Em um grupo, 20 pessoas leem jornal, 15 leem revista e 5 leem os dois. Então, 40 pessoas leem pelo menos um deles.', 'E', 'O correto seria: 30. São 20 + 15 − 5.', 'Cálculo'],
      ['Um conjunto com 5 elementos tem 32 subconjuntos, incluindo o vazio e o próprio conjunto.', 'C', 'São 2⁵ = 32.', 'Cálculo']
    ],
    'rl-equacoes': [
      ['A solução da equação 3x − 5 = 10 é x = 5.', 'C', '3x = 15.', 'Cálculo'],
      ['As raízes de x² − 5x + 6 = 0 são −2 e −3.', 'E', 'O correto seria: 2 e 3. A soma das raízes é 5 e o produto é 6.', 'Cálculo'],
      ['Se 2 elevado a x é igual a 32, então log de 32 na base 2 é igual a 5.', 'C', '2⁵ = 32, logo x = 5.', 'Cálculo']
    ],
    'rl-sequencias': [
      ['Na progressão aritmética 3, 7, 11, 15, a razão é 4.', 'C', 'Cada termo é o anterior mais 4.', 'Definição'],
      ['O décimo termo da progressão aritmética 2, 5, 8, … é 32.', 'E', 'O correto seria: 29. São 2 + 9 × 3.', 'Cálculo'],
      ['A soma dos infinitos termos da progressão geométrica 8, 4, 2, 1, … é 16.', 'C', '8 ÷ (1 − 0,5) = 16.', 'Cálculo']
    ],
    'rl-matrizes': [
      ['A área de um triângulo de base 10 e altura 6 é 60.', 'E', 'O correto seria: 30. Base vezes altura, dividido por 2.', 'Cálculo'],
      ['O determinante da matriz com linhas (3, 2) e (4, 5) é 7.', 'C', '3 × 5 − 2 × 4 = 7.', 'Cálculo'],
      ['Se o raio de um círculo dobra, sua área também dobra.', 'E', 'O correto seria: fica 4 vezes maior. O raio entra ao quadrado na fórmula.', 'Propriedade']
    ]
  }
});
