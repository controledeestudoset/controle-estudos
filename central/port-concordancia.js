/* Central de Estudos — Língua Portuguesa › Concordância. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'port-concordancia', revisado: '2026-12-26',
  fontes: 'Regras da gramática normativa cobradas em concursos; frases e exemplos próprios',
  resumo: [
    { t: '🎯 Sujeito e verbo', ini: 'o verbo combina com quem pratica ou sofre a ação. Ache o verbo, pergunte “quem?” ou “o quê?” e combine com a palavra principal da resposta.', h: `
      <p>O verbo concorda com o <b>núcleo do sujeito</b>, não com a palavra mais próxima.</p>
      <p><b>Exemplo:</b> “A <b>lista</b> dos aprovados <b>foi</b> publicada.” Quem foi publicada? A lista.</p>
      <ul><li><b>Sujeito depois do verbo:</b> a regra é a mesma. “<b>Faltam</b> dois <b>documentos</b>.”</li>
      <li><b>Sujeito que é uma oração:</b> verbo no <b>singular</b>. “<b>Cabe</b> aos fiscais <b>conferir</b> as notas.”</li></ul>` },
    { t: '👥 Sujeito composto', ini: 'quando duas pessoas fazem a ação, o verbo vai para o plural. Se elas aparecem depois do verbo, também dá para combinar só com a primeira.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Caso</th><th>Verbo</th></tr></thead><tbody>
      <tr><td><b>Antes</b> do verbo</td><td><b>Plural</b>, em regra</td></tr>
      <tr><td><b>Depois</b> do verbo</td><td><b>Plural</b> ou com o <b>mais próximo</b></td></tr>
      <tr><td>Com <b>“eu”</b></td><td>Forma de <b>nós</b></td></tr>
      <tr><td><b>“Ou”</b> de exclusão</td><td><b>Singular</b></td></tr></tbody></table></div>
      <p><b>Exemplos:</b> “<b>Chegou</b> (ou <b>chegaram</b>) o diretor e a secretária.” “O chefe e eu <b>assinamos</b>.” “Ana ou Bia <b>será</b> a presidente.”</p>` },
    { t: '🧩 Partes, porcentagens, “que” e “quem”', ini: 'em “a maioria dos alunos”, há duas palavras para combinar: “maioria” e “alunos”. Por isso a gramática aceita as duas formas.', h: `
      <ul><li><b>A maioria de, grande parte de</b> + plural: singular <b>ou</b> plural. “A maioria dos alunos <b>passou</b>/<b>passaram</b>.”</li>
      <li><b>Porcentagem:</b> com o número <b>ou</b> com o termo seguinte. “1% dos eleitores <b>votou</b>/<b>votaram</b>.” Com artigo antes, vale o número: “<b>Os</b> 20% da verba <b>foram</b> devolvidos.”</li>
      <li><b>Mais de um:</b> singular. “Mais de <b>um</b> candidato <b>faltou</b>.”</li>
      <li><b>Que:</b> concorda com o termo anterior. “Fui <b>eu que fiz</b>.”</li>
      <li><b>Quem:</b> de preferência, 3ª pessoa do singular. “Fui eu <b>quem fez</b>.” Também se aceita “quem fiz”.</li></ul>` },
    { t: '🚫 Haver, fazer e verbos com “se”', ini: 'alguns verbos não têm ninguém fazendo a ação. Sem sujeito, eles não têm com quem combinar e ficam no singular.', h: `
      <ul><li><b>Haver = existir:</b> sempre singular. “<b>Há</b> erros.” O auxiliar acompanha: “<b>Pode haver</b> erros.”</li>
      <li><b>Existir, ocorrer, faltar</b> têm sujeito e variam. “<b>Existem</b> erros.” “<b>Podem existir</b> erros.”</li>
      <li><b>Fazer = tempo:</b> singular. “<b>Faz</b> dois anos.”</li></ul>
      <p><b>Verbo + “se”:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Depois do verbo</th><th>Concordância</th></tr></thead><tbody>
      <tr><td><b>Sem</b> preposição</td><td>Varia: “<b>Vendem-se</b> casas.”</td></tr>
      <tr><td><b>Com</b> preposição</td><td>Singular: “<b>Precisa-se de</b> auditores.”</td></tr></tbody></table></div>` },
    { t: '🏷️ Concordância nominal', ini: 'adjetivo e artigo copiam o gênero e o número do nome que acompanham. Já o advérbio nunca muda.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Palavra</th><th>Varia?</th></tr></thead><tbody>
      <tr><td><b>Anexo, incluso, quite, mesmo</b></td><td>Sim: “seguem <b>anexas</b> as notas”</td></tr>
      <tr><td><b>Em anexo, menos, alerta</b></td><td>Não</td></tr>
      <tr><td><b>Bastante</b> = muitos</td><td>Sim: “<b>bastantes</b> motivos”</td></tr>
      <tr><td><b>Bastante</b> = muito</td><td>Não: “<b>bastante</b> cansados”</td></tr>
      <tr><td><b>Meio</b> = um pouco</td><td>Não: “<b>meio</b> cansada”</td></tr>
      <tr><td><b>Meio</b> = metade</td><td>Sim: “meio-dia e <b>meia</b>”</td></tr></tbody></table></div>
      <p><b>É proibido, é necessário:</b> só variam se o nome vier com artigo. “É <b>proibido</b> entrada.” “É <b>proibida a</b> entrada.”</p>
      <p><b>Adjetivo depois de dois nomes:</b> plural ou com o mais próximo. “Contrato e nota <b>antigos</b>/<b>antiga</b>.”</p>` }
  ],
  bizus: ['Pergunte ao verbo: quem? A palavra principal da resposta manda.', 'Sujeito depois do verbo: dois jeitos certos.', 'QUE olha para trás; QUEM prefere o singular.', 'HAVER de existir não vai ao plural, nem leva o auxiliar.', 'Troque BASTANTE por MUITO: se virar “muitos”, vira “bastantes”.'],
  jogos: [
    { id: 'cn-j1', tipo: 'separa', t: 'A concordância está certa?', op: ['Certa', 'Errada'], itens: [
      { q: 'A lista dos aprovados foi publicada.', r: 0, e: 'O núcleo é “lista”.' }, { q: 'O preço dos produtos subiram.', r: 1, e: 'O núcleo é “preço”: subiu.' }, { q: 'Faltam dois documentos.', r: 0, e: 'O sujeito é “dois documentos”.' }, { q: 'Cabem aos fiscais conferir as notas.', r: 1, e: 'O sujeito é a oração “conferir as notas”: cabe.' }] },
    { id: 'cn-j2', tipo: 'liga', t: 'Como fica o verbo?', op: ['Só plural', 'Plural ou singular', 'Só singular'], itens: [
      { q: 'O diretor e a secretária (chegar)', r: 0, e: 'Sujeito composto antes do verbo.' }, { q: '(Chegar) o diretor e a secretária', r: 1, e: 'Depois do verbo, os dois jeitos valem.' }, { q: 'Ana ou Bia (ser) a presidente', r: 2, e: 'Só uma será.' }] },
    { id: 'cn-j3', tipo: 'liga', t: 'O verbo pode ir para o plural?', op: ['Pode', 'Não pode'], itens: [
      { q: 'A maioria dos alunos passou', r: 0, e: 'Aceita “passaram”.' }, { q: 'Mais de um aluno passou', r: 1, e: 'Concorda com “um”.' }, { q: 'Grande parte dos fiscais viajou', r: 0, e: 'Aceita “viajaram”.' }] },
    { id: 'cn-j4', tipo: 'caca', t: 'Ache a palavra que a banca trocou', itens: [
      { q: '[Haviam] muitas pessoas na fila.', c: 'Havia', e: '“Haver” com sentido de existir fica no singular.' }, { q: '[Fazem] três meses que ele saiu.', c: 'Faz', e: '“Fazer” de tempo fica no singular.' }, { q: '[Tratam-se] de casos antigos.', c: 'Trata-se', e: 'Com preposição depois do “se”, fica no singular.' }] },
    { id: 'cn-j5', tipo: 'separa', t: 'A concordância está certa?', op: ['Certa', 'Errada'], itens: [
      { q: 'Ela está meio cansada.', r: 0, e: '“Meio” é advérbio: não varia.' }, { q: 'Seguem anexo as notas.', r: 1, e: 'O certo é “anexas”.' }, { q: 'Havia bastantes erros.', r: 0, e: 'Equivale a “muitos”.' }, { q: 'É proibido a entrada.', r: 1, e: 'Com artigo, varia: proibida.' }] }
  ],
  lei: [],
  subs: [['suj', 'Sujeito e verbo'], ['esp', 'Partes, porcentagens, “que” e “quem”'], ['imp', 'Haver, fazer e verbos com “se”'], ['nom', 'Concordância nominal']],
  tec: [],
  cards: [
    { id: 'cn-c1', f: 'O verbo concorda com o quê?', v: 'Com o <b>núcleo do sujeito</b>.' },
    { id: 'cn-c2', f: 'Sujeito que é uma oração: verbo no…', v: '<b>Singular</b>.<br>“<b>Cabe</b> aos fiscais conferir.”' },
    { id: 'cn-c3', f: 'Sujeito composto <b>depois</b> do verbo?', v: '<b>Plural</b> ou com o <b>mais próximo</b>.' },
    { id: 'cn-c4', f: '“A maioria dos alunos…”: singular ou plural?', v: '<b>Os dois</b>.' },
    { id: 'cn-c5', f: '“Haver” com sentido de existir?', v: 'Sempre <b>singular</b>.<br>“<b>Pode haver</b> erros.”' },
    { id: 'cn-c6', f: 'Verbo + “se” + <b>preposição</b>?', v: '<b>Singular</b>.<br>“Precisa-se <b>de</b> auditores.”' },
    { id: 'cn-c7', f: '“Fui eu <b>que</b>…” e “Fui eu <b>quem</b>…”?', v: '• que <b>fiz</b><br>• quem <b>fez</b> (ou fiz)' },
    { id: 'cn-c8', f: '“Bastante” vai para o plural quando?', v: 'Quando equivale a <b>muitos</b>.<br>“<b>Bastantes</b> motivos.”' },
    { id: 'cn-c9', f: '“Anexo” e “em anexo”?', v: '• Anexo: <b>varia</b><br>• Em anexo: <b>não varia</b>' },
    { id: 'cn-c10', f: '“É proibido” varia quando?', v: 'Quando o nome tem <b>artigo</b>.<br>“É proibid<b>a a</b> entrada.”' },
    { id: 'cn-c11', f: 'Adjetivo depois de dois nomes?', v: '<b>Plural</b> ou com o <b>mais próximo</b>.' },
    { id: 'cn-c12', f: 'Sujeito com “eu” + outra pessoa?', v: 'Verbo na forma de <b>nós</b>.' }
  ],
  questoes: [
    { id: 'cn-ce01', b: 'Cebraspe', tipo: 'CE', s: 'suj', d: 1, k: 'cn-c1', pg: 'x', q: 'Está correta a concordância verbal em “A divulgação dos resultados das auditorias foram adiadas”.', gab: 'E', x: ['foram adiadas', 'foi adiada'], com: '<b>O correto seria:</b> <b>foi adiada</b>. O núcleo do sujeito é “divulgação”, e não “resultados” nem “auditorias”.' },
    { id: 'cn-ce02', b: 'Cebraspe', tipo: 'CE', s: 'imp', d: 2, k: 'cn-c5', q: 'Em “Pode haver divergências entre os relatórios”, a flexão da forma verbal “Pode” no plural prejudicaria a correção gramatical da frase.', gab: 'C', com: '“Haver” com sentido de existir é impessoal, e o <b>auxiliar</b> também fica no <b>singular</b>.' },
    { id: 'cn-ce03', b: 'Cebraspe', tipo: 'CE', s: 'imp', d: 2, k: 'cn-c6', pg: 'c', q: 'Em “Precisa-se de novos auditores”, a forma verbal deveria estar no plural, para concordar com “auditores”.', gab: 'E', x: ['deveria estar no plural, para concordar com “auditores”', 'está correta no singular, pois o sujeito é indeterminado'], com: '<b>O correto seria:</b> o verbo fica no <b>singular</b>. A preposição “de” mostra que “novos auditores” é complemento, e não sujeito.' },
    { id: 'cn-ce04', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 2, k: 'cn-c4', q: 'Em “A maioria dos contribuintes entregou a declaração no prazo”, a substituição de “entregou” por “entregaram” manteria a correção gramatical da frase.', gab: 'C', com: 'Com “a maioria de” + plural, o verbo concorda com <b>“maioria”</b> ou com <b>“contribuintes”</b>.' },
    { id: 'cn-ce05', b: 'Cebraspe', tipo: 'CE', s: 'suj', d: 3, k: 'cn-c3', q: 'Em “Faltaram ao processo o laudo e a assinatura do perito”, a forma verbal poderia ser flexionada no singular sem prejuízo da correção gramatical.', gab: 'C', com: 'O sujeito composto está <b>depois</b> do verbo. Por isso, o verbo pode concordar só com o núcleo mais próximo: “<b>Faltou</b> ao processo o laudo e…”.' },
    { id: 'cn-ce06', b: 'Cebraspe', tipo: 'CE', s: 'imp', d: 3, k: 'cn-c5', pg: 'c', q: 'Na frase “Havia indícios de fraude no contrato”, a substituição de “Havia” por “Existia” manteria a correção gramatical.', gab: 'E', x: ['“Existia”', '“Existiam”'], com: '<b>O correto seria:</b> <b>“Existiam”</b>. “Haver” é impessoal, mas “existir” tem sujeito: “indícios”.' },
    { id: 'cn-ce07', b: 'Cebraspe', tipo: 'CE', s: 'nom', d: 2, k: 'cn-c9', pg: 'r', q: 'Está correta a concordância nominal em “Seguem anexo as planilhas solicitadas pelo fiscal”.', gab: 'E', x: ['anexo', 'anexas'], com: '<b>O correto seria:</b> <b>anexas</b>. “Anexo” é adjetivo e concorda com “planilhas”. Só “em anexo” não varia.' },
    { id: 'cn-ce08', b: 'Cebraspe', tipo: 'CE', s: 'esp', d: 2, k: 'cn-c7', q: 'Em “Fomos nós quem redigiu o parecer”, a forma verbal “redigiu” está correta, pois concorda com o pronome “quem”.', gab: 'C', com: 'Com “quem”, a concordância preferida é na <b>3ª pessoa do singular</b>. Também se aceita “quem redigimos”.' },
    { id: 'cn-ce09', b: 'Cebraspe', tipo: 'CE', s: 'suj', d: 3, k: 'cn-c2', pg: 'c', q: 'Em “Cabe aos gestores corrigir as falhas apontadas”, a forma verbal “Cabe” deveria estar no plural, para concordar com “gestores”.', gab: 'E', x: ['deveria estar no plural, para concordar com “gestores”', 'está correta no singular, pois concorda com um sujeito oracional'], com: '<b>O correto seria:</b> o verbo fica no <b>singular</b>. O que cabe? “Corrigir as falhas”: o sujeito é uma <b>oração</b>, e “aos gestores” é objeto indireto.' },
    { id: 'cn-fgv01', b: 'FGV', tipo: 'ME', s: 'imp', d: 2, k: 'cn-c5', pg: '-rrrc', q: 'Assinale a frase em que a concordância verbal está correta:',
      alt: ['Devem existir outras provas nos autos;', 'Houveram muitas reclamações no setor;', 'Devem haver outras provas nos autos;', 'Fazem dois anos que o edital foi publicado;', 'Existe várias falhas no sistema.'], gab: 0, com: '“Existir” tem sujeito, “outras provas”, e por isso o auxiliar vai para o plural: <b>devem existir</b>.', ex: ['', '“Haver” com sentido de existir fica no singular: houve.', 'O auxiliar de “haver” impessoal fica no singular: deve haver.', '“Fazer” de tempo decorrido fica no singular: faz.', '“Existir” concorda com “falhas”: existem.'] },
    { id: 'cn-fgv02', b: 'FGV', tipo: 'ME', s: 'esp', d: 2, k: 'cn-c4', pg: 'xxx-x', q: 'Assinale a frase em que o verbo também poderia estar no plural, sem erro de concordância:',
      alt: ['Mais de um candidato faltou à prova;', 'Cada um dos candidatos faltou à prova;', 'Nenhum dos candidatos faltou à prova;', 'Grande parte dos candidatos faltou à prova;', 'O grupo faltou à prova.'], gab: 3, com: 'Com <b>“grande parte de”</b> + plural, valem “faltou” e “faltaram”.', ex: ['“Mais de um” concorda com “um”: singular.', '“Cada um” exige o singular.', '“Nenhum” exige o singular.', '', 'Coletivo sozinho, ao lado do verbo, leva ao singular.'] },
    { id: 'cn-fgv03', b: 'FGV', tipo: 'ME', s: 'nom', d: 2, k: 'cn-c10', pg: 'r-ccc', q: 'Assinale a frase que apresenta erro de concordância nominal:',
      alt: ['É proibido entrada de estranhos;', 'É proibido a entrada de estranhos;', 'A servidora estava meio cansada;', 'Havia bastantes motivos para o recurso;', 'Os documentos seguem em anexo.'], gab: 1, com: 'Com o artigo “a”, a expressão varia: “É <b>proibida a</b> entrada de estranhos”.', ex: ['Está correta: sem artigo, a expressão não varia.', '', 'Está correta: “meio”, com sentido de “um pouco”, não varia.', 'Está correta: “bastantes” equivale a “muitos”.', 'Está correta: “em anexo” não varia.'] },
    { id: 'cn-fgv04', b: 'FGV', tipo: 'ME', s: 'imp', d: 3, k: 'cn-c6', pg: 'cccc-', q: 'Todas as frases abaixo têm o verbo no singular. A única em que ele continuaria no singular se o termo depois do verbo passasse para o plural é:',
      alt: ['Corrigiu-se o erro antigo;', 'Publicou-se a nova norma;', 'Existe um erro antigo;', 'Enviou-se o ofício ao setor;', 'Trata-se de um erro antigo.'], gab: 4, com: 'Há preposição depois do “se”. O sujeito é indeterminado, e o verbo não varia: “<b>Trata-se de erros antigos</b>”.', ex: ['“O erro” é sujeito: corrigiram-se os erros.', '“A norma” é sujeito: publicaram-se as normas.', '“Um erro” é sujeito: existem erros.', '“O ofício” é sujeito: enviaram-se os ofícios.', ''] },
    { id: 'cn-fgv05', b: 'FGV', tipo: 'ME', s: 'suj', d: 2, k: 'cn-c1', pg: 'xr-mr', q: '“____ dois meses que a lista dos aprovados ____ publicada.” As lacunas são preenchidas corretamente por:',
      alt: ['Faz – foram;', 'Fazem – foi;', 'Faz – foi;', 'Fazem – foram;', 'Fizeram – foi.'], gab: 2, com: '“Fazer” de tempo fica no <b>singular</b>, e o segundo verbo concorda com o núcleo <b>“lista”</b>.', ex: ['O núcleo do sujeito é “lista”, e não “aprovados”.', '“Fazer” de tempo decorrido não vai para o plural.', '', 'Os dois verbos estão errados.', '“Fazer” de tempo decorrido não vai para o plural em nenhum tempo.'] },
    { id: 'cn-fgv06', b: 'FGV', tipo: 'ME', s: 'nom', d: 3, k: 'cn-c8', pg: '-cccc', q: 'Assinale a frase em que a palavra “bastante” deveria estar no plural:',
      alt: ['Havia bastante dúvidas sobre o edital;', 'As provas foram bastante difíceis;', 'Os alunos estudaram bastante;', 'As equipes trabalharam bastante rápido;', 'Os fiscais estavam bastante cansados.'], gab: 0, com: 'Nessa frase, “bastante” acompanha um substantivo e equivale a “muitas”: <b>bastantes dúvidas</b>.', ex: ['', 'Equivale a “muito difíceis”: advérbio, não varia.', 'Modifica o verbo “estudaram”: advérbio, não varia.', 'Modifica “rápido”: advérbio, não varia.', 'Equivale a “muito cansados”: advérbio, não varia.'] },
    { id: 'cn-fgv07', b: 'FGV', tipo: 'ME', s: 'suj', d: 3, k: 'cn-c12', pg: 'xxx-x', q: 'Assinale a frase em que a concordância com o sujeito composto está INCORRETA:',
      alt: ['Chegaram o diretor e a secretária;', 'Chegou o diretor e a secretária;', 'O diretor ou o vice presidirá a sessão de hoje;', 'O chefe e eu assinaram o parecer;', 'O fiscal e o auditor conferiram as notas.'], gab: 3, com: 'Quando há “eu” no sujeito, o verbo vai para a forma de “nós”: “O chefe e eu <b>assinamos</b>”.', ex: ['Está correta: concorda com os dois núcleos.', 'Está correta: com o sujeito depois do verbo, vale o núcleo mais próximo.', 'Está correta: só um dos dois vai presidir.', '', 'Está correta: sujeito composto antes do verbo leva ao plural.'] },
    { id: 'cn-fcc01', b: 'FCC', tipo: 'ME', s: 'suj', d: 1, k: 'cn-c1', pg: 'x-xxx', q: 'A concordância verbal está correta em',
      alt: ['Os custos da obra superou o previsto.', 'O aumento das despesas preocupa os gestores.', 'Chegou ao setor novos pedidos de revisão.', 'A análise dos contratos revelaram falhas.', 'Falta ao relatório os dados de março.'], gab: 1, com: 'O núcleo do sujeito é <b>“aumento”</b>, no singular: “preocupa”.', ex: ['O núcleo é “custos”: superaram.', '', 'O sujeito é “novos pedidos”: chegaram.', 'O núcleo é “análise”: revelou.', 'O sujeito é “os dados”: faltam.'] },
    { id: 'cn-fcc02', b: 'FCC', tipo: 'ME', s: 'imp', d: 2, k: 'cn-c5', pg: 'rcrc-', q: 'O verbo entre parênteses deverá ser flexionado no plural para preencher corretamente a lacuna da frase:',
      alt: ['____ razões para o adiamento. (haver)', '____ de questões antigas. (tratar-se)', '____ cinco anos que a norma entrou em vigor. (fazer)', '____ aos fiscais conferir as notas. (bastar)', '____ ao processo duas certidões. (faltar)'], gab: 4, com: 'O sujeito de “faltar” é “duas certidões”: “<b>Faltam</b> ao processo duas certidões”.', ex: ['“Haver” com sentido de existir: há.', 'Com preposição depois do “se”: trata-se.', '“Fazer” de tempo: faz.', 'O sujeito é a oração “conferir as notas”: basta.', ''] },
    { id: 'cn-fcc03', b: 'FCC', tipo: 'ME', s: 'imp', d: 3, k: 'cn-c5', pg: 'cc-rx', q: 'Na frase “Haverá mudanças na carreira”, a troca do verbo “haver” por um sinônimo mantém o tempo verbal e a correção gramatical em',
      alt: ['Ocorrerá mudanças na carreira.', 'Existirá mudanças na carreira.', 'Ocorrerão mudanças na carreira.', 'Acontecerá mudanças na carreira.', 'Existiriam mudanças na carreira.'], gab: 2, com: '“Ocorrer” tem sujeito, “mudanças”, e vai para o plural. O futuro do presente é mantido: <b>ocorrerão</b>.', ex: ['“Ocorrer” concorda com “mudanças”.', '“Existir” concorda com “mudanças”.', '', '“Acontecer” concorda com “mudanças”.', 'A concordância está certa, mas o tempo mudou para o futuro do pretérito.'] },
    { id: 'cn-fcc04', b: 'FCC', tipo: 'ME', s: 'esp', d: 2, k: 'cn-c7', pg: '-rrxx', q: 'A concordância verbal está de acordo com a norma-padrão em',
      alt: ['Fui eu que elaborei o parecer.', 'Fui eu que elaborou o parecer.', 'Foi eu que elaborei o parecer.', 'Fomos nós que elaborou o parecer.', 'Foram eles que elaborou o parecer.'], gab: 0, com: 'Com <b>“que”</b>, o verbo concorda com o termo anterior: “eu que <b>elaborei</b>”.', ex: ['', 'Com “que”, vale o termo anterior: eu que elaborei.', 'O verbo “ser” concorda com “eu”: fui eu.', 'Com “que”, vale o termo anterior: nós que elaboramos.', 'Com “que”, vale o termo anterior: eles que elaboraram.'] },
    { id: 'cn-fcc05', b: 'FCC', tipo: 'ME', s: 'esp', d: 3, k: 'cn-c4', pg: 'xxx-x', q: 'Quanto à concordância com porcentagens, está INCORRETA a frase:',
      alt: ['Trinta por cento da população votou.', 'Trinta por cento dos eleitores votaram.', 'Um por cento dos eleitores votou.', 'Os 20% da verba foi devolvida.', 'Um por cento dos eleitores votaram.'], gab: 3, com: 'Com artigo antes do número, vale a porcentagem: “<b>Os</b> 20% da verba <b>foram devolvidos</b>”.', ex: ['Está correta: concorda com “população”.', 'Está correta: concorda com “trinta” e com “eleitores”.', 'Está correta: concorda com “um”.', '', 'Está correta: concorda com “eleitores”.'] },
    { id: 'cn-fcc06', b: 'FCC', tipo: 'ME', s: 'nom', d: 2, k: 'cn-c9', pg: 'r-rrr', q: 'A concordância nominal está correta em',
      alt: ['As certidões seguem anexo ao pedido.', 'As certidões seguem anexas ao pedido.', 'Ela mesmo assinou o termo.', 'Os servidores estão quite com o Fisco.', 'Havia menas pessoas na fila.'], gab: 1, com: '“Anexo” é adjetivo e concorda com “certidões”: <b>anexas</b>.', ex: ['“Anexo” deve variar: anexas.', '', '“Mesmo” concorda com “ela”: mesma.', '“Quite” varia em número: quites.', '“Menos” nunca varia.'] },
    { id: 'cn-fcc07', b: 'FCC', tipo: 'ME', s: 'nom', d: 3, k: 'cn-c11', pg: 'xxxx-', q: 'Na frase “O fiscal guardou contrato e nota ____”, o adjetivo “antigo” refere-se aos dois substantivos. De acordo com a norma-padrão, a lacuna pode ser preenchida por',
      alt: ['antigas ou antigo.', 'antigas ou antiga.', 'apenas antigos.', 'apenas antiga.', 'antigos ou antiga.'], gab: 4, com: 'Adjetivo depois de dois nomes: <b>plural</b> (masculino, porque os gêneros são diferentes) ou concordância com o <b>mais próximo</b>, “nota”.', ex: ['O plural é masculino, e o nome mais próximo é feminino.', 'Com gêneros diferentes, o plural é masculino.', 'Também vale concordar com o mais próximo.', 'Também vale o plural.', ''] },
    { id: 'cn-fcc08', b: 'FCC', tipo: 'ME', s: 'suj', d: 2, k: 'cn-c1', pg: 'ii-ix', q: '“No setor, ____ opiniões que ____ da chefia.” Com os verbos “existir” e “divergir” no presente do indicativo, as lacunas são preenchidas, na ordem, por',
      alt: ['existe – divergem.', 'existem – diverge.', 'existem – divergem.', 'existe – diverge.', 'existem – divirjam.'], gab: 2, com: 'O sujeito de “existir” é <b>“opiniões”</b>, e o pronome “que” retoma o mesmo termo: os dois verbos vão para o plural.', ex: ['“Existir” concorda com “opiniões”: existem.', 'O “que” retoma “opiniões”: divergem.', '', 'Os dois verbos concordam com “opiniões”.', '“Divirjam” é presente do subjuntivo.'] }
  ]
});
