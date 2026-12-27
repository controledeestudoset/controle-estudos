/* Central de Estudos — Administração Financeira e Orçamentária › Programação e descentralização. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm', T = 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/D10426.htm';
centralAdd({
  id: 'afo-execucao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 4.320/1964, arts. 47 a 50, e Decreto 10.426/2020, arts. 1º a 3º (com a redação de 2026), conferidos no Planalto; provisão, destaque, cota, repasse e sub-repasse, em resumo nosso, conferidos em material de estudo; situações próprias',
  resumo: [
    { t: '🗓️ Programação e cotas', ini: 'o dinheiro não entra todo em janeiro. Por isso, o gasto também é dividido ao longo do ano.', h: `
      <p><b>Cotas trimestrais (Lei 4.320):</b> logo após a lei de orçamento, o Executivo define quanto cada unidade pode usar <b>por trimestre</b>.</p>
      <p><b>Para que servem:</b></p>
      <ul><li>dar às unidades <b>recursos na hora certa</b>;</li><li>manter o <b>equilíbrio</b> entre o que entra e o que sai.</li></ul>
      <p><b>As cotas podem mudar durante o ano?</b> <b>Sim</b>, dentro do limite da dotação e conforme a execução.</p>
      <p><b>A programação também conta</b> os créditos adicionais e as operações extraorçamentárias.</p>` },
    { t: '🪙 Crédito não é dinheiro', ini: 'uma coisa é ter autorização para gastar. Outra é ter o dinheiro na mão.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Palavra</th><th>Lado</th><th>Significa</th></tr></thead><tbody>
      <tr><td><b>Crédito</b></td><td>Orçamentário</td><td><b>Autorização</b> para gastar</td></tr>
      <tr><td><b>Dotação</b></td><td>Orçamentário</td><td>O <b>valor</b> dessa autorização</td></tr>
      <tr><td><b>Recurso</b></td><td>Financeiro</td><td><b>Dinheiro</b> disponível</td></tr></tbody></table></div>
      <p><b>Com crédito</b>, a unidade <b>empenha</b>. <b>Com recurso</b>, ela <b>paga</b>.</p>` },
    { t: '🔀 Passar o crédito adiante', ini: 'quem recebeu a autorização pode deixar outra unidade executar o gasto. Isso é descentralizar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nome</th><th>Quem recebe</th></tr></thead><tbody>
      <tr><td><b>Provisão</b> (interna)</td><td>Unidade do <b>mesmo</b> órgão</td></tr>
      <tr><td><b>Destaque</b> (externa)</td><td>Unidade de <b>outro</b> órgão ou entidade</td></tr></tbody></table></div>
      <p><b>O que não muda:</b> o valor total do orçamento e a <b>classificação</b> da despesa.</p>
      <p><b>Não é crédito adicional:</b> o crédito adicional <b>muda</b> o orçamento; a descentralização, <b>não</b>.</p>` },
    { t: '💸 Passar o dinheiro adiante', ini: 'depois da autorização, falta o dinheiro. Ele segue o mesmo caminho, com outros nomes.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Dinheiro</th><th>Caminho</th><th>Par do crédito</th></tr></thead><tbody>
      <tr><td><b>Cota</b></td><td>Do Tesouro ao órgão setorial</td><td>Dotação</td></tr>
      <tr><td><b>Repasse</b></td><td>Para <b>outro</b> órgão ou entidade</td><td>Destaque</td></tr>
      <tr><td><b>Sub-repasse</b></td><td>Dentro do <b>mesmo</b> órgão</td><td>Provisão</td></tr></tbody></table></div>` },
    { t: '🤝 Termo de execução descentralizada (TED)', ini: 'dois órgãos federais podem combinar que um executa a ação do outro. O TED é o documento desse acordo.', h: `
      <p><b>Entre quem:</b> órgãos e entidades federais dos <b>Orçamentos Fiscal e da Seguridade Social</b> da União.</p>
      <p><b>Para quê:</b></p>
      <ul><li>executar ação de interesse dos <b>dois</b>;</li><li>executar ação em benefício de <b>quem passou o crédito</b>.</li></ul>
      <p><b>Reembolso de despesa já feita:</b> também se descentraliza crédito, mas <b>por ressarcimento</b>, sem precisar de TED.</p>
      <p><b>Valor baixo:</b> até <b>R$ 243.535,08</b>, o TED é dispensável.</p>
      <p><b>É proibido</b> descentralizar crédito para pagar <b>sentença judicial</b>.</p>` }
  ],
  bizus: ['Cota boa acompanha a arrecadação.', 'Crédito autoriza; recurso paga.', 'Provisão fica em casa; destaque sai.', 'Destaque puxa repasse; provisão, sub-repasse.', 'TED é acordo entre federais.'],
  jogos: [
    { id: 'wx-j1', tipo: 'liga', t: 'Sobre as cotas: certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'São trimestrais', r: 0, e: 'É o que diz a Lei 4.320.' }, { q: 'Não mudam durante o ano', r: 1, e: 'Elas podem ser alteradas.' }] },
    { id: 'wx-j2', tipo: 'liga', t: 'Lado orçamentário ou financeiro?', op: ['Orçamentário', 'Financeiro'], itens: [
      { q: 'Crédito', r: 0, e: 'É a autorização para gastar.' }, { q: 'Recurso', r: 1, e: 'É o dinheiro.' }] },
    { id: 'wx-j3', tipo: 'liga', t: 'Provisão ou destaque?', op: ['Provisão', 'Destaque'], itens: [
      { q: 'De um ministério para outro', r: 1, e: 'Saiu do órgão.' }, { q: 'Entre unidades do mesmo ministério', r: 0, e: 'Ficou no órgão.' }] },
    { id: 'wx-j4', tipo: 'liga', t: 'Qual é o par em dinheiro?', op: ['Cota', 'Repasse', 'Sub-repasse'], itens: [
      { q: 'Destaque', r: 1, e: 'Os dois vão para fora do órgão.' }, { q: 'Provisão', r: 2, e: 'Os dois ficam no mesmo órgão.' }, { q: 'Dotação', r: 0, e: 'É o primeiro passo.' }] },
    { id: 'wx-j5', tipo: 'liga', t: 'Pode descentralizar por essa regra?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Pesquisa de interesse de dois órgãos federais', r: 0, e: 'É interesse recíproco.' }, { q: 'Pagamento de sentença judicial', r: 1, e: 'O decreto proíbe.' }] }
  ],
  fonte: {
    l47: { r: 'Lei 4.320/1964, arts. 47 a 50', u: L, t: 'Artigo 47. Imediatamente após a promulgação da Lei de Orçamento e com base nos limites nela fixados, o Poder Executivo aprovará um quadro de <b>cotas trimestrais</b> da despesa que cada unidade orçamentária fica autorizada a utilizar.<br>Artigo 48. A fixação das cotas a que se refere o artigo anterior atenderá aos seguintes objetivos: a) assegurar às unidades orçamentárias, <b>em tempo útil</b>, a soma de recursos necessários e suficientes a melhor execução do seu programa anual de trabalho; b) manter, durante o exercício, na medida do possível, o <b>equilíbrio entre a receita arrecadada e a despesa realizada</b>, de modo a reduzir ao mínimo eventuais insuficiências de tesouraria.<br>Artigo 49. A programação da despesa orçamentária […] levará em conta os <b>créditos adicionais e as operações extra-orçamentárias</b>.<br>Artigo 50. As cotas trimestrais <b>poderão ser alteradas durante o exercício</b>, observados o limite da dotação e o comportamento da execução orçamentária.' },
    t2: { r: 'Decreto 10.426/2020, arts. 1º, parágrafo único, e 2º, I', u: T, t: 'Artigo 1º […] Parágrafo único. A descentralização de créditos de que trata este Decreto configura <b>delegação de competência</b> para a unidade descentralizada promover a execução de programas, projetos ou atividades previstos no orçamento da unidade descentralizadora.<br>Artigo 2º […] I - termo de execução descentralizada - <b>TED</b> - instrumento por meio do qual a descentralização de créditos entre órgãos e entidades integrantes dos <b>Orçamentos Fiscal e da Seguridade Social da União</b> é ajustada, com vistas à execução de programas, de projetos e de atividades, nos termos estabelecidos no <b>plano de trabalho</b> e observada a classificação funcional programática; […]' },
    t3: { r: 'Decreto 10.426/2020, art. 3º, caput e §§ 1º, 2º e 3º, I e II', u: T, t: 'Artigo 3º A descentralização de créditos orçamentários de que trata este Decreto será motivada e terá as seguintes finalidades: I - execução de programas, de projetos e de atividades de <b>interesse recíproco</b>, em regime de colaboração mútua; II - execução de atividades específicas pela unidade descentralizada <b>em benefício da unidade descentralizadora</b>; ou III - <b>ressarcimento</b> de despesas.<br>§ 1º As descentralizações de crédito de que tratam os incisos do caput serão realizadas por meio de: I - celebração de TED; ou II - ressarcimento, nos casos de <b>reembolso por despesas realizadas anteriormente</b> pela unidade descentralizada.<br>§ 2º É <b>vedada</b> a descentralização de créditos para pagamentos decorrentes de <b>sentenças judiciais</b> […].<br>§ 3º É <b>dispensável</b> a celebração de TED para a descentralização de créditos: I - de até <b>R$ 243.535,08</b> […], para as finalidades de que tratam os incisos I e II do caput; […] II - de <b>quaisquer valores</b>, para a finalidade de que trata o inciso III do caput; […]' }
  },
  lei: [['l47'], [], [], [], ['t2', 't3']],
  subs: [['cot', 'Programação e cotas'], ['cre', 'Crédito e dinheiro'], ['des', 'Passar o crédito adiante'], ['rep', 'Passar o dinheiro adiante'], ['ted', 'TED']],
  tec: [],
  cards: [
    { id: 'wx-c1', f: 'De quanto em quanto tempo são as cotas?', v: '<b>Trimestrais</b>' },
    { id: 'wx-c2', f: 'As cotas podem mudar no ano?', v: '<b>Sim</b><br>No limite da dotação' },
    { id: 'wx-c3', f: 'Para que servem as cotas?', v: '• Recursos na hora certa<br>• <b>Equilíbrio</b> entre receita e despesa' },
    { id: 'wx-c4', f: 'Crédito × recurso?', v: '• Crédito: <b>autorização</b><br>• Recurso: <b>dinheiro</b>' },
    { id: 'wx-c5', f: 'O que é dotação?', v: 'O <b>valor</b> autorizado no crédito' },
    { id: 'wx-c6', f: 'O que é provisão?', v: 'Crédito passado no <b>mesmo órgão</b>' },
    { id: 'wx-c7', f: 'O que é destaque?', v: 'Crédito passado a <b>outro órgão</b>' },
    { id: 'wx-c8', f: 'Descentralizar muda o orçamento?', v: '<b>Não</b><br>Quem muda é o crédito adicional' },
    { id: 'wx-c9', f: 'Repasse × sub-repasse?', v: '• Repasse: <b>outro</b> órgão<br>• Sub-repasse: <b>mesmo</b> órgão' },
    { id: 'wx-c10', f: 'Qual é o par do destaque?', v: '<b>Repasse</b>' },
    { id: 'wx-c11', f: 'Qual é o par da provisão?', v: '<b>Sub-repasse</b>' },
    { id: 'wx-c12', f: 'O que é cota financeira?', v: 'Dinheiro do <b>Tesouro</b> ao órgão setorial' },
    { id: 'wx-c13', f: 'TED: entre quem?', v: 'Órgãos e entidades <b>federais</b>' },
    { id: 'wx-c14', f: 'Descentralizar para pagar sentença?', v: '<b>Proibido</b>' },
    { id: 'wx-c15', f: 'Reembolso de despesa já feita exige TED?', v: '<b>Não</b><br>Vale qualquer valor' },
    { id: 'wx-c16', f: 'A programação conta os créditos adicionais?', v: '<b>Sim</b><br>E as operações extraorçamentárias' }
  ],
  questoes: [
    { id: 'wx-ce01', b: 'Cebraspe', tipo: 'CE', s: 'cot', d: 2, k: 'wx-c1', l: ['l47'], q: 'Após a promulgação da lei de orçamento, o Poder Executivo aprova um quadro de cotas trimestrais da despesa que cada unidade orçamentária pode utilizar.', gab: 'C', com: 'É o texto da <b>Lei 4.320</b>.' },
    { id: 'wx-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cot', d: 2, k: 'wx-c2', l: ['l47'], pg: 'i', q: 'As cotas trimestrais da despesa não podem ser alteradas durante o exercício.', gab: 'E', x: ['não podem', 'podem'], com: '<b>O correto seria:</b> a mudança respeita o <b>limite da dotação</b> e o andamento da execução.' },
    { id: 'wx-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cot', d: 3, k: 'wx-c16', l: ['l47'], pg: 'x', q: 'A programação da despesa orçamentária desconsidera as operações extraorçamentárias.', gab: 'E', x: ['desconsidera', 'considera'], com: '<b>O correto seria:</b> a lei manda contar também os <b>créditos adicionais</b>.' },
    { id: 'wx-ce04', b: 'Cebraspe', tipo: 'CE', s: 'cre', d: 2, k: 'wx-c4', pg: 't', q: 'Na técnica orçamentária, o termo “crédito” designa o dinheiro disponível para pagar.', gab: 'E', x: ['o dinheiro disponível para pagar', 'a autorização para gastar'], com: '<b>O correto seria:</b> o dinheiro é chamado de <b>recurso</b>.' },
    { id: 'wx-ce05', b: 'Cebraspe', tipo: 'CE', s: 'des', d: 3, k: 'wx-c8', q: 'A descentralização de créditos não altera o valor total do orçamento nem a classificação da despesa.', gab: 'C', com: 'Muda apenas <b>quem executa</b> o gasto.' },
    { id: 'wx-ce06', b: 'Cebraspe', tipo: 'CE', s: 'des', d: 2, k: 'wx-c6', pg: 't', q: 'A descentralização de crédito entre unidades gestoras do mesmo órgão chama-se destaque.', gab: 'E', x: ['destaque', 'provisão'], com: '<b>O correto seria:</b> o <b>destaque</b> vai para outro órgão ou entidade.' },
    { id: 'wx-ce07', b: 'Cebraspe', tipo: 'CE', s: 'rep', d: 3, k: 'wx-c10', q: 'A unidade que recebe crédito por destaque recebe o dinheiro correspondente por repasse.', gab: 'C', com: 'Os dois vão para <b>fora</b> do órgão.' },
    { id: 'wx-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ted', d: 3, k: 'wx-c14', l: ['t3'], q: 'É vedada a descentralização de créditos, entre órgãos federais, para o pagamento de sentenças judiciais.', gab: 'C', com: 'Esses pagamentos seguem as regras dos <b>precatórios</b>.' },
    { id: 'wx-ce09', b: 'Cebraspe', tipo: 'CE', s: 'ted', d: 3, k: 'wx-c13', l: ['t2'], pg: 'x', q: 'O termo de execução descentralizada ajusta a descentralização de créditos entre a União e os Municípios.', gab: 'E', x: ['a União e os Municípios', 'órgãos e entidades federais'], com: '<b>O correto seria:</b> ele se limita aos <b>Orçamentos Fiscal e da Seguridade Social</b> da União.' },
    { id: 'wx-fgv01', b: 'FGV', tipo: 'ME', s: 'des', d: 3, k: 'wx-c7', pg: '-cccc', q: 'O Ministério A passou parte de seu crédito orçamentário para uma universidade federal ligada ao Ministério B executar uma pesquisa. Essa operação é:',
      alt: ['um destaque;', 'uma provisão;', 'um repasse;', 'um sub-repasse;', 'um crédito especial.'], gab: 0, com: 'O crédito foi para a estrutura de <b>outro órgão</b>.', ex: ['', 'Ela ocorre dentro do mesmo órgão.', 'Ele é o envio do dinheiro, e não do crédito.', 'Ele é dinheiro, e fica no mesmo órgão.', 'Ele muda o orçamento; aqui, só mudou quem executa.'] },
    { id: 'wx-fgv02', b: 'FGV', tipo: 'ME', s: 'rep', d: 3, k: 'wx-c11', pg: 'ccc-c', q: 'A sede de um ministério passou crédito a uma de suas unidades regionais. Agora, vai enviar o dinheiro para o pagamento. Esse envio se chama:',
      alt: ['cota;', 'destaque;', 'repasse;', 'sub-repasse;', 'provisão.'], gab: 3, com: 'O dinheiro circula no <b>mesmo órgão</b>.', ex: ['Ela vai do Tesouro ao órgão setorial.', 'Ele é passagem de crédito a outro órgão.', 'Ele vai para outro órgão ou entidade.', '', 'Ela é a passagem do crédito, que já ocorreu.'] },
    { id: 'wx-fgv03', b: 'FGV', tipo: 'ME', s: 'cre', d: 3, k: 'wx-c4', pg: 'r-rrr', q: 'Uma unidade já recebeu o crédito orçamentário, mas o dinheiro ainda não chegou. Nessa situação, ela:',
      alt: ['não pode empenhar nem pagar;', 'pode empenhar, mas ainda não pode pagar;', 'precisa devolver o crédito;', 'precisa de um crédito suplementar;', 'pode pagar, mas não pode empenhar.'], gab: 1, com: 'Crédito permite <b>empenhar</b>; dinheiro permite <b>pagar</b>.', ex: ['O empenho depende do crédito, que já existe.', '', 'Não há essa obrigação.', 'O crédito existe; falta o dinheiro.', 'A ordem está invertida.'] },
    { id: 'wx-fgv04', b: 'FGV', tipo: 'ME', s: 'cot', d: 3, k: 'wx-c3', l: ['l47'], pg: 'rrrr-', q: 'Um secretário quer explicar por que o orçamento do ano é dividido em cotas trimestrais. A melhor explicação, segundo a Lei 4.320, é que as cotas:',
      alt: ['criam novas fontes de receita;', 'substituem o empenho da despesa;', 'dispensam a prestação de contas;', 'permitem gastar além da dotação;', 'ajudam a equilibrar a receita arrecadada e a despesa realizada.'], gab: 4, com: 'Elas também evitam <b>falta de dinheiro em caixa</b>.', ex: ['Elas só organizam o gasto.', 'O empenho continua obrigatório.', 'A lei não prevê essa dispensa.', 'O limite da dotação permanece.', ''] },
    { id: 'wx-fgv05', b: 'FGV', tipo: 'ME', s: 'ted', d: 3, k: 'wx-c15', l: ['t3'], pg: 'rr-rr', q: 'Um órgão federal já pagou, no ano, uma despesa de interesse de outro órgão federal. O segundo órgão vai descentralizar crédito para reembolsá-lo. Nesse caso, o TED:',
      alt: ['é obrigatório, em qualquer valor;', 'é obrigatório acima de R$ 243.535,08;', 'é dispensável, em qualquer valor;', 'é proibido, por haver despesa já paga;', 'deve ser trocado por um convênio.'], gab: 2, com: 'O caso é de <b>ressarcimento de despesas</b>.', ex: ['O decreto o dispensa no ressarcimento.', 'Esse limite vale para as outras finalidades.', '', 'O decreto admite o reembolso.', 'O decreto não exige isso.'] },
    { id: 'wx-fgv06', b: 'FGV', tipo: 'ME', s: 'des', d: 3, k: 'wx-c8', pg: 'rr-rr', q: 'Durante o ano, um ministério passou crédito de R$ 2 milhões a outro órgão, por destaque. O orçamento da União, de R$ 5 trilhões, passou a ser de:',
      alt: ['R$ 2 milhões;', 'R$ 5 trilhões menos R$ 2 milhões;', 'R$ 5 trilhões;', 'R$ 5 trilhões mais R$ 2 milhões;', 'R$ 5 trilhões mais R$ 4 milhões.'], gab: 2, com: 'O destaque não <b>cria nem retira</b> valor.', ex: ['Esse é só o valor descentralizado.', 'O crédito não saiu do orçamento.', '', 'O destaque não cria autorização nova.', 'O valor não se conta duas vezes.'] },
    { id: 'wx-fgv07', b: 'FGV', tipo: 'ME', s: 'rep', d: 3, k: 'wx-c12', pg: '-cccc', q: 'A Secretaria do Tesouro Nacional liberou dinheiro ao órgão setorial de programação financeira de um ministério. É a primeira fase da movimentação dos recursos. Essa liberação é chamada de:',
      alt: ['cota;', 'sub-repasse;', 'provisão;', 'repasse;', 'destaque.'], gab: 0, com: 'Ela corresponde à <b>dotação</b>, no lado do crédito.', ex: ['', 'É fase seguinte, dentro do órgão.', 'É passagem de crédito, e não de dinheiro.', 'É fase seguinte, para outro órgão.', 'É passagem de crédito, e não de dinheiro.'] },
    { id: 'wx-fcc01', b: 'FCC', tipo: 'ME', s: 'des', d: 2, k: 'wx-c7', pg: 'ccc-c', q: 'O destaque é a descentralização',
      alt: ['de dinheiro dentro do mesmo órgão.', 'de crédito dentro do mesmo órgão.', 'de dinheiro para outro órgão.', 'de crédito para outro órgão ou entidade.', 'de dinheiro do Tesouro ao órgão setorial.'], gab: 3, com: 'Ele também é chamado de descentralização <b>externa</b>.', ex: ['É o sub-repasse.', 'É a provisão.', 'É o repasse.', '', 'É a cota.'] },
    { id: 'wx-fcc02', b: 'FCC', tipo: 'ME', s: 'rep', d: 2, k: 'wx-c9', pg: 'c-ccc', q: 'A liberação de dinheiro para unidade do mesmo órgão chama-se',
      alt: ['repasse.', 'sub-repasse.', 'dotação.', 'cota.', 'destaque.'], gab: 1, com: 'Ele acompanha a <b>provisão</b>.', ex: ['Vai para outro órgão ou entidade.', '', 'É o valor autorizado.', 'Vai do Tesouro ao órgão setorial.', 'É passagem de crédito.'] },
    { id: 'wx-fcc03', b: 'FCC', tipo: 'ME', s: 'cre', d: 2, k: 'wx-c5', pg: 'cccc-', q: 'A dotação é',
      alt: ['o dinheiro depositado no banco.', 'a prestação de contas da unidade.', 'a receita prevista na lei.', 'a reserva para pagar um credor.', 'o valor autorizado em um crédito orçamentário.'], gab: 4, com: 'Ela é o <b>limite</b> do gasto naquele crédito.', ex: ['É o recurso financeiro.', 'Ela vem depois do gasto.', 'A dotação é do lado da despesa.', 'É o empenho.', ''] },
    { id: 'wx-fcc04', b: 'FCC', tipo: 'ME', s: 'cot', d: 2, k: 'wx-c1', l: ['l47'], pg: 'kk-kk', q: 'Segundo a Lei 4.320, as cotas de despesa das unidades orçamentárias são',
      alt: ['semanais.', 'mensais.', 'trimestrais.', 'bimestrais.', 'semestrais.'], gab: 2, com: 'O quadro é aprovado pelo <b>Executivo</b>.', ex: ['A lei não adota esse período.', 'Mensal é o cronograma de desembolso da LRF.', '', 'Bimestrais são as metas de arrecadação da LRF.', 'A lei não adota esse período.'] },
    { id: 'wx-fcc05', b: 'FCC', tipo: 'ME', s: 'cot', d: 3, k: 'wx-c2', l: ['l47'], pg: '-rrrr', q: 'A alteração das cotas trimestrais, durante o exercício, deve observar',
      alt: ['o limite da dotação e o comportamento da execução.', 'a autorização do Tribunal de Contas.', 'a aprovação de novo plano plurianual.', 'o parecer do Ministério Público.', 'o consentimento dos credores.'], gab: 0, com: 'As duas condições estão na <b>Lei 4.320</b>.', ex: ['', 'A lei não faz essa exigência.', 'A lei não faz essa exigência.', 'A lei não faz essa exigência.', 'A lei não faz essa exigência.'] },
    { id: 'wx-fcc06', b: 'FCC', tipo: 'ME', s: 'ted', d: 2, k: 'wx-c13', l: ['t2'], pg: 'ccc-c', q: 'O termo de execução descentralizada é celebrado entre',
      alt: ['a União e os Estados.', 'os Municípios e os consórcios.', 'o Estado e empresas particulares.', 'órgãos e entidades da administração federal.', 'o Tesouro e os bancos.'], gab: 3, com: 'Ele é um acordo <b>dentro da União</b>.', ex: ['Ele não envolve outros entes.', 'Ele não envolve outros entes.', 'Ele não envolve particulares.', '', 'Ele não envolve bancos.'] },
    { id: 'wx-fcc07', b: 'FCC', tipo: 'ME', s: 'cre', d: 1, k: 'wx-c4', pg: 'c-ccc', q: 'No vocabulário da execução orçamentária, a palavra “recurso” indica',
      alt: ['a autorização para gastar.', 'o dinheiro disponível.', 'o órgão responsável.', 'o programa de trabalho.', 'a área de governo.'], gab: 1, com: 'É o lado <b>financeiro</b>.', ex: ['É o crédito.', '', 'É a classificação institucional.', 'É a classificação programática.', 'É a função.'] },
    { id: 'wx-fcc08', b: 'FCC', tipo: 'ME', s: 'des', d: 3, k: 'wx-c8', pg: 'cccc-', q: 'A descentralização de crédito difere do crédito adicional porque ela',
      alt: ['depende sempre de lei específica.', 'aumenta o total autorizado.', 'só ocorre em caso de guerra.', 'muda a classificação da despesa.', 'não modifica os valores do orçamento.'], gab: 4, com: 'O crédito adicional <b>altera</b> a lei orçamentária.', ex: ['Ela é ato de execução do orçamento.', 'Quem faz isso é o crédito adicional.', 'Isso lembra o crédito extraordinário.', 'A classificação é mantida.', ''] }
  ]
});
})();
