/* Nivelamento — Direito Administrativo. Itens autorais de Certo/Errado. Leis e CF conferidas no Planalto em 26/12/2026.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'adm', conferido: '2026-12-26',
  itens: {
    'adm-regime': [
      ['Legalidade, impessoalidade, moralidade, publicidade e eficiência são princípios expressos da Administração na Constituição.', 'C', 'Formam a sigla LIMPE.', 'CF, art. 37, caput'],
      ['Pelo princípio da legalidade, o administrador pode fazer tudo o que a lei não proíbe.', 'E', 'O correto seria: o administrador só pode fazer o que a lei autoriza. Fazer o que não é proibido é liberdade do particular.', 'CF, art. 37; doutrina'],
      ['A nomeação de parente de autoridade para cargo em comissão no mesmo órgão só é vedada se houver lei que a proíba.', 'E', 'O correto seria: a vedação ao nepotismo decorre diretamente da Constituição e dispensa lei formal.', 'STF, Súmula Vinculante 13']
    ],
    'adm-organizacao': [
      ['A autarquia é pessoa jurídica de direito público que integra a Administração indireta.', 'C', 'Ela tem personalidade própria e exerce atividade típica do Estado.', 'Decreto-Lei 200/1967'],
      ['A criação de ministério é exemplo de descentralização.', 'E', 'O correto seria: é desconcentração, pois ministério é órgão, sem personalidade jurídica própria.', 'Doutrina'],
      ['A empresa pública é criada diretamente pela lei específica.', 'E', 'O correto seria: a lei específica autoriza a instituição da empresa pública. Quem é criada pela lei é a autarquia.', 'CF, art. 37, XIX']
    ],
    'adm-terceiro': [
      ['As entidades do terceiro setor integram a Administração indireta.', 'E', 'O correto seria: são entidades privadas, sem fins lucrativos, que colaboram com o Estado, fora da Administração.', 'Doutrina'],
      ['A Organização Social firma contrato de gestão, e a OSCIP firma termo de parceria.', 'C', 'É a diferença mais cobrada entre as duas qualificações.', 'Leis 9.637/1998 e 9.790/1999'],
      ['A outorga da qualificação de OSCIP é ato vinculado ao cumprimento dos requisitos legais.', 'C', 'Já a qualificação como Organização Social é tratada como discricionária.', 'Lei 9.790/1999, art. 1º, § 2º']
    ],
    'adm-poderes': [
      ['A multa aplicada a restaurante por falta de higiene decorre do poder de polícia.', 'C', 'O poder de polícia limita atividades em favor do interesse público.', 'CTN, art. 78'],
      ['A demissão de servidor por falta grave decorre do poder de polícia.', 'E', 'O correto seria: decorre do poder disciplinar, que alcança quem tem vínculo específico com a Administração.', 'Doutrina'],
      ['O agente que pratica ato dentro de sua competência, mas com finalidade diversa da pública, age com excesso de poder.', 'E', 'O correto seria: age com desvio de poder, ou de finalidade. O excesso ocorre quando ele ultrapassa a competência.', 'Doutrina; Lei 4.717/1965, art. 2º']
    ],
    'adm-atos': [
      ['A Administração pode anular os próprios atos quando ilegais.', 'C', 'É a autotutela, que também permite revogar atos inconvenientes.', 'STF, Súmula 473'],
      ['A revogação do ato administrativo produz efeitos retroativos.', 'E', 'O correto seria: a revogação produz efeitos dali para a frente. A anulação é que retroage, em regra.', 'Doutrina'],
      ['O Poder Judiciário, no exercício da função jurisdicional, pode anular ato administrativo ilegal, mas não pode revogá-lo.', 'C', 'Revogar é juízo de conveniência, próprio de quem praticou o ato.', 'Doutrina']
    ],
    'adm-processo': [
      ['No processo administrativo federal, a interposição de recurso depende, em regra, de caução.', 'E', 'O correto seria: independe de caução, salvo exigência legal. O STF também considera inconstitucional exigir depósito prévio.', 'Lei 9.784/1999, art. 56, § 2º'],
      ['A decisão de recurso administrativo não pode ser objeto de delegação.', 'C', 'Também são indelegáveis os atos normativos e as matérias de competência exclusiva.', 'Lei 9.784/1999, art. 13'],
      ['As decisões adotadas por delegação consideram-se editadas pelo delegante.', 'E', 'O correto seria: consideram-se editadas pelo delegado.', 'Lei 9.784/1999, art. 14, § 3º']
    ],
    'adm-licitacoes': [
      ['O pregão é a modalidade obrigatória para adquirir bens e serviços comuns.', 'C', 'O critério é o menor preço ou o maior desconto.', 'Lei 14.133/2021, art. 6º, XLI'],
      ['A licitação é dispensável quando a competição é inviável.', 'E', 'O correto seria: ela é inexigível. Na dispensa, a competição seria possível.', 'Lei 14.133/2021, art. 74'],
      ['É inexigível a licitação para contratar serviço de publicidade com empresa de notória especialização.', 'E', 'O correto seria: a lei veda a inexigibilidade para serviços de publicidade e divulgação.', 'Lei 14.133/2021, art. 74, III']
    ],
    'adm-contratos': [
      ['A Administração pode modificar unilateralmente o contrato administrativo, nos limites da lei.', 'C', 'É uma das prerrogativas da Administração, respeitados os direitos do contratado.', 'Lei 14.133/2021, art. 104, I'],
      ['O contratado é obrigado a aceitar acréscimos de até 25% do valor inicial atualizado do contrato, nas mesmas condições.', 'C', 'Na reforma de edifício ou de equipamento, o limite para acréscimos sobe para 50%.', 'Lei 14.133/2021, art. 125'],
      ['As cláusulas econômico-financeiras do contrato podem ser alteradas pela Administração sem a concordância do contratado.', 'E', 'O correto seria: elas não podem ser alteradas sem a prévia concordância do contratado.', 'Lei 14.133/2021, art. 104, § 1º']
    ],
    'adm-servicos': [
      ['A concessão de serviço público depende de licitação.', 'C', 'As modalidades são a concorrência e o diálogo competitivo.', 'Lei 8.987/1995, art. 2º, II'],
      ['A caducidade é a retomada do serviço, durante a concessão, por motivo de interesse público.', 'E', 'O correto seria: isso é encampação, que exige lei autorizativa e indenização prévia. A caducidade decorre de inexecução do contrato.', 'Lei 8.987/1995, arts. 37 e 38'],
      ['Na concessão patrocinada, o parceiro privado recebe tarifa dos usuários e, adicionalmente, contraprestação pecuniária do parceiro público.', 'C', 'Na concessão administrativa, a própria Administração é a usuária do serviço.', 'Lei 11.079/2004, art. 2º']
    ],
    'adm-agentes': [
      ['O servidor nomeado para cargo efetivo adquire estabilidade após três anos de efetivo exercício, com avaliação especial de desempenho.', 'C', 'A avaliação é condição para adquirir a estabilidade.', 'CF, art. 41, caput e § 4º'],
      ['O prazo para a posse é de quinze dias, contados da publicação do ato de provimento.', 'E', 'O correto seria: são trinta dias para a posse. Quinze dias é o prazo para entrar em exercício, contado da posse.', 'Lei 8.112/1990, arts. 13 e 15'],
      ['Reversão é o retorno do servidor estável ao cargo após a invalidação de sua demissão.', 'E', 'O correto seria: isso é reintegração. Reversão é o retorno à atividade de servidor aposentado.', 'Lei 8.112/1990, arts. 25 e 28']
    ],
    'adm-bens': [
      ['As ruas e as praças são bens públicos dominicais.', 'E', 'O correto seria: são bens de uso comum do povo. Dominicais são os que não têm destinação pública.', 'Código Civil, art. 99, I'],
      ['Os imóveis públicos dominicais podem ser adquiridos por usucapião.', 'E', 'O correto seria: nenhum imóvel público pode ser adquirido por usucapião.', 'CF, art. 183, § 3º; STF, Súmula 340'],
      ['Os bens de uso especial são inalienáveis enquanto conservarem essa qualificação.', 'C', 'Com a desafetação, eles passam a dominicais e podem ser vendidos, conforme a lei.', 'Código Civil, arts. 100 e 101']
    ],
    'adm-intervencao': [
      ['Na requisição administrativa por iminente perigo público, a indenização é posterior e só é devida se houver dano.', 'C', 'O perigo não permite esperar. Por isso, a indenização é ulterior.', 'CF, art. 5º, XXV'],
      ['A servidão administrativa transfere a propriedade do bem ao Poder Público.', 'E', 'O correto seria: a servidão só limita o uso do bem. Quem transfere a propriedade é a desapropriação.', 'Doutrina'],
      ['A propriedade em que for encontrada cultura ilegal de plantas psicotrópicas é desapropriada mediante indenização em títulos da dívida agrária.', 'E', 'O correto seria: ela é expropriada sem qualquer indenização.', 'CF, art. 243']
    ],
    'adm-responsabilidade': [
      ['O Estado só responde pelos danos causados por seus agentes se a vítima provar dolo ou culpa.', 'E', 'O correto seria: a responsabilidade é objetiva, sem prova de dolo ou culpa.', 'CF, art. 37, § 6º'],
      ['O direito de regresso do Estado contra o agente independe de dolo ou culpa.', 'E', 'O correto seria: o regresso só cabe se o agente tiver agido com dolo ou culpa.', 'CF, art. 37, § 6º'],
      ['A empresa privada concessionária de transporte público responde objetivamente pelos danos causados a terceiros não usuários do serviço.', 'C', 'A Constituição fala em terceiros, sem distinguir o usuário do não usuário.', 'CF, art. 37, § 6º; STF, RE 591.874']
    ],
    'adm-controle': [
      ['O controle externo da Administração federal cabe ao Congresso Nacional, com o auxílio do Tribunal de Contas da União.', 'C', 'O TCU auxilia, mas não é subordinado ao Congresso.', 'CF, art. 71'],
      ['O Tribunal de Contas da União julga as contas do Presidente da República.', 'E', 'O correto seria: ele aprecia essas contas, com parecer prévio. Quem julga é o Congresso Nacional.', 'CF, arts. 49, IX, e 71, I'],
      ['O controle judicial dos atos administrativos alcança a legalidade, mas não permite ao juiz substituir o administrador no juízo de conveniência e oportunidade.', 'C', 'O mérito cabe à Administração, desde que respeitados a lei e os princípios.', 'Doutrina']
    ],
    'adm-improbidade': [
      ['O ato de improbidade administrativa pode ser praticado com culpa grave.', 'E', 'O correto seria: exige-se dolo. A forma culposa foi retirada da lei em 2021.', 'Lei 8.429/1992, art. 1º'],
      ['O particular que concorre dolosamente para o ato de improbidade também pode ser responsabilizado.', 'C', 'A lei alcança quem, mesmo não sendo agente público, induz ou concorre dolosamente para o ato.', 'Lei 8.429/1992, art. 3º'],
      ['A ação de improbidade prescreve em cinco anos, contados do término do mandato.', 'E', 'O correto seria: prescreve em oito anos, contados da ocorrência do fato ou, se permanente a infração, do dia em que ela cessou.', 'Lei 8.429/1992, art. 23']
    ],
    'adm-lai': [
      ['Quem pede informação de interesse público a um órgão precisa explicar o motivo do pedido.', 'E', 'O correto seria: é vedado exigir os motivos do pedido.', 'Lei 12.527/2011, art. 10, § 3º'],
      ['Não sendo possível o acesso imediato, o órgão tem até vinte dias para responder, prorrogáveis por mais dez.', 'C', 'A prorrogação precisa de justificativa expressa, comunicada ao requerente.', 'Lei 12.527/2011, art. 11'],
      ['O prazo máximo de sigilo da informação classificada como secreta é de vinte e cinco anos.', 'E', 'O correto seria: secreta, quinze anos. Vinte e cinco é o prazo da ultrassecreta, e cinco, o da reservada.', 'Lei 12.527/2011, art. 24, § 1º']
    ]
  }
});
