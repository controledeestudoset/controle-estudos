/* Nivelamento — Direito Tributário. Itens autorais de Certo/Errado. CF, CTN (com a LC 236/2026), LC 123 e Lei 8.137 conferidos no Planalto em 26/12/2026.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'trib', conferido: '2026-12-26',
  itens: {
    'trib-tributos': [
      ['A multa por infração de trânsito é um tributo, pois é prestação pecuniária compulsória.', 'E', 'O correto seria: não é tributo, porque multa é sanção de ato ilícito.', 'CTN, art. 3º'],
      ['A taxa pode ser cobrada pela utilização potencial de serviço público específico e divisível, posto à disposição do contribuinte.', 'C', 'Não é preciso usar o serviço. Basta que ele esteja à disposição, nos casos de uso compulsório.', 'CTN, arts. 77 e 79'],
      ['A União pode instituir, por lei complementar, empréstimo compulsório para investimento público urgente e de relevante interesse nacional, sem observar a anterioridade.', 'E', 'O correto seria: no caso de investimento, a anterioridade deve ser observada. A dispensa é para guerra externa e calamidade.', 'CF, art. 148, II']
    ],
    'trib-principios': [
      ['É vedado exigir ou aumentar tributo sem lei que o estabeleça.', 'C', 'É o princípio da legalidade.', 'CF, art. 150, I'],
      ['A atualização monetária da base de cálculo do tributo equivale a aumento e exige lei.', 'E', 'O correto seria: a simples atualização pelo índice oficial não é majoração. Só o reajuste acima da inflação exige lei.', 'CTN, art. 97, § 2º'],
      ['O aumento do imposto de renda deve respeitar a anterioridade anual, mas não a noventena.', 'C', 'O IR é exceção apenas à anterioridade de noventa dias.', 'CF, art. 150, § 1º']
    ],
    'trib-imunidades': [
      ['A União não pode cobrar imposto de renda sobre a arrecadação própria de um Município.', 'C', 'É a imunidade recíproca: um ente não cobra imposto sobre patrimônio, renda ou serviços do outro.', 'CF, art. 150, VI, “a”'],
      ['A imunidade recíproca impede que o Município cobre taxa de coleta de lixo de prédio da União.', 'E', 'O correto seria: a taxa pode ser cobrada, pois essa imunidade alcança só impostos.', 'CF, art. 150, VI'],
      ['O imóvel de partido político alugado a terceiro perde a imunidade ao IPTU, qualquer que seja a destinação do aluguel.', 'E', 'O correto seria: a imunidade permanece se o aluguel for aplicado nas atividades da entidade.', 'STF, Súmula Vinculante 52']
    ],
    'trib-competencia': [
      ['A competência para instituir tributo pode ser delegada por lei a outro ente.', 'E', 'O correto seria: a competência é indelegável. O que se pode atribuir a outro são funções como arrecadar e fiscalizar.', 'CTN, art. 7º'],
      ['Se um Município não instituir o ISS, o Estado pode instituí-lo no lugar dele.', 'E', 'O correto seria: o não exercício da competência não a transfere a outro ente.', 'CTN, art. 8º'],
      ['Os impostos residuais da União exigem lei complementar, devem ser não cumulativos e não podem repetir fato gerador ou base de cálculo dos impostos discriminados na Constituição.', 'C', 'São os três requisitos da competência residual.', 'CF, art. 154, I']
    ],
    'trib-legislacao': [
      ['A expressão “legislação tributária” abrange leis, tratados, decretos e normas complementares.', 'C', 'É um conceito mais amplo que o de lei.', 'CTN, art. 96'],
      ['Interpreta-se literalmente a legislação que trata de outorga de isenção.', 'C', 'A mesma regra vale para suspensão, exclusão e dispensa de obrigação acessória.', 'CTN, art. 111'],
      ['A lei que reduz a alíquota de um tributo retroage para beneficiar fato gerador ainda não julgado definitivamente.', 'E', 'O correto seria: a retroação benéfica alcança infrações e penalidades. A alíquota é a do tempo do fato gerador.', 'CTN, arts. 106, II, e 144']
    ],
    'trib-obrigacao': [
      ['A entrega de declaração ao Fisco é exemplo de obrigação tributária acessória.', 'C', 'É uma obrigação de fazer, no interesse da arrecadação ou da fiscalização.', 'CTN, art. 113, § 2º'],
      ['O contrato que atribui ao inquilino o pagamento do IPTU, em regra, impede a Fazenda de cobrar o proprietário.', 'E', 'O correto seria: o contrato vale entre as partes, mas não pode ser oposto à Fazenda, salvo lei em contrário.', 'CTN, art. 123'],
      ['Sendo suspensiva a condição, o negócio reputa-se perfeito e acabado, para fins tributários, desde o implemento da condição.', 'C', 'Na resolutória, vale o momento da celebração.', 'CTN, art. 117']
    ],
    'trib-responsabilidade': [
      ['O responsável tributário tem relação pessoal e direta com o fato gerador.', 'E', 'O correto seria: essa é a característica do contribuinte. O responsável é obrigado por disposição expressa de lei.', 'CTN, art. 121'],
      ['Quem compra um imóvel com IPTU atrasado, em regra, responde pela dívida, salvo se constar do título a prova da quitação.', 'C', 'O crédito se sub-roga na pessoa do adquirente.', 'CTN, art. 130'],
      ['O sócio-gerente responde pessoalmente pelo tributo da sociedade pelo simples fato de a empresa não ter pago.', 'E', 'O correto seria: é preciso ato com excesso de poderes ou infração de lei, contrato social ou estatuto. O mero inadimplemento não basta.', 'CTN, art. 135; STJ, Súmula 430']
    ],
    'trib-credito': [
      ['O crédito tributário é constituído pelo lançamento, atividade privativa da autoridade administrativa.', 'C', 'A atividade é vinculada e obrigatória.', 'CTN, art. 142'],
      ['O lançamento rege-se pela lei vigente na data em que a autoridade o realiza.', 'E', 'O correto seria: rege-se pela lei vigente na data do fato gerador, ainda que depois modificada ou revogada.', 'CTN, art. 144'],
      ['Aplica-se ao lançamento a lei posterior ao fato gerador que tenha ampliado os poderes de investigação do Fisco.', 'C', 'É exceção à regra da lei do fato gerador, pois a norma é de procedimento.', 'CTN, art. 144, § 1º']
    ],
    'trib-suspensao': [
      ['O parcelamento suspende a exigibilidade do crédito tributário.', 'C', 'Enquanto estiver em dia, a Fazenda não pode cobrar.', 'CTN, art. 151'],
      ['O depósito de metade do valor cobrado suspende a exigibilidade de todo o crédito tributário.', 'E', 'O correto seria: só o depósito do montante integral, e em dinheiro, suspende a exigibilidade.', 'CTN, art. 151, II; STJ, Súmula 112'],
      ['A suspensão da exigibilidade do crédito dispensa o cumprimento das obrigações acessórias ligadas à obrigação principal suspensa.', 'E', 'O correto seria: as obrigações acessórias continuam exigíveis.', 'CTN, art. 151, § 1º']
    ],
    'trib-extincao': [
      ['O pagamento é causa de suspensão do crédito tributário.', 'E', 'O correto seria: o pagamento extingue o crédito. Suspendem, por exemplo, a moratória e o parcelamento.', 'CTN, arts. 151 e 156'],
      ['A isenção e a anistia são causas de extinção do crédito tributário.', 'E', 'O correto seria: são causas de exclusão do crédito.', 'CTN, art. 175'],
      ['É vedada a compensação com tributo objeto de contestação judicial pelo contribuinte, antes do trânsito em julgado da decisão.', 'C', 'O crédito do contribuinte ainda é incerto até o fim do processo.', 'CTN, art. 170-A']
    ],
    'trib-exclusao': [
      ['Excluem o crédito tributário a isenção e a anistia.', 'C', 'São as duas únicas hipóteses de exclusão no CTN.', 'CTN, art. 175'],
      ['A anistia abrange as infrações cometidas antes e depois da vigência da lei que a concede.', 'E', 'O correto seria: abrange só as infrações cometidas antes da vigência da lei.', 'CTN, art. 180'],
      ['Salvo disposição de lei em contrário, a isenção alcança as taxas e os tributos criados depois de sua concessão.', 'E', 'O correto seria: em regra, ela não se estende às taxas, às contribuições de melhoria nem aos tributos instituídos depois.', 'CTN, art. 177']
    ],
    'trib-garantias': [
      ['Fora da falência, o crédito tributário prefere a qualquer outro, ressalvados os créditos trabalhistas e os de acidente de trabalho.', 'C', 'É a regra geral de preferência.', 'CTN, art. 186'],
      ['Presume-se fraudulenta a venda de bens por devedor com débito tributário inscrito em dívida ativa, mesmo que ele reserve bens suficientes para pagar.', 'E', 'O correto seria: a presunção não se aplica se forem reservados bens ou rendas suficientes para o pagamento da dívida.', 'CTN, art. 185'],
      ['Na falência, a multa tributária prefere apenas aos créditos subordinados.', 'C', 'O tributo tem posição melhor que a da multa.', 'CTN, art. 186, parágrafo único, III']
    ],
    'trib-administracao': [
      ['A dívida regularmente inscrita goza de presunção absoluta de certeza e liquidez.', 'E', 'O correto seria: a presunção é relativa e pode ser afastada por prova inequívoca.', 'CTN, art. 204'],
      ['Tem os mesmos efeitos da certidão negativa a que indica crédito com a exigibilidade suspensa.', 'C', 'É a certidão positiva com efeitos de negativa. Vale também para crédito não vencido e para cobrança com penhora efetivada.', 'CTN, art. 206'],
      ['O sigilo fiscal impede a Fazenda Pública de divulgar informações sobre inscrições em dívida ativa.', 'E', 'O correto seria: a divulgação de inscrições em dívida ativa não é vedada.', 'CTN, art. 198, § 3º, II']
    ],
    'trib-uniao': [
      ['Compete aos Municípios instituir o imposto sobre a propriedade territorial rural.', 'E', 'O correto seria: o ITR é da União. O Município pode optar por fiscalizá-lo e cobrá-lo.', 'CF, art. 153, VI'],
      ['O Poder Executivo pode alterar as alíquotas do imposto de renda por decreto, nos limites da lei.', 'E', 'O correto seria: essa faculdade vale para II, IE, IPI e IOF. O imposto de renda depende de lei.', 'CF, art. 153, § 1º'],
      ['O Imposto Seletivo incide uma única vez sobre o bem ou serviço e não alcança as exportações.', 'C', 'Ele recai sobre bens e serviços prejudiciais à saúde ou ao meio ambiente.', 'CF, art. 153, § 6º']
    ],
    'trib-estados': [
      ['O IPVA é imposto de competência dos Estados e do Distrito Federal.', 'C', 'Metade da arrecadação pertence ao Município onde o veículo é licenciado.', 'CF, arts. 155, III, e 158, III'],
      ['O ITCMD é cobrado na venda de imóvel entre particulares.', 'E', 'O correto seria: na venda, que é onerosa, incide o ITBI, municipal. O ITCMD incide sobre herança e doação.', 'CF, arts. 155, I, e 156, II'],
      ['O ICMS não incide na importação feita por pessoa física que não seja contribuinte habitual do imposto.', 'E', 'O correto seria: incide, ainda que o importador não seja contribuinte habitual e qualquer que seja a finalidade do bem.', 'CF, art. 155, § 2º, IX, “a”']
    ],
    'trib-municipios': [
      ['O ISS é imposto de competência estadual.', 'E', 'O correto seria: é municipal, assim como o IPTU e o ITBI.', 'CF, art. 156'],
      ['O IPTU pode ser progressivo em razão do valor do imóvel e ter alíquotas diferentes conforme a localização e o uso.', 'C', 'Essa progressividade é diferente daquela no tempo, usada como sanção.', 'CF, art. 156, § 1º'],
      ['Cabe à lei municipal fixar as alíquotas máximas e mínimas do ISS.', 'E', 'O correto seria: cabe à lei complementar fixar as alíquotas máximas e mínimas.', 'CF, art. 156, § 3º, I']
    ],
    'trib-reforma': [
      ['O IBS é um imposto de competência exclusiva da União.', 'E', 'O correto seria: a competência é compartilhada entre Estados, Distrito Federal e Municípios. Da União é a CBS.', 'CF, arts. 156-A e 195, V'],
      ['O IBS pertence ao ente de destino das operações, e não ao de origem.', 'C', 'É uma das principais mudanças em relação ao ICMS.', 'CF, art. 156-A, § 4º, II'],
      ['O ICMS e o ISS ficam extintos a partir de 2027, com a entrada em vigor da CBS.', 'E', 'O correto seria: ICMS e ISS diminuem de 2029 a 2032 e são extintos em 2033.', 'ADCT, arts. 128 e 129']
    ],
    'trib-reparticao': [
      ['Pertencem ao Município 50% da arrecadação do IPVA dos veículos nele licenciados.', 'C', 'A outra metade fica com o Estado.', 'CF, art. 158, III'],
      ['O imposto de renda retido na fonte sobre a remuneração dos servidores estaduais pertence à União.', 'E', 'O correto seria: pertence ao próprio Estado que paga a remuneração.', 'CF, art. 157, I'],
      ['O Município que optar por fiscalizar e cobrar o ITR fica com a totalidade da arrecadação dos imóveis nele situados.', 'C', 'Sem a opção, ele fica com 50%.', 'CF, art. 158, II']
    ],
    'trib-simples': [
      ['A empresa de pequeno porte é a que tem receita bruta anual superior a R$ 360 mil e de até R$ 4,8 milhões.', 'C', 'Até R$ 360 mil, é microempresa.', 'LC 123/2006, art. 3º'],
      ['O recolhimento pelo Simples Nacional abrange o imposto sobre a importação.', 'E', 'O correto seria: o imposto de importação é pago à parte, assim como o IOF e o ITR.', 'LC 123/2006, art. 13, § 1º'],
      ['Para o recolhimento do ICMS e do ISS dentro do Simples Nacional, o limite de receita bruta é menor que o geral.', 'C', 'O limite geral é de R$ 4,8 milhões. Para ICMS e ISS, é de R$ 3,6 milhões.', 'LC 123/2006, art. 13-A']
    ],
    'trib-crimes': [
      ['Falsificar nota fiscal para reduzir tributo é crime contra a ordem tributária.', 'C', 'É uma das condutas do art. 1º, com pena de reclusão de 2 a 5 anos e multa.', 'Lei 8.137/1990, art. 1º, III'],
      ['Omitir informação às autoridades fazendárias, com supressão de tributo, já configura crime material antes do lançamento definitivo.', 'E', 'O correto seria: esse crime não se tipifica antes do lançamento definitivo do tributo.', 'STF, Súmula Vinculante 24'],
      ['O fiscal que exige vantagem indevida para deixar de lançar tributo responde por crime funcional previsto na lei dos crimes contra a ordem tributária.', 'C', 'É o art. 3º, que trata dos crimes praticados por funcionários públicos.', 'Lei 8.137/1990, art. 3º, II']
    ]
  }
});
