/* Central de Estudos — Direito Tributário › Impostos da União. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
const F = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm';
const J = 'https://processo.stj.jus.br/repetitivos/temas_repetitivos/pesquisa.jsp?novaConsulta=true&tipo_pesquisa=T&cod_tema_inicial=174&cod_tema_final=174';
centralAdd({
  id: 'trib-uniao', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, art. 153, ADCT, arts. 126 e 126-A, e CTN, arts. 19, 29, 43, 46 e 63, conferidos no Planalto; Tema 174 do STJ, em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '🎛️ Os que regulam a economia', ini: 'quatro impostos servem também para frear ou estimular o mercado.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Imposto</th><th>Sobre o quê</th></tr></thead><tbody>
      <tr><td><b>II</b></td><td>Produto que <b>entra</b> no país</td></tr>
      <tr><td><b>IE</b></td><td>Produto que <b>sai</b> do país</td></tr>
      <tr><td><b>IPI</b></td><td>Produto <b>industria&shy;lizado</b></td></tr>
      <tr><td><b>IOF</b></td><td>Crédito, câmbio, seguro e títulos</td></tr></tbody></table></div>
      <p><b>Regra especial:</b> o <b>Poder Executivo</b> pode mudar a <b>alíquota</b> desses quatro, dentro dos limites da <b>lei</b>.</p>
      <p><b>Ouro:</b> quando é ativo financeiro, paga <b>só IOF</b>. Como joia, segue as regras de mercadoria.</p>` },
    { t: '💰 Imposto de renda', ini: 'alcança o que aumenta o patrimônio da pessoa.', h: `
      <p><b>Nasce</b> quando a pessoa <b>adquire a disponibilidade</b> da renda. O nome dado ao rendimento não importa.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Critério</th><th>Ideia</th></tr></thead><tbody>
      <tr><td><b>Genera&shy;lidade</b></td><td>Todas as <b>pessoas</b></td></tr>
      <tr><td><b>Universa&shy;lidade</b></td><td>Todas as <b>rendas</b></td></tr>
      <tr><td><b>Progressi&shy;vidade</b></td><td>Maior renda, maior <b>alíquota</b></td></tr></tbody></table></div>
      <p><b>A fonte pagadora</b> pode ser responsável por reter e recolher o imposto.</p>
      <p><b>Mudar a alíquota</b> do IR exige <b>lei</b>. Decreto não basta.</p>` },
    { t: '🏭 IPI', ini: 'recai sobre o produto que passou por industrialização.', h: `
      <p><b>Nasce</b> em três momentos:</p>
      <ul><li>na <b>saída</b> do estabelecimento;</li><li>no <b>desembaraço</b> do produto importado;</li><li>na <b>arrematação</b> em leilão.</li></ul>
      <p><b>É obrigatório que ele seja:</b></p>
      <ul><li><b>seletivo:</b> quanto mais essencial o produto, menor o peso;</li><li><b>não cumulativo:</b> desconta-se o que foi cobrado antes.</li></ul>
      <p><b>Exportação:</b> não paga IPI.</p>
      <p><b>A partir de 2027</b>, as alíquotas vão a <b>zero</b>. Ficam fora os produtos com incentivo na <b>Zona Franca de Manaus</b> e, até o Imposto Seletivo ser cobrado, os produtos nocivos.</p>` },
    { t: '🌾 ITR', ini: 'é o imposto sobre a terra rural.', h: `
      <p><b>Incide</b> sobre a propriedade, o domínio útil ou a <b>posse</b> de imóvel <b>fora da zona urbana</b>.</p>
      <p><b>É progressivo</b> para desestimular a terra <b>improdutiva</b>.</p>
      <p><b>Não paga:</b> a <b>pequena gleba</b> explorada pelo dono que não tem outro imóvel.</p>
      <p><b>Município pode fiscalizar e cobrar</b>, se quiser, sem reduzir o imposto. O ITR continua <b>federal</b>.</p>
      <p><b>Imóvel na cidade, usado para plantio?</b> Provado o uso rural, paga <b>ITR</b>, e não IPTU. É a posição do STJ.</p>` },
    { t: '🚬 Imposto Seletivo', ini: 'é novo e mira o que faz mal à saúde ou ao meio ambiente.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Incide</b></td><td><b>Uma única vez</b></td></tr>
      <tr><td><b>Não incide</b></td><td><b>Exporta&shy;ção</b>, energia elétrica e telecomu&shy;nicações</td></tr>
      <tr><td><b>Quais bens</b></td><td>Lei <b>comple&shy;mentar</b></td></tr>
      <tr><td><b>Alíquotas</b></td><td>Lei <b>ordinária</b></td></tr>
      <tr><td><b>Extração</b></td><td>Até <b>1%</b> do valor de mercado</td></tr></tbody></table></div>
      <p><b>Por fora:</b> ele não entra na própria base. Mas <b>entra</b> na base do ICMS, do ISS, do IBS e da CBS.</p>
      <p><b>Cuidado com o nome:</b> IPI <b>seletivo</b> é uma característica. Imposto Seletivo é <b>outro imposto</b>.</p>` }
  ],
  bizus: ['II, IE, IPI e IOF: o Executivo gira o botão da alíquota.', 'Generalidade são pessoas; universalidade são rendas.', 'IPI deve ser seletivo; é obrigação, não escolha.', 'ITR castiga a terra parada.', 'Seletivo cobra uma vez só e não vai na exportação.'],
  jogos: [
    { id: 'hd-j1', tipo: 'liga', t: 'O Executivo pode mudar a alíquota?', op: ['Pode', 'Não pode'], itens: [
      { q: 'IOF', r: 0, e: 'Está na lista do artigo 153, § 1º.' }, { q: 'Imposto de renda', r: 1, e: 'Depende de lei.' }] },
    { id: 'hd-j2', tipo: 'liga', t: 'Qual é o critério do IR?', op: ['Generalidade', 'Universalidade', 'Progressividade'], itens: [
      { q: 'Quem ganha mais tem alíquota maior', r: 2, e: 'A alíquota sobe com a renda.' }, { q: 'Alcança todas as pessoas', r: 0, e: 'Olha para quem paga.' }, { q: 'Alcança todas as rendas', r: 1, e: 'Olha para o que se ganha.' }] },
    { id: 'hd-j3', tipo: 'liga', t: 'Há IPI?', op: ['Há', 'Não há'], itens: [
      { q: 'Venda de geladeira para outro país', r: 1, e: 'A exportação não paga.' }, { q: 'Desembaraço de máquina importada', r: 0, e: 'É um dos momentos do CTN.' }] },
    { id: 'hd-j4', tipo: 'liga', t: 'Sobre o ITR', op: ['Certo', 'Errado'], itens: [
      { q: 'O Município pode optar por cobrá-lo', r: 0, e: 'Sem reduzir o imposto.' }, { q: 'Toda terra rural é isenta', r: 1, e: 'Só a pequena gleba, com condições.' }] },
    { id: 'hd-j5', tipo: 'liga', t: 'O Imposto Seletivo incide?', op: ['Incide', 'Não incide'], itens: [
      { q: 'Energia elétrica', r: 1, e: 'A Constituição a exclui.' }, { q: 'Produto nocivo à saúde listado em lei complementar', r: 0, e: 'É o alvo do imposto.' }] }
  ],
  fonte: {
    d153: { r: 'CF, art. 153, caput e § 1º', u: F, t: 'Compete à <b>União</b> instituir impostos sobre: I - <b>importação</b> de produtos estrangeiros; II - <b>exportação</b>, para o exterior, de produtos nacionais ou nacionalizados; III - <b>renda</b> e proventos de qualquer natureza; IV - produtos <b>industrializados</b>; V - operações de <b>crédito, câmbio e seguro</b>, ou relativas a títulos ou valores mobiliários; VI - propriedade territorial <b>rural</b>; VII - grandes fortunas, nos termos de lei complementar. VIII - produção, extração, comercialização ou importação de bens e serviços <b>prejudiciais à saúde ou ao meio ambiente</b>, nos termos de lei complementar. § 1º É facultado ao <b>Poder Executivo</b>, atendidas as condições e os limites estabelecidos em lei, <b>alterar as alíquotas</b> dos impostos enumerados nos incisos <b>I, II, IV e V</b>.' },
    d1535: { r: 'CF, art. 153, § 5º', u: F, t: 'O <b>ouro</b>, quando definido em lei como <b>ativo financeiro</b> ou instrumento cambial, sujeita-se <b>exclusivamente</b> à incidência do imposto de que trata o inciso V do caput deste artigo, devido na operação de origem; a alíquota mínima será de <b>um por cento</b> […].' },
    d1532: { r: 'CF, art. 153, § 2º, I', u: F, t: 'O imposto previsto no inciso III: I - será informado pelos critérios da <b>generalidade</b>, da <b>universalidade</b> e da <b>progressividade</b>, na forma da lei;' },
    d43: { r: 'CTN, arts. 43 e 45, parágrafo único', u: C, t: 'Artigo 43. O impôsto, de competência da União, sôbre a renda e proventos de qualquer natureza tem como fato gerador a <b>aquisição da disponibilidade econômica ou jurídica</b> […]. § 1º A incidência do imposto <b>independe da denominação</b> da receita ou do rendimento, da localização, condição jurídica ou nacionalidade da fonte, da origem e da forma de percepção. […] Artigo 45, parágrafo único. A lei pode atribuir à <b>fonte pagadora</b> […] a condição de <b>responsável</b> pelo impôsto cuja retenção e recolhimento lhe caibam.' },
    d1533: { r: 'CF, art. 153, § 3º, I a III', u: F, t: 'O imposto previsto no inciso IV: I - <b>será seletivo</b>, em função da <b>essencialidade</b> do produto; II - será <b>não-cumulativo</b>, compensando-se o que for devido em cada operação com o montante cobrado nas anteriores; III - <b>não incidirá</b> sobre produtos industrializados destinados ao <b>exterior</b>.' },
    d46: { r: 'CTN, art. 46', u: C, t: 'O impôsto […] sôbre produtos industrializados tem como fato gerador: I - o seu <b>desembaraço aduaneiro</b>, quando de procedência estrangeira; II - a sua <b>saída</b> dos estabelecimentos a que se refere o parágrafo único do artigo 51; III - a sua <b>arrematação</b>, quando apreendido ou abandonado e levado a leilão. Parágrafo único. […] considera-se industrializado o produto que tenha sido submetido a qualquer operação que lhe <b>modifique a natureza ou a finalidade</b>, ou o aperfeiçoe para o consumo.' },
    d126: { r: 'ADCT, arts. 126, III, e 126-A', u: F, t: 'Artigo 126. A partir de <b>2027</b>: […] III – o imposto previsto no inciso IV do caput do artigo 153 da Constituição Federal terá suas alíquotas reduzidas a <b>0 (zero)</b>, <b>exceto</b> em relação aos produtos: a) que tenham industrialização incentivada na <b>Zona Franca de Manaus</b> […]; e b) enquadrados nas hipóteses de bens considerados <b>prejudiciais à saúde ou ao meio ambiente</b> […]. Artigo 126-A. A partir da produção de efeito das alíquotas a que se refere o inciso VI do § 6º do artigo 153 da Constituição Federal: I – será cobrado o imposto previsto no inciso VIII […]; e II – <b>cessará a incidência</b> do imposto previsto no inciso IV […] sobre os produtos de que trata a alínea ‘b’ […].' },
    d1534: { r: 'CF, art. 153, § 4º', u: F, t: 'O imposto previsto no inciso VI do caput: I - será <b>progressivo</b> e terá suas alíquotas fixadas de forma a desestimular a manutenção de propriedades <b>improdutivas</b>; II - não incidirá sobre <b>pequenas glebas rurais</b>, definidas em lei, quando as explore o proprietário que <b>não possua outro imóvel</b>; III - será <b>fiscalizado e cobrado pelos Municípios</b> que assim optarem, na forma da lei, desde que não implique <b>redução</b> do imposto ou qualquer outra forma de renúncia fiscal.' },
    d29: { r: 'CTN, art. 29', u: C, t: 'O impôsto, de competência da União, sobre a propriedade territorial rural tem como fato gerador a <b>propriedade, o domínio útil ou a posse</b> de imóvel por natureza, como definido na lei civil, localizado <b>fora da zona urbana</b> do Município.' },
    d174: { r: 'STJ, Tema 174', u: J, t: 'Em resumo nosso: o imóvel situado na <b>área urbana</b> paga <b>ITR</b>, e não IPTU, quando se <b>comprova</b> que é usado em exploração vegetal, agrícola, pecuária, extrativa ou agroindustrial.' },
    d1536: { r: 'CF, art. 153, § 6º', u: F, t: 'O imposto previsto no inciso VIII do caput deste artigo: I - <b>não incidirá</b> sobre as <b>exportações</b> nem sobre as operações com <b>energia elétrica</b> e com <b>telecomunicações</b>; II - incidirá <b>uma única vez</b> sobre o bem ou serviço; III - <b>não integrará sua própria base</b> de cálculo; IV - <b>integrará a base</b> de cálculo dos tributos previstos nos artigos 155, II, 156, III, 156-A e 195, V; V - poderá ter o mesmo fato gerador e base de cálculo de outros tributos; VI - terá suas alíquotas fixadas em <b>lei ordinária</b> […]; VII - na <b>extração</b>, o imposto será cobrado independentemente da destinação, caso em que a alíquota máxima corresponderá a <b>1%</b> (um por cento) do valor de mercado do produto.' }
  },
  lei: [['d153', 'd1535'], ['d1532', 'd43'], ['d1533', 'd46', 'd126'], ['d1534', 'd29', 'd174'], ['d1536']],
  subs: [['reg', 'II, IE e IOF'], ['ren', 'Imposto de renda'], ['ipi', 'IPI'], ['itr', 'ITR'], ['sel', 'Imposto Seletivo']],
  tec: [],
  cards: [
    { id: 'hd-c1', f: 'Que alíquotas o Executivo pode mudar?', v: '<b>II, IE, IPI e IOF</b><br>Nos limites da lei' },
    { id: 'hd-c2', f: 'Ouro como ativo financeiro paga o quê?', v: 'Só <b>IOF</b>' },
    { id: 'hd-c3', f: 'O que o IOF alcança?', v: 'Crédito, câmbio, seguro e <b>títulos</b>' },
    { id: 'hd-c4', f: 'Fato gerador do imposto de renda?', v: '<b>Aquisição da disponibilidade</b> da renda' },
    { id: 'hd-c5', f: 'Generalidade × universalidade?', v: '• Generalidade: <b>pessoas</b><br>• Universalidade: <b>rendas</b>' },
    { id: 'hd-c6', f: 'Papel da fonte pagadora no IR?', v: 'Pode ser <b>responsável</b> pela retenção' },
    { id: 'hd-c7', f: 'O IPI pode ou deve ser seletivo?', v: '<b>Deve</b>, pela essencialidade' },
    { id: 'hd-c8', f: 'IPI na exportação?', v: '<b>Não incide</b>' },
    { id: 'hd-c9', f: 'Quando nasce o IPI?', v: '<b>Saída</b>, desembaraço ou arrematação' },
    { id: 'hd-c10', f: 'IPI a partir de 2027?', v: 'Alíquota <b>zero</b>, em regra<br>Exceção: Zona Franca de Manaus' },
    { id: 'hd-c11', f: 'Para que serve a progressividade do ITR?', v: 'Desestimular terra <b>improdutiva</b>' },
    { id: 'hd-c12', f: 'O Município pode cobrar o ITR?', v: 'Sim, se <b>optar</b><br>Sem reduzir o imposto' },
    { id: 'hd-c13', f: 'Pequena gleba rural paga ITR?', v: '<b>Não</b>, se o dono a explora e não tem outro imóvel' },
    { id: 'hd-c14', f: 'Imóvel urbano com uso rural provado?', v: '<b>ITR</b>, para o STJ' },
    { id: 'hd-c15', f: 'Quantas vezes incide o Imposto Seletivo?', v: '<b>Uma</b> só' },
    { id: 'hd-c16', f: 'Onde o Imposto Seletivo não incide?', v: '<b>Exportação</b>, energia elétrica e telecomunicações' },
    { id: 'hd-c17', f: 'Seletivo: lei dos bens × lei das alíquotas?', v: '• Bens: <b>complementar</b><br>• Alíquotas: <b>ordinária</b>' }
  ],
  questoes: [
    { id: 'hd-ce01', b: 'Cebraspe', tipo: 'CE', s: 'reg', d: 3, k: 'hd-c2', l: ['d1535'], q: 'O ouro definido em lei como ativo financeiro sujeita-se exclusivamente ao IOF.', gab: 'C', com: 'A alíquota <b>mínima</b> é de 1%.' },
    { id: 'hd-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ren', d: 3, k: 'hd-c4', l: ['d43'], q: 'A incidência do imposto de renda não depende do nome dado ao rendimento recebido.', gab: 'C', com: 'Vale a <b>disponibilidade</b> da renda, e não o rótulo.' },
    { id: 'hd-ce03', b: 'Cebraspe', tipo: 'CE', s: 'ren', d: 3, k: 'hd-c5', l: ['d1532'], pg: 'c', q: 'No imposto de renda, a generalidade significa que o imposto alcança todas as rendas.', gab: 'E', x: ['todas as rendas', 'todas as pessoas'], com: '<b>O correto seria:</b> a palavra que se liga às rendas é <b>universalidade</b>.' },
    { id: 'hd-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ipi', d: 3, k: 'hd-c7', l: ['d1533'], pg: 'x', q: 'A Constituição apenas permite que o IPI seja seletivo em função da essencialidade do produto.', gab: 'E', x: ['apenas permite', 'determina'], com: '<b>O correto seria:</b> o texto diz <b>será seletivo</b>.' },
    { id: 'hd-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ipi', d: 3, k: 'hd-c9', l: ['d46'], q: 'O desembaraço aduaneiro de produto industrializado estrangeiro é fato gerador do IPI.', gab: 'C', com: 'Os outros momentos são a <b>saída</b> e a arrematação.' },
    { id: 'hd-ce06', b: 'Cebraspe', tipo: 'CE', s: 'itr', d: 3, k: 'hd-c14', l: ['d174'], q: 'Segundo o STJ, incide ITR sobre imóvel situado em área urbana quando se comprova o seu uso na agricultura.', gab: 'C', com: 'O que pesa é o <b>uso</b> do imóvel.' },
    { id: 'hd-ce07', b: 'Cebraspe', tipo: 'CE', s: 'itr', d: 3, k: 'hd-c12', l: ['d1534'], pg: 't', q: 'O Município que optar por fiscalizar e cobrar o ITR pode reduzir o valor do imposto.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> a opção vale para <b>cobrar</b>, e não para dar desconto.' },
    { id: 'hd-ce08', b: 'Cebraspe', tipo: 'CE', s: 'sel', d: 3, k: 'hd-c15', l: ['d1536'], pg: 'i', q: 'O Imposto Seletivo incide em cada etapa da cadeia de venda do bem.', gab: 'E', x: ['em cada etapa da', 'uma única vez na'], com: '<b>O correto seria:</b> ele é cobrado <b>uma vez só</b> sobre o bem ou serviço.' },
    { id: 'hd-ce09', b: 'Cebraspe', tipo: 'CE', s: 'sel', d: 3, k: 'hd-c16', l: ['d1536'], pg: 'x', q: 'O Imposto Seletivo incide sobre as exportações.', gab: 'E', x: ['incide', 'não incide'], com: '<b>O correto seria:</b> também ficam fora a <b>energia elétrica</b> e as telecomunicações.' },
    { id: 'hd-fgv01', b: 'FGV', tipo: 'ME', s: 'reg', d: 3, k: 'hd-c1', l: ['d153'], pg: 'c-ccc', q: 'O governo federal quer mudar, por decreto e dentro dos limites da lei, a alíquota de um imposto. A Constituição permite essa forma no caso do:',
      alt: ['imposto de renda;', 'imposto sobre operações de câmbio;', 'ITR;', 'imposto sobre grandes fortunas;', 'Imposto Seletivo.'], gab: 1, com: 'A lista tem <b>II, IE, IPI e IOF</b>.', ex: ['Ele depende de lei.', '', 'Ele depende de lei.', 'Ele não está na lista.', 'As alíquotas dele vêm de lei ordinária.'] },
    { id: 'hd-fgv02', b: 'FGV', tipo: 'ME', s: 'itr', d: 3, k: 'hd-c13', l: ['d1534'], pg: 'cccc-', q: 'Rute explora sozinha a sua pequena gleba rural, dentro do tamanho definido em lei, e não tem outro imóvel. Quanto ao ITR, ela:',
      alt: ['paga IPTU no lugar dele;', 'paga, mas só se a terra for produtiva;', 'paga, com alíquota mínima;', 'não paga, pois todo imóvel rural é imune;', 'não paga, pois o imposto não incide nesse caso.'], gab: 4, com: 'A Constituição <b>protege</b> esse caso.', ex: ['O imóvel é rural.', 'A produção não cria o dever aqui.', 'O imposto não incide.', 'A regra é só para a pequena gleba.', ''] },
    { id: 'hd-fgv03', b: 'FGV', tipo: 'ME', s: 'ipi', d: 3, k: 'hd-c8', l: ['d1533'], pg: 'cc-cc', q: 'Uma fábrica vende parte da sua produção de fogões a clientes no Chile. Sobre essa parte, o IPI:',
      alt: ['incide com alíquota menor;', 'incide, mas é devolvido depois;', 'não incide;', 'incide só sobre o lucro;', 'incide em dobro.'], gab: 2, com: 'Produto exportado sai <b>sem</b> esse imposto.', ex: ['Ele não incide.', 'Não chega a haver incidência.', '', 'A base do IPI não é o lucro.', 'Não existe essa regra.'] },
    { id: 'hd-fgv04', b: 'FGV', tipo: 'ME', s: 'ipi', d: 3, k: 'hd-c10', l: ['d126'], pg: '-cccc', q: 'Considere a regra que a Constituição fixa para o IPI a partir de 2027. Uma fábrica de São Paulo faz cadeiras comuns, sem incentivo na Zona Franca de Manaus e sem risco à saúde ou ao meio ambiente. A alíquota do IPI sobre essas cadeiras será:',
      alt: ['reduzida a zero;', 'mantida como era;', 'reduzida à metade;', 'fixada pelo Estado;', 'igual à do Imposto Seletivo.'], gab: 0, com: 'É a <b>regra geral</b> da reforma para o imposto.', ex: ['', 'As alíquotas são reduzidas.', 'A redução é total.', 'O IPI é federal.', 'São impostos diferentes.'] },
    { id: 'hd-fgv05', b: 'FGV', tipo: 'ME', s: 'sel', d: 3, k: 'hd-c17', l: ['d1536'], pg: 'ccc-c', q: 'A lei complementar já definiu os bens sujeitos ao Imposto Seletivo. Falta fixar as alíquotas. Pela Constituição, isso deve ser feito por:',
      alt: ['decreto do presidente;', 'resolução do Senado;', 'emenda à Constituição;', 'lei ordinária;', 'convênio entre os Estados.'], gab: 3, com: 'Os bens e as alíquotas têm <b>leis de tipos diferentes</b>.', ex: ['O Seletivo não está na lista do artigo 153, § 1º.', 'Ela não fixa essas alíquotas.', 'Não é preciso emenda.', '', 'O imposto é federal.'] },
    { id: 'hd-fgv06', b: 'FGV', tipo: 'ME', s: 'ren', d: 3, k: 'hd-c6', l: ['d43'], pg: 'c-ccc', q: 'Uma empresa paga o salário de Caio e, por ordem da lei, desconta o imposto de renda e o recolhe. Nessa relação, a empresa é:',
      alt: ['contribuinte, pois faz o pagamento;', 'responsável pela retenção e pelo recolhimento;', 'credora do imposto;', 'dona do valor descontado;', 'estranha à relação tributária.'], gab: 1, com: 'Quem <b>aufere</b> a renda é Caio.', ex: ['O contribuinte é quem tem a renda.', '', 'A credora é a União.', 'O valor pertence ao Fisco.', 'A lei lhe dá um dever.'] },
    { id: 'hd-fgv07', b: 'FGV', tipo: 'ME', s: 'ren', d: 3, k: 'hd-c4', l: ['d43'], pg: 'cccc-', q: 'Em dezembro, Lia vendeu consultoria a uma empresa e recebeu o pagamento na sua conta. O contrato chama o valor de ajuda de custo, mas ele remunera o trabalho. O imposto de renda:',
      alt: ['não incide, por causa do nome no contrato;', 'não incide, pois consultoria só paga ISS;', 'só incide se ela gastar o dinheiro;', 'só incide sobre salário com carteira;', 'incide, pois ela adquiriu a disponibilidade da renda.'], gab: 4, com: 'Houve <b>acréscimo</b> no patrimônio.', ex: ['O nome não importa.', 'O ISS não afasta o IR.', 'O gasto não é exigido.', 'Alcança qualquer renda do trabalho.', ''] },
    { id: 'hd-fcc01', b: 'FCC', tipo: 'ME', s: 'reg', d: 1, k: 'hd-c3', l: ['d153'], pg: 'cc-cc', q: 'Compete à União instituir imposto sobre',
      alt: ['serviços de qualquer natureza.', 'propriedade de veículos.', 'operações de crédito, câmbio e seguro.', 'transmissão por herança.', 'propriedade urbana.'], gab: 2, com: 'É o <b>IOF</b>.', ex: ['É dos Municípios.', 'É dos Estados.', '', 'É dos Estados.', 'É dos Municípios.'] },
    { id: 'hd-fcc02', b: 'FCC', tipo: 'ME', s: 'ren', d: 2, k: 'hd-c5', l: ['d1532'], pg: '-cccc', q: 'O imposto de renda será informado pelos critérios da',
      alt: ['generalidade, universalidade e progressividade.', 'capitação, territorialidade e origem.', 'cumulatividade, destino e uso.', 'localização, uso e tempo.', 'seletividade, neutralidade e essencialidade.'], gab: 0, com: 'São <b>três</b> critérios.', ex: ['', 'Não são os do IR.', 'Não são os do IR.', 'Lembram o IPTU.', 'A seletividade é do IPI.'] },
    { id: 'hd-fcc03', b: 'FCC', tipo: 'ME', s: 'itr', d: 2, k: 'hd-c11', l: ['d1534'], pg: 'ccc-c', q: 'As alíquotas do ITR são fixadas de forma a desestimular',
      alt: ['a exportação de alimentos.', 'o trabalho no campo.', 'a compra de máquinas.', 'a manutenção de propriedades improdutivas.', 'a agricultura familiar.'], gab: 3, com: 'O imposto tem uma função <b>além</b> de arrecadar.', ex: ['O ITR não trata disso.', 'É o contrário do objetivo.', 'O ITR não trata disso.', '', 'A pequena gleba é protegida.'] },
    { id: 'hd-fcc04', b: 'FCC', tipo: 'ME', s: 'ipi', d: 2, k: 'hd-c7', l: ['d1533'], pg: 'c-ccc', q: 'O IPI será seletivo em função',
      alt: ['do lucro da empresa.', 'da essencialidade do produto.', 'do Estado de origem.', 'da idade do comprador.', 'do número de empregados.'], gab: 1, com: 'Produto essencial paga <b>menos</b>.', ex: ['Não é esse o critério.', '', 'Não é esse o critério.', 'Não é esse o critério.', 'Não é esse o critério.'] },
    { id: 'hd-fcc05', b: 'FCC', tipo: 'ME', s: 'sel', d: 2, k: 'hd-c16', l: ['d1536'], pg: 'cccc-', q: 'O Imposto Seletivo não incide sobre operações com',
      alt: ['cigarros.', 'produtos importados em geral.', 'bebidas alcoólicas.', 'bens nocivos ao meio ambiente.', 'energia elétrica e telecomunicações.'], gab: 4, com: 'A exportação <b>também</b> está fora.', ex: ['Eles fazem mal à saúde.', 'A importação pode ser alcançada.', 'Elas fazem mal à saúde.', 'Eles são o alvo do imposto.', ''] },
    { id: 'hd-fcc06', b: 'FCC', tipo: 'ME', s: 'itr', d: 2, k: 'hd-c12', l: ['d1534'], pg: 'cc-cc', q: 'O ITR será fiscalizado e cobrado, na forma da lei, pelos',
      alt: ['cartórios de imóveis.', 'Estados, em qualquer caso.', 'Municípios que assim optarem.', 'sindicatos rurais.', 'Municípios, mesmo sem opção.'], gab: 2, com: 'O imposto <b>continua</b> a ser da União.', ex: ['Eles não cobram o imposto.', 'A opção é dos Municípios.', '', 'Eles não cobram o imposto.', 'É preciso optar.'] },
    { id: 'hd-fcc07', b: 'FCC', tipo: 'ME', s: 'ipi', d: 2, k: 'hd-c9', l: ['d46'], pg: '-cccc', q: 'Constitui fato gerador do IPI, no caso de produto apreendido e levado a leilão, a',
      alt: ['arrematação.', 'apreensão.', 'entrega do lance inicial.', 'guarda no depósito.', 'publicação do edital.'], gab: 0, com: 'São <b>três</b> momentos no artigo 46.', ex: ['', 'Ela vem antes.', 'O lance pode ser superado.', 'Ela não é fato gerador.', 'Ela só anuncia o leilão.'] },
    { id: 'hd-fcc08', b: 'FCC', tipo: 'ME', s: 'reg', d: 2, k: 'hd-c1', l: ['d153'], pg: 'ccc-c', q: 'Atendidos os limites da lei, o Poder Executivo pode alterar as alíquotas dos impostos sobre',
      alt: ['renda e propriedade rural.', 'herança e doação.', 'grandes fortunas e renda.', 'importação e exportação.', 'veículos e imóveis.'], gab: 3, com: 'São impostos que <b>regulam</b> a economia.', ex: ['Dependem de lei.', 'É imposto estadual.', 'Dependem de lei.', '', 'Não são da União.'] }
  ]
});
})();
