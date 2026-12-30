/* Checklists, regras e PDF usados pela página do cliente e pelo painel. */
const $=q=>document.querySelector(q), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let P=null;
const IC={dados:'<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>',doc:'<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5"/>',etapas:'<path d="M4 6l1.500 1.500L8 5M4 12l1.500 1.500L8 11M4 18l1.500 1.500L8 17M12 6h8M12 12h8M12 18h8"/>',envia:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',foto:'<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.500" r="3.500"/>',clipe:'<path d="M20 11l-8.500 8.500a5 5 0 0 1-7-7L13 4a3.500 3.500 0 0 1 5 5l-8.500 8.500a2 2 0 0 1-3-3L14 7"/>',tecla:'<path d="M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M8 14h8"/>',id:'<path d="M3 5h18v14H3z"/><circle cx="8.500" cy="11" r="2"/><path d="M5.500 16a3 3 0 0 1 6 0M14.500 10h4M14.500 14h4"/>',casa:'<path d="M3 11l9-8 9 8M5 9.500V21h14V9.500M10 21v-6h4v6"/>',loja:'<path d="M4 10v11h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M10 21v-6h4v6"/>',troca:'<path d="M4 8h14l-4-4M20 16H6l4 4"/>',fecha:'<path d="M4 4h16v5H4zM5.500 9v11h13V9M9.500 14.500l5 0"/>',seta:'<path d="M5 12h14M13 6l6 6-6 6"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`,icDoc=k=>ic({rg:'id',cons:'id',res:'casa',iptud:'casa',fach:'loja'}[k]||'doc');
const SN=['Sim','Não'], C='Cliente', E='Escritório';
const tem=(v,k,x)=>(v[k]||[]).includes(x);
/* campo: [id, rótulo, tipo, opções, condição, opcional] */
const contato=[['tel','Celular com WhatsApp','tel'],['email','E-mail','email']];
const gov=['gov','Nível da conta gov.br','s',['Ouro','Prata','Bronze','Não tenho conta','Não sei'],0,0,'Precisa ser prata ou ouro.'];
const pessoa=(mei,serv)=>[
 ['nome','Nome completo','t'],['cpf','CPF','cpf'],
 ...(serv=='alt'&&!mei?[['sit','Situação nesta alteração','s',['Continua na empresa','Está entrando','Está saindo']]]:[]),
 ...(serv!='bai'?[['rg','RG: número e órgão emissor','t'],['rgl','RG: local de expedição','t',0,0,0,'Cidade e estado, ou só o estado, como está no documento.'],['rgd','RG: data de expedição','d'],['nasc','Data de nascimento','d'],['nac','Nacionalidade','t']]:[]),
 ...(!mei?[['civil','Estado civil','s',['Solteiro(a)','Casado(a)','União estável','Divorciado(a)','Separado(a)','Viúvo(a)']],
  ['reg','Regime de bens','s',['Comunhão parcial','Comunhão universal','Separação de bens','Participação final nos aquestos','Não sei'],v=>/Casado|União/.test(v.civil||'')],
  ['prof','Profissão','t']]:[]),
 ['end','Endereço residencial com CEP','a'],...contato,gov,
 ...(!mei&&serv!='bai'?[['part','Participação na empresa (%)','t'],['adm','Vai administrar a empresa?','s',SN]]:[]),
 ...(serv=='abe'?[['outra','É sócio, titular ou administrador de outra empresa?','s',SN],['outraq','Qual empresa e CNPJ','t',0,v=>v.outra=='Sim'],
  ['vinc','Está em alguma destas situações?','s',['Nenhuma','Servidor público','Recebe seguro-desemprego','Recebe benefício do INSS ou BPC','Militar da ativa']]]:[])];
const local=[['endc','Endereço da empresa com CEP','a'],['iptu','Inscrição imobiliária (número do IPTU)','t',0,0,1],['area','Área usada em m²','t',0,0,0,'Caso não saiba exatamente, coloque um tamanho aproximado.'],
 ['imovel','O imóvel é','s',['Próprio','Alugado','Cedido ou emprestado','Escritório virtual ou coworking']],
 ['atende','Como vai funcionar no endereço','s',['Aberto ao público','Trabalho interno, sem atender público','Só endereço de correspondência','Na minha residência']]];
const cad=[['razao','Nome da empresa no CNPJ','t'],['cnpj','CNPJ','cnpj']];
const nat=['nat','Tipo da empresa','s',['Limitada com sócios','Limitada com um sócio só','Empresário Individual','Não sei']];

/* documento: [id, nome, orientação, condição, opcional] ; dp = de cada pessoa */
const rgd=['rg','RG ou CNH','Frente e verso, sem reflexo. No RG, o local e a data de expedição precisam estar legíveis.'],res=['res','Comprovante de residência','Conta de luz, água, gás ou telefone dos últimos 90 dias.'];
const cas=['cas','Certidão de casamento ou união estável','Só para quem é casado ou vive em união estável.',v=>/Casado|União/.test(v.civil||'')];
const iptud=['iptud','IPTU do endereço da empresa','A página que mostra a inscrição imobiliária.'];
const loc=['loc','Contrato de aluguel, escritura ou autorização do dono','Precisa mostrar quem é o dono e o endereço completo.'];
const ctr=['ctr','Contrato social e alterações','O último consolidado já serve. Se for Empresário Individual, o requerimento.'];
const cartao=['cart','Cartão CNPJ','Se não tiver, digite o número do CNPJ.',0,1];

/* passo: [quem, título, explicação, condição] */
const S={
'abertura-me':{t:'Abertura de ME ou EPP',d:'Limitada ou Empresário Individual',s:'abe',
 g:[['A empresa',[['tipo','Você vai abrir','s',['Sozinho, Limitada','Sozinho, Empresário Individual','Com sócios, Limitada','Não sei, quero orientação']],
   ['porte','Porte','s',['Microempresa (ME)','Empresa de Pequeno Porte (EPP)','Não sei']],
   ['n1','Nome da empresa, 1ª opção','t'],['n2','Nome da empresa, 2ª opção','t'],['n3','Nome da empresa, 3ª opção','t',0,0,1],['fant','Nome fantasia','t',0,0,1],
   ['ativ','O que a empresa vai fazer','a',0,0,0,'Caso não saiba o nome exato das atividades, digite tudo aquilo que gostaria de fazer e nossa equipe encontra os CNAEs corretos.','Ex.: vender bolo, eletricista, etc.'],['tipoat','Vai trabalhar com','m',['Venda de mercadorias','Prestação de serviços','Fabricação','Alimentação']],
   ['cap','Capital social (R$)','t'],['capf','Como o capital entra','s',['Em dinheiro','Em bens','Parte em dinheiro, parte em bens']],
   ['fat','Faturamento esperado por mês (R$)','t'],['func','Vai ter funcionários? Quantos?','t']]],['Endereço',local]],
 dc:[iptud,loc,['cons','Registro no conselho de classe','Se a atividade exige: CRM, CREA, CRO, OAB, CORECON e outros.',0,1],['bens','Documento dos bens que entram no capital','Nota fiscal, documento do veículo ou matrícula do imóvel.',v=>/bens/.test(v.capf||'')],['fach','Foto da fachada e do interior','Ajuda no alvará e no licenciamento.',0,1]],
 dp:[rgd,res,cas],
 p:[[C,'Enviar dados e documentos','Preencha as abas Dados e Documentos e toque em Enviar.'],
  [C,'Deixar a conta gov.br em nível prata ou ouro','Cada sócio precisa disso para assinar pela internet.'],
  [E,'Conferir impedimentos, atividades e regime','Definir CNAEs, natureza jurídica, porte e comparar Simples, Presumido e Real. Verificar participação dos sócios em outras empresas.'],
  [E,'Pedir a viabilidade','Pesquisa do nome na JUCERJA e do endereço na Prefeitura. Só siga com as duas aprovadas.'],
  [E,'Preencher o DBE na Redesim','Os dados têm que bater com a viabilidade e com o contrato.'],
  [E,'Redigir o ato de constituição','Contrato social, ou requerimento de Empresário Individual, com o enquadramento de ME ou EPP.'],
  [C,'Ler e aprovar a minuta','Confira nomes, CPF, endereço, quotas, capital e quem administra.'],
  [E,'Emitir a taxa da JUCERJA','Conferir o valor na tabela vigente e guardar o comprovante de pagamento.'],
  [C,'Assinar digitalmente','Todos os sócios assinam, pelo gov.br ou com certificado digital.'],
  [E,'Protocolar na JUCERJA','Em até 30 dias da assinatura, para o registro valer desde a data do documento. Se vier exigência, corrigir e reapresentar.'],
  [E,'Escolher o regime no Módulo Administração Tributária','A opção pelo Simples é feita junto com a inscrição do CNPJ. O botão vem desligado, e depois de pedida não dá para cancelar.'],
  [E,'Conferir CNPJ e inscrição municipal','Baixar o cartão CNPJ e o contrato registrado.'],
  [E,'Tirar a inscrição estadual','Para comércio, indústria e demais atividades com ICMS.',v=>!v.tipoat||v.tipoat.some(x=>x!='Prestação de serviços')],
  [E,'Obter alvará e licenças','Prefeitura, Bombeiros, Vigilância Sanitária e ambiental, conforme a atividade e o risco.'],
  [C,'Comprar o certificado digital da empresa','e-CNPJ A1 em arquivo, para notas e declarações.'],
  [E,'Liberar a emissão de notas','NFS-e para serviço, NF-e ou NFC-e para mercadoria. Fazer uma nota de teste.'],
  [C,'Abrir a conta bancária PJ','Separar o dinheiro da empresa do dinheiro pessoal desde o primeiro dia.'],
  [E,'Entregar a pasta final','Contrato registrado, CNPJ, inscrições, alvará, procuração e calendário de impostos.']]},
'abertura-mei':{t:'Abertura de MEI',d:'Microempreendedor Individual',s:'abe',mei:1,
 g:[['O negócio',[['ativ','O que você vai fazer: atividade principal (somente 1)','a',0,0,0,'Escreva a atividade que vai dar mais dinheiro. Não precisa saber o nome exato.','Ex.: vender bolo, eletricista, etc.'],['ativ2','Outras atividades: atividades secundárias (até 15)','a',0,0,1,'Caso não saiba o nome exato das atividades, digite tudo aquilo que gostaria de fazer e nossa equipe encontra os CNAEs corretos.'],['forma','Como vai trabalhar','m',['Loja ou ponto fixo','Internet','Em local fixo fora de loja','Porta a porta, na rua ou ambulante','Televendas','No endereço do cliente']],
   ['cap','Capital inicial (R$)','t']]],['Endereço do negócio',local]],
 dc:[['iptud','IPTU do endereço do negócio','A página que mostra a inscrição imobiliária.',v=>v.atende!='Na minha residência'],['loc','Contrato de aluguel ou autorização do dono','Se o negócio não fica na sua casa.',v=>v.atende&&v.atende!='Na minha residência'&&v.imovel!='Próprio']],
 dp:[rgd,res],
 p:[[C,'Enviar dados e documentos','Preencha as abas Dados e Documentos e toque em Enviar.'],
  [C,'Deixar a conta gov.br em nível prata ou ouro','O cadastro do MEI é feito com essa conta.'],
  [E,'Conferir se pode ser MEI','Atividade na lista permitida, faturamento dentro do limite vigente, sem ser sócio, titular ou administrador de outra empresa.'],
  [E,'Avaliar benefícios e vínculo público','Abrir MEI pode afetar seguro-desemprego, BPC e aposentadoria por incapacidade. Servidor segue o estatuto do órgão.'],
  [E,'Consultar o endereço na Prefeitura','Ver se a atividade pode funcionar naquele local.'],
  [E,'Fazer a inscrição no Portal do Empreendedor','Feita com a conta gov.br do titular, em horário combinado, porque o gov.br pode pedir confirmação no celular dele. É gratuita. Boleto de associação que chega depois não é obrigatório.'],
  [E,'Baixar o certificado CCMEI e o cartão CNPJ','Conferir nome, atividade e endereço.'],
  [E,'Verificar inscrição municipal, estadual e licenças','Alimentação, saúde e beleza podem exigir Vigilância Sanitária.'],
  [E,'Cadastrar no Emissor Nacional de NFS-e','Para quem presta serviço. Para venda, verificar a nota de mercadoria.'],
  [C,'Pagar o DAS todo mês','Vence no dia 20, mesmo sem faturamento.'],
  [C,'Anotar o faturamento mês a mês','O total do ano é usado na declaração anual, a DASN-SIMEI, com prazo até 31 de maio.']]},
'alteracao-me':{t:'Alteração de ME ou EPP',d:'Endereço, sócios, atividade, capital',s:'alt',
 g:[['A empresa hoje',[...cad,nat]],['O que vai mudar',[['muda','Marque tudo que muda','m',['Nome empresarial','Nome fantasia','Endereço','Atividades','Capital social','Entrada de sócio','Saída de sócio ou venda de quotas','Administrador','Dados pessoais de sócio','Tipo da empresa','Abertura de filial']],
   ['n1','Novo nome, 1ª opção','t',0,v=>tem(v,'muda','Nome empresarial')],['n2','Novo nome, 2ª opção','t',0,v=>tem(v,'muda','Nome empresarial')],['fant','Novo nome fantasia','t',0,v=>tem(v,'muda','Nome fantasia')],
   ...local.map(c=>[c[0],c[1].replace('da empresa','novo ou da filial'),c[2],c[3],v=>tem(v,'muda','Endereço')||tem(v,'muda','Abertura de filial'),c[5],c[6]]),
   ['ativi','Atividades que entram','a',0,v=>tem(v,'muda','Atividades')],['ativs','Atividades que saem','a',0,v=>tem(v,'muda','Atividades'),1],
   ['cap','Novo capital social (R$)','t',0,v=>tem(v,'muda','Capital social')],['capf','De onde vem o aumento, ou por que reduzir','a',0,v=>tem(v,'muda','Capital social')],
   ['quem','Quem vende, quem compra e quantas quotas','a',0,v=>tem(v,'muda','Entrada de sócio')||tem(v,'muda','Saída de sócio ou venda de quotas')],
   ['vq','Valor pago pelas quotas (R$)','t',0,v=>tem(v,'muda','Saída de sócio ou venda de quotas')],
   ['nadm','Quem passa a administrar','t',0,v=>tem(v,'muda','Administrador')],['dps','O que mudou nos dados do sócio','a',0,v=>tem(v,'muda','Dados pessoais de sócio')],
   ['nnat','Novo tipo de empresa','s',['Limitada com sócios','Limitada com um sócio só','Empresário Individual'],v=>tem(v,'muda','Tipo da empresa')],
   ['obs','Outras informações','a',0,0,1]]]],
 dc:[ctr,cartao,['iptud',iptud[1].replace('da empresa','novo'),iptud[2],v=>tem(v,'muda','Endereço')||tem(v,'muda','Abertura de filial')],['loc',loc[1],loc[2],v=>tem(v,'muda','Endereço')||tem(v,'muda','Abertura de filial')],
  ['cons','Registro no conselho de classe','Se a nova atividade exige.',v=>tem(v,'muda','Atividades'),1],['alv','Alvará atual','Para atualizar na Prefeitura.',0,1]],
 dp:[rgd,res,cas],
 p:[[C,'Enviar dados e documentos','Informe todos os sócios: quem fica, quem entra e quem sai.'],
  [E,'Conferir a situação da empresa','Comparar contrato, cartão CNPJ e certidão simplificada. Resolver divergências antes de alterar.'],
  [E,'Avaliar o efeito nos impostos','Nova atividade ou novo sócio pode mudar o anexo ou impedir o Simples.'],
  [E,'Verificar imposto na transferência de quotas','Venda com lucro pode gerar ganho de capital. Doação pode gerar ITD.',v=>tem(v,'muda','Saída de sócio ou venda de quotas')],
  [E,'Pedir a viabilidade','Necessária para mudança de nome, endereço, atividade, tipo de empresa e filial.',v=>['Nome empresarial','Endereço','Atividades','Tipo da empresa','Abertura de filial'].some(x=>tem(v,'muda',x))],
  [E,'Preencher o DBE na Redesim','Marcar todos os eventos da alteração de uma vez.'],
  [E,'Redigir a alteração com consolidação','Conferir soma das quotas, capital, administração e cláusulas que continuam valendo.'],
  [C,'Ler e aprovar a minuta','Confira tudo antes de assinar.'],
  [E,'Emitir a taxa da JUCERJA','Conferir o valor na tabela vigente e guardar o comprovante.'],
  [C,'Assinar digitalmente','Assinam os sócios atuais, quem entra e quem sai. A conta gov.br precisa ser prata ou ouro.'],
  [E,'Protocolar na JUCERJA','Em até 30 dias da assinatura. Se vier exigência, corrigir e reapresentar.'],
  [E,'Conferir o novo cartão CNPJ','Nome, endereço, CNAEs e quadro de sócios.'],
  [E,'Atualizar Prefeitura, Estado e licenças','Inscrição municipal, inscrição estadual, alvará, Bombeiros e Vigilância, no que couber.'],
  [E,'Atualizar notas, eSocial e procurações','Novo administrador precisa de nova procuração.'],
  [C,'Trocar o certificado digital, se preciso','Quando muda o nome empresarial ou o responsável no CNPJ.',v=>tem(v,'muda','Nome empresarial')||tem(v,'muda','Administrador')],
  [C,'Avisar banco, maquininha e fornecedores','Leve o contrato alterado e o novo cartão CNPJ.'],
  [E,'Entregar a pasta final','Alteração registrada, CNPJ atualizado e licenças.']]},
'alteracao-mei':{t:'Alteração de MEI',d:'Dados do MEI ou passagem para ME',s:'alt',mei:1,
 g:[['O MEI hoje',cad],['O que vai mudar',[['muda','Marque tudo que muda','m',['Endereço','Atividades','Telefone ou e-mail','Forma de atuação','Passar de MEI para ME']],
   ...local.map(c=>[c[0],c[1].replace('da empresa','novo'),c[2],c[3],v=>tem(v,'muda','Endereço'),c[5],c[6]]),
   ['ativi','Atividades que entram','a',0,v=>tem(v,'muda','Atividades')],['ativs','Atividades que saem','a',0,v=>tem(v,'muda','Atividades'),1],['cont','Novo telefone ou e-mail','t',0,v=>tem(v,'muda','Telefone ou e-mail')],['forma','Nova forma de atuação','t',0,v=>tem(v,'muda','Forma de atuação')],
   ['mot','Por que vai deixar de ser MEI','s',['Faturamento passou do limite','Vou contratar mais de um funcionário','Vou ter sócio','Atividade não permitida','Outro motivo'],v=>tem(v,'muda','Passar de MEI para ME')],['fata','Faturamento acumulado no ano (R$)','t',0,v=>tem(v,'muda','Passar de MEI para ME')],['obs','Outras informações','a',0,0,1]]]],
 dc:[['ccmei','Certificado CCMEI','Se não tiver, digite o CNPJ.'],['iptud','IPTU do novo endereço',iptud[2],v=>tem(v,'muda','Endereço')],['loc',loc[1],loc[2],v=>tem(v,'muda','Endereço')&&v.imovel!='Próprio'],['fatd','Notas emitidas ou relatório de vendas do ano','Para calcular a data em que sai do MEI.',v=>tem(v,'muda','Passar de MEI para ME')]],
 dp:[rgd,res],
 p:[[C,'Enviar dados e documentos','Marque tudo que muda, para resolver em um pedido só.'],
  [E,'Conferir pendências','Guias DAS em aberto e declarações anuais não entregues.'],
  [E,'Conferir a nova atividade e o novo endereço','A atividade precisa estar na lista do MEI e ser permitida no local.',v=>tem(v,'muda','Endereço')||tem(v,'muda','Atividades')],
  [C,'Fazer a atualização no Portal do Empreendedor','É gratuita e usa a conta gov.br prata ou ouro. O contador orienta.',v=>!v.muda||v.muda.some(x=>x!='Passar de MEI para ME')],
  [E,'Baixar o novo CCMEI e o cartão CNPJ','Conferir se a mudança entrou.'],
  [E,'Calcular a data de saída do MEI','Depende do motivo e do quanto o faturamento passou do limite. Pode ser retroativa.',v=>tem(v,'muda','Passar de MEI para ME')],
  [E,'Comunicar o desenquadramento','No Portal do Simples Nacional.',v=>tem(v,'muda','Passar de MEI para ME')],
  [E,'Atualizar o registro na JUCERJA','Ajustar nome, capital e porte. Se entrar sócio, transformar em Limitada.',v=>tem(v,'muda','Passar de MEI para ME')],
  [E,'Iniciar a rotina de ME','Certificado digital, DAS pelo PGDAS-D, pró-labore e contabilidade mensal.',v=>tem(v,'muda','Passar de MEI para ME')],
  [E,'Atualizar Prefeitura, Estado e emissor de notas','Inscrições, licenças e cadastro da NFS-e.'],
  [C,'Avisar banco e maquininha','Envie o certificado atualizado.']]},
'baixa-me':{t:'Baixa de ME ou EPP',d:'Encerramento da empresa',s:'bai',
 g:[['A empresa',[...cad,nat,['par','A empresa está','s',['Funcionando','Parada']],['dt','Data em que parou ou vai parar','d'],['func','Tem funcionário registrado?','s',SN],['est','Tem estoque, veículo, máquina ou imóvel?','s',SN],['estq','Quais bens e para onde vão','a',0,v=>v.est=='Sim'],
   ['div','Tem dívida ou parcelamento?','s',['Sim','Não','Não sei']],['divq','Quais dívidas','a',0,v=>v.div=='Sim'],['nota','Falta emitir ou receber alguma nota?','s',SN],['livro','Quem vai guardar os livros e documentos','t'],['obs','Outras informações','a',0,0,1]]]],
 dc:[ctr,cartao,['ie','Inscrição municipal, estadual e alvará','O que tiver.',0,1],['ext','Extratos bancários do ano','Para fechar a contabilidade.'],['bensd','Documentos dos bens ou lista do estoque','Nota fiscal, documento do veículo ou inventário.',v=>v.est=='Sim'],['folha','Documentos dos funcionários','Fichas de registro, últimas folhas e férias.',v=>v.func=='Sim'],['divd','Notificações e parcelamentos','Cartas da Receita, PGFN, Estado, Prefeitura ou bancos.',v=>v.div!='Não',1]],
 dp:[rgd,res],
 p:[[C,'Enviar dados e documentos','Informe todos os sócios e a data de encerramento.'],
  [E,'Levantar pendências','Receita, PGFN, FGTS, Estado, Prefeitura e declarações em atraso.'],
  [E,'Explicar o efeito das dívidas','A empresa pode ser baixada com débito, mas a cobrança pode passar para titular, sócios e administradores.'],
  [E,'Fazer as rescisões','Verbas, FGTS, eSocial e baixa na carteira.',v=>v.func!='Não'],
  [C,'Vender ou destinar estoque e bens','Tudo com nota fiscal antes da baixa.',v=>v.est!='Não'],
  [C,'Emitir as últimas notas','Depois da baixa a empresa não emite mais nota.'],
  [E,'Fechar o balanço de encerramento','Apurar o que cada sócio recebe e os impostos finais.'],
  [E,'Redigir o ato de extinção','Distrato para Limitada com sócios, ato de extinção para Limitada com um sócio só, requerimento para Empresário Individual.'],
  [E,'Preencher o DBE de baixa','A data de extinção deve ser a mesma do ato.'],
  [C,'Assinar digitalmente','Todos os sócios, com gov.br prata ou ouro ou certificado digital.'],
  [E,'Protocolar na JUCERJA','Conferir se há taxa na tabela vigente. Se vier exigência, corrigir e reapresentar.'],
  [E,'Conferir a certidão de baixa do CNPJ','Guardar uma cópia na pasta.'],
  [E,'Baixar inscrições, alvará e licenças','Estado, Prefeitura, Bombeiros, Vigilância e conselho de classe.'],
  [E,'Entregar as declarações de encerramento','No Simples, PGDAS-D e DEFIS de situação especial. Nos demais regimes, ECD, ECF, DCTFWeb e EFD, no que couber.'],
  [C,'Encerrar conta, maquininha e contratos','Só depois de pagar os impostos finais.'],
  [C,'Informar no Imposto de Renda','Baixar as quotas e declarar o que recebeu.'],
  [C,'Guardar os documentos','Pelo menos 5 anos. Documentos de funcionários e do INSS por mais tempo.']]},
'baixa-mei':{t:'Baixa de MEI',d:'Encerramento do MEI',s:'bai',mei:1,
 g:[['O MEI',[...cad,['dt','Data em que parou ou vai parar','d'],['func','Tem funcionário registrado?','s',SN],['fata','Faturamento do ano até agora (R$)','t'],['das','Tem DAS em atraso?','s',['Sim','Não','Não sei']],['nota','Falta emitir alguma nota?','s',SN],['obs','Outras informações','a',0,0,1]]]],
 dc:[['ccmei','Certificado CCMEI','Se não tiver, digite o CNPJ.',0,1],['fatd','Notas emitidas ou relatório de vendas do ano','Usado na declaração de extinção.'],['folha','Documentos do funcionário','Registro, folhas e férias.',v=>v.func=='Sim']],
 dp:[rgd],
 p:[[C,'Enviar dados e documentos','Inclua o faturamento do ano, mesmo que seja zero.'],
  [E,'Levantar DAS e declarações em atraso','A baixa pode ser feita com dívida, mas ela continua no CPF do titular.'],
  [E,'Fazer a rescisão do funcionário','Verbas, FGTS e eSocial.',v=>v.func!='Não'],
  [C,'Emitir as últimas notas','Depois da baixa não dá mais.'],
  [C,'Confirmar que quer mesmo encerrar','A baixa não pode ser desfeita. Para voltar, é preciso abrir outro CNPJ.'],
  [C,'Pedir a baixa no Portal do Empreendedor','É gratuita e usa a conta gov.br. O contador orienta.'],
  [E,'Baixar o certificado de baixa','Guardar na pasta com a certidão do CNPJ.'],
  [E,'Entregar a DASN-SIMEI de extinção','Baixa de janeiro a abril: até o fim de junho. Baixa de maio a dezembro: até o fim do mês seguinte.'],
  [C,'Pagar ou parcelar as guias que restarem','Inclusive a do mês da baixa.'],
  [E,'Baixar inscrição municipal, estadual e licenças','O que existir.'],
  [C,'Encerrar conta PJ e maquininha','Depois de receber as últimas vendas.']]}
};

/* ===== Regras ===== */
const D=()=>S[P.tipo], vis=(l,v)=>l.filter(c=>!c[4]||c[4](v)), visd=(l,v)=>l.filter(d=>!d[3]||d[3](v));
const so=()=>D().mei||/^Sozinho/.test(P.v.tipo||'')||/um sócio|Individual/.test(P.v.nat||'')&&D().s=='bai';
const pess=()=>so()?P.pes.slice(0,1):P.pes;
const nomeP=(x,i)=>x.nome||(D().mei?'Titular':'Sócio '+(i+1));
const cheio=x=>Array.isArray(x)?x.length>0:!!String(x??'').trim();
const passos=()=>D().p.filter(x=>!x[3]||x[3](P.v));
const docs=()=>[...visd(D().dc,P.v).map(d=>({k:'e_'+d[0],d,g:'Da empresa'})),...pess().flatMap((x,i)=>visd(D().dp,x).map(d=>({k:x.k+'_'+d[0],d,g:nomeP(x,i)})))];
const temDoc=k=>(P.docs[k]||[]).length>0||cheio(P.txt[k]);
const govRuim=x=>cheio(x)&&!/^(Ouro|Prata)$/.test(x), pend=(c,x)=>!c[5]&&(!cheio(x)||c[0]=='gov'&&govRuim(x));
const falta=()=>[...D().g.flatMap(([,c])=>vis(c,P.v)).filter(c=>!c[5]&&!cheio(P.v[c[0]])).map(c=>c[1]),
 ...pess().flatMap((x,i)=>vis(pessoa(D().mei,D().s),x).filter(c=>pend(c,x[c[0]])).map(c=>nomeP(x,i)+': '+(c[0]=='gov'?'conta gov.br em nível prata ou ouro':c[1]))),
 ...docs().filter(o=>!o.d[4]&&!temDoc(o.k)).map(o=>o.g+': '+o.d[1])];
const total=()=>D().g.flatMap(([,c])=>vis(c,P.v)).filter(c=>!c[5]).length+pess().reduce((n,x)=>n+vis(pessoa(D().mei,D().s),x).filter(c=>!c[5]).length,0)+docs().filter(o=>!o.d[4]).length;
const dv=(n,ps)=>{let s=0;ps.forEach((p,i)=>s+=n[i]*p);const r=s%11;return r<2?0:11-r};
const cpfOk=s=>{const n=s.replace(/\D/g,'');return n.length==11&&!/^(\d)\1+$/.test(n)&&dv(n,[10,9,8,7,6,5,4,3,2])==n[9]&&dv(n,[11,10,9,8,7,6,5,4,3,2])==n[10]};
/* CNPJ aceita letras (formato alfanumérico) */
const cnpjOk=s=>{const t=s.toUpperCase().replace(/[^0-9A-Z]/g,'');if(!/^[0-9A-Z]{12}\d\d$/.test(t)||/^(.)\1+$/.test(t))return false;const n=[...t].map(c=>c.charCodeAt(0)-48);return dv(n,[5,4,3,2,9,8,7,6,5,4,3,2])==n[12]&&dv(n,[6,5,4,3,2,9,8,7,6,5,4,3,2])==n[13]};
const erro=(t,v)=>!v?'':t=='cpf'&&!cpfOk(v)?'Confira o CPF, os números não batem.':t=='cnpj'&&!cnpjOk(v)?'Confira o CNPJ, os números não batem.':t=='email'&&!/^\S+@\S+\.\S+$/.test(v)?'Confira o e-mail.':'';
const masc=(t,v)=>t=='cpf'?v.replace(/\D/g,'').slice(0,11).replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2'):v;

const campo=(c,v,pre)=>{const id=pre+c[0],x=v[c[0]],a=`id="${id}" data-c="${id}" data-t="${c[2]}"${c[7]?` placeholder="${esc(c[7])}"`:''}`,r=`<label for="${id}">${esc(c[1])}${c[5]?' <span class="mut">(opcional)</span>':''}</label>${c[6]&&c[2]!='a'?`<span class="mut sm">${c[6]}</span>`:''}`;
 if(c[2]=='m')return`<div class="cp l"><span class="rt">${c[1]}</span>${c[3].map((o,i)=>`<label class="ck"><input type="checkbox" id="${id}_${i}" data-m="${id}" value="${o}" ${(x||[]).includes(o)?'checked':''}>${o}</label>`).join('')}</div>`;
 if(c[2]=='s')return`<div class="cp">${r}<select ${a}><option value="">Escolha</option>${c[3].map(o=>`<option ${o==x?'selected':''}>${o}</option>`).join('')}</select>${c[0]=='gov'&&govRuim(x)?'<span class="err sm">Suba a conta para prata ou ouro no aplicativo gov.br antes de continuar. Se tiver dificuldade, fale com o contador.</span>':''}</div>`;
 if(c[2]=='a')return`<div class="cp l">${r}${c[6]?`<div class="lado"><textarea ${a}>${esc(x)}</textarea><p class="nota">${c[6]}</p></div>`:`<textarea ${a}>${esc(x)}</textarea>`}</div>`;
 const ty={d:'date',tel:'tel',email:'email'}[c[2]]||'text';
 return`<div class="cp">${r}<input type="${ty}" ${a} ${c[2]=='cpf'?'inputmode="numeric"':''} autocomplete="off" value="${esc(x)}"><span class="err sm" id="${id}_e">${erro(c[2],x)}</span></div>`};

/* ===== Arquivos ===== */
async function trata(f){
 if(f.type=='application/pdf'||/\.pdf$/i.test(f.name)){if(f.size>25e6)throw Error('Este PDF passa de 25 MB. Anexe um menor.');return{n:f.name,t:'application/pdf',b:await f.arrayBuffer()}}
 const u=URL.createObjectURL(f);try{const im=new Image();await new Promise((ok,ruim)=>{im.onload=ok;im.onerror=()=>ruim(Error('Não consegui abrir este arquivo. Use foto (JPG ou PNG) ou PDF.'));im.src=u});
 const e=Math.min(1,2000/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*e);c.height=Math.round(im.naturalHeight*e);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
 const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.84));if(!b)throw Error('Não consegui ler a foto. Tente de novo.');return{n:f.name,t:'image/jpeg',b:await b.arrayBuffer()}}finally{URL.revokeObjectURL(u)}}


const nomeProc=p=>p.v.razao||p.v.n1||p.pes[0]?.nome||p.cliente||'Sem nome';
const fone=s=>{const n=String(s??'').replace(/\D/g,'');return n.length>=12&&n.startsWith('55')?n:'55'+n};
const dia=s=>new Date(s).toLocaleDateString('pt-BR'), hora=s=>new Date(s).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'});
const novaChave=()=>'p'+Math.random().toString(36).slice(2,8);
/* O que vem do banco foi digitado por outra pessoa: aqui só passa o formato esperado. */
function limpa(d){d=d&&typeof d=='object'?d:{};const ob=x=>x&&typeof x=='object'&&!Array.isArray(x)?x:{},val=x=>Array.isArray(x)?x.filter(y=>typeof y=='string').slice(0,30):typeof x=='string'?x:'';
 const campos=x=>Object.fromEntries(Object.entries(ob(x)).filter(([k])=>/^\w+$/.test(k)).map(([k,y])=>[k,val(y)]));
 const pes=(Array.isArray(d.pes)?d.pes:[]).slice(0,30).filter(x=>x&&/^p\w{1,12}$/.test(x.k)).map(campos);
 const docs=Object.fromEntries(Object.entries(ob(d.docs)).filter(([k,l])=>/^\w+$/.test(k)&&Array.isArray(l)).map(([k,l])=>[k,l.filter(f=>f&&typeof f.p=='string').map(f=>({n:String(f.n||'arquivo'),t:f.t=='application/pdf'?f.t:'image/jpeg',p:f.p}))]));
 return{v:campos(d.v),pes:pes.length?pes:[{k:novaChave(),nac:'Brasileira'}],docs,txt:campos(d.txt),lgpd:d.lgpd===true}}
const conecta=cliente=>{const c=window.CONFIG||{},k=String(c.chave||'');let papel='';try{papel=JSON.parse(atob(k.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role}catch(e){}
 if(/^sb_secret_/.test(k)||papel=='service_role')throw Error('ATENÇÃO: a chave no config.js é a secreta. Troque pela chave pública (publishable) e gere outra secreta no Supabase, porque esta ficou exposta.');
 if(!/^https?:\/\//.test(c.url||'')||!k||/COLE/.test(c.url+k))throw Error('Falta preencher o arquivo config.js com o endereço e a chave pública do Supabase.');
 return supabase.createClient(c.url.trim().replace(/\/+$/,''),k.trim(),{auth:cliente?{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:'cliente'}:{detectSessionInUrl:false,storageKey:'painel-legalizacao'}})};
const copia=async(t,b)=>{const o=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copiado'}catch(e){b.textContent='Não copiou'}setTimeout(()=>b.textContent=o,1500)};
/* ===== PDF ===== */
const lat=s=>String(s??'').normalize('NFC').replace(/[\u2010-\u2015]/g,'-').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[^\x20-\x7e\xa0-\xff]/g,' ');
const mostra=(c,x)=>c[0]=='gov'&&govRuim(x)?x+' (PENDENTE: precisa ser prata ou ouro)':Array.isArray(x)?x.join(', '):c[2]=='d'&&x?x.split('-').reverse().join('/'):x;
const ehAtiv=c=>c[0]=='ativ'||c[0]=='ativi';
async function gera(le){const {PDFDocument,StandardFonts,rgb}=PDFLib,d=await PDFDocument.create(),N=await d.embedFont(StandardFonts.Helvetica),B=await d.embedFont(StandardFonts.HelveticaBold),az=rgb(.07,.25,.88),pr=rgb(.05,.05,.08),W=595,H=842,M=48,ruim=[];let pg,y;
 const nova=()=>{pg=d.addPage([W,H]);y=H-M},cabe=n=>{if(y-n<M)nova()};
 const quebra=(s,f,z,w)=>String(s??'').split(/\r?\n/).flatMap(par=>{const o=[];let l='';for(let p of lat(par).split(/\s+/)){while(f.widthOfTextAtSize(p,z)>w){let n=p.length;while(n>1&&f.widthOfTextAtSize(p.slice(0,n),z)>w)n--;if(l){o.push(l);l=''}o.push(p.slice(0,n));p=p.slice(n)}const t=l?l+' '+p:p;if(f.widthOfTextAtSize(t,z)>w){o.push(l);l=p}else l=t}o.push(l);return o});
 const esc1=(s,f=N,z=11,c=pr,x=M,w=W-2*M)=>{for(const l of quebra(s,f,z,w)){cabe(z*1.45);y-=z*1.45;pg.drawText(l,{x,y,size:z,font:f,color:c})}};
 const tit=s=>{cabe(60);y-=14;esc1(s,B,14,az);y-=4},par=(a,b)=>{cabe(34);esc1(a,B,9.5);esc1(b||'Não informado',N,11);y-=4};
 nova();esc1(D().t,B,22,az);esc1(nomeProc(P),B,14);esc1('Gerado em '+new Date().toLocaleString('pt-BR'),N,10);
 for(const[t,c]of D().g){tit(t);vis(c,P.v).forEach(x=>{par(x[1],mostra(x,P.v[x[0]]));if(ehAtiv(x)&&cheio(P.cnaes))par('CNAEs definidos pelo escritório',P.cnaes)})}
 pess().forEach((x,i)=>{tit((so()?'Titular: ':'Sócio: ')+nomeP(x,i));vis(pessoa(D().mei,D().s),x).forEach(c=>par(c[1],mostra(c,x[c[0]])))});
 tit('Documentos');docs().forEach(o=>par(o.g+': '+o.d[1],[(P.docs[o.k]||[]).length?(P.docs[o.k].length+' arquivo(s) nas páginas seguintes'):'',cheio(P.txt[o.k])?'Digitado: '+P.txt[o.k]:''].filter(Boolean).join('\n')||(o.d[4]?'Opcional, não enviado':'FALTA ENVIAR')));
 tit('Etapas');passos().forEach((x,i)=>esc1(`[${P.ok[x[1]]?'X':'  '}] ${i+1}. ${x[1]} (${x[0]})`,N,10.5));
 if(P.lgpd){y-=10;esc1('O cliente autorizou o uso destes dados e documentos somente para este serviço.',N,9.5)}
 for(const o of docs())for(const f of P.docs[o.k]||[]){const r=lat(o.g+' - '+o.d[1]);
  try{f.b=await le(f);if(f.t=='application/pdf'){const s=await PDFDocument.load(f.b),ps=await d.copyPages(s,s.getPageIndices());ps.forEach(q=>d.addPage(q))}
  else{const im=await d.embedJpg(f.b);nova();esc1(r,B,12,az);const h=y-M-10,e=Math.min((W-2*M)/im.width,h/im.height,1.5);pg.drawImage(im,{x:(W-im.width*e)/2,y:y-10-im.height*e,width:im.width*e,height:im.height*e})}}
  catch(e){ruim.push(o.d[1]+' ('+f.n+')');nova();esc1(r,B,12,az);esc1('O arquivo '+f.n+' não entrou neste PDF. Baixe pelo painel.')}}
 const slug=lat(D().t+' '+nomeProc(P)).replace(/[^0-9A-Za-zÀ-ÿ ]/g,'').replace(/\s+/g,' ').trim().slice(0,80);
 return{f:new File([await d.save()],slug+'.pdf',{type:'application/pdf'}),ruim}}

