/* Nivelamento — Administração Financeira e Orçamentária. Itens autorais de Certo/Errado. CF, Lei 4.320 e LRF conferidas no Planalto em 26/12/2026.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'afo', conferido: '2026-12-26',
  itens: {
    'afo-planejamento': [
      ['As leis do plano plurianual, das diretrizes orçamentárias e do orçamento anual são de iniciativa do Poder Executivo.', 'C', 'Os três projetos partem do chefe do Executivo.', 'CF, art. 165, caput'],
      ['As metas e prioridades da administração pública federal são definidas no plano plurianual.', 'E', 'O correto seria: são definidas na LDO. O PPA traz diretrizes, objetivos e metas.', 'CF, art. 165, §§ 1º e 2º'],
      ['O montante da reserva de contingência é definido na própria LOA, com base na receita tributária.', 'E', 'O correto seria: é definido na LDO, com base na receita corrente líquida.', 'LRF, art. 5º, III']
    ],
    'afo-principios': [
      ['Pelo princípio da unidade, a lei orçamentária deve conter todas as receitas e despesas.', 'E', 'O correto seria: isso é a universalidade. A unidade pede um só orçamento por ente.', 'Lei 4.320/1964, arts. 2º a 4º'],
      ['Pelo princípio do orçamento bruto, as receitas são registradas já descontadas das despesas de arrecadação.', 'E', 'O correto seria: receitas e despesas constam pelos totais, vedadas quaisquer deduções.', 'Lei 4.320/1964, art. 6º'],
      ['A autorização na LOA para abrir créditos suplementares não viola o princípio da exclusividade.', 'C', 'É uma das exceções, ao lado da autorização para contratar operações de crédito.', 'CF, art. 165, § 8º']
    ],
    'afo-ciclo': [
      ['O ciclo orçamentário é maior que o exercício financeiro, pois começa na elaboração da proposta e termina no controle.', 'C', 'O exercício vai de 1º de janeiro a 31 de dezembro. O ciclo começa antes e acaba depois.', 'Doutrina; Lei 4.320/1964, art. 34'],
      ['No orçamento-programa, a ênfase está nos objetivos e resultados, e não apenas nos itens de gasto.', 'C', 'No orçamento tradicional, o foco está no que se compra.', 'Doutrina'],
      ['O orçamento de base zero parte dos gastos do ano anterior e apenas corrige os valores pela inflação.', 'E', 'O correto seria: ele exige justificar todos os gastos a cada ciclo. Corrigir o ano anterior é o orçamento incremental.', 'Doutrina']
    ],
    'afo-creditos': [
      ['O crédito suplementar atende a despesa sem dotação na lei orçamentária.', 'E', 'O correto seria: ele reforça dotação já existente. Sem dotação, o crédito é especial.', 'Lei 4.320/1964, art. 41, I'],
      ['A abertura de crédito extraordinário depende de prévia autorização legislativa.', 'E', 'O correto seria: ele dispensa a autorização prévia, por atender a despesas imprevisíveis e urgentes.', 'CF, art. 167, V e § 3º'],
      ['O crédito suplementar autorizado em outubro pode ser reaberto no exercício seguinte, no limite de seu saldo.', 'E', 'O correto seria: só os especiais e os extraordinários podem ser reabertos.', 'CF, art. 167, § 2º']
    ],
    'afo-receita': [
      ['A receita de impostos é classificada como receita de capital.', 'E', 'O correto seria: é receita corrente. Receita de capital é, por exemplo, a de empréstimos.', 'Lei 4.320/1964, art. 11'],
      ['A venda de um prédio público gera receita corrente.', 'E', 'O correto seria: a alienação de bens gera receita de capital.', 'Lei 4.320/1964, art. 11, §§ 2º e 4º'],
      ['O recolhimento é a entrega, pelo contribuinte, dos recursos ao agente arrecadador.', 'E', 'O correto seria: isso é a arrecadação. O recolhimento é a transferência do agente arrecadador para o Tesouro.', 'Doutrina; Lei 4.320/1964, art. 56']
    ],
    'afo-despesa': [
      ['É vedada a realização de despesa sem prévio empenho.', 'C', 'Em casos especiais, a lei pode dispensar a nota de empenho, mas não o empenho.', 'Lei 4.320/1964, art. 60'],
      ['A liquidação consiste no pagamento da despesa ao credor.', 'E', 'O correto seria: a liquidação é a verificação do direito adquirido pelo credor. O pagamento vem depois.', 'Lei 4.320/1964, art. 63'],
      ['O aluguel mensal, de valor fixo e parcelado, é adequado ao empenho global.', 'C', 'O empenho por estimativa serve para montante que não se pode determinar, como a conta de luz.', 'Lei 4.320/1964, art. 60, §§ 2º e 3º']
    ],
    'afo-restos': [
      ['Consideram-se restos a pagar as despesas que não foram empenhadas até 31 de dezembro.', 'E', 'O correto seria: são as despesas empenhadas, mas não pagas até 31 de dezembro.', 'Lei 4.320/1964, art. 36'],
      ['A despesa empenhada e liquidada, mas não paga até 31 de dezembro, é inscrita em restos a pagar não processados.', 'E', 'O correto seria: é inscrita em restos a pagar processados, porque já foi liquidada.', 'Lei 4.320/1964, art. 36'],
      ['Não se concede adiantamento a servidor responsável por dois adiantamentos.', 'C', 'A mesma vedação alcança o servidor em alcance.', 'Lei 4.320/1964, art. 69']
    ],
    'afo-execucao': [
      ['O Poder Executivo estabelece a programação financeira e o cronograma mensal de desembolso até trinta dias após a publicação dos orçamentos.', 'C', 'O objetivo é ajustar o ritmo dos gastos ao da arrecadação.', 'LRF, art. 8º'],
      ['Provisão é a descentralização de créditos entre unidades do mesmo órgão, e destaque é a feita entre órgãos diferentes.', 'C', 'A provisão é interna; o destaque é externo.', 'Doutrina e normas do Siafi'],
      ['O recurso vinculado a uma finalidade pode ser usado livremente, desde que em exercício diferente daquele em que ingressou.', 'E', 'O correto seria: ele só pode atender ao objeto da vinculação, ainda que em exercício diverso.', 'LRF, art. 8º, parágrafo único']
    ],
    'afo-lrf-receita': [
      ['A Lei de Responsabilidade Fiscal exige a instituição, a previsão e a efetiva arrecadação de todos os tributos da competência do ente.', 'C', 'Quem não faz isso quanto aos impostos fica sem transferências voluntárias.', 'LRF, art. 11'],
      ['A verificação que pode levar à limitação de empenho é feita ao final de cada quadrimestre.', 'E', 'O correto seria: é feita ao final de cada bimestre.', 'LRF, art. 9º'],
      ['O cancelamento de débito de valor inferior ao custo de cobrança deve seguir todas as exigências da renúncia de receita.', 'E', 'O correto seria: esse cancelamento está fora das exigências da renúncia de receita.', 'LRF, art. 14, § 3º, II']
    ],
    'afo-lrf-despesa': [
      ['O limite da despesa total com pessoal dos Municípios é de 50% da receita corrente líquida.', 'E', 'O correto seria: 60%, como nos Estados. O limite de 50% é o da União.', 'LRF, art. 19'],
      ['Ultrapassado o limite de despesa com pessoal, o excesso deve ser eliminado nos dois quadrimestres seguintes, com pelo menos um terço no primeiro.', 'C', 'É a regra geral de recondução ao limite.', 'LRF, art. 23'],
      ['Considera-se obrigatória de caráter continuado a despesa corrente fixada por lei para execução em período superior a um exercício.', 'E', 'O correto seria: o período deve ser superior a dois exercícios.', 'LRF, art. 17']
    ],
    'afo-lrf-divida': [
      ['O Relatório Resumido da Execução Orçamentária é publicado até trinta dias após o encerramento de cada bimestre.', 'C', 'O Relatório de Gestão Fiscal é que é quadrimestral, em regra.', 'CF, art. 165, § 3º; LRF, art. 52'],
      ['A operação de crédito por antecipação de receita pode ser feita no último ano do mandato do Prefeito.', 'E', 'O correto seria: ela é proibida no último ano do mandato.', 'LRF, art. 38, IV, “b”'],
      ['Se a dívida consolidada ultrapassar o limite, o ente deve voltar a ele em até três quadrimestres, reduzindo pelo menos 25% do excedente no primeiro.', 'C', 'Não confunda com a despesa de pessoal: dois quadrimestres e um terço no primeiro.', 'LRF, art. 31']
    ]
  }
});
