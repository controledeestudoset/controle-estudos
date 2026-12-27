/* Central de Estudos — Contabilidade Pública › SIAFI e Sistema de Contabilidade Federal. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10180.htm', D = 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/decreto/d6976.htm';
centralAdd({
  id: 'cp-siafi', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 10.180/2001, arts. 14 a 18, e Decreto 6.976/2009, arts. 6º a 8º, conferidos no Planalto; Manual do SIAFI, em resumo nosso, conferido em material de estudo; situações próprias',
  resumo: [
    { t: '🏛️ Sistema de Contabilidade Federal', ini: 'é a rede de órgãos que cuida das contas da União. Uma casa coordena, e as outras executam.', h: `
      <p><b>Para que serve:</b> registrar os atos e fatos e mostrar a situação <b>orçamentária, financeira e patrimonial</b> da União. Inclui os <b>custos</b> dos programas.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Órgão</th><th>Quem é</th></tr></thead><tbody>
      <tr><td><b>Central</b></td><td><b>Secretaria do Tesouro Nacional</b> (STN)</td></tr>
      <tr><td><b>Setoriais</b></td><td>Unidades de gestão interna dos <b>Ministérios</b> e da <b>AGU</b></td></tr></tbody></table></div>
      <p>O Decreto 6.976 inclui também as unidades do <b>Legislativo</b>, do <b>Judiciário</b> e do <b>MPU</b>.</p>
      <p><b>Dupla ligação do setorial:</b> segue a orientação <b>técnica</b> da STN, mas continua <b>subordinado ao órgão</b> onde está.</p>` },
    { t: '🧩 Quem faz o quê', ini: 'a STN cria as regras para todos. O setorial acompanha de perto as unidades do seu órgão.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Órgão central</th><th>Órgão setorial</th></tr></thead><tbody>
      <tr><td>Cria <b>normas</b> contábeis</td><td>Apoia os <b>ordenadores de despesa</b></td></tr>
      <tr><td>Mantém o <b>PCASP</b></td><td>Faz a <b>conformidade contábil</b></td></tr>
      <tr><td>Consolida as contas da <b>Federação</b></td><td>Analisa os balancetes das <b>suas unidades</b></td></tr></tbody></table></div>
      <p><b>Consolidação nacional:</b> a STN a promove até <b>30 de junho</b>, com as contas do ano anterior.</p>` },
    { t: '💻 SIAFI: o que é e para que serve', ini: 'é o programa em que o governo federal registra o orçamento, o dinheiro e a contabilidade.', h: `
      <p>Registra e controla a execução <b>orçamentária, financeira e contábil</b> do governo federal.</p>
      <p><b>Objetivos mais cobrados:</b></p>
      <ul><li>controle <b>diário</b> da execução;</li><li>agilizar a <b>programação financeira</b>;</li><li>contabilidade como fonte <b>segura e tempestiva</b> de informações gerenciais;</li><li><b>transparência</b> dos gastos.</li></ul>
      <p><b>Centraliza, mas não engessa:</b></p>
      <ul><li>o <b>ordenador de despesa</b> mantém o controle da sua unidade;</li><li>o caixa é unificado, mas cada unidade tem seu <b>limite financeiro</b>.</li></ul>` },
    { t: '🔌 Formas de uso e de acesso', ini: 'alguns órgãos fazem tudo no SIAFI. Outros têm contabilidade própria e só enviam os saldos.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Modalidade</th><th>Como funciona</th></tr></thead><tbody>
      <tr><td><b>Total</b></td><td><b>Todos</b> os atos e fatos no SIAFI</td></tr>
      <tr><td><b>Parcial</b></td><td><b>Não substitui</b> a contabilidade do órgão. Exige envio de <b>balancetes</b></td></tr></tbody></table></div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Acesso</th><th>Quem registra</th></tr></thead><tbody>
      <tr><td><b>On-line</b></td><td>A <b>própria</b> unidade</td></tr>
      <tr><td><b>Off-line</b></td><td><b>Outra</b> unidade, chamada Polo de Digitação</td></tr></tbody></table></div>` },
    { t: '🔐 Segurança e conformidades', ini: 'uma pessoa registra e outra confere. Assim fica mais difícil um erro passar.', h: `
      <p><b>SENHA</b> é o sistema que controla o acesso ao SIAFI.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Conformidade</th><th>O que confere</th></tr></thead><tbody>
      <tr><td><b>Registros de gestão</b></td><td>Se o registro tem <b>documento</b> que o comprove</td></tr>
      <tr><td><b>Contábil</b></td><td>Se as <b>demonstrações</b> seguem as normas. Só <b>contador</b> com CRC</td></tr>
      <tr><td><b>De operadores</b></td><td>Quem continua como <b>usuário</b>. É <b>mensal</b></td></tr></tbody></table></div>
      <p><b>Registros de gestão:</b></p>
      <ul><li>prazo de até <b>3 dias úteis</b>;</li><li>não analisa a <b>legalidade</b> do ato;</li><li>sem documento, sai <b>com restrição</b>;</li><li>quem <b>emite</b> documentos não faz essa conformidade. Exceção justificada: o ordenador de despesa.</li></ul>` }
  ],
  bizus: ['STN manda na técnica, não no setorial.', 'Central cria a regra; setorial confere.', 'Unifica o caixa, não apaga o limite.', 'Parcial manda balancete; off-line pede ajuda ao polo.', 'Quem emite não confere.'],
  jogos: [
    { id: 'sf-j1', tipo: 'liga', t: 'Central ou setorial?', op: ['Órgão central', 'Órgão setorial'], itens: [
      { q: 'Secretaria do Tesouro Nacional', r: 0, e: 'Ela coordena o sistema.' }, { q: 'Unidade de gestão interna de um Ministério', r: 1, e: 'Ela acompanha as unidades do Ministério.' }] },
    { id: 'sf-j2', tipo: 'liga', t: 'De quem é a tarefa?', op: ['Órgão central', 'Órgão setorial'], itens: [
      { q: 'Manter o PCASP', r: 0, e: 'O plano de contas vale para todos.' }, { q: 'Fazer a conformidade contábil das suas unidades', r: 1, e: 'É tarefa de acompanhamento.' }] },
    { id: 'sf-j3', tipo: 'liga', t: 'O SIAFI faz isso?', op: ['Faz', 'Não faz'], itens: [
      { q: 'Dar transparência aos gastos federais', r: 0, e: 'É um dos seus objetivos.' }, { q: 'Tirar do ordenador o controle da unidade', r: 1, e: 'A gestão continua com o ordenador.' }] },
    { id: 'sf-j4', tipo: 'liga', t: 'Qual é o caso?', op: ['Uso parcial', 'Acesso off-line'], itens: [
      { q: 'Órgão com contabilidade própria envia balancetes', r: 0, e: 'O SIAFI não substitui a contabilidade dele.' }, { q: 'Outra unidade digita os documentos', r: 1, e: 'É o Polo de Digitação.' }] },
    { id: 'sf-j5', tipo: 'liga', t: 'Qual conformidade?', op: ['Registros de gestão', 'Contábil', 'De operadores'], itens: [
      { q: 'O pagamento tem documento que o comprove?', r: 0, e: 'Compara o registro com o documento.' }, { q: 'O balanço segue as normas?', r: 1, e: 'É feita por contador.' }, { q: 'O usuário ainda deve ter acesso?', r: 2, e: 'É confirmada todo mês.' }] }
  ],
  fonte: {
    v15: { r: 'Lei 10.180/2001, arts. 14 e 15 (caput e V)', u: L, t: 'Artigo 14. O Sistema de Contabilidade Federal visa a <b>evidenciar</b> a situação <b>orçamentária, financeira e patrimonial</b> da União.<br>Artigo 15. O Sistema de Contabilidade Federal tem por finalidade <b>registrar os atos e fatos</b> relacionados com a administração orçamentária, financeira e patrimonial da União e evidenciar: […]<br>V - os <b>custos</b> dos programas e das unidades da Administração Pública Federal;' },
    v17: { r: 'Lei 10.180/2001, art. 17, I, II e §§ 1º e 3º', u: L, t: 'Artigo 17. Integram o Sistema de Contabilidade Federal:<br>I - a <b>Secretaria do Tesouro Nacional</b>, como órgão <b>central</b>;<br>II - órgãos <b>setoriais</b>.<br>§ 1º Os órgãos setoriais são as unidades de gestão interna dos <b>Ministérios</b> e da <b>Advocacia-Geral da União</b>.<br>§ 3º Os órgãos setoriais ficam sujeitos à <b>orientação normativa</b> e à <b>supervisão técnica</b> do órgão central do Sistema, sem prejuízo da <b>subordinação ao órgão</b> em cuja estrutura administrativa estiverem integrados.' },
    v7: { r: 'Decreto 6.976/2009, art. 7º, I, II e XIII', u: D, t: 'Artigo 7º Compete ao órgão <b>central</b> do Sistema de Contabilidade Federal:<br>I - estabelecer <b>normas e procedimentos contábeis</b> para o adequado registro dos atos e dos fatos da gestão orçamentária, financeira e patrimonial dos órgãos e entidades da administração pública, promovendo o acompanhamento, a sistematização e a padronização da execução contábil;<br>II - manter e aprimorar o <b>Plano de Contas Aplicado ao Setor Público</b> e o processo de registro padronizado dos atos e fatos da administração pública;<br>XIII - promover, até o dia <b>trinta de junho</b>, a <b>consolidação</b>, nacional e por esfera de governo, das contas dos entes da Federação relativas ao exercício anterior, com vistas à elaboração do balanço do setor público nacional e a sua divulgação, inclusive por meio eletrônico de acesso público;' },
    v8: { r: 'Decreto 6.976/2009, art. 8º, I, IV, V e § 1º', u: D, t: 'Artigo 8º Compete aos órgãos <b>setoriais</b> do Sistema de Contabilidade Federal:<br>I - prestar assistência, orientação e apoio técnicos aos <b>ordenadores de despesa</b> e responsáveis por bens, direitos e obrigações da União ou pelos quais responda;<br>IV - analisar balanços, balancetes e demais demonstrações contábeis das unidades gestoras jurisdicionadas;<br>V - realizar a <b>conformidade contábil</b> dos atos e fatos da gestão orçamentária, financeira e patrimonial praticados pelos ordenadores de despesa e responsáveis por bens públicos […];<br>§ 1º A <b>conformidade dos registros de gestão</b> consiste na certificação dos registros dos atos e fatos de execução orçamentária, financeira e patrimonial incluídos no SIAFI e da existência de <b>documentos hábeis</b> que comprovem as operações.' }
  },
  lei: [['v15', 'v17'], ['v7', 'v8'], [], [], []],
  subs: [['scf', 'Sistema de Contabilidade Federal'], ['com', 'Competências'], ['obj', 'SIAFI: conceito e objetivos'], ['uso', 'Formas de uso e de acesso'], ['seg', 'Segurança e conformidades']],
  tec: [],
  cards: [
    { id: 'sf-c1', f: 'Órgão central do Sistema de Contabilidade Federal?', v: '<b>Secretaria do Tesouro Nacional</b>' },
    { id: 'sf-c2', f: 'Órgãos setoriais, na Lei 10.180?', v: 'Unidades de gestão interna dos <b>Ministérios</b> e da <b>AGU</b>' },
    { id: 'sf-c3', f: 'O sistema também mostra custos?', v: '<b>Sim</b>: dos programas e das unidades federais' },
    { id: 'sf-c4', f: 'Quem mantém o PCASP?', v: 'O <b>órgão central</b> (STN)' },
    { id: 'sf-c5', f: 'Quem faz a conformidade contábil?', v: 'Os <b>órgãos setoriais</b>' },
    { id: 'sf-c6', f: 'A quem o órgão setorial se liga?', v: '• Técnica: <b>STN</b><br>• Subordinação: <b>órgão onde está</b>' },
    { id: 'sf-c7', f: 'Prazo da consolidação nacional das contas?', v: 'Até <b>30 de junho</b>' },
    { id: 'sf-c8', f: 'O que é o SIAFI?', v: 'Sistema que registra a execução <b>orçamentária, financeira e contábil</b> federal' },
    { id: 'sf-c9', f: 'O SIAFI tira poder do ordenador de despesa?', v: '<b>Não</b><br>Ele só padroniza as rotinas' },
    { id: 'sf-c10', f: 'Caixa unificado: a unidade perde seu limite?', v: '<b>Não</b><br>O limite continua por unidade' },
    { id: 'sf-c11', f: 'Uso total × parcial do SIAFI?', v: '• Total: <b>tudo</b> no sistema<br>• Parcial: envia <b>balancetes</b>' },
    { id: 'sf-c12', f: 'Acesso on-line × off-line?', v: '• On-line: a <b>própria</b> unidade digita<br>• Off-line: o <b>Polo</b> digita' },
    { id: 'sf-c13', f: 'O que é o SENHA?', v: 'Sistema que <b>controla o acesso</b> ao SIAFI' },
    { id: 'sf-c14', f: 'O que a conformidade de gestão confere?', v: 'Registro × <b>documento</b><br>Não analisa a legalidade' },
    { id: 'sf-c15', f: 'Registro sem documento que o comprove?', v: 'Conformidade <b>com restrição</b>' },
    { id: 'sf-c16', f: 'Quem registra a conformidade contábil?', v: '<b>Contador</b> com registro no CRC' },
    { id: 'sf-c17', f: 'Quem emite documento confere o registro?', v: 'Em regra, <b>não</b><br>Exceção: ordenador de despesa' },
    { id: 'sf-c18', f: 'Faltou a conformidade de operadores no mês?', v: 'Usuários da unidade <b>suspensos</b>' },
    { id: 'sf-c19', f: 'Prazo da conformidade de gestão?', v: 'Até <b>3 dias úteis</b>' },
    { id: 'sf-c20', f: 'O que o SIAFI quer da contabilidade?', v: 'Fonte <b>segura e tempestiva</b> de informações gerenciais' }
  ],
  questoes: [
    { id: 'sf-ce01', b: 'Cebraspe', tipo: 'CE', s: 'scf', d: 2, k: 'sf-c1', l: ['v17'], q: 'A Secretaria do Tesouro Nacional é o órgão central do Sistema de Contabilidade Federal.', gab: 'C', com: 'Os <b>setoriais</b> seguem a orientação técnica dela.' },
    { id: 'sf-ce02', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'sf-c5', l: ['v8'], pg: 'c', q: 'No Sistema de Contabilidade Federal, compete ao órgão central realizar a conformidade contábil dos atos praticados pelos ordenadores de despesa.', gab: 'E', x: ['ao órgão central', 'aos órgãos setoriais'], com: '<b>O correto seria:</b> a conformidade é tarefa de quem <b>acompanha de perto</b> as unidades gestoras.' },
    { id: 'sf-ce03', b: 'Cebraspe', tipo: 'CE', s: 'uso', d: 3, k: 'sf-c11', pg: 'i', q: 'Na modalidade de uso total, o SIAFI não substitui a contabilidade do órgão, que deve enviar balancetes para a integração dos saldos.', gab: 'E', x: ['total', 'parcial'], com: '<b>O correto seria:</b> na modalidade <b>total</b>, todos os atos e fatos já são processados no SIAFI.' },
    { id: 'sf-ce04', b: 'Cebraspe', tipo: 'CE', s: 'obj', d: 2, k: 'sf-c9', q: 'A padronização de rotinas promovida pelo SIAFI não retira do ordenador de despesa o controle da gestão dos recursos da sua unidade.', gab: 'C', com: 'O sistema padroniza o <b>registro</b>, mas a decisão continua com o ordenador.' },
    { id: 'sf-ce05', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 3, k: 'sf-c14', l: ['v8'], pg: 'x', q: 'A Conformidade dos Registros de Gestão abrange a análise da legalidade do ato praticado pelo ordenador de despesa.', gab: 'E', x: ['abrange', 'não abrange'], com: '<b>O correto seria:</b> ela compara o registro com o <b>documento</b>. Pela legalidade responde quem ordenou o ato.' },
    { id: 'sf-ce06', b: 'Cebraspe', tipo: 'CE', s: 'scf', d: 3, k: 'sf-c6', l: ['v17'], q: 'O órgão setorial de contabilidade de um Ministério segue a supervisão técnica do órgão central, mas continua subordinado ao próprio Ministério.', gab: 'C', com: 'São dois vínculos diferentes: o <b>técnico</b> e o <b>administrativo</b>.' },
    { id: 'sf-ce07', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 2, k: 'sf-c13', q: 'O SENHA é o sistema que controla o acesso e a navegação dos usuários no SIAFI.', gab: 'C', com: 'Cada usuário vê só o que seu <b>perfil</b> e seu <b>nível de acesso</b> permitem.' },
    { id: 'sf-ce08', b: 'Cebraspe', tipo: 'CE', s: 'seg', d: 3, k: 'sf-c17', pg: 'r', q: 'Em regra, o servidor que emite documentos no SIAFI pode registrar a Conformidade dos Registros de Gestão da mesma unidade.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> a <b>segregação de funções</b> separa quem emite de quem confere.' },
    { id: 'sf-ce09', b: 'Cebraspe', tipo: 'CE', s: 'scf', d: 2, k: 'sf-c3', l: ['v15'], q: 'Entre as informações que o Sistema de Contabilidade Federal deve evidenciar estão os custos dos programas e das unidades da Administração Pública Federal.', gab: 'C', com: 'A lei cita também a <b>renúncia de receitas</b> e a situação patrimonial.' },
    { id: 'sf-fgv01', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'sf-c4', l: ['v7'], pg: 'c-ccc', q: 'Um Ministério percebeu que falta, no Plano de Contas Aplicado ao Setor Público, uma conta para certo fato. A competência para manter e aprimorar esse plano é:',
      alt: ['do órgão setorial do próprio Ministério;', 'da Secretaria do Tesouro Nacional;', 'do ordenador de despesa;', 'da Secretaria de Orçamento Federal;', 'do Tribunal de Contas da União.'], gab: 1, com: 'O plano vale para <b>todos os entes</b>. Por isso, não fica a cargo de cada órgão.', ex: ['O setorial acompanha as unidades, mas não cria o plano.', '', 'Ele autoriza despesas.', 'Ela cuida da elaboração do orçamento.', 'Ele exerce o controle externo.'] },
    { id: 'sf-fgv02', b: 'FGV', tipo: 'ME', s: 'uso', d: 3, k: 'sf-c12', pg: 'cccc-', q: 'Uma unidade gestora não tem ligação direta com o SIAFI. Ela envia seus documentos a outra unidade, que faz os registros no sistema. A primeira unidade usa o acesso:',
      alt: ['on-line, na modalidade total;', 'on-line, por meio do Extrator de Dados;', 'por conformidade de operadores;', 'por perfil gerencial;', 'off-line.'], gab: 4, com: 'A unidade que digita é chamada de <b>Polo de Digitação</b>.', ex: ['No acesso on-line, a própria unidade registra.', 'O Extrator serve para retirar dados do sistema.', 'Ela confirma quem continua como usuário.', 'Perfil é o conjunto de transações liberadas ao usuário.', ''] },
    { id: 'sf-fgv03', b: 'FGV', tipo: 'ME', s: 'seg', d: 3, k: 'sf-c15', pg: 'xx-xx', q: 'Ao conferir os registros de uma unidade, o servidor responsável notou um pagamento no SIAFI sem nenhum documento que o comprovasse. Na Conformidade dos Registros de Gestão, ele deve registrar:',
      alt: ['conformidade sem restrição, pois o pagamento já foi feito;', 'conformidade sem restrição, com aviso verbal ao chefe;', 'conformidade com restrição;', 'o cancelamento do pagamento;', 'nada, até que o documento apareça.'], gab: 2, com: 'A falta de documento é uma das hipóteses de <b>restrição</b>.', ex: ['O pagamento não dispensa a comprovação.', 'O problema deve aparecer no registro.', '', 'A conformidade só certifica o que foi registrado.', 'A ausência de conformidade também gera restrição contábil.'] },
    { id: 'sf-fgv04', b: 'FGV', tipo: 'ME', s: 'seg', d: 3, k: 'sf-c17', pg: '-crrr', q: 'Uma pequena unidade gestora comprovou que não consegue designar servidores diferentes para emitir documentos e para registrar a Conformidade dos Registros de Gestão. Nesse caso excepcional, a conformidade será registrada:',
      alt: ['pelo próprio ordenador de despesa;', 'pelo contador que faz a conformidade contábil;', 'por qualquer servidor que emita documentos;', 'por empresa contratada;', 'por ninguém, pois a conformidade é dispensada.'], gab: 0, com: 'É a exceção à <b>segregação de funções</b>, e precisa de justificativa.', ex: ['', 'Ele não pode acumular funções que conflitam com a sua.', 'A exceção indica um responsável certo.', 'Não existe essa previsão.', 'A exceção muda o responsável, não a obrigação.'] },
    { id: 'sf-fgv05', b: 'FGV', tipo: 'ME', s: 'uso', d: 3, k: 'sf-c11', pg: 'xxx-x', q: 'Uma empresa pública federal tem sistema contábil próprio. Ela mantém dinheiro na Conta Única e envia balancetes para integrar seus saldos ao SIAFI. A modalidade de uso é:',
      alt: ['total, porque há dinheiro na Conta Única;', 'off-line, porque não digita no sistema;', 'total, porque os saldos são integrados;', 'parcial;', 'nenhuma, porque empresa pública não pode usar o SIAFI.'], gab: 3, com: 'O SIAFI <b>não substitui</b> a contabilidade da empresa.', ex: ['A Conta Única também é possível no uso parcial.', 'Off-line é forma de acesso, não modalidade de uso.', 'No uso total, tudo já é registrado no sistema.', '', 'Empresa pública federal pode usar.'] },
    { id: 'sf-fgv06', b: 'FGV', tipo: 'ME', s: 'obj', d: 3, k: 'sf-c10', pg: 'x-xxx', q: 'O SIAFI ajuda a unificar os recursos de caixa do Tesouro Nacional. Para cada unidade gestora, essa unificação significa que:',
      alt: ['ela perde o controle de seus recursos;', 'seus limites financeiros continuam individualizados;', 'ela pode gastar qualquer valor da Conta Única;', 'outra unidade pode usar o limite dela sem autorização;', 'ela fica dispensada de registrar os pagamentos.'], gab: 1, com: 'O dinheiro fica junto, mas o <b>limite</b> é separado.', ex: ['O controle continua com o seu ordenador de despesa.', '', 'Cada unidade tem um limite definido.', 'Só o próprio ordenador movimenta o limite.', 'Todos os atos continuam registrados.'] },
    { id: 'sf-fgv07', b: 'FGV', tipo: 'ME', s: 'seg', d: 2, k: 'sf-c18', pg: 'xxxx-', q: 'Em certo mês, uma unidade gestora não fez a Conformidade de Operadores. A consequência é:',
      alt: ['a perda do orçamento da unidade;', 'a troca do ordenador de despesa;', 'a exclusão definitiva da unidade do sistema;', 'a anulação dos pagamentos do mês;', 'a suspensão temporária dos usuários da unidade.'], gab: 4, com: 'Essa conformidade é <b>mensal e obrigatória</b>.', ex: ['A medida atinge o acesso, não o orçamento.', 'Não existe essa consequência.', 'A suspensão é temporária.', 'Os pagamentos não são anulados.', ''] },
    { id: 'sf-fcc01', b: 'FCC', tipo: 'ME', s: 'scf', d: 1, k: 'sf-c2', l: ['v17'], pg: 'mm-mm', q: 'Segundo a Lei nº 10.180/2001, os órgãos setoriais do Sistema de Contabilidade Federal são as unidades de gestão interna',
      alt: ['dos Estados e do Distrito Federal.', 'do Banco Central e da Receita Federal.', 'dos Ministérios e da Advocacia-Geral da União.', 'das empresas estatais.', 'do Tribunal de Contas da União e da Câmara.'], gab: 2, com: 'O órgão central é a <b>STN</b>.', ex: ['O sistema é federal.', 'A lei não os cita como setoriais.', '', 'A lei não as cita como setoriais.', 'A lei não os cita como setoriais.'] },
    { id: 'sf-fcc02', b: 'FCC', tipo: 'ME', s: 'com', d: 3, k: 'sf-c7', l: ['v7'], pg: 'tt-tt', q: 'O órgão central do Sistema de Contabilidade Federal deve promover a consolidação nacional das contas dos entes, relativas ao exercício anterior, até',
      alt: ['30 de março.', '30 de abril.', '30 de junho.', '30 de setembro.', '30 de novembro.'], gab: 2, com: 'O prazo é o mesmo da <b>Lei de Responsabilidade Fiscal</b>.', ex: ['Não é o prazo previsto.', 'É o prazo para Estados e Municípios enviarem suas contas.', '', 'Não é o prazo previsto.', 'Não é o prazo previsto.'] },
    { id: 'sf-fcc03', b: 'FCC', tipo: 'ME', s: 'obj', d: 2, k: 'sf-c8', pg: '-cccc', q: 'O SIAFI é o sistema informatizado que, no governo federal, registra e controla a execução',
      alt: ['orçamentária, financeira e contábil.', 'das políticas de pessoal, como férias e licenças.', 'das licitações, da publicação do edital à habilitação.', 'dos processos judiciais contra a União.', 'da arrecadação de impostos estaduais.'], gab: 0, com: 'Por isso, dele também saem as <b>demonstrações contábeis</b>.', ex: ['', 'O SIAFI não é um sistema de pessoal.', 'O SIAFI não conduz licitações.', 'O SIAFI não controla processos judiciais.', 'O sistema é federal.'] },
    { id: 'sf-fcc04', b: 'FCC', tipo: 'ME', s: 'com', d: 3, k: 'sf-c5', l: ['v8'], pg: 'ccc-c', q: 'É competência dos órgãos setoriais do Sistema de Contabilidade Federal',
      alt: ['manter o Plano de Contas Aplicado ao Setor Público.', 'editar normas gerais para consolidação das contas públicas.', 'elaborar as demonstrações consolidadas da União.', 'analisar os balancetes das unidades gestoras jurisdicionadas.', 'promover a consolidação nacional das contas dos entes.'], gab: 3, com: 'As demais alternativas trazem tarefas do <b>órgão central</b>.', ex: ['É competência do órgão central.', 'É competência do órgão central.', 'É competência do órgão central.', '', 'É competência do órgão central.'] },
    { id: 'sf-fcc05', b: 'FCC', tipo: 'ME', s: 'seg', d: 2, k: 'sf-c19', pg: 'tt-tt', q: 'A Conformidade dos Registros de Gestão deve ser registrada, a contar do registro da operação no SIAFI, em até',
      alt: ['1 dia útil.', '3 dias corridos.', '3 dias úteis.', '10 dias úteis.', '24 horas.'], gab: 2, com: 'Ela ainda pode ser <b>atualizada</b> até o fechamento do mês.', ex: ['O prazo é maior.', 'A contagem é em dias úteis.', '', 'O prazo é menor.', 'O prazo é contado em dias úteis.'] },
    { id: 'sf-fcc06', b: 'FCC', tipo: 'ME', s: 'seg', d: 2, k: 'sf-c16', pg: 'c-xcc', q: 'O registro da Conformidade Contábil no SIAFI compete ao',
      alt: ['ordenador de despesa, sempre.', 'profissional de contabilidade com registro no conselho e credenciado.', 'servidor que emite as ordens bancárias.', 'chefe do setor de compras.', 'auditor do controle externo.'], gab: 1, com: 'Ela avalia se as <b>demonstrações</b> seguem as normas contábeis.', ex: ['Ele responde pela veracidade das informações, mas não faz esse registro.', '', 'A segregação de funções impede.', 'A tarefa exige contador.', 'É tarefa interna da contabilidade.'] },
    { id: 'sf-fcc07', b: 'FCC', tipo: 'ME', s: 'obj', d: 3, k: 'sf-c20', pg: 'xxxx-', q: 'É objetivo do SIAFI',
      alt: ['substituir o ordenador nas decisões de gasto.', 'acabar com os limites financeiros das unidades.', 'restringir ao Tesouro o acesso aos dados de gastos.', 'elaborar e votar a lei orçamentária.', 'permitir que a contabilidade seja fonte segura e tempestiva de informações gerenciais.'], gab: 4, com: 'A informação precisa chegar <b>certa e a tempo</b> ao gestor.', ex: ['O ordenador mantém o controle da unidade.', 'Os limites continuam por unidade.', 'Um dos objetivos é a transparência.', 'A votação cabe ao Legislativo.', ''] },
    { id: 'sf-fcc08', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'sf-c4', l: ['v7'], pg: 'cc-cc', q: 'É competência do órgão central do Sistema de Contabilidade Federal',
      alt: ['fazer a conformidade contábil de cada Ministério.', 'ordenar as despesas dos Ministérios.', 'estabelecer normas e procedimentos contábeis.', 'julgar as contas do Presidente da República.', 'aprovar a lei orçamentária anual.'], gab: 2, com: 'A regra precisa ser <b>uma só</b> para todos.', ex: ['É tarefa dos setoriais.', 'É tarefa dos ordenadores de despesa.', '', 'O julgamento cabe ao Congresso Nacional.', 'A aprovação cabe ao Congresso Nacional.'] }
  ]
});
})();
