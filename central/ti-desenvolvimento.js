/* Central de Estudos — Tecnologia da Informação › Desenvolvimento e documentos fiscais. Conteúdo autoral; ids FIXOS. */
(() => {
const N = 'https://www.confaz.fazenda.gov.br/legislacao/ajustes/2005/AJ007_05', D = 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6022.htm';
centralAdd({
  id: 'ti-desenvolvimento', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Ajuste SINIEF 7/2005 (NF-e), conferido no site do CONFAZ; Decreto 6.022/2007 (Sped), conferido no Planalto; métodos ágeis e blocos da EFD em resumo nosso, conferidos em material de estudo; situações próprias',
  resumo: [
    { t: '🏗️ Cascata e ágil', ini: 'para criar um programa, dá para planejar tudo antes ou ir entregando aos poucos.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Cascata</th><th>Ágil</th></tr></thead><tbody>
      <tr><td><b>Etapas</b></td><td>Uma <b>depois</b> da outra</td><td>Ciclos <b>curtos</b></td></tr>
      <tr><td><b>Mudança</b></td><td>Difícil e cara</td><td><b>Esperada</b></td></tr>
      <tr><td><b>Entrega</b></td><td>No <b>fim</b></td><td><b>Aos poucos</b></td></tr></tbody></table></div>
      <p><b>O Manifesto Ágil valoriza mais:</b></p>
      <ul><li><b>pessoas</b> do que processos e ferramentas;</li><li><b>software funcionando</b> do que documentação extensa;</li><li><b>colaboração com o cliente</b> do que negociação de contrato;</li><li><b>responder a mudanças</b> do que seguir um plano.</li></ul>
      <p><b>Cuidado:</b> isso <b>não</b> elimina a documentação nem o plano.</p>` },
    { t: '🏉 Scrum', ini: 'no Scrum, o time trabalha em ciclos curtos, chamados Sprints. Ao fim de cada um, há algo pronto para usar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem</th><th>Cuida</th></tr></thead><tbody>
      <tr><td><b>Product Owner</b></td><td>Do <b>valor</b> e da ordem do Product Backlog</td></tr>
      <tr><td><b>Scrum Master</b></td><td>De o Scrum ser <b>entendido e usado</b></td></tr>
      <tr><td><b>Developers</b></td><td>De <b>criar</b> o incremento</td></tr></tbody></table></div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Evento</th><th>Para quê</th></tr></thead><tbody>
      <tr><td><b>Sprint</b></td><td>O ciclo, de <b>até um mês</b></td></tr>
      <tr><td><b>Planning</b></td><td><b>Planejar</b> a Sprint</td></tr>
      <tr><td><b>Daily</b></td><td>Ajustar o trabalho; <b>15 minutos</b> por dia</td></tr>
      <tr><td><b>Review</b></td><td>Avaliar o <b>produto</b></td></tr>
      <tr><td><b>Retrospective</b></td><td>Melhorar o <b>modo de trabalhar</b></td></tr></tbody></table></div>
      <p><b>Artefatos:</b> Product Backlog, Sprint Backlog e Incremento.</p>` },
    { t: '📌 Kanban, XP e DevOps', ini: 'há outras formas de organizar o trabalho. Cada uma destaca um ponto.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Método</th><th>Marca principal</th></tr></thead><tbody>
      <tr><td><b>Kanban</b></td><td>Quadro visual e <b>limite de tarefas em andamento</b> (WIP)</td></tr>
      <tr><td><b>XP</b></td><td>Práticas técnicas: <b>programação em par</b> e testes</td></tr>
      <tr><td><b>DevOps</b></td><td>Une <b>desenvolvimento e operação</b>, com automação</td></tr></tbody></table></div>
      <p><b>Programação em par:</b> duas pessoas, <b>um só computador</b>.</p>
      <p><b>TDD:</b> escreve-se o <b>teste antes</b> do código.</p>
      <p><b>Integração contínua:</b> juntar o código <b>com frequência</b>, com testes automáticos.</p>` },
    { t: '🧾 Nota fiscal eletrônica', ini: 'a nota fiscal deixou de ser papel. O documento é um arquivo; o papel só acompanha a mercadoria.', h: `
      <p><b>NF-e (modelo 55):</b> arquivo digital em <b>XML</b>. Vale com a <b>assinatura eletrônica</b> e a <b>autorização de uso</b> do fisco.</p>
      <p><b>DANFE:</b> documento <b>auxiliar</b>. Acompanha a mercadoria, mas <b>não é</b> a nota.</p>
      <p><b>NFC-e (modelo 65):</b> para a venda ao <b>consumidor</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Situação</th><th>Solução</th></tr></thead><tbody>
      <tr><td>Desistiu, e a mercadoria <b>não circulou</b></td><td><b>Cancelar</b>, em até <b>24 horas</b></td></tr>
      <tr><td>Errou campo que pode ser corrigido</td><td><b>Carta de correção</b> (CC-e)</td></tr>
      <tr><td>Falha técnica</td><td>Emitir em <b>contingência</b></td></tr></tbody></table></div>
      <p><b>A CC-e não corrige:</b> valor do imposto, troca de remetente ou destinatário e data de emissão ou saída.</p>` },
    { t: '🗃️ Sped e EFD', ini: 'os livros contábeis e fiscais também viraram arquivos. O Sped é o sistema que os recebe.', h: `
      <p><b>Sped:</b> unifica a <b>recepção, validação, armazenamento e autenticação</b> de livros e documentos. O contribuinte continua obrigado a <b>guardá-los</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Sigla</th><th>Escrituração</th><th>Período</th></tr></thead><tbody>
      <tr><td><b>ECD</b></td><td><b>Contábil</b></td><td>Anual</td></tr>
      <tr><td><b>EFD ICMS/IPI</b></td><td><b>Fiscal</b> desses impostos</td><td><b>Mensal</b></td></tr></tbody></table></div>
      <p><b>Blocos da EFD ICMS/IPI:</b></p>
      <ul><li><b>0:</b> abertura e identificação;</li><li><b>C:</b> documentos de <b>mercadorias</b>;</li><li><b>D:</b> documentos de <b>serviços</b>, como transporte;</li><li><b>E:</b> <b>apuração</b> do imposto;</li><li><b>H:</b> <b>inventário</b>;</li><li><b>K:</b> <b>produção e estoque</b>.</li></ul>` }
  ],
  bizus: ['Cascata entrega no fim; ágil entrega aos poucos.', 'Review vê o produto; Retrospective vê o time.', 'Kanban limita o que está em andamento.', 'DANFE acompanha; NF-e é o documento.', 'H de inventário; K de produção.'],
  jogos: [
    { id: 'wi-j1', tipo: 'liga', t: 'Cascata ou ágil?', op: ['Cascata', 'Ágil'], itens: [
      { q: 'Uma etapa só começa quando a outra acaba', r: 0, e: 'É a sequência fixa.' }, { q: 'Uma parte pronta a cada duas semanas', r: 1, e: 'A entrega é aos poucos.' }] },
    { id: 'wi-j2', tipo: 'liga', t: 'Qual é o evento do Scrum?', op: ['Daily', 'Review', 'Retrospective'], itens: [
      { q: 'Mostrar o resultado às partes interessadas', r: 1, e: 'Avalia o produto.' }, { q: 'Conversar sobre como trabalhar melhor', r: 2, e: 'Avalia o modo de trabalho.' }, { q: 'Ajustar o trabalho do dia', r: 0, e: 'Dura 15 minutos.' }] },
    { id: 'wi-j3', tipo: 'liga', t: 'Qual método combina?', op: ['Kanban', 'XP', 'DevOps'], itens: [
      { q: 'Limitar as tarefas em andamento', r: 0, e: 'É o WIP.' }, { q: 'Programar em par', r: 1, e: 'É prática do XP.' }, { q: 'Unir desenvolvimento e operação', r: 2, e: 'Está no próprio nome.' }] },
    { id: 'wi-j4', tipo: 'liga', t: 'A carta de correção resolve?', op: ['Resolve', 'Não resolve'], itens: [
      { q: 'Alíquota errada', r: 1, e: 'Muda o valor do imposto.' }, { q: 'Erro na descrição do volume transportado', r: 0, e: 'Não muda imposto, partes nem data.' }] },
    { id: 'wi-j5', tipo: 'liga', t: 'Qual é o bloco da EFD ICMS/IPI?', op: ['C', 'H', 'K'], itens: [
      { q: 'Notas de mercadorias', r: 0, e: 'É o bloco dos documentos de mercadorias.' }, { q: 'Inventário', r: 1, e: 'É a lista do estoque em certa data.' }, { q: 'Produção da indústria', r: 2, e: 'É o bloco da produção e do estoque.' }] }
  ],
  fonte: {
    n1: { r: 'Ajuste SINIEF 7/2005, cláusula 1ª, § 1º', u: N, t: '§ 1º Considera-se Nota Fiscal Eletrônica - NF-e - o documento emitido e armazenado eletronicamente, de <b>existência apenas digital</b>, com o intuito de documentar operações e prestações, cuja validade jurídica é garantida por uma <b>assinatura eletrônica qualificada</b> e pela <b>autorização de uso</b> por parte da administração tributária da unidade federada do contribuinte, antes da ocorrência do fato gerador.' },
    n9: { r: 'Ajuste SINIEF 7/2005, cláusula 9ª, caput e § 1º', u: N, t: 'Cláusula nona Fica instituído o <b>Documento Auxiliar</b> da NF-e - DANFE, conforme leiaute estabelecido no MOC, para <b>acompanhar o trânsito das mercadorias</b> acobertado por NF-e ou para facilitar a consulta prevista na cláusula décima quinta.<br>§ 1º O DANFE somente poderá ser utilizado para transitar com as mercadorias <b>após a concessão da Autorização de Uso</b> da NF-e […], ou na hipótese prevista na cláusula décima primeira.' },
    n12: { r: 'Ajuste SINIEF 7/2005, cláusula 12ª', u: N, t: 'Cláusula décima segunda Em prazo não superior a <b>vinte e quatro horas</b>, contado do momento em que foi concedida a Autorização de Uso da NF-e […], o emitente poderá solicitar o <b>cancelamento</b> da respectiva NF-e, desde que <b>não tenha havido a circulação da mercadoria</b>, prestação de serviço ou vinculação à Duplicata Escritural […].' },
    n14: { r: 'Ajuste SINIEF 7/2005, cláusula 14ª-A, I a III', u: N, t: 'Cláusula décima quarta-A […] o emitente poderá sanar erros em campos específicos da NF-e, por meio de <b>Carta de Correção Eletrônica - CC-e</b> […], <b>desde que o erro não esteja relacionado</b> com: I - as variáveis que determinam o <b>valor do imposto</b> tais como: base de cálculo, alíquota, diferença de preço, quantidade, valor da operação ou da prestação; II - a correção de dados cadastrais que implique <b>mudança do remetente ou do destinatário</b>; III - a <b>data</b> de emissão ou de saída; […]' },
    s2: { r: 'Decreto 6.022/2007, art. 2º, caput e § 2º', u: D, t: 'Artigo 2º O <b>Sped</b> é instrumento que unifica as atividades de <b>recepção, validação, armazenamento e autenticação</b> de livros e documentos que integram a escrituração contábil e fiscal dos empresários e das pessoas jurídicas, inclusive imunes ou isentas, mediante fluxo único, computadorizado, de informações.<br>§ 2º O disposto no caput <b>não dispensa</b> o empresário e as pessoas jurídicas, inclusive imunes ou isentas, de <b>manter sob sua guarda</b> e responsabilidade os livros e documentos na forma e prazos previstos na legislação aplicável.' }
  },
  lei: [[], [], [], ['n1', 'n9', 'n12', 'n14'], ['s2']],
  subs: [['mod', 'Cascata e ágil'], ['scr', 'Scrum'], ['out', 'Kanban, XP e DevOps'], ['nfe', 'Nota fiscal eletrônica'], ['spe', 'Sped e EFD']],
  tec: [],
  cards: [
    { id: 'wi-c1', f: 'Cascata × ágil?', v: '• Cascata: etapas em <b>sequência</b><br>• Ágil: ciclos <b>curtos</b>' },
    { id: 'wi-c2', f: 'O ágil dispensa documentação?', v: '<b>Não</b><br>Só valoriza mais o software funcionando' },
    { id: 'wi-c3', f: 'O que faz o Product Owner?', v: 'Cuida do <b>valor</b> e ordena o Product Backlog' },
    { id: 'wi-c4', f: 'O que faz o Scrum Master?', v: 'Ajuda todos a <b>entender e usar</b> o Scrum' },
    { id: 'wi-c5', f: 'Quanto dura a Daily?', v: '<b>15 minutos</b>' },
    { id: 'wi-c6', f: 'Review × Retrospective?', v: '• Review: o <b>produto</b><br>• Retrospective: o <b>modo de trabalhar</b>' },
    { id: 'wi-c7', f: 'Quanto dura a Sprint?', v: 'Até <b>um mês</b>' },
    { id: 'wi-c8', f: 'O que o Kanban limita?', v: 'As tarefas <b>em andamento</b> (WIP)' },
    { id: 'wi-c9', f: 'O que é TDD?', v: 'Escrever o <b>teste antes</b> do código' },
    { id: 'wi-c10', f: 'O que é DevOps?', v: 'União de <b>desenvolvimento e operação</b>' },
    { id: 'wi-c11', f: 'NF-e × DANFE?', v: '• NF-e: o <b>documento</b>, em XML<br>• DANFE: papel <b>auxiliar</b>' },
    { id: 'wi-c12', f: 'O que dá validade à NF-e?', v: '• <b>Assinatura</b> eletrônica<br>• <b>Autorização</b> do fisco' },
    { id: 'wi-c13', f: 'Prazo para cancelar a NF-e?', v: '<b>24 horas</b>, sem circulação da mercadoria' },
    { id: 'wi-c14', f: 'O que a CC-e não corrige?', v: '• Valor do <b>imposto</b><br>• Troca das <b>partes</b><br>• <b>Data</b> de emissão ou saída' },
    { id: 'wi-c15', f: 'O que é o Sped?', v: 'Unifica a entrega de <b>livros e documentos</b> digitais' },
    { id: 'wi-c16', f: 'ECD × EFD ICMS/IPI?', v: '• ECD: <b>contábil</b>, anual<br>• EFD: <b>fiscal</b>, mensal' },
    { id: 'wi-c17', f: 'EFD: blocos H e K?', v: '• H: <b>inventário</b><br>• K: <b>produção e estoque</b>' },
    { id: 'wi-c18', f: 'EFD: blocos C, D e E?', v: '• C: mercadorias<br>• D: serviços<br>• E: <b>apuração</b>' }
  ],
  questoes: [
    { id: 'wi-ce01', b: 'Cebraspe', tipo: 'CE', s: 'mod', d: 2, k: 'wi-c1', q: 'No modelo em cascata, as etapas do desenvolvimento seguem uma sequência.', gab: 'C', com: 'Voltar a uma etapa anterior costuma ser <b>caro</b>.' },
    { id: 'wi-ce02', b: 'Cebraspe', tipo: 'CE', s: 'mod', d: 3, k: 'wi-c2', pg: 'x', q: 'O Manifesto Ágil elimina a documentação do software.', gab: 'E', x: ['elimina a', 'não elimina a'], com: '<b>O correto seria:</b> ele apenas valoriza <b>mais</b> o software funcionando.' },
    { id: 'wi-ce03', b: 'Cebraspe', tipo: 'CE', s: 'scr', d: 2, k: 'wi-c5', q: 'No Scrum, a Daily é um evento de 15 minutos em que os Developers ajustam o trabalho planejado.', gab: 'C', com: 'Ela ocorre em <b>cada dia útil</b> da Sprint.' },
    { id: 'wi-ce04', b: 'Cebraspe', tipo: 'CE', s: 'scr', d: 3, k: 'wi-c3', pg: 'c', q: 'No Scrum, a ordenação dos itens do Product Backlog é responsabilidade do Scrum Master.', gab: 'E', x: ['Scrum Master', 'Product Owner'], com: '<b>O correto seria:</b> o Scrum Master ajuda todos a <b>entender e usar</b> o Scrum.' },
    { id: 'wi-ce05', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 2, k: 'wi-c8', q: 'O Kanban limita a quantidade de tarefas em andamento, para melhorar o fluxo do trabalho.', gab: 'C', com: 'O limite é conhecido como <b>WIP</b>.' },
    { id: 'wi-ce06', b: 'Cebraspe', tipo: 'CE', s: 'nfe', d: 2, k: 'wi-c11', l: ['n9'], pg: 'c', q: 'O DANFE é a própria nota fiscal eletrônica.', gab: 'E', x: ['é a própria nota fiscal eletrônica', 'é um documento auxiliar da nota fiscal eletrônica'], com: '<b>O correto seria:</b> a NF-e é um <b>arquivo digital</b>; o DANFE só a acompanha.' },
    { id: 'wi-ce07', b: 'Cebraspe', tipo: 'CE', s: 'nfe', d: 3, k: 'wi-c14', l: ['n14'], q: 'A carta de correção eletrônica não pode ser usada para corrigir a alíquota informada na NF-e.', gab: 'C', com: 'A alíquota altera o <b>valor do imposto</b>.' },
    { id: 'wi-ce08', b: 'Cebraspe', tipo: 'CE', s: 'nfe', d: 3, k: 'wi-c13', l: ['n12'], pg: 'k', q: 'O emitente pode pedir o cancelamento da NF-e em até 72 horas da autorização de uso, se a mercadoria não tiver circulado.', gab: 'E', x: ['72 horas', '24 horas'], com: '<b>O correto seria:</b> o prazo conta do momento em que a <b>autorização</b> foi concedida.' },
    { id: 'wi-ce09', b: 'Cebraspe', tipo: 'CE', s: 'spe', d: 3, k: 'wi-c15', l: ['s2'], q: 'O envio de livros digitais ao Sped não dispensa a pessoa jurídica de mantê-los sob sua guarda.', gab: 'C', com: 'O dever de <b>guarda</b> segue nos prazos da legislação.' },
    { id: 'wi-fgv01', b: 'FGV', tipo: 'ME', s: 'scr', d: 3, k: 'wi-c6', pg: 'c-ccc', q: 'Ao fim da Sprint, o time se reuniu para discutir como melhorar sua comunicação e suas ferramentas no próximo ciclo. No Scrum, esse evento é a:',
      alt: ['Sprint Planning;', 'Sprint Retrospective;', 'Daily Scrum;', 'Sprint Review;', 'Product Backlog.'], gab: 1, com: 'O assunto foi o <b>modo de trabalhar</b>, e não o produto.', ex: ['Ela planeja a Sprint.', '', 'Ela ajusta o trabalho do dia.', 'Ela avalia o produto.', 'Ele é um artefato, e não um evento.'] },
    { id: 'wi-fgv02', b: 'FGV', tipo: 'ME', s: 'out', d: 3, k: 'wi-c9', pg: 'cccc-', q: 'Antes de escrever uma função, uma equipe escreve o teste que ela deverá cumprir. Depois, cria o código até o teste passar. A prática é:',
      alt: ['a carta de correção;', 'o modelo em cascata;', 'a programação em par;', 'o limite de WIP;', 'o TDD.'], gab: 4, com: 'O teste vem <b>antes</b> do código.', ex: ['Ela é da nota fiscal eletrônica.', 'Nele, os testes vêm perto do fim.', 'Ela reúne duas pessoas no mesmo código.', 'Ele restringe tarefas em andamento.', ''] },
    { id: 'wi-fgv03', b: 'FGV', tipo: 'ME', s: 'nfe', d: 3, k: 'wi-c14', l: ['n14'], pg: 'cc-cc', q: 'Uma empresa emitiu NF-e com erros. Entre eles, o que pode ser corrigido por carta de correção eletrônica é o erro:',
      alt: ['na quantidade vendida;', 'na base de cálculo;', 'no peso bruto do volume, sem efeito no imposto;', 'na data de saída;', 'no destinatário, trocado por outra empresa.'], gab: 2, com: 'Não muda <b>imposto, partes nem data</b>.', ex: ['Ela altera o valor do imposto.', 'Ela altera o valor do imposto.', '', 'A norma veda essa correção.', 'A norma veda essa troca.'] },
    { id: 'wi-fgv04', b: 'FGV', tipo: 'ME', s: 'nfe', d: 3, k: 'wi-c13', l: ['n12'], pg: '-rrrr', q: 'Uma NF-e foi autorizada às 10h de segunda-feira. Às 15h do mesmo dia, o cliente desistiu, e a mercadoria nem saiu da loja. O emitente deve:',
      alt: ['pedir o cancelamento da NF-e;', 'emitir carta de correção;', 'rasgar o DANFE, o que basta;', 'alterar o arquivo já autorizado;', 'esperar o fim do mês para cancelar.'], gab: 0, com: 'Está no prazo de <b>24 horas</b>, e nada circulou.', ex: ['', 'Ela não desfaz a nota.', 'O DANFE é só auxiliar.', 'O arquivo autorizado não é alterado.', 'O prazo é de 24 horas.'] },
    { id: 'wi-fgv05', b: 'FGV', tipo: 'ME', s: 'spe', d: 3, k: 'wi-c17', pg: 'ccc-c', q: 'Um auditor quer conferir, na EFD ICMS/IPI de uma indústria, os dados de produção e de estoque. O bloco próprio é o:',
      alt: ['0;', 'C;', 'E;', 'K;', 'H.'], gab: 3, com: 'O bloco K trata do <b>controle da produção e do estoque</b>.', ex: ['Ele traz abertura e identificação.', 'Ele traz documentos de mercadorias.', 'Ele traz a apuração do imposto.', '', 'Ele traz o inventário.'] },
    { id: 'wi-fgv06', b: 'FGV', tipo: 'ME', s: 'mod', d: 3, k: 'wi-c1', pg: 'r-rrr', q: 'Um órgão precisa de um sistema, mas os usuários ainda não sabem dizer tudo o que querem, e as regras mudam com frequência. O modo de trabalho mais indicado é:',
      alt: ['só começar quando todos os requisitos estiverem prontos;', 'fazer entregas curtas, com retorno dos usuários;', 'entregar tudo de uma vez, após dois anos;', 'proibir mudanças após o contrato;', 'fazer só documentos, sem software.'], gab: 1, com: 'Ciclos curtos permitem <b>ajustar</b> o que se faz.', ex: ['Eles mudam com frequência.', '', 'O resultado já nasceria desatualizado.', 'As regras do órgão mudam.', 'Não atende à necessidade.'] },
    { id: 'wi-fgv07', b: 'FGV', tipo: 'ME', s: 'out', d: 3, k: 'wi-c10', pg: 'cccc-', q: 'Em uma empresa, quem cria o sistema e quem o mantém no ar viviam em conflito. As equipes passaram a trabalhar juntas, com testes e implantação automáticos. Essa mudança segue a cultura:',
      alt: ['do modelo em cascata;', 'do Sped;', 'do ETL;', 'do SGSI;', 'DevOps.'], gab: 4, com: 'O nome junta <b>development e operations</b>.', ex: ['Ele trata da sequência das etapas.', 'Ele trata de escrituração digital.', 'Ele trata de carga de dados.', 'Ele trata de gestão da segurança.', ''] },
    { id: 'wi-fcc01', b: 'FCC', tipo: 'ME', s: 'scr', d: 2, k: 'wi-c7', pg: 'kk-kk', q: 'No Scrum, a Sprint tem duração de até',
      alt: ['um dia.', 'três dias.', 'um mês.', 'uma semana.', 'seis meses.'], gab: 2, com: 'Ao fim, deve haver um <b>incremento</b> utilizável.', ex: ['É o intervalo entre as Dailies.', 'O limite é maior.', '', 'O limite é maior.', 'O limite é menor.'] },
    { id: 'wi-fcc02', b: 'FCC', tipo: 'ME', s: 'scr', d: 3, k: 'wi-c4', pg: '-cccc', q: 'No Scrum, ajudar todos a entender e a aplicar o método cabe ao',
      alt: ['Scrum Master.', 'Product Owner.', 'cliente.', 'encarregado.', 'auditor.'], gab: 0, com: 'Ele também ajuda a <b>remover impedimentos</b>.', ex: ['', 'Ele cuida do valor do produto.', 'Ele não é uma das responsabilidades do time.', 'É figura da LGPD.', 'Não é uma responsabilidade do Scrum.'] },
    { id: 'wi-fcc03', b: 'FCC', tipo: 'ME', s: 'nfe', d: 2, k: 'wi-c12', l: ['n1'], pg: 'ccc-c', q: 'A validade jurídica da NF-e é garantida pela assinatura eletrônica e',
      alt: ['pelo reconhecimento de firma.', 'pela impressão em papel especial.', 'pela assinatura do comprador.', 'pela autorização de uso.', 'pelo registro em cartório.'], gab: 3, com: 'A autorização vem do <b>fisco</b> do contribuinte.', ex: ['A norma não o exige.', 'A NF-e só existe em meio digital.', 'A norma não a exige.', '', 'A norma não o exige.'] },
    { id: 'wi-fcc04', b: 'FCC', tipo: 'ME', s: 'nfe', d: 2, k: 'wi-c11', l: ['n9'], pg: 'c-ccc', q: 'O documento que acompanha o transporte da mercadoria vendida com NF-e é o',
      alt: ['Sped.', 'DANFE.', 'bloco K.', 'backlog.', 'certificado digital.'], gab: 1, com: 'Ele também <b>facilita a consulta</b> da nota.', ex: ['É o sistema de escrituração digital.', '', 'É parte da EFD.', 'É a lista de itens do Scrum.', 'Ele serve para assinar.'] },
    { id: 'wi-fcc05', b: 'FCC', tipo: 'ME', s: 'spe', d: 2, k: 'wi-c16', pg: 'cccc-', q: 'A escrituração digital da parte contábil da empresa é a',
      alt: ['NFC-e.', 'EFD ICMS/IPI.', 'NF-e.', 'CC-e.', 'ECD.'], gab: 4, com: 'O <b>C</b> vem de contábil.', ex: ['É nota de venda ao consumidor.', 'É a escrituração fiscal desses impostos.', 'É a nota fiscal eletrônica.', 'É a carta de correção.', ''] },
    { id: 'wi-fcc06', b: 'FCC', tipo: 'ME', s: 'spe', d: 3, k: 'wi-c18', pg: 'cc-cc', q: 'Na EFD ICMS/IPI, a apuração do imposto fica no bloco',
      alt: ['C.', 'D.', 'E.', 'H.', 'K.'], gab: 2, com: 'Ali se chega ao <b>valor</b> a recolher ou ao saldo credor.', ex: ['Ele traz documentos de mercadorias.', 'Ele traz documentos de serviços.', '', 'Ele traz o inventário.', 'Ele traz a produção e o estoque.'] },
    { id: 'wi-fcc07', b: 'FCC', tipo: 'ME', s: 'mod', d: 1, k: 'wi-c1', pg: '-cccc', q: 'A entrega de partes prontas do software em ciclos curtos é típica',
      alt: ['dos métodos ágeis.', 'da escrituração digital.', 'do inventário.', 'do modelo em cascata.', 'da contingência.'], gab: 0, com: 'O usuário vê o resultado <b>mais cedo</b>.', ex: ['', 'Não é método de desenvolvimento.', 'Não é método de desenvolvimento.', 'A entrega vem no fim.', 'É forma de emitir a nota com falha técnica.'] },
    { id: 'wi-fcc08', b: 'FCC', tipo: 'ME', s: 'out', d: 2, k: 'wi-c8', pg: 'ccc-c', q: 'O método que usa quadro visual e limita as tarefas em andamento é o',
      alt: ['XP.', 'modelo em cascata.', 'TDD.', 'Kanban.', 'Sped.'], gab: 3, com: 'As colunas mostram a <b>situação</b> de cada tarefa.', ex: ['Ele se destaca pelas práticas técnicas.', 'Ele segue etapas em sequência.', 'Ele escreve o teste antes do código.', '', 'Ele recebe livros digitais.'] }
  ]
});
})();
