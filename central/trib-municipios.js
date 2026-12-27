/* Central de Estudos — Direito Tributário › Impostos dos Municípios. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
const F = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm';
const S = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm';
const J = 'https://processo.stj.jus.br/SCON/sumstj/toc.jsp?tipo=(SUMULA+OU+SU)&l=680&ordenacao=@NUM';
const V = 'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1184';
const A = 'https://noticias.stf.jus.br/postsnoticias/stf-decide-que-municipios-nao-podem-usar-area-do-imovel-para-calcular-aliquota-do-iptu/';
const T = 'https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=1348';
centralAdd({
  id: 'trib-municipios', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 156 e 182, CTN, arts. 32 a 42, e LC 116/2003, conferidos no Planalto; Súmulas 397 e 626 do STJ, Súmula Vinculante 31 e Temas 1.348 e 1.455 do STF, conferidos nos portais; exemplos e questões próprios',
  resumo: [
    { t: '🏠 IPTU: onde incide', ini: 'é o imposto sobre o imóvel da cidade.', h: `
      <p><b>Alcança</b> a propriedade, o domínio útil ou a <b>posse</b> de imóvel na <b>zona urbana</b>.</p>
      <p><b>Zona urbana</b> é a que a lei <b>municipal</b> define. Ela precisa de pelo menos <b>dois</b> melhoramentos, como calçamento, água, esgoto, iluminação, e escola ou posto a até 3 km.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Regra</th></tr></thead><tbody>
      <tr><td>Área <b>urbani&shy;zável</b> pela lei local</td><td>IPTU, <b>sem</b> exigir melhora&shy;mentos</td></tr>
      <tr><td><b>Uso rural</b> provado</td><td><b>ITR</b></td></tr>
      <tr><td><b>Templo</b> em imóvel alugado</td><td><b>Não</b> incide</td></tr></tbody></table></div>
      <p><b>Base:</b> o <b>valor venal</b>. Os móveis dentro da casa não contam.</p>
      <p><b>O envio do carnê</b> já notifica o contribuinte.</p>` },
    { t: '📈 IPTU: alíquotas', ini: 'há dois tipos de aumento, com motivos diferentes.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Para quê</th></tr></thead><tbody>
      <tr><td>Pelo <b>valor</b> do imóvel</td><td>Quem tem mais paga mais</td></tr>
      <tr><td><b>No tempo</b></td><td>Forçar o uso do terreno <b>parado</b></td></tr></tbody></table></div>
      <p><b>A alíquota também pode mudar</b> conforme a <b>localização</b> e o <b>uso</b>.</p>
      <p><b>Não pode mudar pela área.</b> Em 2026, o STF decidiu que o tamanho do imóvel não serve de critério (Tema 1.455).</p>
      <p><b>A ordem da sanção:</b> primeiro, obrigar a dividir ou construir. Depois, IPTU que <b>sobe no tempo</b>. Por fim, <b>desapropriar</b>.</p>
      <p><b>Atualizar o valor venal:</b> o Executivo pode, com critérios de <b>lei municipal</b>.</p>` },
    { t: '🔑 ITBI', ini: 'é o imposto de quem compra imóvel.', h: `
      <p><b>Exige três pontos:</b> entre <b>vivos</b>, por ato <b>oneroso</b> e sobre <b>imóvel</b>. Doação e herança pagam ITCMD.</p>
      <p><b>Fica fora</b> o direito real de <b>garantia</b>, como a hipoteca.</p>
      <p><b>Base:</b> valor à vista, em condições normais de <b>mercado</b>. O dono pode contestar a estimativa.</p>
      <p><b>Imóvel usado para formar o capital da empresa:</b> é <b>imune</b>, até o valor do capital.</p>
      <p><b>Novidade de outubro de 2026:</b> para o STF, essa imunidade vale <b>mesmo</b> se a empresa vende ou aluga imóveis, salvo fraude (Tema 1.348). O CTN ainda traz a restrição antiga.</p>
      <p><b>Em fusão ou cisão</b>, o texto constitucional ainda nega a imunidade a quem atua, principalmente, com imóveis.</p>` },
    { t: '🛠️ ISS: o que paga', ini: 'alcança os serviços da lista da lei complementar.', h: `
      <p><b>Incide</b> mesmo que o serviço <b>não</b> seja a atividade principal de quem o presta. O nome dado a ele não importa.</p>
      <p><b>Não incide sobre:</b></p>
      <ul><li><b>emprego</b>: o trabalho do empregado;</li><li><b>exportação</b> de serviço;</li><li><b>aluguel de bem móvel</b> (Súmula Vinculante 31).</li></ul>
      <p><b>Cuidado com a exportação:</b> se o <b>resultado</b> ocorre no Brasil, há ISS, mesmo que um estrangeiro pague.</p>
      <p><b>Serviço com peça ou material?</b> Se está na lista, paga <b>só ISS</b>, salvo quando a própria lista ressalva o ICMS.</p>` },
    { t: '📍 ISS: onde e quanto', ini: 'em regra, paga-se onde está quem presta o serviço.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Município</th></tr></thead><tbody>
      <tr><td><b>Regra</b></td><td>Do estabele&shy;cimento <b>prestador</b></td></tr>
      <tr><td><b>Obra</b> e limpeza de vias</td><td>Da <b>execução</b></td></tr>
      <tr><td>Serviço vindo do <b>exterior</b></td><td>De quem <b>recebe</b></td></tr></tbody></table></div>
      <p><b>Alíquota:</b> mínima de <b>2%</b> e máxima de <b>5%</b>. Benefício que leve a carga a menos de 2% é proibido, salvo exceções como a construção civil.</p>
      <p><b>Base:</b> o <b>preço</b> do serviço.</p>
      <p><b>Fim do ISS:</b> as alíquotas caem aos poucos de <b>2029 a 2032</b>, por causa do IBS.</p>` }
  ],
  bizus: ['Zona urbana: lei municipal e dois melhoramentos.', 'Valor pode, local e uso podem; tamanho não.', 'Vivos, oneroso e imóvel: ITBI.', 'Locar coisa móvel não é serviço.', 'ISS: piso de 2, teto de 5.'],
  jogos: [
    { id: 'hg-j1', tipo: 'liga', t: 'Qual é o imposto?', op: ['IPTU', 'ITR'], itens: [
      { q: 'Casa em bairro com água e calçamento', r: 0, e: 'Está na zona urbana.' }, { q: 'Horta comercial comprovada, dentro da cidade', r: 1, e: 'O uso é rural.' }] },
    { id: 'hg-j2', tipo: 'liga', t: 'A alíquota do IPTU pode variar por isso?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Localização do imóvel', r: 0, e: 'Está no artigo 156, § 1º.' }, { q: 'Tamanho da área construída', r: 1, e: 'O STF não admite.' }] },
    { id: 'hg-j3', tipo: 'liga', t: 'ITBI ou ITCMD?', op: ['ITBI', 'ITCMD'], itens: [
      { q: 'Venda de um apartamento', r: 0, e: 'É ato oneroso entre vivos.' }, { q: 'Doação de um terreno', r: 1, e: 'Não há pagamento.' }] },
    { id: 'hg-j4', tipo: 'liga', t: 'Há ISS?', op: ['Há', 'Não há'], itens: [
      { q: 'Trabalho do empregado para o patrão', r: 1, e: 'É relação de emprego.' }, { q: 'Conserto feito por oficina', r: 0, e: 'É serviço da lista.' }] },
    { id: 'hg-j5', tipo: 'liga', t: 'A alíquota de ISS é válida?', op: ['Válida', 'Inválida'], itens: [
      { q: '3%', r: 0, e: 'Está entre 2% e 5%.' }, { q: '6%', r: 1, e: 'Passa do teto de 5%.' }] }
  ],
  fonte: {
    g32: { r: 'CTN, art. 32, caput e § 1º', u: C, t: 'O impôsto, de competência dos Municípios, sôbre a propriedade predial e territorial urbana tem como fato gerador a <b>propriedade, o domínio útil ou a posse</b> de bem imóvel por natureza ou por acessão física […], localizado na <b>zona urbana</b> do Município. § 1º […] entende-se como zona urbana a definida em <b>lei municipal</b>; observado o requisito mínimo da existência de melhoramentos indicados em pelo menos <b>2 (dois)</b> dos incisos seguintes […]: I - meio-fio ou <b>calçamento</b>, com canalização de águas pluviais; II - abastecimento de <b>água</b>; III - sistema de <b>esgotos</b> sanitários; IV - rêde de <b>iluminação</b> pública […]; V - <b>escola</b> primária ou pôsto de saúde a uma distância máxima de <b>3 (três) quilômetros</b> do imóvel considerado.' },
    g33: { r: 'CTN, art. 33', u: C, t: 'A base do cálculo do impôsto é o <b>valor venal</b> do imóvel. Parágrafo único. Na determinação da base de cálculo, <b>não se considera o valor dos bens móveis</b> mantidos, em caráter permanente ou temporário, no imóvel […].' },
    g626: { r: 'STJ, Súmulas 397 e 626', u: J, t: 'Súmula 397. O contribuinte do IPTU é notificado do lançamento pelo <b>envio do carnê</b> ao seu endereço. Súmula 626. A incidência do IPTU sobre imóvel situado em área considerada pela lei local como <b>urbanizável ou de expansão urbana não está condicionada</b> à existência dos melhoramentos elencados no artigo 32, § 1º, do CTN.' },
    g1561: { r: 'CF, art. 156, §§ 1º e 1º-A', u: F, t: '§ 1º Sem prejuízo da progressividade no tempo a que se refere o artigo 182, § 4º, inciso II, o imposto previsto no inciso I poderá: I – ser <b>progressivo em razão do valor</b> do imóvel; e II – ter alíquotas diferentes de acordo com a <b>localização e o uso</b> do imóvel. III - ter sua base de cálculo <b>atualizada pelo Poder Executivo</b>, conforme critérios estabelecidos em <b>lei municipal</b>. § 1º-A O imposto previsto no inciso I do caput deste artigo <b>não incide sobre templos</b> de qualquer culto, ainda que as entidades […] sejam apenas <b>locatárias</b> do bem imóvel.' },
    g182: { r: 'CF, art. 182, § 4º', u: F, t: 'É facultado ao Poder Público municipal, mediante lei específica para área incluída no plano diretor, exigir […] do proprietário do solo urbano <b>não edificado, subutilizado ou não utilizado</b>, que promova seu adequado aproveitamento, sob pena, <b>sucessivamente</b>, de: I - <b>parcelamento ou edificação</b> compulsórios; II - imposto sobre a propriedade predial e territorial urbana <b>progressivo no tempo</b>; III - <b>desapropriação</b> com pagamento mediante títulos da dívida pública […].' },
    g1455: { r: 'STF, Tema 1.455', u: A, t: 'Em resumo nosso: a lei municipal <b>não pode</b> fixar alíquota do IPTU pela <b>área</b> do imóvel. A progressividade considera o <b>valor</b>, e podem existir alíquotas diferentes conforme a localização e o uso.' },
    g1562: { r: 'CF, art. 156, II e § 2º', u: F, t: 'II - transmissão "<b>inter vivos</b>", a qualquer título, por ato <b>oneroso</b>, de bens <b>imóveis</b>, por natureza ou acessão física, e de direitos reais sobre imóveis, <b>exceto os de garantia</b>, bem como cessão de direitos a sua aquisição; […] § 2º O imposto previsto no inciso II: I - <b>não incide</b> sobre a transmissão de bens ou direitos incorporados ao patrimônio de pessoa jurídica em <b>realização de capital</b>, nem sobre a transmissão […] decorrente de fusão, incorporação, cisão ou extinção de pessoa jurídica, salvo se, nesses casos, a atividade preponderante do adquirente for a compra e venda desses bens ou direitos, locação de bens imóveis ou arrendamento mercantil; II - compete ao Município da <b>situação do bem</b>.' },
    g1348: { r: 'STF, Tema 1.348 (outubro de 2026)', u: T, t: 'A imunidade tributária do ITBI, prevista no artigo 156, § 2º, I, na realização do capital social mediante integralização de bens e valores, é <b>incondicionada</b> e, portanto, <b>indiferente a atividade preponderantemente imobiliária</b>, ressalvada eventual prática de <b>simulação ou fraude</b> à lei com o objetivo de usufruir indevidamente da imunidade tributária em questão. Em resumo nosso: ela fica limitada ao <b>valor do capital</b> a ser integralizado.' },
    g38: { r: 'CTN, art. 38, §§ 1º e 3º (LC 227/2026)', u: C, t: '§ 1º Considera-se <b>valor venal</b>, para fins do caput deste artigo, o valor pelo qual o bem ou direito seria negociado <b>à vista, em condições normais de mercado</b>. […] § 3º As administrações tributárias dos Municípios e do Distrito Federal deverão <b>divulgar os critérios</b> utilizados para estimar o valor venal […], o qual poderá ser <b>contestado</b> pelo contribuinte mediante a apresentação de <b>avaliação contraditória</b> em procedimento específico […].' },
    g1: { r: 'LC 116/2003, arts. 1º e 2º', u: S, t: 'Artigo 1º O Imposto Sobre Serviços de Qualquer Natureza […] tem como fato gerador a prestação de serviços constantes da <b>lista anexa</b>, ainda que esses <b>não se constituam como atividade preponderante</b> do prestador. […] § 4º A incidência do imposto <b>não depende da denominação</b> dada ao serviço prestado. Artigo 2º O imposto não incide sobre: I – as <b>exportações</b> de serviços para o exterior do País; II – a prestação de serviços em relação de <b>emprego</b> […]. Parágrafo único. Não se enquadram no disposto no inciso I os serviços desenvolvidos no Brasil, cujo <b>resultado aqui se verifique</b>, ainda que o pagamento seja feito por residente no exterior.' },
    g31: { r: 'Súmula Vinculante 31', u: V, t: 'É <b>inconstitucional</b> a incidência do imposto sobre serviços de qualquer natureza - ISS sobre operações de <b>locação de bens móveis</b>.' },
    g3: { r: 'LC 116/2003, art. 3º, caput e III', u: S, t: 'O serviço considera-se prestado, e o imposto, devido, no local do <b>estabelecimento prestador</b> ou, na falta do estabelecimento, no local do <b>domicílio do prestador</b>, exceto nas hipóteses previstas nos incisos I a XXV, quando o imposto será devido no local: […] III – da <b>execução da obra</b> […].' },
    g8: { r: 'LC 116/2003, arts. 7º, 8º e 8º-A', u: S, t: 'Artigo 7º A base de cálculo do imposto é o <b>preço do serviço</b>. […] Artigo 8º As alíquotas <b>máximas</b> do Imposto Sobre Serviços de Qualquer Natureza são as seguintes: […] II – demais serviços, <b>5%</b> (cinco por cento). Artigo 8º-A. A alíquota <b>mínima</b> do Imposto sobre Serviços de Qualquer Natureza é de <b>2%</b> (dois por cento).' }
  },
  lei: [['g32', 'g33', 'g626'], ['g1561', 'g182', 'g1455'], ['g1562', 'g1348', 'g38'], ['g1', 'g31'], ['g3', 'g8']],
  subs: [['ipt', 'IPTU: onde incide'], ['pro', 'IPTU: alíquotas'], ['itb', 'ITBI'], ['iss', 'ISS: o que paga'], ['loc', 'ISS: local e alíquota']],
  tec: [],
  cards: [
    { id: 'hg-c1', f: 'Quantos melhoramentos a zona urbana exige?', v: 'Pelo menos <b>dois</b>' },
    { id: 'hg-c2', f: 'Área urbanizável precisa dos melhoramentos?', v: '<b>Não</b>, se a lei local a define assim' },
    { id: 'hg-c3', f: 'Base do IPTU?', v: '<b>Valor venal</b>, sem os móveis' },
    { id: 'hg-c4', f: 'Templo em imóvel alugado paga IPTU?', v: '<b>Não</b>' },
    { id: 'hg-c5', f: 'Notificação do IPTU?', v: 'Envio do <b>carnê</b>' },
    { id: 'hg-c6', f: 'O que pode mudar a alíquota do IPTU?', v: '<b>Valor</b>, localização e uso<br>A área, <b>não</b>' },
    { id: 'hg-c7', f: 'Ordem das sanções ao terreno parado?', v: '• Dividir ou construir<br>• IPTU <b>no tempo</b><br>• Desapropriação' },
    { id: 'hg-c8', f: 'Quando há ITBI?', v: 'Entre <b>vivos</b>, <b>oneroso</b> e sobre <b>imóvel</b>' },
    { id: 'hg-c9', f: 'ITBI no imóvel dado para formar capital?', v: '<b>Imune</b>, até o valor do capital' },
    { id: 'hg-c10', f: 'Empresa imobiliária tem essa imunidade?', v: '<b>Tem</b>, na formação do capital<br>(STF, 2026)' },
    { id: 'hg-c11', f: 'Base do ITBI?', v: 'Valor à vista de <b>mercado</b><br>Pode ser contestada' },
    { id: 'hg-c12', f: 'ISS exige atividade principal?', v: '<b>Não</b>: basta estar na <b>lista</b>' },
    { id: 'hg-c13', f: 'Aluguel de bem móvel paga ISS?', v: '<b>Não</b><br>(Súmula Vinculante 31)' },
    { id: 'hg-c14', f: 'Serviço exportado paga ISS?', v: '<b>Não</b>, salvo se o <b>resultado</b> ocorre no Brasil' },
    { id: 'hg-c15', f: 'Onde se paga o ISS?', v: '• Regra: <b>prestador</b><br>• Obra: local da <b>execução</b>' },
    { id: 'hg-c16', f: 'Alíquotas do ISS?', v: '<b>2%</b> a <b>5%</b>' }
  ],
  questoes: [
    { id: 'hg-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ipt', d: 3, k: 'hg-c2', l: ['g626'], pg: 'x', q: 'O IPTU sobre imóvel em área que a lei local considera urbanizável depende da existência dos melhoramentos listados no CTN.', gab: 'E', x: ['depende', 'não depende'], com: '<b>O correto seria:</b> essa é a posição da <b>Súmula 626</b> do STJ.' },
    { id: 'hg-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ipt', d: 3, k: 'hg-c4', l: ['g1561'], q: 'Não incide IPTU sobre o imóvel alugado em que funciona um templo religioso.', gab: 'C', com: 'A regra protege o templo mesmo como <b>locatário</b>.' },
    { id: 'hg-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ipt', d: 3, k: 'hg-c3', l: ['g33'], pg: 'i', q: 'O valor dos móveis mantidos na casa entra na base de cálculo do IPTU.', gab: 'E', x: ['entra', 'não entra'], com: '<b>O correto seria:</b> conta só o valor venal do <b>imóvel</b>.' },
    { id: 'hg-ce04', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'hg-c6', l: ['g1561'], q: 'O IPTU pode ter alíquotas diferentes para imóveis residenciais e comerciais.', gab: 'C', com: 'O critério é o <b>uso</b> do imóvel.' },
    { id: 'hg-ce05', b: 'Cebraspe', tipo: 'CE', s: 'itb', d: 3, k: 'hg-c11', l: ['g38'], q: 'O contribuinte pode contestar, com avaliação contraditória, o valor venal estimado pelo Município para o ITBI.', gab: 'C', com: 'O Município também deve <b>divulgar</b> os seus critérios.' },
    { id: 'hg-ce06', b: 'Cebraspe', tipo: 'CE', s: 'itb', d: 3, k: 'hg-c8', l: ['g1562'], pg: 'x', q: 'A constituição de hipoteca sobre um imóvel gera a cobrança de ITBI.', gab: 'E', x: ['gera', 'não gera'], com: '<b>O correto seria:</b> os direitos reais de <b>garantia</b> ficam fora.' },
    { id: 'hg-ce07', b: 'Cebraspe', tipo: 'CE', s: 'iss', d: 3, k: 'hg-c12', l: ['g1'], pg: 't', q: 'Só há ISS se o serviço da lista for a atividade principal de quem o presta.', gab: 'E', x: ['for', 'for ou não'], com: '<b>O correto seria:</b> basta <b>prestar</b> o serviço listado.' },
    { id: 'hg-ce08', b: 'Cebraspe', tipo: 'CE', s: 'iss', d: 3, k: 'hg-c13', l: ['g31'], q: 'É inconstitucional cobrar ISS sobre o aluguel de máquinas.', gab: 'C', com: 'Alugar bem móvel é entregar uma coisa, e <b>não</b> prestar serviço.' },
    { id: 'hg-ce09', b: 'Cebraspe', tipo: 'CE', s: 'loc', d: 3, k: 'hg-c16', l: ['g8'], pg: 'c', q: 'A alíquota mínima do ISS é de 5%.', gab: 'E', x: ['5%', '2%'], com: '<b>O correto seria:</b> o outro número é o da alíquota <b>máxima</b>.' },
    { id: 'hg-fgv01', b: 'FGV', tipo: 'ME', s: 'itb', d: 3, k: 'hg-c10', l: ['g1348'], pg: 'cc-cc', q: 'Dois irmãos criaram uma empresa para alugar imóveis e entregaram um prédio como pagamento das suas cotas. O valor do prédio é igual ao do capital, e não há fraude. Segundo decisão do STF de 2026, o ITBI:',
      alt: ['é devido, pois a empresa aluga imóveis;', 'é devido só pela metade;', 'não é devido, pois a imunidade independe da atividade;', 'é devido depois de dois anos;', 'não é devido, pois prédio não é bem imóvel.'], gab: 2, com: 'A tese diz que a imunidade é <b>incondicionada</b>.', ex: ['O STF afastou essa condição nesse caso.', 'Não existe essa divisão.', '', 'A decisão não traz essa espera.', 'O prédio é bem imóvel.'] },
    { id: 'hg-fgv02', b: 'FGV', tipo: 'ME', s: 'itb', d: 3, k: 'hg-c9', l: ['g1348'], pg: 'cc-cc', q: 'Um sócio entregou à empresa um terreno de R$ 900.000 para formar capital de R$ 600.000. A diferença não virou capital. Segundo o STF, a imunidade do ITBI alcança:',
      alt: ['R$ 0;', 'R$ 300.000;', 'R$ 600.000;', 'R$ 900.000;', 'R$ 1.500.000.'], gab: 2, com: 'O limite é o <b>valor do capital</b>.', ex: ['A formação do capital é imune.', 'Essa é a parte que fica fora.', '', 'O que passa do capital não é imune.', 'É a soma dos dois valores.'] },
    { id: 'hg-fgv03', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'hg-c6', l: ['g1455'], pg: '-cccc', q: 'Uma lei municipal fixou alíquota maior de IPTU para as casas com mais de 400 metros quadrados, sem olhar para o valor. Segundo o STF, a lei é:',
      alt: ['inconstitucional, pois usa a área como critério;', 'constitucional, pois casa grande vale mais;', 'constitucional, pois a área é um tipo de uso;', 'inconstitucional, pois o IPTU não pode ser progressivo;', 'constitucional, se aprovada por decreto.'], gab: 0, com: 'A área <b>não</b> está entre os critérios da Constituição.', ex: ['', 'A área não se confunde com o valor.', 'O STF rejeitou esse argumento.', 'Ele pode, pelo valor.', 'Alíquota depende de lei.'] },
    { id: 'hg-fgv04', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'hg-c7', l: ['g182'], pg: 'ccc-c', q: 'Um dono mantém sem uso um terreno no centro. O Município já exigiu, sem sucesso, que ele construísse, conforme o plano diretor e a lei. O próximo passo é:',
      alt: ['desapropriar sem pagar;', 'cobrar ITR;', 'tomar o terreno por usucapião;', 'cobrar IPTU progressivo no tempo;', 'prender o proprietário.'], gab: 3, com: 'As sanções são <b>sucessivas</b>.', ex: ['A desapropriação vem depois e é paga em títulos.', 'O imóvel é urbano.', 'Isso não é sanção do plano diretor.', '', 'Não há essa sanção.'] },
    { id: 'hg-fgv05', b: 'FGV', tipo: 'ME', s: 'loc', d: 3, k: 'hg-c15', l: ['g3'], pg: 'c-ccc', q: 'Uma construtora com sede em Niterói executa a obra de um prédio em Petrópolis. O ISS da obra é devido a:',
      alt: ['Niterói, onde está a sede;', 'Petrópolis, onde a obra é executada;', 'Niterói, se o contrato disser;', 'Estado do Rio de Janeiro;', 'ambos, meio a meio.'], gab: 1, com: 'A obra é uma <b>exceção</b> à regra geral.', ex: ['Essa seria a regra geral.', '', 'O contrato não muda a regra.', 'O imposto é municipal.', 'Não há essa divisão.'] },
    { id: 'hg-fgv06', b: 'FGV', tipo: 'ME', s: 'iss', d: 3, k: 'hg-c14', l: ['g1'], pg: 'cccc-', q: 'Um engenheiro brasileiro fez, em Recife, o conserto de uma máquina que opera em Recife. Quem pagou foi uma empresa da Itália. Quanto ao ISS, o serviço:',
      alt: ['é exportação, pois o pagador é estrangeiro;', 'é exportação, pois o pagamento veio de fora;', 'é livre, pois conserto não é serviço;', 'só é tributado na Itália;', 'é tributado, pois o resultado se verificou no Brasil.'], gab: 4, com: 'O <b>resultado</b> ocorreu no Brasil.', ex: ['O pagador não define a exportação.', 'A origem do dinheiro não basta.', 'Conserto é serviço da lista.', 'O ISS é municipal e brasileiro.', ''] },
    { id: 'hg-fgv07', b: 'FGV', tipo: 'ME', s: 'ipt', d: 3, k: 'hg-c1', l: ['g32'], pg: 'cc-cc', q: 'A lei de um Município incluiu na zona urbana um bairro já ocupado, que não é tratado como área urbanizável nem de expansão. No local só há iluminação pública. Pelo CTN, o IPTU no bairro:',
      alt: ['pode ser cobrado, pois basta a lei;', 'pode ser cobrado, pois a iluminação basta;', 'não pode ser cobrado, pois falta mais um melhoramento;', 'não pode ser cobrado, pois faltam os cinco;', 'pode ser cobrado pela metade.'], gab: 2, com: 'A exigência é de pelo menos <b>dois</b> melhoramentos.', ex: ['A lei deve respeitar o mínimo do CTN.', 'Um só não é suficiente.', '', 'Não se exigem todos.', 'Não existe essa divisão.'] },
    { id: 'hg-fcc01', b: 'FCC', tipo: 'ME', s: 'itb', d: 1, k: 'hg-c8', l: ['g1562'], pg: '-cccc', q: 'Compete aos Municípios instituir imposto sobre a transmissão de bens imóveis',
      alt: ['entre vivos, por ato oneroso.', 'por herança.', 'por doação.', 'em garantia, por hipoteca.', 'por testamento.'], gab: 0, com: 'Se for de <b>graça</b>, o imposto é estadual.', ex: ['', 'É o ITCMD, estadual.', 'É o ITCMD, estadual.', 'A garantia fica fora.', 'É o ITCMD, estadual.'] },
    { id: 'hg-fcc02', b: 'FCC', tipo: 'ME', s: 'loc', d: 2, k: 'hg-c16', l: ['g8'], pg: 'cc-cc', q: 'A alíquota máxima do ISS é de',
      alt: ['2%.', '3%.', '5%.', '10%.', '15%.'], gab: 2, com: 'A mínima é de <b>2%</b>.', ex: ['Essa é a mínima.', 'Está dentro da faixa, mas não é o teto.', '', 'Passa do teto.', 'Passa do teto.'] },
    { id: 'hg-fcc03', b: 'FCC', tipo: 'ME', s: 'ipt', d: 2, k: 'hg-c5', l: ['g626'], pg: 'ccc-c', q: 'O contribuinte do IPTU é notificado do lançamento',
      alt: ['por visita do fiscal.', 'por sentença.', 'por edital, sempre.', 'pelo envio do carnê ao seu endereço.', 'por ligação telefônica.'], gab: 3, com: 'É o texto da <b>Súmula 397</b> do STJ.', ex: ['Não é exigida.', 'Não é exigida.', 'O carnê já basta.', '', 'O STJ não prevê isso.'] },
    { id: 'hg-fcc04', b: 'FCC', tipo: 'ME', s: 'pro', d: 2, k: 'hg-c7', l: ['g182'], pg: 'c-ccc', q: 'O IPTU progressivo no tempo aplica-se ao solo urbano',
      alt: ['de maior valor.', 'não edificado, subutilizado ou não utilizado.', 'ocupado por templos.', 'usado para moradia.', 'alugado a terceiros.'], gab: 1, com: 'Ele funciona como <b>sanção</b>.', ex: ['Essa é a outra progressividade.', '', 'Eles não pagam IPTU.', 'O uso adequado não é punido.', 'O aluguel não é motivo.'] },
    { id: 'hg-fcc05', b: 'FCC', tipo: 'ME', s: 'iss', d: 2, k: 'hg-c12', l: ['g1'], pg: 'cccc-', q: 'O ISS tem como fato gerador a prestação de serviços constantes',
      alt: ['do contrato entre as partes.', 'do costume do lugar.', 'da tabela de cada empresa.', 'de decreto do governador.', 'da lista anexa à lei complementar.'], gab: 4, com: 'Quem define a lista é a lei <b>complementar</b>.', ex: ['O contrato não define o imposto.', 'É preciso previsão legal.', 'A empresa não define o imposto.', 'O imposto é municipal.', ''] },
    { id: 'hg-fcc06', b: 'FCC', tipo: 'ME', s: 'ipt', d: 2, k: 'hg-c3', l: ['g33'], pg: 'cc-cc', q: 'A base de cálculo do IPTU é',
      alt: ['o valor do aluguel.', 'a renda do proprietário.', 'o valor venal do imóvel.', 'o número de moradores.', 'o preço dos móveis da casa.'], gab: 2, com: 'Os <b>móveis</b> não entram na conta.', ex: ['O CTN não usa esse valor.', 'Essa é base do IR.', '', 'Isso não mede o imóvel.', 'Eles não são considerados.'] },
    { id: 'hg-fcc07', b: 'FCC', tipo: 'ME', s: 'loc', d: 2, k: 'hg-c15', l: ['g3'], pg: '-cccc', q: 'Em regra, o serviço considera-se prestado, para fins de ISS, no local',
      alt: ['do estabelecimento prestador.', 'da capital do Estado.', 'escolhido pelo cliente.', 'do banco que recebe o pagamento.', 'de nascimento do prestador.'], gab: 0, com: 'Há uma lista de <b>exceções</b>, como a obra.', ex: ['', 'O imposto é de cada Município.', 'A lei já define.', 'O banco não define o local.', 'Isso não importa.'] },
    { id: 'hg-fcc08', b: 'FCC', tipo: 'ME', s: 'iss', d: 2, k: 'hg-c14', l: ['g1'], pg: 'ccc-c', q: 'O ISS não incide sobre',
      alt: ['serviço de profissional autônomo.', 'serviço eventual listado.', 'serviço vindo do exterior.', 'exportação de serviço para o exterior.', 'serviço com outro nome no contrato.'], gab: 3, com: 'A regra vale quando o <b>resultado</b> ocorre fora.', ex: ['Ele pode pagar ISS.', 'Não se exige habitualidade principal.', 'Ele é tributado.', '', 'O nome não importa.'] }
  ]
});
})();
