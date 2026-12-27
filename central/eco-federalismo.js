/* Central de Estudos — Economia e Finanças Públicas › Federalismo fiscal. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'eco-federalismo', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 157 a 161, conferidos no Planalto, com a EC 132/2023; teoria do federalismo fiscal em resumo nosso, conferida em material de estudo; situações e contas próprias',
  resumo: [
    { t: '🗺️ Por que dividir o governo', ini: 'quem conhece melhor o buraco da rua: a prefeitura ou o governo federal? Essa é a ideia de descentralizar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Melhor no local</th><th>Melhor no central</th></tr></thead><tbody>
      <tr><td>As pessoas de cada lugar querem coisas <b>diferentes</b></td><td>Todos usam o <b>mesmo</b> serviço, como a defesa</td></tr>
      <tr><td>O efeito fica <b>no lugar</b></td><td>O efeito <b>atinge os vizinhos</b></td></tr>
      <tr><td>Não há ganho em produzir em grande quantidade</td><td>Há <b>economia de escala</b></td></tr></tbody></table></div>
      <p><b>Oates</b> (teorema da descentralização): sem efeito nos vizinhos nem ganho de escala, é melhor que o <b>governo local</b> decida.</p>
      <p><b>Tiebout</b> (votar com os pés): a pessoa <b>se muda</b> para a cidade que oferece os serviços e tributos de que gosta.</p>
      <p><b>As três funções:</b> a <b>alocativa</b> pode ser dividida. A <b>distributiva</b> e a <b>estabilizadora</b> cabem sobretudo ao governo <b>central</b>.</p>` },
    { t: '🧲 Quem cobra qual tributo', ini: 'se a cidade tributar algo que se muda com facilidade, ele vai embora para a cidade vizinha.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Base do tributo</th><th>Melhor com</th></tr></thead><tbody>
      <tr><td><b>Parada</b>, como o imóvel</td><td>Governo <b>local</b></td></tr>
      <tr><td><b>Móvel</b>, como a renda</td><td>Governo <b>central</b></td></tr></tbody></table></div>
      <p><b>Também importam:</b></p>
      <ul><li><b>facilidade</b> de cobrar;</li><li><b>economia de escala</b> na cobrança;</li><li>uso para <b>redistribuir renda</b>, que fica melhor com o governo central.</li></ul>
      <p><b>Guerra fiscal:</b> os governos reduzem tributos para <b>atrair empresas</b> uns dos outros. No fim, todos podem arrecadar menos.</p>` },
    { t: '🔁 Transferências entre governos', ini: 'nem sempre o governo que mais gasta é o que mais arrecada. As transferências corrigem isso.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Desequilíbrio</th><th>Entre quem</th></tr></thead><tbody>
      <tr><td><b>Vertical</b></td><td>Níveis <b>diferentes</b>: a União arrecada mais, e o município precisa</td></tr>
      <tr><td><b>Horizontal</b></td><td>O <b>mesmo</b> nível: estado rico e estado pobre</td></tr></tbody></table></div>
      <p><b>Tipos de transferência:</b></p>
      <ul><li><b>Incondicional:</b> quem recebe gasta <b>como quiser</b>.</li><li><b>Condicional:</b> só vale para um <b>fim definido</b>.</li><li><b>Com contrapartida:</b> quem recebe também <b>põe uma parte</b>.</li></ul>
      <p><b>Efeito nos vizinhos?</b> A transferência condicional com contrapartida estimula o governo local a oferecer <b>mais</b> do serviço.</p>` },
    { t: '🇧🇷 Repartição direta no Brasil', ini: 'parte do imposto cobrado por um governo já pertence a outro. A Constituição diz quanto.', h: `
      <p><b>O que cabe ao Município:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Imposto</th><th>Parte</th></tr></thead><tbody>
      <tr><td><b>IPVA</b> (do Estado)</td><td><b>50%</b></td></tr>
      <tr><td><b>ICMS</b> (do Estado)</td><td><b>25%</b></td></tr>
      <tr><td><b>IBS</b>, na parte dos Estados</td><td><b>25%</b></td></tr>
      <tr><td><b>ITR</b> (da União)</td><td><b>50%</b>, ou <b>100%</b> se o Município fiscaliza e cobra</td></tr></tbody></table></div>
      <p><b>Imposto de renda retido na fonte</b> sobre o que o Estado, o DF ou o Município paga: fica <b>100%</b> com quem pagou.</p>
      <p><b>O caminho é sempre para baixo:</b> da União para Estados e Municípios, e dos Estados para os Municípios. O Município <b>não reparte</b>.</p>` },
    { t: '🏦 Fundos de participação', ini: 'a União separa metade de três impostos e a divide por meio de fundos.', h: `
      <p><b>Impostos:</b> renda (IR), produtos industrializados (IPI) e <b>Seletivo</b>. Total entregue: <b>50%</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Destino</th><th>Parte</th></tr></thead><tbody>
      <tr><td><b>FPE</b> (Estados e DF)</td><td><b>21,5%</b></td></tr>
      <tr><td><b>FPM</b> (Municípios)</td><td><b>22,5% + 1% + 1% + 1%</b> = 25,5%</td></tr>
      <tr><td>Fundos do Norte, Nordeste e Centro-Oeste</td><td><b>3%</b></td></tr></tbody></table></div>
      <p>Os três de 1% são entregues em <b>julho, setembro e dezembro</b>.</p>
      <p><b>Outros repasses da União aos Estados e ao DF:</b> 10% do IPI e do Seletivo, conforme as <b>exportações</b> de industrializados; e 29% da <b>Cide-combustíveis</b>.</p>
      <p><b>Quem calcula as cotas:</b> o <b>Tribunal de Contas da União</b>.</p>
      <p><b>A União pode reter?</b> Em regra, <b>não</b>. Mas pode condicionar a entrega ao pagamento de <b>seus créditos</b> e ao gasto mínimo em <b>saúde</b>.</p>` }
  ],
  bizus: ['Gosto local, governo local.', 'Base parada fica com a cidade.', 'Vertical: níveis diferentes. Horizontal: mesmo nível.', 'IPVA metade; ICMS um quarto.', 'FPE 21,5; FPM 25,5; regiões 3: soma 50.'],
  jogos: [
    { id: 'yj-j1', tipo: 'liga', t: 'Local ou central?', op: ['Local', 'Central'], itens: [
      { q: 'Defesa das fronteiras', r: 1, e: 'Todo o país usa.' }, { q: 'Iluminação da praça', r: 0, e: 'O efeito fica no lugar.' }, { q: 'Controle da inflação', r: 1, e: 'É a função estabilizadora.' }] },
    { id: 'yj-j2', tipo: 'liga', t: 'Quem deve cobrar?', op: ['Governo local', 'Governo central'], itens: [
      { q: 'Tributo sobre a renda', r: 1, e: 'A renda se muda com facilidade.' }, { q: 'Tributo sobre a casa', r: 0, e: 'A casa não sai do lugar.' }] },
    { id: 'yj-j3', tipo: 'liga', t: 'Vertical ou horizontal?', op: ['Vertical', 'Horizontal'], itens: [
      { q: 'Um município rico e um pobre', r: 1, e: 'Os dois são do mesmo nível.' }, { q: 'A União e os municípios', r: 0, e: 'São níveis diferentes.' }] },
    { id: 'yj-j4', tipo: 'liga', t: 'Quanto vai para o Município?', op: ['25%', '50%', '100%'], itens: [
      { q: 'IPVA', r: 1, e: 'Metade.' }, { q: 'ICMS', r: 0, e: 'Um quarto.' }, { q: 'ITR que o Município fiscaliza e cobra', r: 2, e: 'Fica com tudo.' }] },
    { id: 'yj-j5', tipo: 'liga', t: 'Qual é a parte?', op: ['3%', '21,5%', '25,5%'], itens: [
      { q: 'Fundo dos Municípios, no total', r: 2, e: '22,5% mais três vezes 1%.' }, { q: 'Fundo dos Estados', r: 1, e: 'É a parte do FPE.' }, { q: 'Fundos das três regiões', r: 0, e: 'Norte, Nordeste e Centro-Oeste.' }] }
  ],
  fonte: {
    a157: { r: 'CF, art. 157, I e II', u: C, t: 'Artigo 157. Pertencem aos Estados e ao Distrito Federal: I - o produto da arrecadação do imposto da União sobre <b>renda</b> e proventos de qualquer natureza, <b>incidente na fonte</b>, sobre rendimentos pagos, a qualquer título, por eles, suas autarquias e pelas fundações que instituírem e mantiverem; II - <b>vinte por cento</b> do produto da arrecadação do imposto que a União instituir no exercício da competência que lhe é atribuída pelo artigo 154, I.' },
    a158: { r: 'CF, art. 158, I a IV', u: C, t: 'Artigo 158. Pertencem aos Municípios: I - o produto da arrecadação do imposto da União sobre renda e proventos de qualquer natureza, <b>incidente na fonte</b>, sobre rendimentos pagos, a qualquer título, por eles, suas autarquias e pelas fundações que instituírem e mantiverem; II - <b>cinqüenta por cento</b> do produto da arrecadação do imposto da União sobre a <b>propriedade territorial rural</b>, relativamente aos imóveis neles situados, cabendo a <b>totalidade</b> na hipótese da opção a que se refere o artigo 153, § 4º, III; III - <b>50%</b> (cinquenta por cento) do produto da arrecadação do imposto do Estado sobre a propriedade de <b>veículos automotores</b> licenciados em seus territórios […]; IV - <b>25%</b> (vinte e cinco por cento): a) do produto da arrecadação do imposto do Estado sobre operações relativas à <b>circulação de mercadorias</b> e sobre prestações de serviços de transporte interestadual e intermunicipal e de comunicação; b) do produto da arrecadação do imposto previsto no artigo 156-A distribuída aos Estados.' },
    a159: { r: 'CF, art. 159, I', u: C, t: 'Artigo 159. A União entregará: I - do produto da arrecadação dos impostos sobre renda e proventos de qualquer natureza e sobre produtos industrializados e do imposto previsto no artigo 153, VIII, <b>50%</b> (cinquenta por cento), da seguinte forma: a) <b>vinte e um inteiros e cinco décimos por cento</b> ao Fundo de Participação dos Estados e do Distrito Federal; b) <b>vinte e dois inteiros e cinco décimos por cento</b> ao Fundo de Participação dos Municípios; c) <b>três por cento</b>, para aplicação em programas de financiamento ao setor produtivo das Regiões Norte, Nordeste e Centro-Oeste […]; d) <b>um por cento</b> ao Fundo de Participação dos Municípios, que será entregue no primeiro decêndio do mês de <b>dezembro</b> de cada ano; e) <b>1%</b> […] <b>julho</b> […]; f) <b>1%</b> […] <b>setembro</b> […]' },
    a159b: { r: 'CF, art. 159, II e III', u: C, t: 'II - do produto da arrecadação do imposto sobre produtos industrializados e do imposto previsto no artigo 153, VIII, <b>10%</b> (dez por cento) aos Estados e ao Distrito Federal, proporcionalmente ao valor das respectivas <b>exportações de produtos industrializados</b>; III - do produto da arrecadação da contribuição de intervenção no domínio econômico prevista no artigo 177, § 4º, <b>29%</b> (vinte e nove por cento) para os Estados e o Distrito Federal, distribuídos na forma da lei […]' },
    a160: { r: 'CF, art. 160, caput e § 1º', u: C, t: 'Artigo 160. É <b>vedada a retenção</b> ou qualquer restrição à entrega e ao emprego dos recursos atribuídos, nesta seção, aos Estados, ao Distrito Federal e aos Municípios, neles compreendidos adicionais e acréscimos relativos a impostos. § 1º A vedação prevista neste artigo não impede a União e os Estados de condicionarem a entrega de recursos: I - ao <b>pagamento de seus créditos</b>, inclusive de suas autarquias; II - ao cumprimento do disposto no artigo 198, § 2º, incisos II e III.' },
    a161: { r: 'CF, art. 161, parágrafo único', u: C, t: 'Parágrafo único. O <b>Tribunal de Contas da União</b> efetuará o cálculo das quotas referentes aos fundos de participação a que alude o inciso II.' }
  },
  lei: [[], [], [], ['a157', 'a158'], ['a159', 'a159b', 'a160', 'a161']],
  subs: [['por', 'Por que dividir o governo'], ['tri', 'Quem cobra qual tributo'], ['tra', 'Transferências entre governos'], ['rep', 'Repartição direta no Brasil'], ['fun', 'Fundos de participação']],
  tec: [],
  cards: [
    { id: 'yj-c1', f: 'O que diz o teorema de Oates?', v: 'Sem efeito nos vizinhos nem ganho de escala, decida <b>no local</b>' },
    { id: 'yj-c2', f: 'O que é o modelo de Tiebout?', v: 'Votar com os pés: a pessoa <b>se muda</b> para onde prefere' },
    { id: 'yj-c3', f: 'Funções do governo: quem exerce?', v: '• Alocativa: pode ser <b>dividida</b><br>• Distributiva e estabilizadora: <b>central</b>' },
    { id: 'yj-c4', f: 'Tributo local: qual base é melhor?', v: 'A que <b>não se move</b>, como o imóvel' },
    { id: 'yj-c5', f: 'O que é guerra fiscal?', v: 'Reduzir tributos para <b>atrair empresas</b> dos outros' },
    { id: 'yj-c6', f: 'Desequilíbrio vertical × horizontal?', v: '• Vertical: níveis <b>diferentes</b><br>• Horizontal: <b>mesmo</b> nível' },
    { id: 'yj-c7', f: 'Transferência condicional × incondicional?', v: '• Condicional: fim <b>definido</b><br>• Incondicional: uso <b>livre</b>' },
    { id: 'yj-c8', f: 'IPVA e ICMS: parte do Município?', v: '• IPVA: <b>50%</b><br>• ICMS: <b>25%</b>' },
    { id: 'yj-c9', f: 'ITR: parte do Município?', v: '<b>50%</b><br><b>100%</b> se ele fiscaliza e cobra' },
    { id: 'yj-c10', f: 'IR retido na fonte pelo Estado ou Município?', v: 'Fica <b>100%</b> com quem pagou' },
    { id: 'yj-c11', f: 'Fundos: qual imposto e quanto?', v: '<b>50%</b> de IR, IPI e Seletivo' },
    { id: 'yj-c12', f: 'FPE e FPM: quanto?', v: '• FPE: <b>21,5%</b><br>• FPM: 22,5% + 3 vezes 1% = <b>25,5%</b>' },
    { id: 'yj-c13', f: 'Quem calcula as cotas dos fundos?', v: 'O <b>TCU</b>' },
    { id: 'yj-c14', f: 'A União pode reter os repasses?', v: 'Em regra, <b>não</b><br>Pode condicionar a <b>seus créditos</b> e à <b>saúde</b>' }
  ],
  questoes: [
    { id: 'yj-ce01', b: 'Cebraspe', tipo: 'CE', s: 'por', d: 2, k: 'yj-c1', q: 'Segundo o teorema da descentralização, sem efeitos sobre outras localidades nem ganhos de escala, é mais eficiente que o governo local ofereça os bens públicos de alcance local.', gab: 'C', com: 'Ele atende melhor aos <b>gostos</b> de cada lugar.' },
    { id: 'yj-ce02', b: 'Cebraspe', tipo: 'CE', s: 'por', d: 3, k: 'yj-c3', pg: 'i', q: 'Na teoria do federalismo fiscal, a função estabilizadora cabe, sobretudo, aos governos locais.', gab: 'E', x: ['locais', 'centrais'], com: '<b>O correto seria:</b> uma cidade sozinha <b>não controla</b> a inflação nem o emprego do país.' },
    { id: 'yj-ce03', b: 'Cebraspe', tipo: 'CE', s: 'tri', d: 2, k: 'yj-c4', q: 'Tributos sobre bases de baixa mobilidade, como os imóveis, são adequados aos governos locais.', gab: 'C', com: 'O imóvel <b>não se muda</b> para fugir do tributo.' },
    { id: 'yj-ce04', b: 'Cebraspe', tipo: 'CE', s: 'tra', d: 2, k: 'yj-c6', pg: 'c', q: 'A diferença de capacidade de arrecadação entre dois municípios é exemplo de desequilíbrio vertical.', gab: 'E', x: ['vertical', 'horizontal'], com: '<b>O correto seria:</b> o vertical ocorre entre <b>níveis diferentes</b> de governo.' },
    { id: 'yj-ce05', b: 'Cebraspe', tipo: 'CE', s: 'tra', d: 2, k: 'yj-c7', pg: 'c', q: 'A transferência que só pode ser usada em um fim definido por quem a concede é chamada de incondicional.', gab: 'E', x: ['incondicional', 'condicional'], com: '<b>O correto seria:</b> na incondicional, quem recebe <b>escolhe</b> onde gastar.' },
    { id: 'yj-ce06', b: 'Cebraspe', tipo: 'CE', s: 'rep', d: 2, k: 'yj-c8', l: ['a158'], q: 'Pertencem ao Município 50% da arrecadação do imposto do Estado sobre a propriedade de veículos automotores licenciados em seu território.', gab: 'C', com: 'É a regra do <b>IPVA</b>.' },
    { id: 'yj-ce07', b: 'Cebraspe', tipo: 'CE', s: 'rep', d: 3, k: 'yj-c8', l: ['a158'], pg: 'k', q: 'Pertencem aos Municípios 50% da arrecadação do ICMS.', gab: 'E', x: ['50%', '25%'], com: '<b>O correto seria:</b> os 50% valem para o <b>IPVA</b>.' },
    { id: 'yj-ce08', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'yj-c13', l: ['a161'], q: 'O cálculo das quotas dos fundos de participação é feito pelo Tribunal de Contas da União.', gab: 'C', com: 'O órgão é o <b>TCU</b>, e não o Tesouro.' },
    { id: 'yj-ce09', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'yj-c14', l: ['a160'], q: 'A União pode condicionar a entrega dos recursos dos fundos de participação ao pagamento de seus créditos.', gab: 'C', com: 'É uma <b>exceção</b> à proibição de reter os repasses.' },
    { id: 'yj-fgv01', b: 'FGV', tipo: 'ME', s: 'rep', d: 3, k: 'yj-c8', l: ['a158'], pg: 'kk-kk', q: 'Em um ano, os veículos licenciados em um Município geraram 80 milhões de reais de IPVA. A parte que pertence ao Município é, em milhões:',
      alt: ['16;', '20;', '40;', '60;', '80.'], gab: 2, com: '50% de 80 = <b>40</b>.', ex: ['Aplicou 20%.', 'Aplicou 25%, que é a parte do ICMS.', '', 'Aplicou 75%.', 'O Estado fica com a outra metade.'] },
    { id: 'yj-fgv02', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'yj-c12', l: ['a159'], pg: 'kkk-k', q: 'A União arrecadou 1.000, em conjunto, com os impostos sobre a renda, sobre produtos industrializados e Seletivo. O valor total entregue ao Fundo de Participação dos Municípios, somadas todas as parcelas, é:',
      alt: ['30;', '215;', '225;', '255;', '500.'], gab: 3, com: '22,5% + 1% + 1% + 1% = 25,5%. Então, 25,5% de 1.000 = <b>255</b>.', ex: ['É a parte das três regiões.', 'É a parte do fundo dos Estados.', 'Esqueceu as três parcelas de 1%.', '', 'É o total entregue pela União nessa regra.'] },
    { id: 'yj-fgv03', b: 'FGV', tipo: 'ME', s: 'rep', d: 3, k: 'yj-c9', l: ['a158'], pg: 'kkkk-', q: 'Um Município fez a opção prevista na Constituição e passou a fiscalizar e cobrar o imposto territorial rural. A parte dessa arrecadação que lhe cabe, quanto aos imóveis nele situados, é de:',
      alt: ['22,5%;', '25%;', '50%;', '75%;', '100%.'], gab: 4, com: 'Quem assume o trabalho fica com a <b>totalidade</b>.', ex: ['É uma parcela do fundo de participação.', 'É a parte do ICMS.', 'É a parte sem a opção.', 'A Constituição não prevê esse percentual aqui.', ''] },
    { id: 'yj-fgv04', b: 'FGV', tipo: 'ME', s: 'rep', d: 3, k: 'yj-c10', l: ['a157'], pg: 'cccc-', q: 'Um Estado pagou salários aos seus servidores e descontou o imposto sobre a renda na fonte. O valor descontado pertence:',
      alt: ['à União, por inteiro;', 'à União e ao Estado, em partes iguais;', 'aos Municípios do Estado;', 'ao Fundo de Participação dos Estados;', 'ao próprio Estado, por inteiro.'], gab: 4, com: 'O imposto é da União, mas esse <b>produto</b> fica com quem pagou.', ex: ['A Constituição o entrega ao Estado.', 'O Estado fica com tudo.', 'Eles ficam com o que eles mesmos retêm.', 'Essa parcela é excluída do cálculo do fundo.', ''] },
    { id: 'yj-fgv05', b: 'FGV', tipo: 'ME', s: 'por', d: 3, k: 'yj-c2', pg: 'cc-cc', q: 'Uma família se mudou para outra cidade porque lá as escolas são melhores, mesmo com imposto maior. O modelo que explica esse comportamento é o de:',
      alt: ['Laffer;', 'Oates;', 'Tiebout;', 'Solow;', 'Wagner.'], gab: 2, com: 'A família <b>vota com os pés</b>.', ex: ['O nome se liga à alíquota e à arrecadação.', 'O nome se liga ao teorema da descentralização.', '', 'O nome se liga ao crescimento econômico.', 'O nome se liga ao gasto público.'] },
    { id: 'yj-fgv06', b: 'FGV', tipo: 'ME', s: 'tra', d: 3, k: 'yj-c7', pg: '-cccc', q: 'O tratamento de esgoto de uma cidade beneficia as cidades rio abaixo, mas ela investe pouco nele. Para estimular esse investimento, o repasse mais indicado é:',
      alt: ['condicional ao serviço, com contrapartida da cidade;', 'a redução dos repasses à cidade;', 'condicional, mas para outro serviço;', 'incondicional, de uso livre;', 'incondicional, com base na população.'], gab: 0, com: 'O dinheiro tem <b>fim certo</b> e baixa o custo do serviço para a cidade.', ex: ['', 'Ela investiria ainda menos.', 'Ele não estimularia o tratamento de esgoto.', 'Ele poderia ir para outro gasto.', 'Ele poderia ir para outro gasto.'] },
    { id: 'yj-fgv07', b: 'FGV', tipo: 'ME', s: 'tri', d: 3, k: 'yj-c5', pg: 'ccc-c', q: 'Dois Estados reduziram seguidamente os tributos para atrair as mesmas fábricas. Anos depois, os dois arrecadavam menos, e as fábricas mudavam de lugar a cada benefício. Essa disputa é conhecida como:',
      alt: ['desequilíbrio vertical;', 'descentralização;', 'transferência voluntária;', 'guerra fiscal;', 'repartição de receitas.'], gab: 3, com: 'Os governos <b>competem</b> por investimentos.', ex: ['Ele ocorre entre níveis diferentes.', 'Ela é a divisão de tarefas entre governos.', 'Ela é um repasse entre governos.', '', 'Ela é a divisão prevista na Constituição.'] },
    { id: 'yj-fcc01', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'yj-c11', l: ['a159'], pg: 'c-ccc', q: 'Alimentam o Fundo de Participação dos Estados os impostos da União sobre',
      alt: ['a importação e a exportação.', 'a renda e os produtos industrializados.', 'a propriedade rural e a renda.', 'as operações financeiras e a importação.', 'os veículos e a circulação de mercadorias.'], gab: 1, com: 'Também entra o <b>Imposto Seletivo</b>.', ex: ['Eles não entram nessa regra.', '', 'O rural é dividido diretamente com o Município.', 'Eles não entram nessa regra.', 'Eles são impostos do Estado.'] },
    { id: 'yj-fcc02', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'yj-c12', l: ['a159'], pg: 'kk-kk', q: 'Do produto dos impostos sobre a renda, sobre produtos industrializados e Seletivo, vai para o Fundo de Participação dos Estados e do Distrito Federal a parte de',
      alt: ['3%.', '10%.', '21,5%.', '22,5%.', '29%.'], gab: 2, com: 'É a alínea <b>a</b> do inciso.', ex: ['É a parte das três regiões.', 'É a parte ligada às exportações.', '', 'É a parcela principal dos Municípios.', 'É a parte da Cide-combustíveis.'] },
    { id: 'yj-fcc03', b: 'FCC', tipo: 'ME', s: 'por', d: 2, k: 'yj-c1', pg: 'cccc-', q: 'Um motivo para que um serviço seja oferecido pelo governo central é',
      alt: ['a diferença de gostos entre as cidades.', 'a proximidade com o morador.', 'o alcance só local do serviço.', 'a falta de ganhos de escala.', 'o efeito do serviço sobre outras cidades.'], gab: 4, com: 'O governo local <b>não considera</b> o ganho dos vizinhos.', ex: ['Ela favorece o governo local.', 'Ela favorece o governo local.', 'Ele favorece o governo local.', 'Ela favorece o governo local.', ''] },
    { id: 'yj-fcc04', b: 'FCC', tipo: 'ME', s: 'tri', d: 2, k: 'yj-c4', pg: 'cc-cc', q: 'Pela teoria do federalismo fiscal, o tributo mais adequado ao governo municipal é o que incide sobre',
      alt: ['a renda das pessoas.', 'o lucro das empresas.', 'a propriedade de imóveis.', 'o comércio exterior.', 'o capital financeiro.'], gab: 2, com: 'A base fica <b>parada</b> no lugar.', ex: ['A pessoa pode se mudar.', 'A empresa pode se mudar.', '', 'Ele envolve o país todo.', 'Ele se move com facilidade.'] },
    { id: 'yj-fcc05', b: 'FCC', tipo: 'ME', s: 'tra', d: 3, k: 'yj-c6', pg: '-cccc', q: 'Em um país, a União arrecada mais do que gasta com suas tarefas, e os municípios têm tarefas maiores que a própria receita. Trata-se de desequilíbrio',
      alt: ['vertical.', 'cambial.', 'horizontal.', 'monetário.', 'externo.'], gab: 0, com: 'A diferença é entre <b>níveis</b> de governo.', ex: ['', 'Ele trata da moeda estrangeira.', 'Ele ocorre entre governos do mesmo nível.', 'Ele trata da oferta de moeda.', 'Ele trata das contas com outros países.'] },
    { id: 'yj-fcc06', b: 'FCC', tipo: 'ME', s: 'rep', d: 2, k: 'yj-c8', l: ['a158'], pg: 'ccc-c', q: 'Sobre a divisão das receitas tributárias na Constituição, é correto afirmar que',
      alt: ['o Município entrega parte do IPTU ao Estado.', 'o Município entrega parte do ISS à União.', 'o Estado entrega parte do IPVA à União.', 'o Estado entrega parte do ICMS aos Municípios.', 'os Municípios repartem o ITR com o Estado.'], gab: 3, com: 'Os repasses vão do ente <b>maior</b> para o menor.', ex: ['O Município não reparte seus impostos.', 'O Município não reparte seus impostos.', 'O repasse é aos Municípios.', '', 'O ITR é dividido entre União e Município.'] },
    { id: 'yj-fcc07', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'yj-c14', l: ['a160'], pg: 'c-ccc', q: 'A entrega dos recursos que a Constituição atribui aos Estados e Municípios',
      alt: ['pode ser retida pela União sem motivo.', 'não pode ser retida, salvo as exceções da própria Constituição.', 'pode ser suspensa em ano eleitoral.', 'só ocorre se houver sobra no orçamento.', 'depende de aprovação do Senado a cada mês.'], gab: 1, com: 'A regra é a <b>entrega livre</b>.', ex: ['A retenção é proibida, em regra.', '', 'A Constituição não prevê isso aqui.', 'Os recursos já pertencem a eles.', 'A Constituição não exige isso.'] },
    { id: 'yj-fcc08', b: 'FCC', tipo: 'ME', s: 'tri', d: 1, k: 'yj-c5', pg: 'cccc-', q: 'A redução de tributos por um Estado para atrair empresas instaladas em outro é um exemplo de',
      alt: ['contrapartida.', 'equidade vertical.', 'política monetária.', 'economia de escala.', 'guerra fiscal.'], gab: 4, com: 'Ela pode <b>derrubar a receita</b> de todos.', ex: ['Ela é a parte paga por quem recebe um repasse.', 'Ela trata da justiça entre contribuintes.', 'Ela trata de moeda e juros.', 'Ela trata da queda do custo médio.', ''] }
  ]
});
})();
