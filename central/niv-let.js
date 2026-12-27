/* Nivelamento — Legislação Tributária Estadual. Itens autorais de Certo/Errado. Constituição, LC 24/1975 e LC 87/1996 conferidas no Planalto.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'let', conferido: '2026-12-26',
  itens: {
    'let-constituicao': [
      ['O ICMS é um imposto dos Estados e do Distrito Federal.', 'C', 'Incide na circulação de mercadorias e em alguns serviços.', 'CF, art. 155, II'],
      ['A Constituição obriga o ICMS a ser seletivo.', 'E', 'O correto seria: ele poderá ser seletivo. A obrigação é do IPI.', 'CF, art. 155, § 2º, III'],
      ['Na venda interestadual a consumidor final não contribuinte, quem recolhe a diferença de alíquotas é o remetente.', 'C', 'Se o comprador for contribuinte, é ele quem recolhe.', 'CF, art. 155, § 2º, VIII']
    ],
    'let-convenios': [
      ['Conceder isenção de ICMS depende de acordo entre os Estados e o DF.', 'C', 'O acordo se chama convênio.', 'LC 24/1975, art. 1º'],
      ['A concessão de benefício de ICMS exige decisão unânime dos Estados representados.', 'C', 'A revogação exige quatro quintos dos presentes.', 'LC 24/1975, art. 2º, § 2º'],
      ['O Estado que não se manifesta sobre o convênio no prazo é considerado contrário a ele.', 'E', 'O correto seria: o silêncio vale como ratificação tácita.', 'LC 24/1975, art. 4º']
    ],
    'let-kandir-incidencia': [
      ['O ICMS incide sobre a exportação de mercadorias.', 'E', 'O correto seria: não incide, e o crédito é mantido.', 'LC 87/1996, art. 3º, II'],
      ['O ICMS incide sobre o transporte de carga entre dois Municípios do mesmo Estado.', 'C', 'É transporte intermunicipal.', 'LC 87/1996, art. 2º, II'],
      ['Só é contribuinte do ICMS quem importa mercadoria com habitualidade.', 'E', 'O correto seria: na importação, a habitualidade é dispensada.', 'LC 87/1996, art. 4º, parágrafo único']
    ],
    'let-kandir-base': [
      ['O ICMS integra a própria base de cálculo.', 'C', 'É o chamado cálculo “por dentro”.', 'LC 87/1996, art. 13, § 1º, I'],
      ['O desconto concedido sob condição fica fora da base de cálculo do ICMS.', 'E', 'O correto seria: ele integra a base. Só o incondicional fica fora.', 'LC 87/1996, art. 13, § 1º, II'],
      ['Se a mercadoria que gerou crédito de ICMS for extraviada, o crédito deve ser estornado.', 'C', 'A lei manda estornar no caso de perecimento, deterioração ou extravio.', 'LC 87/1996, art. 21, IV']
    ],
    'let-st': [
      ['Na substituição tributária para frente, o imposto é pago depois de todas as vendas.', 'E', 'O correto seria: é pago antes. Recolhe-se o imposto das operações que ainda vão ocorrer.', 'LC 87/1996, arts. 6º a 8º'],
      ['Se a venda presumida não ocorrer, o contribuinte substituído tem direito à restituição do imposto pago.', 'C', 'Faltou o fato gerador que se presumiu.', 'LC 87/1996, art. 10'],
      ['Se o Fisco não decidir o pedido de restituição em 30 dias, o substituído pode se creditar do valor.', 'E', 'O correto seria: o prazo é de 90 dias.', 'LC 87/1996, art. 10, § 1º']
    ]
  }
});
