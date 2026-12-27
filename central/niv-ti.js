/* Nivelamento — Tecnologia da Informação. Itens autorais de Certo/Errado. LGPD conferida no Planalto; demais itens, conceitos consagrados.
   Para cada assunto do índice, 3 itens na ordem: [fácil, médio, difícil]. Cada item: [frase, 'C' ou 'E', explicação curta, fonte]. */
nivelAdd({
  id: 'ti', conferido: '2026-12-26',
  itens: {
    'ti-redes': [
      ['HTTPS é a versão do HTTP com proteção por criptografia.', 'C', 'Protege os dados entre o navegador e o site.', 'Conceito'],
      ['O DNS serve para enviar e-mails.', 'E', 'O correto seria: traduz nomes de sites em endereços IP. O envio de e-mail usa SMTP.', 'Conceito'],
      ['Alugar servidores virtuais na nuvem, cuidando do próprio sistema operacional, é exemplo de SaaS.', 'E', 'O correto seria: é IaaS. No SaaS, o usuário recebe o programa pronto.', 'Conceito']
    ],
    'ti-seguranca': [
      ['Confidencialidade é deixar a informação acessível só a quem tem autorização.', 'C', 'É o C da tríade CID.', 'Conceito'],
      ['O worm se espalha sozinho pela rede.', 'C', 'O vírus precisa de um arquivo hospedeiro.', 'Conceito'],
      ['Para enviar mensagem sigilosa com chaves assimétricas, cifra-se com a chave privada do remetente.', 'E', 'O correto seria: com a chave pública do destinatário. A privada do remetente serve para assinar.', 'Conceito']
    ],
    'ti-escritorio': [
      ['No Excel, toda fórmula começa com o sinal de igual.', 'C', 'Um exemplo é =A1+B1.', 'Conceito'],
      ['No Windows, Ctrl + X copia o arquivo e mantém o original no lugar depois de colar.', 'E', 'O correto seria: recorta. Depois de colar, o arquivo sai do lugar original. Para copiar, usa-se Ctrl + C.', 'Conceito'],
      ['Ao copiar para baixo a fórmula =$A$1*B1, a referência a A1 não muda.', 'C', 'O cifrão fixa a coluna e a linha. O B1 vira B2.', 'Conceito']
    ],
    'ti-bd': [
      ['Chave primária pode se repetir em linhas diferentes da mesma tabela.', 'E', 'O correto seria: ela é única e não nula. Identifica cada linha.', 'Conceito'],
      ['O relacionamento muitos para muitos vira, em regra, uma tabela associativa.', 'C', 'Ela guarda as chaves das duas entidades.', 'Conceito'],
      ['A terceira forma normal elimina dependências transitivas da chave.', 'C', 'A segunda elimina as parciais.', 'Conceito']
    ],
    'ti-sql': [
      ['O comando SELECT consulta dados.', 'C', 'Ele não altera a tabela.', 'Conceito'],
      ['DELETE sem WHERE apaga todas as linhas da tabela.', 'C', 'O WHERE é que limita as linhas atingidas.', 'Conceito'],
      ['Para filtrar grupos pelo resultado de uma soma, usa-se WHERE.', 'E', 'O correto seria: usa-se HAVING. O WHERE filtra linhas antes do agrupamento.', 'Conceito']
    ],
    'ti-bi': [
      ['Data warehouse reúne dados históricos para apoiar decisões.', 'C', 'Os dados vêm de vários sistemas.', 'Conceito'],
      ['Na sigla ETL, o T significa “transação”.', 'E', 'O correto seria: significa transformação. As etapas são extração, transformação e carga.', 'Conceito'],
      ['No modelo estrela, a tabela de fatos guarda as medidas e se liga às dimensões.', 'C', 'As dimensões descrevem o contexto, como tempo, produto e lugar.', 'Conceito']
    ],
    'ti-mineracao': [
      ['Mineração de dados busca padrões úteis em grandes conjuntos de dados.', 'C', 'É uma etapa da descoberta de conhecimento.', 'Conceito'],
      ['Agrupamento (clustering) exige que as classes já sejam conhecidas.', 'E', 'O correto seria: não exige. Classificação é que usa classes conhecidas.', 'Conceito'],
      ['Na regra “quem compra pão compra leite”, a confiança é o percentual de todas as compras que têm pão e leite.', 'E', 'O correto seria: esse é o suporte. Confiança é, entre as compras com pão, o percentual que também tem leite.', 'Conceito']
    ],
    'ti-ia': [
      ['No aprendizado supervisionado, os dados de treino já trazem a resposta certa.', 'C', 'O modelo aprende com exemplos rotulados.', 'Conceito'],
      ['Overfitting é quando o modelo vai bem no treino e mal em dados novos.', 'C', 'Ele decorou os exemplos, em vez de aprender o padrão.', 'Conceito'],
      ['Em um teste com 8 verdadeiros positivos e 2 falsos positivos, a precisão é de 100%.', 'E', 'O correto seria: 80%. Precisão = 8 ÷ (8 + 2).', 'Cálculo']
    ],
    'ti-python': [
      ['Em Python, o primeiro item de uma lista tem índice 1.', 'E', 'O correto seria: índice 0. Em R é que a contagem começa em 1.', 'Conceito'],
      ['Em Python, a tupla não pode ser alterada depois de criada.', 'C', 'A lista pode.', 'Conceito'],
      ['Em Python, len([4, 5, 6][1:]) resulta em 2.', 'C', 'O corte [1:] pega do índice 1 em diante: 5 e 6.', 'Cálculo']
    ],
    'ti-governanca': [
      ['Governança de TI alinha a tecnologia aos objetivos da organização.', 'C', 'Ela avalia, dirige e monitora.', 'Conceito'],
      ['No COBIT, governança e gestão são a mesma coisa.', 'E', 'O correto seria: são diferentes. A governança avalia, dirige e monitora; a gestão planeja, constrói, executa e monitora.', 'Conceito'],
      ['Na ITIL, incidente é a causa raiz de uma ou mais falhas.', 'E', 'O correto seria: esse é o problema. Incidente é a interrupção ou a queda de qualidade do serviço.', 'Conceito']
    ],
    'ti-normas': [
      ['Nome e CPF não são dados pessoais para a LGPD.', 'E', 'O correto seria: são. Dado pessoal é a informação ligada a pessoa identificada ou identificável.', 'LGPD, art. 5º, I'],
      ['Para a LGPD, dado sobre saúde é dado pessoal sensível.', 'C', 'Também são sensíveis a biometria, a religião e a opinião política.', 'LGPD, art. 5º, II'],
      ['O tratamento de dados pessoais depende sempre do consentimento do titular.', 'E', 'O correto seria: o consentimento é uma das hipóteses. Há outras, como a obrigação legal e a execução de políticas públicas.', 'LGPD, art. 7º']
    ],
    'ti-desenvolvimento': [
      ['Métodos ágeis entregam o software em partes, em ciclos curtos.', 'C', 'Assim, o usuário avalia e corrige cedo.', 'Conceito'],
      ['No Scrum, o responsável por ordenar o Product Backlog é o Product Owner.', 'C', 'O Scrum Master cuida do uso correto do método.', 'Conceito'],
      ['O DANFE substitui a NF-e e tem o mesmo valor jurídico do arquivo digital.', 'E', 'O correto seria: o DANFE é representação impressa simplificada. O documento fiscal é o arquivo digital autorizado.', 'Conceito']
    ]
  }
});
