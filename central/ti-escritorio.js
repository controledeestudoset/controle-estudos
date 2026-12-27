/* Central de Estudos — Tecnologia da Informação › Sistemas operacionais e Excel. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'ti-escritorio', revisado: '2026-12-27',
  fontes: 'Comandos do Windows, do Linux e do Excel em português, em resumo nosso, conferidos em material de estudo; exemplos e contas próprios',
  resumo: [
    { t: '🪟 Windows', ini: 'o sistema operacional é o programa que comanda o computador e permite usar os outros programas.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Atalho</th><th>O que faz</th></tr></thead><tbody>
      <tr><td><b>Win + E</b></td><td>Abre o Explorador de Arquivos</td></tr>
      <tr><td><b>Win + L</b></td><td>Bloqueia a tela</td></tr>
      <tr><td><b>Win + D</b></td><td>Mostra a área de trabalho</td></tr>
      <tr><td><b>Alt + Tab</b></td><td>Troca de janela</td></tr>
      <tr><td><b>Ctrl + Shift + Esc</b></td><td>Abre o Gerenciador de Tarefas</td></tr></tbody></table></div>
      <p><b>Apagar arquivo do disco do computador:</b></p>
      <ul><li><b>Delete:</b> vai para a Lixeira.</li><li><b>Shift + Delete:</b> <b>não</b> passa pela Lixeira.</li></ul>
      <p><b>Arrastar um arquivo:</b> no <b>mesmo</b> disco, <b>move</b>. Para <b>outro</b> disco, <b>copia</b>.</p>` },
    { t: '🐧 Linux', ini: 'é um sistema de código aberto: qualquer pessoa pode ver e mudar o programa.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Comando</th><th>O que faz</th></tr></thead><tbody>
      <tr><td><b>ls</b></td><td>Lista arquivos</td></tr>
      <tr><td><b>cd</b></td><td>Muda de pasta</td></tr>
      <tr><td><b>pwd</b></td><td>Mostra a pasta atual</td></tr>
      <tr><td><b>cp</b></td><td>Copia</td></tr>
      <tr><td><b>mv</b></td><td>Move ou <b>renomeia</b></td></tr>
      <tr><td><b>rm</b></td><td>Apaga</td></tr>
      <tr><td><b>chmod</b></td><td>Muda permissões</td></tr></tbody></table></div>
      <p><b>Maiúsculas contam:</b> <b>Nota.txt</b> e <b>nota.txt</b> são arquivos diferentes.</p>
      <p><b>root:</b> é o usuário com <b>todos os poderes</b>.</p>
      <p><b>Permissões em número:</b> ler vale <b>4</b>, escrever <b>2</b>, executar <b>1</b>. Some: 4 + 2 = <b>6</b>, ler e escrever. A ordem é <b>dono, grupo, outros</b>.</p>` },
    { t: '📍 Células e referências', ini: 'no Excel, cada quadrinho é uma célula. O nome dela junta a coluna e a linha, como B3.', h: `
      <p><b>Intervalo:</b> <b>A1:A4</b> vai de A1 <b>até</b> A4. Já <b>A1;A4</b> são <b>só as duas</b>.</p>
      <p><b>Ao copiar a fórmula, o que muda?</b> O <b>$</b> trava o que vem <b>depois dele</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Referência</th><th>Tipo</th><th>Trava</th></tr></thead><tbody>
      <tr><td><b>A1</b></td><td>Relativa</td><td>Nada</td></tr>
      <tr><td><b>$A$1</b></td><td>Absoluta</td><td>Coluna e linha</td></tr>
      <tr><td><b>$A1</b></td><td>Mista</td><td>Só a coluna</td></tr>
      <tr><td><b>A$1</b></td><td>Mista</td><td>Só a linha</td></tr></tbody></table></div>
      <p><b>Exemplo:</b> em D1 há <b>=A1+$B$1</b>. Copiada para D2, vira <b>=A2+$B$1</b>.</p>` },
    { t: '🧮 Fórmulas e funções', ini: 'toda fórmula começa com o sinal de igual. Uma função é uma conta que já vem pronta.', h: `
      <p><b>Ordem da conta:</b> parênteses, potência (^), multiplicação e divisão, soma e subtração.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Função</th><th>O que faz</th></tr></thead><tbody>
      <tr><td><b>SOMA</b></td><td>Soma</td></tr>
      <tr><td><b>MÉDIA</b></td><td>Calcula a média; <b>ignora célula vazia</b></td></tr>
      <tr><td><b>CONT.NÚM</b></td><td>Conta só <b>números</b></td></tr>
      <tr><td><b>CONT.VALORES</b></td><td>Conta o que <b>não está vazio</b></td></tr>
      <tr><td><b>CONT.SE</b></td><td><b>Conta</b> o que atende à condição</td></tr>
      <tr><td><b>SOMASE</b></td><td><b>Soma</b> o que atende à condição</td></tr>
      <tr><td><b>SE</b></td><td>Escolhe entre duas respostas</td></tr></tbody></table></div>
      <p><b>SE:</b> <b>=SE(condição; se verdadeira; se falsa)</b>.</p>` },
    { t: '🔎 Procurar, resumir e entender erros', ini: 'com muitos dados, é preciso achar um valor, resumir a tabela e saber ler os avisos de erro.', h: `
      <p><b>PROCV:</b> procura na <b>primeira coluna</b> da tabela e devolve o valor de outra coluna, <b>à direita</b>.</p>
      <p><b>=PROCV(valor; tabela; número da coluna; FALSO)</b>. O <b>FALSO</b> pede valor <b>exato</b>.</p>
      <p><b>PROCX:</b> é mais nova. Procura também <b>à esquerda</b>.</p>
      <p><b>Tabela dinâmica:</b> <b>resume e agrupa</b> dados, sem mudar os originais. <b>Filtro:</b> só <b>esconde</b> linhas.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Erro</th><th>Motivo</th></tr></thead><tbody>
      <tr><td><b>#DIV/0!</b></td><td>Divisão por zero</td></tr>
      <tr><td><b>#N/D</b></td><td>Valor não encontrado</td></tr>
      <tr><td><b>#REF!</b></td><td>Célula que não existe mais</td></tr>
      <tr><td><b>#NOME?</b></td><td>Nome não reconhecido</td></tr></tbody></table></div>` }
  ],
  bizus: ['Mesmo disco move; outro disco copia.', 'Ler 4, escrever 2, executar 1.', 'O cifrão trava o que vem depois.', 'CONT.SE conta; SOMASE soma.', 'PROCV só olha para a direita.'],
  jogos: [
    { id: 'we-j1', tipo: 'liga', t: 'O que acontece?', op: ['Move', 'Copia'], itens: [
      { q: 'Arrastar de uma pasta a outra, no mesmo disco', r: 0, e: 'É o mesmo disco.' }, { q: 'Arrastar do disco para o pendrive', r: 1, e: 'São discos diferentes.' }] },
    { id: 'we-j2', tipo: 'liga', t: 'Qual é o comando do Linux?', op: ['ls', 'mv', 'rm'], itens: [
      { q: 'Listar arquivos', r: 0, e: 'Vem de “list”.' }, { q: 'Renomear arquivo', r: 1, e: 'Vem de “move”.' }, { q: 'Apagar arquivo', r: 2, e: 'Vem de “remove”.' }] },
    { id: 'we-j3', tipo: 'liga', t: 'O que está travado?', op: ['Só a coluna', 'Só a linha', 'Coluna e linha'], itens: [
      { q: 'C$5', r: 1, e: 'O cifrão está antes do 5.' }, { q: '$C5', r: 0, e: 'O cifrão está antes do C.' }, { q: '$C$5', r: 2, e: 'Há cifrão antes dos dois.' }] },
    { id: 'we-j4', tipo: 'liga', t: 'Qual função usar?', op: ['CONT.SE', 'SOMASE'], itens: [
      { q: 'Quantas vendas foram feitas em Recife', r: 0, e: 'Pede quantidade.' }, { q: 'Total em reais das vendas de Recife', r: 1, e: 'Pede soma de valores.' }] },
    { id: 'we-j5', tipo: 'liga', t: 'Qual é o erro?', op: ['#DIV/0!', '#N/D', '#NOME?'], itens: [
      { q: 'Dividir 10 por zero', r: 0, e: 'Não há divisão por zero.' }, { q: 'O código procurado não está na tabela', r: 1, e: 'O valor não foi encontrado.' }, { q: 'Digitar SOMMA', r: 2, e: 'O Excel não conhece esse nome.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['win', 'Windows'], ['lin', 'Linux'], ['cel', 'Células e referências'], ['fun', 'Fórmulas e funções'], ['pro', 'Procurar, resumir e erros']],
  tec: [],
  cards: [
    { id: 'we-c1', f: 'Shift + Delete faz o quê?', v: 'Apaga <b>sem Lixeira</b>' },
    { id: 'we-c2', f: 'Arrastar arquivo: move ou copia?', v: '• Mesmo disco: <b>move</b><br>• Outro disco: <b>copia</b>' },
    { id: 'we-c3', f: 'Win + L faz o quê?', v: '<b>Bloqueia</b> a tela' },
    { id: 'we-c4', f: 'O Linux diferencia maiúsculas?', v: '<b>Sim</b>' },
    { id: 'we-c5', f: 'Quanto vale cada permissão no Linux?', v: '• Ler: <b>4</b><br>• Escrever: <b>2</b><br>• Executar: <b>1</b>' },
    { id: 'we-c6', f: 'O que faz o comando mv?', v: '<b>Move</b> ou <b>renomeia</b>' },
    { id: 'we-c7', f: 'O que faz o cifrão no Excel?', v: '<b>Trava</b> o que vem depois dele' },
    { id: 'we-c8', f: 'A1:A4 × A1;A4?', v: '• <b>:</b> de A1 <b>até</b> A4<br>• <b>;</b> só as duas' },
    { id: 'we-c9', f: 'Qual é a ordem das contas?', v: '1. Parênteses<br>2. Potência<br>3. × e ÷<br>4. + e −' },
    { id: 'we-c10', f: 'A MÉDIA conta célula vazia?', v: '<b>Não</b>' },
    { id: 'we-c11', f: 'CONT.SE × SOMASE?', v: '• CONT.SE: <b>quantos</b><br>• SOMASE: <b>quanto</b>' },
    { id: 'we-c12', f: 'Quais são as partes da função SE?', v: '1. Condição<br>2. Se verdadeira<br>3. Se falsa' },
    { id: 'we-c13', f: 'Onde o PROCV procura?', v: 'Na <b>primeira coluna</b> da tabela' },
    { id: 'we-c14', f: 'O que é o erro #N/D?', v: 'Valor <b>não encontrado</b>' },
    { id: 'we-c15', f: 'Para que serve a tabela dinâmica?', v: '<b>Resumir e agrupar</b> dados' },
    { id: 'we-c16', f: 'CONT.NÚM × CONT.VALORES?', v: '• CONT.NÚM: só <b>números</b><br>• CONT.VALORES: tudo que <b>não está vazio</b>' },
    { id: 'we-c17', f: 'Quem é o root no Linux?', v: 'O usuário com <b>todos os poderes</b>' }
  ],
  questoes: [
    { id: 'we-ce01', b: 'Cebraspe', tipo: 'CE', s: 'win', d: 2, k: 'we-c1', pg: 'c', q: 'No Windows, apagar com Shift + Delete um arquivo do disco do computador o envia para a Lixeira.', gab: 'E', x: ['o envia para', 'não o envia para'], com: '<b>O correto seria:</b> só com <b>Delete</b> o arquivo vai para a Lixeira.' },
    { id: 'we-ce02', b: 'Cebraspe', tipo: 'CE', s: 'win', d: 2, k: 'we-c3', q: 'No Windows, o atalho Win + L bloqueia a tela do computador.', gab: 'C', com: 'Pense em <b>L de “lock”</b>, que é travar em inglês.' },
    { id: 'we-ce03', b: 'Cebraspe', tipo: 'CE', s: 'lin', d: 2, k: 'we-c4', q: 'No Linux, os nomes “Relatorio.txt” e “relatorio.txt” podem indicar dois arquivos diferentes na mesma pasta.', gab: 'C', com: 'O Linux <b>diferencia</b> maiúsculas de minúsculas.' },
    { id: 'we-ce04', b: 'Cebraspe', tipo: 'CE', s: 'lin', d: 3, k: 'we-c6', pg: 'x', q: 'No Linux, o comando mv não permite renomear um arquivo.', gab: 'E', x: ['não permite', 'permite'], com: '<b>O correto seria:</b> “mover” o arquivo para outro nome é o mesmo que <b>renomear</b>.' },
    { id: 'we-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cel', d: 3, k: 'we-c7', pg: 't', q: 'No Excel, na referência A$1, fica travada a coluna quando a fórmula é copiada.', gab: 'E', x: ['coluna', 'linha'], com: '<b>O correto seria:</b> o cifrão trava o que vem <b>depois dele</b>, que é o número 1.' },
    { id: 'we-ce06', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 2, k: 'we-c10', q: 'No Excel, a função MÉDIA ignora as células vazias do intervalo.', gab: 'C', com: 'Célula com <b>zero</b>, porém, entra na conta.' },
    { id: 'we-ce07', b: 'Cebraspe', tipo: 'CE', s: 'fun', d: 3, k: 'we-c16', pg: 't', q: 'No Excel, a função CONT.NÚM conta todas as células não vazias do intervalo.', gab: 'E', x: ['não vazias', 'com números'], com: '<b>O correto seria:</b> quem conta tudo o que não está vazio é <b>CONT.VALORES</b>.' },
    { id: 'we-ce08', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 3, k: 'we-c13', q: 'No Excel, a função PROCV procura o valor na primeira coluna da tabela indicada.', gab: 'C', com: 'O resultado vem de coluna <b>à direita</b>, ou da própria primeira.' },
    { id: 'we-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pro', d: 2, k: 'we-c15', pg: 'x', q: 'Ao criar uma tabela dinâmica, o Excel altera os dados originais.', gab: 'E', x: ['altera', 'não altera'], com: '<b>O correto seria:</b> ela apenas <b>resume</b> os dados em outro lugar.' },
    { id: 'we-fgv01', b: 'FGV', tipo: 'ME', s: 'cel', d: 3, k: 'we-c7', pg: 'cccc-', q: 'No Excel, a célula C1 contém a fórmula =A1*$B$1. Essa fórmula foi copiada para C3. Em C3, a fórmula será:',
      alt: ['=A1*$B$1;', '=A3*$B$3;', '=C1*$B$1;', '=A1*$B$3;', '=A3*$B$1.'], gab: 4, com: 'A1 é <b>relativa</b> e desce duas linhas; $B$1 não muda.', ex: ['A parte relativa também muda.', 'A parte com cifrão não muda.', 'A coluna não mudou na cópia.', 'Trocou o que muda e o que fica.', ''] },
    { id: 'we-fgv02', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'we-c9', pg: 'k-kkk', q: 'No Excel, A1 vale 2, A2 vale 3 e A3 vale 4. O resultado da fórmula =A1+A2*A3^2 é:',
      alt: ['26;', '50;', '80;', '146;', '400.'], gab: 1, com: 'Potência: 16. Multiplicação: 3 × 16 = 48. Soma: 2 + 48 = <b>50</b>.', ex: ['Fez 3 × 4 × 2 + 2, trocando a potência por multiplicação.', '', 'Somou 2 + 3 antes de multiplicar.', 'Elevou 3 × 4 ao quadrado.', 'Fez tudo da esquerda para a direita.'] },
    { id: 'we-fgv03', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'we-c11', pg: 'cc-cc', q: 'Uma planilha tem as cidades em A2:A50 e os valores das vendas em B2:B50. Para obter o total vendido em Natal, a fórmula é:',
      alt: ['=SOMA(A2:A50;"Natal")', '=CONT.SE(A2:A50;"Natal")', '=SOMASE(A2:A50;"Natal";B2:B50)', '=SOMASE(B2:B50;"Natal";A2:A50)', '=MÉDIA(B2:B50)'], gab: 2, com: 'A ordem é: onde procurar, o que procurar e <b>o que somar</b>.', ex: ['A SOMA não aceita condição.', 'Ela mostra quantas vendas, e não o total.', '', 'Trocou os dois intervalos.', 'Ela calcula a média de todas as cidades.'] },
    { id: 'we-fgv04', b: 'FGV', tipo: 'ME', s: 'lin', d: 3, k: 'we-c5', pg: '-kkkk', q: 'No Linux, um arquivo recebeu a permissão 640. O grupo do arquivo pode:',
      alt: ['apenas ler;', 'ler, escrever e executar;', 'ler e escrever;', 'apenas executar;', 'fazer nada.'], gab: 0, com: 'O segundo número é o do <b>grupo</b>: 4 é só leitura.', ex: ['', 'Seria o número 7.', 'Essa é a permissão do dono: 6.', 'Seria o número 1.', 'Essa é a situação dos outros: 0.'] },
    { id: 'we-fgv05', b: 'FGV', tipo: 'ME', s: 'pro', d: 3, k: 'we-c14', pg: 'ccc-c', q: 'Um servidor usou PROCV, com valor exato, para achar o código 905. A fórmula mostrou #N/D. O motivo mais provável é:',
      alt: ['houve divisão por zero;', 'o nome da função foi digitado errado;', 'uma célula usada foi excluída;', 'o código 905 não está na primeira coluna da tabela;', 'a coluna ficou estreita para o número.'], gab: 3, com: 'O erro indica que o valor <b>não foi encontrado</b>.', ex: ['O erro seria #DIV/0!.', 'O erro seria #NOME?.', 'O erro seria #REF!.', '', 'Apareceriam sinais de cerquilha (####).'] },
    { id: 'we-fgv06', b: 'FGV', tipo: 'ME', s: 'win', d: 3, k: 'we-c2', pg: 'c-ccc', q: 'No Windows, uma pessoa arrasta, com o botão esquerdo do mouse e sem usar teclas, um arquivo do disco C: para um pendrive. O arquivo será:',
      alt: ['movido, saindo do disco C:;', 'copiado, ficando nos dois lugares;', 'transformado em atalho;', 'apagado dos dois lugares;', 'enviado para a Lixeira.'], gab: 1, com: 'São <b>discos diferentes</b>.', ex: ['Isso ocorre no mesmo disco.', '', 'Não é o resultado padrão nesse caso.', 'Arrastar não apaga.', 'Só iria, se fosse arrastado para ela.'] },
    { id: 'we-fgv07', b: 'FGV', tipo: 'ME', s: 'fun', d: 3, k: 'we-c12', pg: 'cccc-', q: 'No Excel, a célula B2 vale 5. A fórmula =SE(B2=7;"Aprovado";"Rever") mostrará:',
      alt: ['Aprovado;', '#NOME?', 'FALSO;', '5;', 'Rever.'], gab: 4, com: 'A condição é <b>falsa</b>; vale a terceira parte.', ex: ['Apareceria, se B2 valesse 7.', 'O nome da função está certo.', 'A fórmula mostra o texto escolhido.', 'A fórmula não devolve o valor de B2.', ''] },
    { id: 'we-fcc01', b: 'FCC', tipo: 'ME', s: 'win', d: 2, k: 'we-c1', pg: 'rr-rr', q: 'No Windows, para apagar um arquivo do disco do computador sem passar pela Lixeira, usa-se',
      alt: ['Ctrl + C.', 'Alt + Tab.', 'Shift + Delete.', 'Win + D.', 'Ctrl + Z.'], gab: 2, com: 'Cuidado: o arquivo <b>não volta</b> pela Lixeira.', ex: ['Copia.', 'Troca de janela.', '', 'Mostra a área de trabalho.', 'Desfaz a última ação.'] },
    { id: 'we-fcc02', b: 'FCC', tipo: 'ME', s: 'lin', d: 2, k: 'we-c17', pg: '-cccc', q: 'No Linux, o usuário com poderes totais sobre o sistema é o',
      alt: ['root.', 'guest.', 'chmod.', 'shell.', 'kernel.'], gab: 0, com: 'Ele também é chamado de <b>superusuário</b>.', ex: ['', 'É nome usado para visitante.', 'É o comando que muda permissões.', 'É o programa que lê os comandos.', 'É o núcleo do sistema.'] },
    { id: 'we-fcc03', b: 'FCC', tipo: 'ME', s: 'cel', d: 2, k: 'we-c8', pg: 'kk-kk', q: 'No Excel, A1 vale 10, A2 vale 20, A3 vale 30 e A4 vale 40. A fórmula =SOMA(A1;A4) resulta em',
      alt: ['10.', '40.', '50.', '60.', '100.'], gab: 2, com: 'O <b>ponto e vírgula</b> separa só as duas células.', ex: ['É só A1.', 'É só A4.', '', 'Somou A1, A2 e A3.', 'Seria =SOMA(A1:A4).'] },
    { id: 'we-fcc04', b: 'FCC', tipo: 'ME', s: 'fun', d: 2, k: 'we-c11', pg: 'ccc-c', q: 'No Excel, para saber quantas células de um intervalo atendem a uma condição, usa-se',
      alt: ['SOMASE.', 'MÁXIMO.', 'PROCV.', 'CONT.SE.', 'MÉDIA.'], gab: 3, com: 'O nome já diz: <b>conta, se</b> atender.', ex: ['Ela soma valores.', 'Ela mostra o maior valor.', 'Ela procura um valor.', '', 'Ela calcula a média.'] },
    { id: 'we-fcc05', b: 'FCC', tipo: 'ME', s: 'pro', d: 2, k: 'we-c15', pg: 'c-ccc', q: 'O recurso do Excel que resume e agrupa grande volume de dados é',
      alt: ['a barra de fórmulas.', 'a tabela dinâmica.', 'a formatação de moeda.', 'a proteção de planilha.', 'a área de impressão.'], gab: 1, com: 'Dá para trocar linhas e colunas <b>sem refazer</b> a tabela.', ex: ['Ela mostra o conteúdo da célula.', '', 'Ela muda só a aparência do número.', 'Ela impede alterações.', 'Ela define o que será impresso.'] },
    { id: 'we-fcc06', b: 'FCC', tipo: 'ME', s: 'fun', d: 3, k: 'we-c10', pg: 'k-kkk', q: 'No Excel, A1 vale 6, A2 está vazia, A3 vale 0 e A4 vale 9. A fórmula =MÉDIA(A1:A4) resulta em',
      alt: ['3,75.', '5.', '6.', '7,5.', '15.'], gab: 1, com: '(6 + 0 + 9) ÷ 3 = <b>5</b>. A célula vazia não conta; o zero conta.', ex: ['Dividiu por 4, contando a célula vazia.', '', 'Não resulta dessa conta.', 'Dividiu por 2, deixando o zero de fora.', 'É a soma.'] },
    { id: 'we-fcc07', b: 'FCC', tipo: 'ME', s: 'lin', d: 1, k: 'we-c6', pg: 'cccc-', q: 'No Linux, o comando usado para mover ou renomear arquivos é',
      alt: ['ls.', 'cp.', 'pwd.', 'rm.', 'mv.'], gab: 4, com: 'Vem de <b>“move”</b>, em inglês.', ex: ['Lista arquivos.', 'Copia.', 'Mostra a pasta atual.', 'Apaga.', ''] },
    { id: 'we-fcc08', b: 'FCC', tipo: 'ME', s: 'cel', d: 3, k: 'we-c7', pg: 'cc-cc', q: 'No Excel, para travar só a coluna de uma referência à célula D7, escreve-se',
      alt: ['D7.', 'D$7.', '$D7.', '$D$7.', 'D7$.'], gab: 2, com: 'O cifrão vai antes da <b>letra</b>.', ex: ['Nada fica travado.', 'Trava só a linha.', '', 'Trava coluna e linha.', 'O Excel não aceita essa forma.'] }
  ]
});
