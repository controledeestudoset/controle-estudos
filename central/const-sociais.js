/* Central de Estudos — Direito Constitucional › Direitos sociais. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', E = 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm';
centralAdd({
  id: 'const-sociais', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 6º a 11, e Emenda Constitucional 141/2026 (nova jornada), conferidas no Planalto; reserva do possível e decisões do STF em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🏥 Quais são os direitos sociais', ini: 'são os direitos que melhoram a vida das pessoas: escola, saúde, casa, trabalho.', h: `
      <p><b>São doze no art. 6º:</b> educação, saúde, <b>alimentação</b>, trabalho, <b>moradia</b>, <b>transporte</b>, lazer, segurança, previdência social, proteção à maternidade, proteção à infância e assistência aos desamparados.</p>
      <p><b>Incluídos depois de 1988:</b> moradia, alimentação e transporte.</p>
      <p><b>Renda básica familiar:</b> é direito do brasileiro em <b>vulnerabilidade social</b>, na forma da lei.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ideia</th><th>O que diz</th></tr></thead><tbody>
      <tr><td><b>Reserva do possível</b></td><td>O Estado faz o que o <b>dinheiro</b> permite</td></tr>
      <tr><td><b>Mínimo existencial</b></td><td>O <b>básico</b> para viver não pode faltar</td></tr>
      <tr><td><b>Vedação ao retrocesso</b></td><td>Não se pode <b>acabar</b> com o que já foi conquistado</td></tr></tbody></table></div>
      <p><b>Limite:</b> a falta de dinheiro <b>não</b> serve de desculpa para negar o <b>mínimo existencial</b>.</p>` },
    { t: '⏰ Jornada e descanso (regra nova)', ini: 'a Constituição mudou em outubro de 2026. O trabalhador passa a trabalhar menos horas por semana.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Antes</th><th>Depois da EC 141/2026</th></tr></thead><tbody>
      <tr><td><b>Por dia</b></td><td>8 horas</td><td><b>8 horas</b></td></tr>
      <tr><td><b>Por semana</b></td><td>44 horas</td><td><b>40 horas</b></td></tr>
      <tr><td><b>Descanso</b></td><td>1 dia</td><td><b>2 dias</b></td></tr></tbody></table></div>
      <p><b>A mudança das horas é aos poucos:</b></p>
      <ul><li><b>2 meses</b> depois da publicação (16/10/2026): até <b>42 horas</b>;</li><li><b>1 ano depois disso:</b> até <b>40 horas</b>.</li></ul>
      <p><b>O salário não pode cair</b> por causa da redução.</p>
      <p><b>Descanso:</b> <b>um</b> dos dois dias deve ser, de preferência, o <b>domingo</b>.</p>
      <p><b>Turno ininterrupto de revezamento:</b> <b>6 horas</b>, salvo negociação coletiva.</p>
      <p><b>Hora extra:</b> no mínimo <b>50%</b> a mais.</p>
      <p><b>Cuidado:</b> questões antigas ainda trazem 44 horas.</p>` },
    { t: '💼 Outros direitos do trabalhador', ini: 'o art. 7º tem uma lista grande. Estes são os que mais caem.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Direito</th><th>Número</th></tr></thead><tbody>
      <tr><td><b>Férias</b></td><td>Salário e mais <b>1/3</b></td></tr>
      <tr><td><b>Licença à gestante</b></td><td><b>120 dias</b></td></tr>
      <tr><td><b>Aviso prévio</b></td><td>Mínimo de <b>30 dias</b></td></tr>
      <tr><td><b>Creche</b></td><td>Até <b>5 anos</b></td></tr>
      <tr><td><b>Cobrar na Justiça</b></td><td><b>5 anos</b>, até <b>2 anos</b> após o fim do contrato</td></tr></tbody></table></div>
      <p><b>Salário não pode diminuir,</b> salvo <b>acordo ou convenção coletiva</b>.</p>
      <p><b>Salário mínimo:</b> é <b>nacional</b>, fixado em <b>lei</b>, e não pode servir de índice para outros valores.</p>
      <p><b>Idade para trabalhar:</b></p>
      <ul><li>a partir de <b>14</b>: só <b>aprendiz</b>;</li><li>a partir de <b>16</b>: trabalho comum;</li><li>a partir de <b>18</b>: também o <b>noturno, perigoso ou insalubre</b>.</li></ul>
      <p><b>Doméstico</b> tem quase todos os direitos. Não tem, por exemplo, <b>piso salarial</b> proporcional ao trabalho nem <b>participação nos lucros</b>.</p>` },
    { t: '🤝 Sindicatos', ini: 'sindicato é o grupo que defende os trabalhadores de uma categoria. O Estado não manda nele.', h: `
      <p><b>É livre criar sindicato.</b> Não precisa de autorização do Estado, só de <b>registro</b>.</p>
      <p><b>Unicidade:</b> só pode haver <b>um</b> sindicato da categoria na mesma área. A área mínima é a de <b>um município</b>.</p>
      <p><b>Ninguém é obrigado</b> a entrar nem a continuar.</p>
      <p><b>Negociação coletiva:</b> o sindicato é <b>obrigatório</b>.</p>
      <p><b>Estabilidade do dirigente:</b> do registro da <b>candidatura</b> até <b>1 ano</b> depois do mandato. Vale também para o <b>suplente</b>. Perde se cometer <b>falta grave</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Contribuição</th><th>Quem não é filiado paga?</th></tr></thead><tbody>
      <tr><td><b>Confede&shy;rativa</b></td><td><b>Não</b></td></tr>
      <tr><td><b>Assis&shy;tencial</b></td><td>Pode ser cobrado, com <b>direito de oposição</b> (STF)</td></tr></tbody></table></div>
      <p><b>Aposentado filiado</b> pode votar e ser votado.</p>` },
    { t: '✊ Greve e representação', ini: 'greve é parar o trabalho para pedir algo. É um direito do trabalhador.', h: `
      <p><b>Quem decide</b> quando parar e por quê? Os <b>trabalhadores</b>.</p>
      <p><b>Limites:</b> a lei define os <b>serviços essenciais</b>, e quem comete <b>abuso</b> é punido.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem</th><th>Eficácia da norma</th></tr></thead><tbody>
      <tr><td>Trabalhador da <b>empresa privada</b></td><td><b>Contida</b>: já vale</td></tr>
      <tr><td><b>Servidor</b> público</td><td><b>Limitada</b>: depende de lei</td></tr>
      <tr><td><b>Militar</b></td><td><b>Proibida</b></td></tr></tbody></table></div>
      <p><b>Enquanto a lei do servidor não vem,</b> o STF manda usar a lei da iniciativa privada, no que couber.</p>
      <p><b>Empresa com mais de 200 empregados:</b> eles elegem <b>um</b> representante para falar com o patrão.</p>` }
  ],
  bizus: ['Mínimo existencial não espera o orçamento.', '40 horas por semana (com transição) e 2 dias de descanso.', 'Aprendiz 14, comum 16, perigoso 18.', 'Sindicato: um por categoria em cada base.', 'Mais de 200 empregados: um representante.'],
  jogos: [
    { id: 'zk-j1', tipo: 'liga', t: 'Qual é a ideia?', op: ['Reserva do possível', 'Mínimo existencial'], itens: [
      { q: 'O básico para viver', r: 1, e: 'Não pode ser negado.' }, { q: 'O limite do dinheiro público', r: 0, e: 'O Estado tem recursos finitos.' }] },
    { id: 'zk-j2', tipo: 'liga', t: 'Regra antiga ou nova?', op: ['Antiga', 'Nova'], itens: [
      { q: 'Dois dias de descanso por semana', r: 1, e: 'Veio com a EC 141/2026.' }, { q: '44 horas por semana', r: 0, e: 'Era o limite anterior.' }] },
    { id: 'zk-j3', tipo: 'liga', t: 'A partir de que idade?', op: ['14', '16', '18'], itens: [
      { q: 'Trabalho noturno', r: 2, e: 'É proibido ao menor de 18.' }, { q: 'Aprendiz', r: 0, e: 'É a exceção da regra.' }, { q: 'Trabalho comum, de dia', r: 1, e: 'É a regra geral.' }] },
    { id: 'zk-j4', tipo: 'liga', t: 'Pode ou não pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Obrigar o empregado a se filiar', r: 1, e: 'A filiação é livre.' }, { q: 'O aposentado filiado votar', r: 0, e: 'Ele também pode ser votado.' }] },
    { id: 'zk-j5', tipo: 'liga', t: 'O direito de greve existe?', op: ['Existe', 'É proibido'], itens: [
      { q: 'Policial militar', r: 1, e: 'O militar não pode fazer greve.' }, { q: 'Empregado de uma fábrica', r: 0, e: 'É um direito do trabalhador.' }] }
  ],
  fonte: {
    a6: { r: 'CF, art. 6º', u: C, t: 'Artigo 6º São direitos sociais a educação, a saúde, a <b>alimentação</b>, o trabalho, a <b>moradia</b>, o <b>transporte</b>, o lazer, a segurança, a previdência social, a proteção à maternidade e à infância, a assistência aos desamparados, na forma desta Constituição. Parágrafo único. Todo brasileiro em situação de vulnerabilidade social terá direito a uma <b>renda básica familiar</b> […]' },
    j7: { r: 'CF, art. 7º, XIII a XVI (com a EC 141/2026)', u: C, t: 'XIII - duração do trabalho normal não superior a <b>8 (oito) horas diárias e 40 (quarenta) horas semanais</b>, facultada a compensação de horários e a redução da jornada, mediante acordo ou convenção coletiva de trabalho; XIV - jornada de <b>seis horas</b> para o trabalho realizado em turnos ininterruptos de revezamento, salvo negociação coletiva; XV - repouso semanal remunerado de <b>2 (dois) dias</b>, um dos quais preferencialmente aos domingos; XVI - remuneração do serviço extraordinário superior, no mínimo, em <b>cinquenta por cento</b> à do normal;' },
    e6: { r: 'EC 141/2026, arts. 2º e 6º', u: E, t: 'Artigo 2º A diminuição da duração do trabalho normal e o incremento do repouso semanal remunerado […] serão implementados <b>sem qualquer redução salarial</b> […]. Artigo 6º A redução da duração do trabalho normal para 40 (quarenta) horas semanais será implementada de <b>forma progressiva</b>, observado o seguinte: I - <b>2 (dois) meses</b> após a publicação desta Emenda Constitucional, a duração do trabalho normal não excederá a <b>42</b> (quarenta e duas) horas semanais; II - <b>1 (um) ano</b> após o decurso do prazo de que trata o inciso I deste artigo, a duração do trabalho normal não excederá a <b>40</b> (quarenta) horas semanais.' },
    t7: { r: 'CF, art. 7º, VI, XVIII, XXV, XXIX e XXXIII', u: C, t: 'VI - <b>irredutibilidade do salário</b>, salvo o disposto em convenção ou acordo coletivo; […] XVIII - licença à gestante, sem prejuízo do emprego e do salário, com a duração de <b>cento e vinte dias</b>; […] XXV - assistência gratuita aos filhos e dependentes desde o nascimento até <b>5 (cinco) anos</b> de idade em creches e pré-escolas; […] XXIX - ação, quanto aos créditos resultantes das relações de trabalho, com prazo prescricional de <b>cinco anos</b> […], até o limite de <b>dois anos após a extinção do contrato</b> de trabalho; […] XXXIII - proibição de trabalho noturno, perigoso ou insalubre a <b>menores de dezoito</b> e de qualquer trabalho a <b>menores de dezesseis</b> anos, salvo na condição de aprendiz, a partir de <b>quatorze</b> anos;' },
    s8: { r: 'CF, art. 8º, I, II, V, VI e VIII', u: C, t: 'I - a lei <b>não poderá exigir autorização do Estado</b> para a fundação de sindicato, ressalvado o registro no órgão competente […]; II - é vedada a criação de <b>mais de uma</b> organização sindical, em qualquer grau, representativa de categoria profissional ou econômica, na mesma base territorial, […] não podendo ser inferior à área de um <b>Município</b>; […] V - <b>ninguém será obrigado</b> a filiar-se ou a manter-se filiado a sindicato; VI - é <b>obrigatória</b> a participação dos sindicatos nas negociações coletivas de trabalho; […] VIII - é vedada a dispensa do empregado sindicalizado a partir do <b>registro da candidatura</b> […] e, se eleito, <b>ainda que suplente</b>, até <b>um ano após o final do mandato</b>, salvo se cometer falta grave nos termos da lei.' },
    g9: { r: 'CF, arts. 9º, caput, e 11', u: C, t: 'Artigo 9º É assegurado o direito de greve, competindo <b>aos trabalhadores</b> decidir sobre a oportunidade de exercê-lo e sobre os interesses que devam por meio dele defender. […] Artigo 11. Nas empresas de <b>mais de duzentos empregados</b>, é assegurada a eleição de <b>um representante</b> destes com a finalidade exclusiva de promover-lhes o entendimento direto com os empregadores.' }
  },
  lei: [['a6'], ['j7', 'e6'], ['t7'], ['s8'], ['g9']],
  subs: [['dir', 'Quais são os direitos'], ['jor', 'Jornada e descanso'], ['tra', 'Outros direitos do trabalhador'], ['sin', 'Sindicatos'], ['gre', 'Greve e representação']],
  tec: [],
  cards: [
    { id: 'zk-c1', f: 'Direitos sociais incluídos depois de 1988?', v: '<b>Moradia</b>, <b>alimentação</b> e <b>transporte</b>' },
    { id: 'zk-c2', f: 'Reserva do possível × mínimo existencial?', v: '• Reserva: limite do <b>dinheiro</b><br>• Mínimo: o <b>básico</b> não pode faltar' },
    { id: 'zk-c3', f: 'Jornada máxima na regra nova?', v: '<b>8 horas</b> por dia<br><b>40 horas</b> por semana' },
    { id: 'zk-c4', f: 'Como é a transição para as 40 horas?', v: '• Após 2 meses: <b>42</b><br>• Mais 1 ano: <b>40</b>' },
    { id: 'zk-c5', f: 'Descanso semanal na regra nova?', v: '<b>2 dias</b><br>Um, de preferência, no domingo' },
    { id: 'zk-c6', f: 'A redução da jornada reduz o salário?', v: '<b>Não</b>' },
    { id: 'zk-c7', f: 'Jornada no turno de revezamento?', v: '<b>6 horas</b>, salvo negociação coletiva' },
    { id: 'zk-c8', f: 'O salário pode ser reduzido?', v: 'Só por <b>acordo ou convenção coletiva</b>' },
    { id: 'zk-c9', f: 'Idades: aprendiz, comum e perigoso?', v: '<b>14</b>, <b>16</b> e <b>18</b> anos' },
    { id: 'zk-c10', f: 'Prazo para cobrar direitos na Justiça?', v: '<b>5 anos</b><br>Até <b>2 anos</b> após o fim do contrato' },
    { id: 'zk-c11', f: 'O que é unicidade sindical?', v: '<b>Um</b> sindicato por categoria na mesma base<br>Mínimo: um município' },
    { id: 'zk-c12', f: 'Estabilidade do dirigente sindical?', v: 'Da <b>candidatura</b> até <b>1 ano</b> após o mandato<br>Vale para o suplente' },
    { id: 'zk-c13', f: 'Criar sindicato exige autorização?', v: '<b>Não</b><br>Só o registro' },
    { id: 'zk-c14', f: 'Quem decide sobre a greve?', v: 'Os <b>trabalhadores</b>' },
    { id: 'zk-c15', f: 'Greve do servidor: qual eficácia?', v: '<b>Limitada</b><br>Depende de lei' },
    { id: 'zk-c16', f: 'Empresa com mais de 200 empregados?', v: 'Eles elegem <b>um</b> representante' },
    { id: 'zk-c17', f: 'Licença à gestante e creche?', v: '• Licença: <b>120 dias</b><br>• Creche: até <b>5 anos</b>' }
  ],
  questoes: [
    { id: 'zk-ce01', b: 'Cebraspe', tipo: 'CE', s: 'jor', d: 3, k: 'zk-c3', l: ['j7'], pg: 't', q: 'Pela regra permanente da Constituição, a duração normal do trabalho não pode passar de oito horas diárias e quarenta e quatro horas semanais.', gab: 'E', x: ['quarenta e quatro', 'quarenta'], com: '<b>O correto seria:</b> o número mudou com a <b>EC 141/2026</b>.' },
    { id: 'zk-ce02', b: 'Cebraspe', tipo: 'CE', s: 'jor', d: 3, k: 'zk-c5', l: ['j7'], q: 'O repouso semanal remunerado é de dois dias, um dos quais preferencialmente aos domingos.', gab: 'C', com: 'Antes da <b>EC 141/2026</b>, a Constituição não previa dois dias.' },
    { id: 'zk-ce03', b: 'Cebraspe', tipo: 'CE', s: 'jor', d: 3, k: 'zk-c6', l: ['e6'], pg: 'r', q: 'A redução da jornada trazida pela Emenda Constitucional 141/2026 permite reduzir o salário na mesma proporção.', gab: 'E', x: ['permite reduzir o salário na mesma proporção', 'não permite reduzir o salário'], com: '<b>O correto seria:</b> a emenda proíbe a redução de <b>qualquer espécie</b>.' },
    { id: 'zk-ce04', b: 'Cebraspe', tipo: 'CE', s: 'dir', d: 3, k: 'zk-c2', pg: 'x', q: 'A reserva do possível autoriza o Estado a negar até o mínimo existencial.', gab: 'E', x: ['autoriza o Estado a negar até o mínimo existencial', 'não autoriza o Estado a negar o mínimo existencial'], com: '<b>O correto seria:</b> o <b>básico</b> para uma vida digna deve ser garantido.' },
    { id: 'zk-ce05', b: 'Cebraspe', tipo: 'CE', s: 'tra', d: 3, k: 'zk-c8', l: ['t7'], q: 'O salário pode ser reduzido por meio de convenção ou acordo coletivo de trabalho.', gab: 'C', com: 'A regra é a <b>irredutibilidade</b>, e essa é a exceção.' },
    { id: 'zk-ce06', b: 'Cebraspe', tipo: 'CE', s: 'sin', d: 3, k: 'zk-c12', l: ['s8'], q: 'O suplente eleito para a direção do sindicato também tem estabilidade até um ano depois do fim do mandato.', gab: 'C', com: 'A proteção cai se houver <b>falta grave</b>.' },
    { id: 'zk-ce07', b: 'Cebraspe', tipo: 'CE', s: 'sin', d: 2, k: 'zk-c13', l: ['s8'], pg: 'i', q: 'A fundação de sindicato depende de autorização do Estado.', gab: 'E', x: ['depende', 'não depende'], com: '<b>O correto seria:</b> exige-se só o <b>registro</b> no órgão competente.' },
    { id: 'zk-ce08', b: 'Cebraspe', tipo: 'CE', s: 'gre', d: 3, k: 'zk-c15', q: 'A norma que garante o direito de greve do servidor público tem eficácia limitada.', gab: 'C', com: 'Na iniciativa <b>privada</b>, a norma tem eficácia contida.' },
    { id: 'zk-ce09', b: 'Cebraspe', tipo: 'CE', s: 'gre', d: 3, k: 'zk-c14', l: ['g9'], q: 'Cabe aos trabalhadores decidir o momento de fazer a greve e os interesses que ela vai defender.', gab: 'C', com: 'Os <b>abusos</b>, porém, são punidos.' },
    { id: 'zk-fgv01', b: 'FGV', tipo: 'ME', s: 'jor', d: 3, k: 'zk-c4', l: ['e6'], pg: 'cc-cc', q: 'Em fevereiro de 2027, uma loja quer saber qual é o limite semanal da jornada normal dos seus empregados. A Emenda Constitucional 141 foi publicada em 16 de outubro de 2026. O limite nessa data é de:',
      alt: ['36 horas;', '40 horas;', '42 horas;', '44 horas;', '48 horas.'], gab: 2, com: 'A redução é <b>progressiva</b>: as 40 horas só chegam um ano depois.', ex: ['A emenda não traz esse limite.', 'Esse limite ainda não chegou nessa data.', '', 'Esse limite valeu até dezembro de 2026.', 'A Constituição de 1988 nunca adotou esse limite.'] },
    { id: 'zk-fgv02', b: 'FGV', tipo: 'ME', s: 'tra', d: 3, k: 'zk-c9', l: ['t7'], pg: 'c-ccc', q: 'Uma fábrica quer contratar um rapaz de 17 anos para trabalhar à noite, com todos os direitos pagos. A contratação é:',
      alt: ['permitida, pois ele tem mais de 16 anos;', 'proibida, por causa do horário;', 'permitida, se os pais autorizarem;', 'permitida, só como aprendiz;', 'proibida, pois a idade mínima para qualquer trabalho é 18 anos.'], gab: 1, com: 'O trabalho <b>noturno</b> é proibido ao menor de 18.', ex: ['Aos 16 anos, só o trabalho comum é permitido.', '', 'A autorização não afasta a proibição.', 'O aprendiz também não pode trabalhar à noite.', 'A regra geral é 16 anos.'] },
    { id: 'zk-fgv03', b: 'FGV', tipo: 'ME', s: 'sin', d: 3, k: 'zk-c11', l: ['s8'], pg: 'cccc-', q: 'Em um município já existe o sindicato dos padeiros. Outro grupo quer criar um segundo sindicato dos padeiros, com a mesma área. Isso é:',
      alt: ['permitido, pois a associação é livre;', 'permitido, com autorização do prefeito;', 'permitido, se houver mais de 200 padeiros;', 'proibido, pois todo sindicato deve ser estadual;', 'proibido, pois só cabe um sindicato da categoria na mesma base.'], gab: 4, com: 'É a regra da <b>unicidade</b> sindical.', ex: ['A liberdade tem esse limite.', 'O poder público não autoriza sindicato.', 'Esse número trata do representante na empresa.', 'A base mínima é o município.', ''] },
    { id: 'zk-fgv04', b: 'FGV', tipo: 'ME', s: 'tra', d: 3, k: 'zk-c10', l: ['t7'], pg: 'cc-cc', q: 'Uma empregada saiu da empresa há três anos e só agora quer cobrar horas extras na Justiça. O direito de cobrar:',
      alt: ['continua, pois o prazo é de cinco anos;', 'continua, pois direito trabalhista não prescreve;', 'prescreveu, pois passaram dois anos do fim do contrato;', 'prescreveu, pois o prazo é de um ano;', 'continua, se o sindicato concordar.'], gab: 2, com: 'Depois da saída, o limite é de <b>dois anos</b>.', ex: ['Os cinco anos valem dentro do limite de dois após a saída.', 'A Constituição fixa prazo.', '', 'O prazo é maior.', 'O sindicato não muda o prazo.'] },
    { id: 'zk-fgv05', b: 'FGV', tipo: 'ME', s: 'gre', d: 3, k: 'zk-c16', l: ['g9'], pg: '-cccc', q: 'Uma indústria tem 350 empregados, que querem escolher alguém para conversar direto com a direção. Segundo a Constituição, eles podem eleger:',
      alt: ['um representante;', 'uma comissão nomeada pelo patrão;', 'um juiz de paz;', 'ninguém, pois isso cabe só ao sindicato;', 'um representante a cada 100 empregados.'], gab: 0, com: 'A regra vale para <b>mais de 200</b> empregados.', ex: ['', 'A escolha é dos empregados.', 'Ele não tem essa função.', 'A Constituição garante essa eleição.', 'A Constituição fala em um só.'] },
    { id: 'zk-fgv06', b: 'FGV', tipo: 'ME', s: 'dir', d: 3, k: 'zk-c2', pg: 'ccc-c', q: 'Um município deixou um bairro pobre sem nenhum atendimento de saúde e alegou falta de verba, enquanto gastava com festas. A alegação:',
      alt: ['basta, pois a verba é limitada;', 'basta, pois saúde não é direito social;', 'não basta, pois a Constituição proíbe festas públicas;', 'não basta, pois o mínimo existencial deve ser garantido;', 'basta, se houver lei municipal.'], gab: 3, com: 'Os gastos com <b>saúde básica</b> vêm antes.', ex: ['O limite não alcança o básico.', 'A saúde está no art. 6º.', 'Essa proibição não existe.', '', 'A lei local não afasta o direito.'] },
    { id: 'zk-fgv07', b: 'FGV', tipo: 'ME', s: 'jor', d: 3, k: 'zk-c7', l: ['j7'], pg: 'cc-cc', q: 'Uma siderúrgica funciona sem parar e muda a cada semana o turno dos seus operários. Não há negociação coletiva sobre o tema. A jornada máxima de cada turno é de:',
      alt: ['4 horas;', '5 horas;', '6 horas;', '8 horas;', '12 horas.'], gab: 2, com: 'É o turno <b>ininterrupto de revezamento</b>.', ex: ['A Constituição não traz esse limite.', 'A Constituição não traz esse limite.', '', 'Esse é o limite da jornada comum.', 'A Constituição não traz esse limite.'] },
    { id: 'zk-fcc01', b: 'FCC', tipo: 'ME', s: 'dir', d: 2, k: 'zk-c1', l: ['a6'], pg: 'c-ccc', q: 'Não estava no texto original do art. 6º da Constituição, tendo sido incluído por emenda, o direito',
      alt: ['à educação.', 'ao transporte.', 'à saúde.', 'ao lazer.', 'à previdência social.'], gab: 1, com: 'Ele entrou em <b>2015</b>.', ex: ['Já estava no texto de 1988.', '', 'Já estava no texto de 1988.', 'Já estava no texto de 1988.', 'Já estava no texto de 1988.'] },
    { id: 'zk-fcc02', b: 'FCC', tipo: 'ME', s: 'tra', d: 2, k: 'zk-c17', l: ['t7'], pg: 'c-ccc', q: 'A licença à gestante prevista na Constituição tem duração de',
      alt: ['90 dias.', '120 dias.', '150 dias.', '180 dias.', '365 dias.'], gab: 1, com: 'É sem prejuízo do <b>emprego</b> e do <b>salário</b>.', ex: ['O prazo é maior.', '', 'O prazo é menor.', 'A Constituição garante menos que isso.', 'O prazo é menor.'] },
    { id: 'zk-fcc03', b: 'FCC', tipo: 'ME', s: 'sin', d: 2, k: 'zk-c13', l: ['s8'], pg: 'cccc-', q: 'Sobre a organização sindical, a Constituição estabelece que',
      alt: ['a filiação é obrigatória.', 'o Estado deve autorizar a fundação.', 'o aposentado filiado não pode votar.', 'a base mínima é o estado.', 'o sindicato participa obrigatoriamente das negociações coletivas.'], gab: 4, com: 'O sindicato <b>defende</b> toda a categoria.', ex: ['Ninguém é obrigado a se filiar.', 'Exige-se só o registro.', 'Ele vota e é votado.', 'A base mínima é o município.', ''] },
    { id: 'zk-fcc04', b: 'FCC', tipo: 'ME', s: 'jor', d: 2, k: 'zk-c5', l: ['j7'], pg: 'cc-cc', q: 'O repouso semanal remunerado, segundo o texto atual da Constituição, é de',
      alt: ['um dia, sempre aos domingos.', 'um dia, em qualquer data.', 'dois dias, um deles preferencialmente aos domingos.', 'dois dias, sempre no sábado e no domingo.', 'três dias.'], gab: 2, com: 'O texto é o da <b>EC 141/2026</b>.', ex: ['São dois dias, e o domingo é só preferência.', 'São dois dias.', '', 'Só um deles é ligado ao domingo, e por preferência.', 'O texto fala em dois.'] },
    { id: 'zk-fcc05', b: 'FCC', tipo: 'ME', s: 'tra', d: 3, k: 'zk-c9', l: ['t7'], pg: '-cccc', q: 'Um adolescente de 14 anos pode trabalhar',
      alt: ['na condição de aprendiz.', 'em atividade perigosa, com adicional.', 'em qualquer atividade, de dia.', 'em nenhuma condição.', 'à noite, com autorização dos pais.'], gab: 0, com: 'É a <b>exceção</b> à idade mínima de 16.', ex: ['', 'O perigo é proibido até os 18.', 'O trabalho comum começa aos 16.', 'A Constituição abre uma exceção.', 'O trabalho noturno é proibido até os 18.'] },
    { id: 'zk-fcc06', b: 'FCC', tipo: 'ME', s: 'gre', d: 3, k: 'zk-c14', l: ['g9'], pg: 'ccc-c', q: 'Compete decidir sobre a oportunidade de exercer o direito de greve',
      alt: ['ao Ministério do Trabalho.', 'ao empregador.', 'à Justiça do Trabalho.', 'aos trabalhadores.', 'ao Congresso Nacional.'], gab: 3, com: 'A lei cuida dos serviços <b>essenciais</b>.', ex: ['A decisão não é dele.', 'A decisão não é dele.', 'Ela julga os conflitos.', '', 'Ele faz as leis.'] },
    { id: 'zk-fcc07', b: 'FCC', tipo: 'ME', s: 'jor', d: 3, k: 'zk-c4', l: ['e6'], pg: 'c-ccc', q: 'A redução da jornada semanal, pela Emenda Constitucional 141/2026, será feita',
      alt: ['de uma só vez, em 2030.', 'de forma progressiva, em duas etapas.', 'só para quem for contratado depois.', 'só se o sindicato pedir.', 'com corte do salário.'], gab: 1, com: 'Primeiro 42 e, um ano depois, <b>40</b> horas.', ex: ['A emenda usa outros prazos.', '', 'Ela vale para os contratos em vigor.', 'A redução não depende de pedido.', 'O corte é proibido.'] },
    { id: 'zk-fcc08', b: 'FCC', tipo: 'ME', s: 'sin', d: 1, k: 'zk-c12', l: ['s8'], pg: 'cccc-', q: 'A estabilidade do empregado sindicalizado que concorre à direção do sindicato começa',
      alt: ['na filiação ao sindicato.', 'na posse.', 'na eleição.', 'no fim do mandato.', 'no registro da candidatura.'], gab: 4, com: 'Ela vai até <b>um ano</b> após o fim do mandato.', ex: ['A simples filiação não gera estabilidade.', 'Ela começa antes.', 'Ela começa antes.', 'Ela começa muito antes.', ''] }
  ]
});
})();
