/* Central de Estudos — Direito Constitucional › Ordem econômica e social. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'const-ordem', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 170 a 191 e 193 a 231, conferidos no Planalto; explicações em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '💼 Atividade econômica', ini: 'a economia é livre, mas precisa respeitar as pessoas.', h: `
      <p><b>Duas bases:</b> valorização do <b>trabalho</b> humano e <b>livre iniciativa</b>.</p>
      <p><b>Abrir um negócio</b> não depende de autorização, <b>salvo</b> quando a lei exigir.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Papel do Estado</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Regular</b></td><td>Fiscaliza, incentiva e planeja</td></tr>
      <tr><td><b>Ser empresário</b></td><td>Exceção: <b>segurança nacional</b> ou relevante <b>interesse coletivo</b></td></tr>
      <tr><td><b>Prestar serviço público</b></td><td>Direto, ou por concessão e permissão, <b>com licitação</b></td></tr></tbody></table></div>
      <p><b>O planejamento do Estado</b> é obrigatório para o setor <b>público</b> e só <b>indicativo</b> para o privado.</p>
      <p><b>Estatal que atua no mercado</b> não pode ter vantagem de imposto que as empresas privadas não tenham.</p>
      <p><b>Só da União</b> (monopólio): pesquisa e extração de <b>petróleo</b> e gás, refino e minérios <b>nucleares</b>.</p>` },
    { t: '🏘️ Cidade e campo', ini: 'a propriedade precisa ser útil para a sociedade. É a função social.', h: `
      <p><b>Plano diretor:</b> obrigatório para cidade com mais de <b>20 mil</b> habitantes. Quem aprova é a <b>Câmara Municipal</b>.</p>
      <p><b>Terreno urbano parado?</b> O município segue esta ordem:</p>
      <ol><li>mandar <b>dividir ou construir</b>;</li><li><b>IPTU</b> que sobe com o tempo;</li><li><b>desapropriar</b>, pagando em <b>títulos</b>.</li></ol>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Usucapião especial</th><th>Cidade</th><th>Campo</th></tr></thead><tbody>
      <tr><td><b>Área até</b></td><td><b>250 m²</b></td><td><b>50 hectares</b></td></tr>
      <tr><td><b>Tempo</b></td><td>5 anos</td><td>5 anos</td></tr>
      <tr><td><b>Uso</b></td><td>Moradia</td><td>Moradia e <b>produção</b></td></tr></tbody></table></div>
      <p><b>Nos dois,</b> a pessoa não pode ter <b>outro imóvel</b>. Imóvel <b>público</b> nunca se adquire assim.</p>
      <p><b>Reforma agrária:</b> é da <b>União</b>, e paga em títulos. As <b>benfeitorias</b> úteis e necessárias são pagas em <b>dinheiro</b>.</p>
      <p><b>Não vai para a reforma agrária:</b> a propriedade <b>produtiva</b> e a pequena ou média, se o dono não tiver outra.</p>` },
    { t: '🏥 Seguridade social', ini: 'seguridade é o conjunto de três áreas: saúde, previdência e assistência.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Área</th><th>Para quem</th><th>Precisa pagar?</th></tr></thead><tbody>
      <tr><td><b>Saúde</b></td><td><b>Todos</b></td><td><b>Não</b></td></tr>
      <tr><td><b>Previ&shy;dência</b></td><td>Quem <b>contribui</b></td><td><b>Sim</b></td></tr>
      <tr><td><b>Assis&shy;tência</b></td><td>Quem <b>precisa</b></td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>Hospital particular no SUS:</b> pode participar, de forma <b>complementar</b>. Têm preferência os <b>filantrópicos</b> e os sem fins lucrativos.</p>
      <p><b>Dinheiro público</b> não pode ser dado como auxílio a hospital com <b>fins lucrativos</b>.</p>
      <p><b>Aposentadoria no regime geral:</b> <b>65</b> anos (homem) e <b>62</b> (mulher), mais tempo mínimo de contribuição. No campo: <b>60</b> e <b>55</b>.</p>
      <p><b>Assistência:</b> garante <b>um salário mínimo</b> por mês à pessoa <b>idosa</b> ou com <b>deficiência</b> que não tenha como se sustentar.</p>
      <p><b>Criar benefício novo</b> exige dizer de onde vem o <b>dinheiro</b>.</p>` },
    { t: '📚 Educação', ini: 'a educação é direito de todos e dever do Estado e da família.', h: `
      <p><b>Obrigatória e gratuita:</b> dos <b>4 aos 17 anos</b>. Quem não estudou na idade certa também tem direito.</p>
      <p><b>Creche e pré-escola:</b> até os <b>5 anos</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ente</th><th>Foco</th><th>Mínimo dos impostos</th></tr></thead><tbody>
      <tr><td><b>União</b></td><td>Ensino federal e <b>apoio</b> aos demais</td><td><b>18%</b></td></tr>
      <tr><td><b>Estados</b></td><td>Funda&shy;mental e <b>médio</b></td><td><b>25%</b></td></tr>
      <tr><td><b>Municípios</b></td><td>Funda&shy;mental e <b>infantil</b></td><td><b>25%</b></td></tr></tbody></table></div>
      <p><b>Escola privada</b> é livre, com <b>autorização</b> e avaliação do poder público.</p>
      <p><b>Ensino religioso</b> na escola pública: a <b>matrícula é facultativa</b>.</p>
      <p><b>Universidade</b> tem <b>autonomia</b> e une ensino, pesquisa e extensão.</p>
      <p><b>Esporte:</b> a Justiça comum só julga caso de disciplina ou competição <b>depois</b> de esgotada a <b>justiça desportiva</b>.</p>` },
    { t: '🌳 Ambiente, família e indígenas', ini: 'a ordem social também protege a natureza e os grupos mais frágeis.', h: `
      <p><b>Meio ambiente:</b> é de <b>todos</b>, inclusive de quem ainda vai nascer.</p>
      <ul><li>obra que pode causar grande dano exige <b>estudo de impacto</b>, com <b>publicidade</b>;</li><li>quem causa dano pode sofrer punição <b>penal</b> e <b>administrativa</b>, e ainda <b>reparar</b> o dano;</li><li><b>empresa</b> também responde.</li></ul>
      <p><b>Patrimônio nacional:</b> Amazônia, Mata Atlântica, Serra do Mar, Pantanal e Zona Costeira.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Grupo</th><th>Regra</th></tr></thead><tbody>
      <tr><td><b>Criança</b> e jovem</td><td>Prioridade <b>absoluta</b></td></tr>
      <tr><td>Menor de <b>18</b></td><td>Não responde pela lei <b>penal</b> comum</td></tr>
      <tr><td>Maior de <b>65</b></td><td>Ônibus urbano <b>gratuito</b></td></tr></tbody></table></div>
      <p><b>Terras indígenas:</b> são da <b>União</b>. Os indígenas têm a <b>posse permanente</b> e o uso exclusivo do solo e dos rios.</p>
      <ul><li>não podem ser <b>vendidas</b>;</li><li><b>mineração</b> nelas exige autorização do <b>Congresso</b>, ouvida a comunidade.</li></ul>` }
  ],
  bizus: ['Estado empresário é exceção.', 'Urbano 250 m², rural 50 hectares, os dois em 5 anos.', 'Saúde: todos. Previdência: quem paga. Assistência: quem precisa.', 'Município: infantil. Estado: médio.', 'Terra indígena: posse deles, propriedade da União.'],
  jogos: [
    { id: 'zw-j1', tipo: 'liga', t: 'O planejamento do Estado é?', op: ['Obrigatório', 'Indicativo'], itens: [
      { q: 'Para uma padaria', r: 1, e: 'O setor privado é livre.' }, { q: 'Para um ministério', r: 0, e: 'O setor público deve seguir.' }] },
    { id: 'zw-j2', tipo: 'liga', t: 'Cabe usucapião especial?', op: ['Cabe', 'Não cabe'], itens: [
      { q: 'Casa de 200 m², 5 anos, sem outro imóvel', r: 0, e: 'Está dentro dos 250 m².' }, { q: 'Terreno da prefeitura', r: 1, e: 'Imóvel público não se adquire assim.' }] },
    { id: 'zw-j3', tipo: 'liga', t: 'Qual área da seguridade?', op: ['Saúde', 'Previdência', 'Assistência'], itens: [
      { q: 'Aposentadoria', r: 1, e: 'Depende de contribuição.' }, { q: 'Vacina no posto', r: 0, e: 'É para todos.' }, { q: 'Salário mínimo ao idoso sem renda', r: 2, e: 'É para quem precisa.' }] },
    { id: 'zw-j4', tipo: 'liga', t: 'Quem cuida primeiro?', op: ['Município', 'Estado'], itens: [
      { q: 'Ensino médio', r: 1, e: 'É foco do estado, com o fundamental.' }, { q: 'Creche', r: 0, e: 'É educação infantil.' }] },
    { id: 'zw-j5', tipo: 'liga', t: 'Na terra indígena, de quem é?', op: ['Da União', 'Dos indígenas'], itens: [
      { q: 'A propriedade', r: 0, e: 'É bem da União.' }, { q: 'O uso dos rios e do solo', r: 1, e: 'O usufruto é exclusivo.' }] }
  ],
  fonte: {
    o170: { r: 'CF, art. 170, caput e parágrafo único', u: C, t: 'Artigo 170. A ordem econômica, fundada na <b>valorização do trabalho humano</b> e na <b>livre iniciativa</b>, tem por fim assegurar a todos existência digna, conforme os ditames da justiça social […]. Parágrafo único. É assegurado a todos o livre exercício de qualquer atividade econômica, <b>independentemente de autorização</b> de órgãos públicos, <b>salvo nos casos previstos em lei</b>.' },
    o173: { r: 'CF, arts. 173, caput e § 2º, 174, caput, e 175, caput', u: C, t: 'Artigo 173. Ressalvados os casos previstos nesta Constituição, a exploração direta de atividade econômica pelo Estado só será permitida quando necessária aos imperativos da <b>segurança nacional</b> ou a <b>relevante interesse coletivo</b>, conforme definidos em lei. […] § 2º As empresas públicas e as sociedades de economia mista não poderão gozar de <b>privilégios fiscais</b> não extensivos às do setor privado. Artigo 174. […] planejamento, sendo este <b>determinante</b> para o setor público e <b>indicativo</b> para o setor privado. Artigo 175. Incumbe ao Poder Público, na forma da lei, diretamente ou sob regime de concessão ou permissão, <b>sempre através de licitação</b>, a prestação de serviços públicos.' },
    o177: { r: 'CF, art. 177, I, II e V', u: C, t: 'Artigo 177. Constituem <b>monopólio da União</b>: I - a pesquisa e a lavra das jazidas de <b>petróleo e gás natural</b> e outros hidrocarbonetos fluidos; II - a <b>refinação</b> do petróleo nacional ou estrangeiro; […] V - a pesquisa, a lavra, o enriquecimento, o reprocessamento, a industrialização e o comércio de minérios e minerais <b>nucleares</b> e seus derivados […]' },
    o182: { r: 'CF, arts. 182, §§ 1º e 4º, e 183, caput e § 3º', u: C, t: '§ 1º O <b>plano diretor</b>, aprovado pela Câmara Municipal, obrigatório para cidades com mais de <b>vinte mil habitantes</b> […]. § 4º […] sob pena, <b>sucessivamente</b>, de: I - <b>parcelamento ou edificação</b> compulsórios; II - imposto sobre a propriedade predial e territorial urbana <b>progressivo no tempo</b>; III - <b>desapropriação</b> com pagamento mediante títulos da dívida pública […]. Artigo 183. Aquele que possuir como sua área urbana de até <b>duzentos e cinqüenta metros quadrados</b>, por <b>cinco anos</b>, ininterruptamente e sem oposição, utilizando-a para sua moradia ou de sua família, adquirir-lhe-á o domínio, desde que não seja proprietário de outro imóvel urbano ou rural. […] § 3º Os imóveis <b>públicos não</b> serão adquiridos por usucapião.' },
    o184: { r: 'CF, arts. 184, caput e § 1º, 185, caput, e 191, caput', u: C, t: 'Artigo 184. Compete à <b>União</b> desapropriar por interesse social, para fins de reforma agrária, o imóvel rural que não esteja cumprindo sua função social, mediante prévia e justa indenização em <b>títulos da dívida agrária</b> […]. § 1º As <b>benfeitorias úteis e necessárias</b> serão indenizadas em <b>dinheiro</b>. […] Artigo 185. São insuscetíveis de desapropriação para fins de reforma agrária: I - a <b>pequena e média</b> propriedade rural, assim definida em lei, desde que seu proprietário não possua outra; II - a propriedade <b>produtiva</b>. […] Artigo 191. Aquele que, não sendo proprietário de imóvel rural ou urbano, possua como seu, por <b>cinco anos</b> ininterruptos, sem oposição, área de terra, em zona rural, não superior a <b>cinqüenta hectares</b>, tornando-a <b>produtiva</b> por seu trabalho ou de sua família, tendo nela sua moradia, adquirir-lhe-á a propriedade.' },
    o194: { r: 'CF, arts. 194, caput, 195, § 5º, 196 e 199, §§ 1º e 2º', u: C, t: 'Artigo 194. A seguridade social compreende um conjunto integrado de ações […] destinadas a assegurar os direitos relativos à <b>saúde, à previdência e à assistência social</b>. […] Artigo 195, § 5º Nenhum benefício ou serviço da seguridade social poderá ser criado, majorado ou estendido sem a correspondente <b>fonte de custeio total</b>. Artigo 196. A saúde é <b>direito de todos</b> e dever do Estado […]. Artigo 199, § 1º As instituições privadas poderão participar de forma <b>complementar</b> do sistema único de saúde […], tendo preferência as entidades <b>filantrópicas</b> e as sem fins lucrativos. § 2º É <b>vedada</b> a destinação de recursos públicos para auxílios ou subvenções às instituições privadas <b>com fins lucrativos</b>.' },
    o201: { r: 'CF, arts. 201, caput e § 7º, e 203, caput e V', u: C, t: 'Artigo 201. A previdência social será organizada sob a forma do Regime Geral de Previdência Social, de <b>caráter contributivo e de filiação obrigatória</b> […]. § 7º […] I - <b>65</b> (sessenta e cinco) anos de idade, se homem, e <b>62</b> (sessenta e dois) anos de idade, se mulher, observado tempo mínimo de contribuição; II - <b>60</b> (sessenta) anos de idade, se homem, e <b>55</b> (cinquenta e cinco) anos de idade, se mulher, para os trabalhadores rurais […]. Artigo 203. A assistência social será prestada a <b>quem dela necessitar</b>, independentemente de contribuição […]: V - a garantia de um <b>salário mínimo</b> de benefício mensal à pessoa portadora de deficiência e ao idoso que comprovem não possuir meios de prover à própria manutenção […]' },
    o205: { r: 'CF, arts. 208, I e IV, 209, 210, § 1º, 211, §§ 2º e 3º, e 212, caput', u: C, t: 'I - educação básica obrigatória e gratuita dos <b>4 (quatro) aos 17 (dezessete)</b> anos de idade […]; IV - educação infantil, em creche e pré-escola, às crianças até <b>5 (cinco) anos</b> de idade; […] Artigo 209. O ensino é livre à iniciativa privada, atendidas as seguintes condições: […] II - <b>autorização e avaliação</b> de qualidade pelo Poder Público. Artigo 210, § 1º O <b>ensino religioso, de matrícula facultativa</b> […]. Artigo 211, § 2º Os <b>Municípios</b> atuarão prioritariamente no ensino <b>fundamental e na educação infantil</b>. § 3º Os <b>Estados</b> e o Distrito Federal atuarão prioritariamente no ensino <b>fundamental e médio</b>. Artigo 212. A União aplicará, anualmente, nunca menos de <b>dezoito</b>, e os Estados, o Distrito Federal e os Municípios <b>vinte e cinco por cento</b>, no mínimo, da receita resultante de impostos […]' },
    o217: { r: 'CF, arts. 207, caput, e 217, § 1º', u: C, t: 'Artigo 207. As universidades gozam de <b>autonomia</b> didático-científica, administrativa e de gestão financeira e patrimonial, e obedecerão ao princípio de indissociabilidade entre <b>ensino, pesquisa e extensão</b>. […] Artigo 217, § 1º O Poder Judiciário só admitirá ações relativas à disciplina e às competições desportivas <b>após esgotarem-se</b> as instâncias da <b>justiça desportiva</b>, regulada em lei.' },
    o225: { r: 'CF, art. 225, caput e §§ 1º, IV, 3º e 4º', u: C, t: 'Artigo 225. <b>Todos</b> têm direito ao meio ambiente ecologicamente equilibrado […], impondo-se ao Poder Público e à coletividade o dever de defendê-lo e preservá-lo para as presentes e <b>futuras gerações</b>. § 1º […] IV - exigir, na forma da lei, para instalação de obra ou atividade potencialmente causadora de significativa degradação do meio ambiente, <b>estudo prévio de impacto ambiental</b>, a que se dará publicidade; […] § 3º As condutas e atividades consideradas lesivas ao meio ambiente sujeitarão os infratores, <b>pessoas físicas ou jurídicas</b>, a sanções <b>penais e administrativas</b>, independentemente da obrigação de <b>reparar</b> os danos causados. § 4º A Floresta Amazônica brasileira, a Mata Atlântica, a Serra do Mar, o Pantanal Mato-Grossense e a Zona Costeira são <b>patrimônio nacional</b> […]' },
    o227: { r: 'CF, arts. 227, caput, 228 e 230, § 2º', u: C, t: 'Artigo 227. É dever da família, da sociedade e do Estado assegurar à criança, ao adolescente e ao jovem, com <b>absoluta prioridade</b>, o direito à vida, à saúde […]. Artigo 228. São penalmente <b>inimputáveis os menores de dezoito anos</b>, sujeitos às normas da legislação especial. […] Artigo 230, § 2º Aos maiores de <b>sessenta e cinco anos</b> é garantida a gratuidade dos transportes coletivos <b>urbanos</b>.' },
    o231: { r: 'CF, arts. 20, XI, e 231, §§ 2º, 3º e 4º', u: C, t: 'São bens da União: […] XI - as terras tradicionalmente ocupadas pelos índios. […] Artigo 231, § 2º As terras tradicionalmente ocupadas pelos índios destinam-se a sua <b>posse permanente</b>, cabendo-lhes o <b>usufruto exclusivo</b> das riquezas do solo, dos rios e dos lagos nelas existentes. § 3º O aproveitamento dos recursos hídricos […], a pesquisa e a <b>lavra das riquezas minerais</b> em terras indígenas só podem ser efetivados com <b>autorização do Congresso Nacional</b>, ouvidas as comunidades afetadas […]. § 4º As terras de que trata este artigo são <b>inalienáveis e indisponíveis</b>, e os direitos sobre elas, imprescritíveis.' }
  },
  lei: [['o170', 'o173', 'o177'], ['o182', 'o184'], ['o194', 'o201'], ['o205', 'o217'], ['o225', 'o227', 'o231']],
  subs: [['eco', 'Atividade econômica'], ['cid', 'Cidade e campo'], ['seg', 'Seguridade social'], ['edu', 'Educação'], ['amb', 'Ambiente, família e indígenas']],
  tec: [],
  cards: [
    { id: 'zw-c1', f: 'Quando o Estado pode ser empresário?', v: '<b>Segurança nacional</b> ou relevante <b>interesse coletivo</b>' },
    { id: 'zw-c2', f: 'O planejamento do Estado obriga quem?', v: '• Setor público: <b>obriga</b><br>• Privado: só <b>indica</b>' },
    { id: 'zw-c3', f: 'O que é monopólio da União?', v: '<b>Petróleo</b>, gás e minérios <b>nucleares</b>' },
    { id: 'zw-c4', f: 'Plano diretor: quando é obrigatório?', v: 'Mais de <b>20 mil</b> habitantes' },
    { id: 'zw-c5', f: 'Terreno urbano parado: qual a ordem?', v: 'Construir → <b>IPTU</b> que sobe → <b>desapropriar</b>' },
    { id: 'zw-c6', f: 'Usucapião especial: áreas?', v: '• Cidade: <b>250 m²</b><br>• Campo: <b>50 hectares</b>' },
    { id: 'zw-c7', f: 'O que não vai para a reforma agrária?', v: 'Propriedade <b>produtiva</b><br>Pequena ou média, se única' },
    { id: 'zw-c8', f: 'Saúde × previdência × assistência?', v: '• Saúde: <b>todos</b><br>• Previdência: quem <b>paga</b><br>• Assistência: quem <b>precisa</b>' },
    { id: 'zw-c9', f: 'Idade de aposentadoria no regime geral?', v: 'Homem <b>65</b>, mulher <b>62</b>' },
    { id: 'zw-c10', f: 'Hospital particular no SUS?', v: 'De forma <b>complementar</b><br>Filantrópico tem preferência' },
    { id: 'zw-c11', f: 'Educação obrigatória: idades?', v: 'Dos <b>4 aos 17</b> anos' },
    { id: 'zw-c12', f: 'Mínimo dos impostos na educação?', v: '• União: <b>18%</b><br>• Os outros: <b>25%</b>' },
    { id: 'zw-c13', f: 'Foco do município × estado no ensino?', v: '• Município: <b>infantil</b> e fundamental<br>• Estado: fundamental e <b>médio</b>' },
    { id: 'zw-c14', f: 'Ensino religioso na escola pública?', v: 'Matrícula <b>facultativa</b>' },
    { id: 'zw-c15', f: 'Quem pode ser punido por dano ambiental?', v: 'Pessoa e <b>empresa</b><br>Punição e reparo' },
    { id: 'zw-c16', f: 'De quem é a terra indígena?', v: 'Da <b>União</b><br>A posse é dos indígenas' },
    { id: 'zw-c17', f: 'Mineração em terra indígena?', v: 'Autorização do <b>Congresso</b>' },
    { id: 'zw-c18', f: 'Ônibus urbano gratuito: qual idade?', v: 'Maiores de <b>65</b> anos' },
    { id: 'zw-c19', f: 'Quando a Justiça comum julga caso esportivo?', v: 'Depois da <b>justiça desportiva</b>' }
  ],
  questoes: [
    { id: 'zw-ce01', b: 'Cebraspe', tipo: 'CE', s: 'eco', d: 3, k: 'zw-c2', l: ['o173'], pg: 'r', q: 'O planejamento feito pelo Estado é determinante também para o setor privado.', gab: 'E', x: ['determinante também', 'apenas indicativo'], com: '<b>O correto seria:</b> ele só é determinante para o setor <b>público</b>.' },
    { id: 'zw-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cid', d: 3, k: 'zw-c6', l: ['o182'], pg: 'x', q: 'O imóvel público urbano de até 250 metros quadrados pode ser adquirido por usucapião.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> a regra vale para <b>todo</b> imóvel público.' },
    { id: 'zw-ce03', b: 'Cebraspe', tipo: 'CE', s: 'eco', d: 3, k: 'zw-c1', l: ['o173'], q: 'A exploração direta de atividade econômica pelo Estado é exceção e depende de segurança nacional ou relevante interesse coletivo.', gab: 'C', com: 'A regra é a <b>livre iniciativa</b>.' },
    { id: 'zw-ce04', b: 'Cebraspe', tipo: 'CE', s: 'cid', d: 3, k: 'zw-c7', l: ['o184'], q: 'A propriedade rural produtiva não pode ser desapropriada para fins de reforma agrária.', gab: 'C', com: 'A proteção vale para <b>qualquer tamanho</b>.' },
    { id: 'zw-ce05', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 3, k: 'zw-c8', l: ['o201'], pg: 'c', q: 'A assistência social é prestada a quem dela precisar, desde que tenha contribuído para a seguridade.', gab: 'E', x: ['desde que tenha contribuído', 'mesmo que não tenha contribuído'], com: '<b>O correto seria:</b> a contribuição é exigida na <b>previdência</b>.' },
    { id: 'zw-ce06', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 3, k: 'zw-c10', l: ['o194'], q: 'As instituições privadas podem participar do SUS de forma complementar, com preferência para as filantrópicas e as sem fins lucrativos.', gab: 'C', com: 'A participação é por <b>contrato</b> ou convênio.' },
    { id: 'zw-ce07', b: 'Cebraspe', tipo: 'CE', s: 'edu', d: 3, k: 'zw-c14', l: ['o205'], pg: 't', q: 'O ensino religioso, nas escolas públicas de ensino fundamental, é de matrícula obrigatória.', gab: 'E', x: ['obrigatória', 'facultativa'], com: '<b>O correto seria:</b> a disciplina existe no horário normal, mas o aluno <b>escolhe</b>.' },
    { id: 'zw-ce08', b: 'Cebraspe', tipo: 'CE', s: 'amb', d: 3, k: 'zw-c16', l: ['o231'], pg: 'k', q: 'As terras tradicionalmente ocupadas pelos indígenas são propriedade das comunidades.', gab: 'E', x: ['propriedade das comunidades', 'bens da União'], com: '<b>O correto seria:</b> aos indígenas cabe a <b>posse permanente</b>.' },
    { id: 'zw-ce09', b: 'Cebraspe', tipo: 'CE', s: 'edu', d: 3, k: 'zw-c11', l: ['o205'], q: 'A educação básica é obrigatória e gratuita dos quatro aos dezessete anos de idade.', gab: 'C', com: 'Quem não estudou na idade certa <b>também</b> tem direito.' },
    { id: 'zw-fgv01', b: 'FGV', tipo: 'ME', s: 'cid', d: 3, k: 'zw-c5', l: ['o182'], pg: 'cccc-', q: 'Um terreno no centro da cidade está vazio há anos. O dono já foi obrigado a construir e não cumpriu. O próximo passo do município é:',
      alt: ['desapropriar e pagar em títulos;', 'tomar o terreno sem pagar;', 'vender o terreno em leilão;', 'pedir à União a reforma agrária;', 'cobrar IPTU progressivo no tempo.'], gab: 4, com: 'A ordem das medidas é <b>obrigatória</b>.', ex: ['É a última medida.', 'A desapropriação tem indenização.', 'Não há essa medida.', 'Ela vale para imóvel rural.', ''] },
    { id: 'zw-fgv02', b: 'FGV', tipo: 'ME', s: 'cid', d: 3, k: 'zw-c6', l: ['o184'], pg: 'cc-cc', q: 'Uma família mora há seis anos em um sítio particular de 40 hectares, produz nele e não tem outro imóvel. Ninguém reclamou. A família:',
      alt: ['não pode, pois são exigidos 15 anos;', 'não pode, pois a área passa de 250 metros quadrados;', 'pode adquirir a propriedade por usucapião especial;', 'só pode se comprar o sítio da União;', 'não pode, pois produz na terra.'], gab: 2, com: 'O limite é de <b>50 hectares</b>.', ex: ['Bastam cinco.', 'É o limite da cidade.', '', 'O sítio é particular.', 'A produção é um requisito.'] },
    { id: 'zw-fgv03', b: 'FGV', tipo: 'ME', s: 'seg', d: 3, k: 'zw-c8', l: ['o201'], pg: '-cccc', q: 'Uma pessoa idosa, sem renda e sem família que a sustente, nunca contribuiu para a previdência. A Constituição garante a ela:',
      alt: ['um salário mínimo por mês;', 'nada, pois nunca contribuiu;', 'a aposentadoria por idade;', 'metade de um salário mínimo por mês;', 'uma pensão por morte.'], gab: 0, com: 'O benefício é da <b>assistência</b> social.', ex: ['', 'A assistência não depende de contribuição.', 'Ela depende de contribuição.', 'O valor é maior.', 'Ela é para dependente de segurado.'] },
    { id: 'zw-fgv04', b: 'FGV', tipo: 'ME', s: 'edu', d: 3, k: 'zw-c13', l: ['o205'], pg: 'ccc-c', q: 'O prefeito precisa escolher onde investir primeiro na educação. Pela Constituição, a prioridade do município é:',
      alt: ['o ensino médio e o superior;', 'só a universidade;', 'só o ensino médio;', 'a educação infantil e o ensino fundamental;', 'o ensino técnico federal.'], gab: 3, com: 'O estado fica com o fundamental e o <b>médio</b>.', ex: ['Não são foco do município.', 'Não é foco do município.', 'É foco do estado.', '', 'É da União.'] },
    { id: 'zw-fgv05', b: 'FGV', tipo: 'ME', s: 'amb', d: 3, k: 'zw-c15', l: ['o225'], pg: 'c-ccc', q: 'Uma fábrica despejou óleo em um rio. A empresa pagou a limpeza e disse que não pode mais ser punida. O argumento está:',
      alt: ['certo, pois reparar o dano encerra o caso;', 'errado, pois ainda cabem sanções penais e administrativas;', 'errado, mas só o dono pode ser punido;', 'certo, se a limpeza foi feita em 30 dias;', 'certo, pois empresa não sofre punição penal.'], gab: 1, com: 'As responsabilidades são <b>independentes</b>.', ex: ['A punição também é possível.', '', 'A empresa também responde.', 'Não há essa regra.', 'A Constituição prevê a punição.'] },
    { id: 'zw-fgv06', b: 'FGV', tipo: 'ME', s: 'amb', d: 3, k: 'zw-c17', l: ['o231'], pg: 'cccc-', q: 'Uma empresa quer extrair ouro em uma terra indígena. Pela Constituição, a extração:',
      alt: ['depende de venda da terra à empresa;', 'depende só da vontade da empresa;', 'depende só de autorização do prefeito;', 'é livre, pois o subsolo não é protegido;', 'depende de autorização do Congresso, ouvida a comunidade.'], gab: 4, com: 'A comunidade participa dos <b>resultados</b>.', ex: ['A terra não pode ser vendida.', 'Há exigência constitucional.', 'A autorização é de outro órgão.', 'Há exigência constitucional.', ''] },
    { id: 'zw-fgv07', b: 'FGV', tipo: 'ME', s: 'eco', d: 3, k: 'zw-c3', l: ['o177'], pg: 'cc-cc', q: 'Entre as atividades abaixo, a que a Constituição reserva à União, como monopólio, é:',
      alt: ['a venda de remédios;', 'o ensino superior;', 'a extração de petróleo;', 'a produção de carros;', 'a assistência à saúde.'], gab: 2, com: 'A União pode <b>contratar</b> empresas para algumas delas.', ex: ['É livre à iniciativa privada.', 'É livre à iniciativa privada.', '', 'É livre à iniciativa privada.', 'É livre à iniciativa privada.'] },
    { id: 'zw-fcc01', b: 'FCC', tipo: 'ME', s: 'cid', d: 2, k: 'zw-c4', l: ['o182'], pg: 'cc-cc', q: 'O plano diretor é obrigatório para cidades com mais de',
      alt: ['5 mil habitantes.', '10 mil habitantes.', '20 mil habitantes.', '50 mil habitantes.', '100 mil habitantes.'], gab: 2, com: 'Ele é aprovado pela <b>Câmara Municipal</b>.', ex: ['O número é maior.', 'O número é maior.', '', 'O número é menor.', 'O número é menor.'] },
    { id: 'zw-fcc02', b: 'FCC', tipo: 'ME', s: 'edu', d: 2, k: 'zw-c12', l: ['o205'], pg: 'cccc-', q: 'Os Estados e os Municípios devem aplicar no ensino, no mínimo, da receita de impostos,',
      alt: ['10%.', '12%.', '15%.', '18%.', '25%.'], gab: 4, com: 'Para a <b>União</b>, o mínimo é outro.', ex: ['O mínimo é maior.', 'O mínimo é maior.', 'O mínimo é maior.', 'É o mínimo da União.', ''] },
    { id: 'zw-fcc03', b: 'FCC', tipo: 'ME', s: 'seg', d: 2, k: 'zw-c8', l: ['o194'], pg: '-cccc', q: 'A seguridade social compreende ações relativas à',
      alt: ['saúde, previdência e assistência social.', 'saúde, educação e segurança.', 'previdência, moradia e lazer.', 'assistência social, cultura e desporto.', 'saúde, trabalho e transporte.'], gab: 0, com: 'Só a <b>previdência</b> exige contribuição.', ex: ['', 'Só a primeira faz parte.', 'Só a primeira faz parte.', 'Só a primeira faz parte.', 'Só a primeira faz parte.'] },
    { id: 'zw-fcc04', b: 'FCC', tipo: 'ME', s: 'seg', d: 3, k: 'zw-c9', l: ['o201'], pg: 'c-ccc', q: 'No regime geral, a idade mínima de aposentadoria da mulher que trabalha na cidade é de',
      alt: ['60 anos.', '62 anos.', '63 anos.', '65 anos.', '67 anos.'], gab: 1, com: 'Exige-se ainda <b>tempo de contribuição</b>.', ex: ['A idade é maior.', '', 'A idade é menor.', 'É a idade do homem.', 'A idade é menor.'] },
    { id: 'zw-fcc05', b: 'FCC', tipo: 'ME', s: 'amb', d: 2, k: 'zw-c18', l: ['o227'], pg: 'ccc-c', q: 'A gratuidade dos transportes coletivos urbanos é garantida pela Constituição aos maiores de',
      alt: ['55 anos.', '60 anos.', '62 anos.', '65 anos.', '70 anos.'], gab: 3, com: 'Não confunda com a idade da pessoa <b>idosa</b>, de 60 anos.', ex: ['A idade é maior.', 'A idade é maior.', 'A idade é maior.', '', 'A idade é menor.'] },
    { id: 'zw-fcc06', b: 'FCC', tipo: 'ME', s: 'edu', d: 3, k: 'zw-c19', l: ['o217'], pg: 'ccc-c', q: 'O Poder Judiciário só admite ação sobre competição desportiva',
      alt: ['antes do início do campeonato.', 'se houver autorização do clube.', 'se o campeonato for nacional.', 'depois de esgotadas as instâncias da justiça desportiva.', 'com pedido do Ministério do Esporte.'], gab: 3, com: 'A justiça desportiva <b>não</b> é órgão do Judiciário.', ex: ['Não há essa exigência.', 'Não há essa exigência.', 'Não há essa exigência.', '', 'Não há essa exigência.'] },
    { id: 'zw-fcc07', b: 'FCC', tipo: 'ME', s: 'eco', d: 3, k: 'zw-c1', l: ['o173'], pg: 'c-ccc', q: 'A exploração direta de atividade econômica pelo Estado é permitida quando necessária',
      alt: ['ao aumento da arrecadação.', 'à segurança nacional ou a relevante interesse coletivo.', 'à criação de cargos.', 'ao controle dos preços de todos os produtos.', 'à eliminação da concorrência.'], gab: 1, com: 'São conceitos definidos em <b>lei</b>.', ex: ['Não é um dos motivos.', '', 'Não é um dos motivos.', 'Não é um dos motivos.', 'A livre concorrência é princípio.'] },
    { id: 'zw-fcc08', b: 'FCC', tipo: 'ME', s: 'amb', d: 3, k: 'zw-c16', l: ['o231'], pg: 'cccc-', q: 'As terras tradicionalmente ocupadas pelos indígenas são',
      alt: ['vendáveis, com autorização do prefeito.', 'bens dos estados.', 'sujeitas a usucapião.', 'alugáveis por prazo de 99 anos.', 'inalienáveis e indisponíveis.'], gab: 4, com: 'O uso das riquezas do solo e dos rios é <b>exclusivo</b> dos indígenas.', ex: ['Elas não podem ser vendidas.', 'São bens da União.', 'São bens públicos.', 'Elas são indisponíveis.', ''] }
  ]
});
})();
