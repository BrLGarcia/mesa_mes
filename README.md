# Mesa & Mês

Aplicação de planejamento familiar e comparação de preços. O site pode ser publicado gratuitamente no GitHub Pages; o banco compartilhado usa o plano gratuito do Supabase, sujeito a limites, pausas e mudanças de plano do provedor. Não há serviço pago habilitado pelo projeto.

## Usar localmente

Para abrir a aplicação, dê duplo clique em `iniciar-app.bat` ou abra a pasta no terminal e execute `py -3 local_server.py`. O servidor usa apenas a biblioteca padrão do Python, escuta somente neste computador (`127.0.0.1:8765`) e abre a aplicação no navegador. Encerre com `Ctrl+C`.

O servidor local é necessário para consultar e ler os encartes do Tinti. No GitHub Pages, a consulta automática do Tinti fica indisponível porque Pages só hospeda arquivos estáticos; os preços já publicados no banco continuam visíveis.

Os dados da família (idades, renda, classe e benefícios) e ofertas ainda não publicadas ficam no armazenamento local do navegador. O banco compartilhado guarda somente registros públicos de preço, produto, loja, datas e fontes. Use **Apagar meus dados** para remover dados deste navegador; isso não apaga registros públicos do banco.

Para permitir geolocalização, abra a página em `localhost` ou em um endereço HTTPS e autorize o acesso. Alternativamente, informe as coordenadas manualmente. A posição só é consultada no OpenStreetMap quando você solicita uma busca; não é salva pela aplicação.

## Lista sugerida de compras

A tabela separa tipo, categoria, item, marca, tamanho/embalagem, quantidade mensal, valor unitário, estabelecimento/data, total estimado e observação. Marca e embalagem vêm da cotação selecionada; se a fonte não informa esses dados ou o produto não foi encontrado, os campos ficam vazios e a observação sinaliza isso.

A composição inclui os 13 produtos da [cesta básica pesquisada pelo DIEESE](https://www.dieese.org.br/cesta/) para São Paulo: carne bovina (6 kg), leite (7,5 l), feijão (4,5 kg), arroz (3 kg), farinha de trigo (1,5 kg), batata (6 kg), tomate (9 kg), pão francês (6 kg), café em pó (600 g), banana (90 unidades), açúcar (3 kg), óleo (900 ml) e manteiga (750 g). As quantidades são referências mensais por trabalhador, conforme a [metodologia do DIEESE](https://www.dieese.org.br/metodologia/metodologiaCestaBasica2016.pdf); a aplicação as escala pelo seu fator familiar de equivalência adulta, então o total é uma estimativa de planejamento, não uma reprodução do cálculo oficial do DIEESE.

Macarrão, frango, ovos, outros legumes/frutas, sabonete, creme dental e detergente foram mantidos como complementos editáveis; não fazem parte dos 13 produtos dessa cesta de referência. Os itens sem cotação vigente ficam sem valor e mostram “Não encontrado”. Quando a unidade observada não corresponde à referência mensal — por exemplo, banana cotada por kg e cesta expressa em unidades — o preço da fonte aparece, mas não se calcula total para evitar uma conversão inventada.

## Ponto de referência e estabelecimentos próximos

A localização é o primeiro passo funcional da página. O usuário pode informar município/endereço, usar a localização do aparelho ou digitar coordenadas. A busca envia o ponto para o OpenStreetMap somente mediante ação explícita e permite raio de até 40 km. O aplicativo não fixa o centro em uma única cidade nem salva localização no perfil familiar. Farmácias e perfumarias são excluídas dos resultados alimentares.

As distâncias são em linha reta. Os cartões têm links para o Maps e, quando há registro correspondente, para o objeto do OpenStreetMap. A busca dinâmica consulta supermercados, mercados, mercearias, padarias, açougues e outros estabelecimentos alimentares no raio escolhido, remove duplicatas por objeto e não aplica teto artificial de 500 resultados. Em caso de falha, tenta até três instâncias públicas do Overpass. Os cartões mostram site e redes sociais quando esses campos estão cadastrados no OSM, além de uma busca externa por ofertas; isso não comprova que o canal seja oficial nem que publique preços. O OSM não é um inventário comercial completo: registros podem faltar, estar duplicados ou desatualizados, e o serviço pode estar indisponível. Confirme endereço, funcionamento, canal, preço, unidade e validade diretamente com a loja. Dados © colaboradores do OpenStreetMap, sob licença ODbL 1.0. As pesquisas do Maps foram consultadas em 27/11/2026.

Em 30/11/2026, foram adicionados à área de canais regionais o Bretas (folhetos e e-commerce oficiais; folhetos dependem de seleção regional e não foi confirmada oferta para a unidade de Poços de Caldas), o Sempre Vale (página oficial de ofertas e referências a PDFs, sem extração automatizada de preços/validade na consulta) e o Supermercado Sanjoanense (Facebook com posts antigos indexados; nenhuma oferta atual confirmada). Esses links orientam a conferência manual e não alimentam o comparativo. Só devem virar cotações após checagem direta do produto, preço, unidade, loja e validade.

## Publicar no GitHub Pages e configurar o banco

1. Crie um projeto Supabase no plano gratuito e execute [`supabase/schema.sql`](./supabase/schema.sql) no SQL Editor.
2. Em **Authentication → Users**, crie a conta do administrador. Copie o UUID do usuário e execute no SQL Editor `insert into public.app_admins (user_id) values ('UUID_DO_ADMIN');`.
3. Crie um repositório público no GitHub e publique os arquivos do projeto. O workflow [pages.yml](./.github/workflows/pages.yml) prepara o site e o publica no GitHub Pages quando houver atualização na branch `main`.
4. No repositório, defina a variável de Actions `SUPABASE_URL` com a URL do projeto e o secret `SUPABASE_ANON_KEY` com a chave pública `anon`/publishable. Em **Settings → Pages**, selecione **GitHub Actions** como origem.
5. Após o deploy, entre no app com a conta administradora e use **Publicar ofertas deste aparelho** para inserir no banco os snapshots e registros locais que desejar compartilhar.

O banco permite leitura pública e inserção somente para UUIDs cadastrados em `app_admins`; não há política de atualização ou exclusão, para preservar o histórico. O botão de publicar é uma ação explícita e não envia os dados familiares. Nunca coloque a chave `service_role` no aplicativo, no GitHub ou no navegador. `supabase-config.js` contém valores vazios no código-fonte; o workflow injeta as configurações de publicação no artefato do Pages.

O plano gratuito do Supabase pode impor limites, pausar projetos inativos ou mudar suas condições. Monitore o uso no painel do provedor para evitar cobranças; o projeto não habilita upgrade automático.

## Preços e estabelecimentos

O comparativo mantém uma linha para cada item sugerido e cria colunas somente para estabelecimentos que possuem uma cotação incorporada ou pública. Quando o banco está configurado, as ofertas públicas são carregadas do Supabase; cotações sem sincronização permanecem locais. Células sem cotação confirmada ficam vazias; nenhuma ausência é substituída por estimativa.

### Tinti Superatacado

**Buscar / atualizar Tinti** consulta até 12 encartes mais recentes listados no site oficial, sem aplicar a janela de 15 dias às ofertas do site. As imagens são lidas com OCR em português no navegador para identificar validade. Preços de encartes vencidos podem ser adicionados e aparecem como históricos no comparativo, mas não entram no orçamento de ofertas vigentes. Se a validade não for lida, confira a imagem antes de confirmar. Os candidatos aparecem em uma tabela com item/descrição, marca, tamanho, valor, data do arquivo, validade, confiança do OCR e link da fonte. Campos que o OCR não identifica ficam em branco; não são inferidos.

A biblioteca OCR e o modelo de português são baixados de CDNs públicos somente ao iniciar a leitura. O processamento ocorre no navegador; imagens, dados familiares e cotações não são enviados a esses provedores. O serviço local acessa apenas `tintisuperatacado.com.br` e encaminha os encartes para o navegador. Não há API paga.

A consulta do Tinti é uma das integrações, não uma cobertura automática de todas as lojas. Estabelecimentos sem uma fonte pública legível ou ainda sem integração permanecem sem preço no comparativo. As cotações confirmadas guardam a referência ao encarte oficial. Consulte também as páginas oficiais do [Tinti](https://www.tintisuperatacado.com.br/#ofertas), [Facebook](https://www.facebook.com/tintisuperatacado/) e [Instagram](https://www.instagram.com/tintisuperatacado/).

Para Instagram e Facebook, a regra prevista é aceitar apenas posts cuja data verificada esteja dentro da janela de sete dias corridos. Nesta consulta, as páginas públicas não expuseram um feed estável com datas, textos e imagens para coleta automática. A [listagem Android localizada para o pacote `br.com.hrtech.hrcrm.tintiatacarejo`](https://play.google.com/store/apps/details?id=br.com.hrtech.hrcrm.tintiatacarejo) exibe a marca “Clube Saito” e não documenta uma API pública de preços; integração exige confirmar o app correto e obter API/exportação autorizada da Tinti/HR Tech. O Mesa & Mês não armazena senhas nem contorna login. O convite de WhatsApp, por si só, não autoriza a leitura automatizada do grupo; qualquer coleta depende de participação e autorização dos administradores e membros.

As regras por origem também são apresentadas na aplicação: uma cotação observada fica vigente por até sete dias corridos, limitada por uma validade da fonte mais curta; Instagram/Facebook exigem data comprovada de publicação dentro da janela; o app requer consulta por prefixo de três letras com autorização oficial; WhatsApp exige origem/validade da oferta e consentimento para qualquer forma de coleta.

### Snapshot público: Supermercado Fonseca

Em 27/11/2026 foram consultadas as páginas públicas de destaques e coleções do [site oficial](https://www.supermercadosfonseca.com.br/). Os preços encontrados para a lista familiar foram adicionados como cotações datadas, com links para os produtos e o anúncio/embalagem original. Quando o produto era vendido em embalagem de tamanho explícito, o preço foi normalizado para a unidade da lista (kg ou dúzia), mantendo a descrição e o preço anunciado visíveis para conferência.

Esse snapshot não é atualização automática: o site informa que preços e condições online são exclusivos para internet, válidos durante o dia e sujeitos a alterações e disponibilidade. As cotações vencem ao fim do dia consultado; depois aparecem como históricas e não entram no orçamento vigente. Os produtos não localizados continuam sem cotação, sem valores estimados.

Preços inseridos no comparativo (normalizados; a embalagem e o valor original ficam nos detalhes da oferta):

- Arroz Fonseca Tipo 1: R$ 4,18/kg (pacote de 5 kg por R$ 20,90); feijão carioca Fonseca: R$ 9,45/kg (2 kg por R$ 18,90).
- Frango: coxa Sadia R$ 15,98/kg, filezinho de peito Sadia R$ 23,90/kg e frango a passarinho Seara R$ 21,49/kg.
- Ovos: Naturegg com 10 por R$ 14,49 (R$ 17,39/dúzia) e ovo caipira Naturegg com 20 por R$ 27,90 (R$ 16,74/dúzia).
- Legumes/verduras: batata R$ 4,78/kg; tomate R$ 21,98/kg; tomate grape em bandeja de 500 g por R$ 22,49 (R$ 44,98/kg); tomate grape Kiara de 180 g por R$ 8,99 (R$ 49,94/kg).
- Frutas: laranja pera R$ 3,19/kg e uva branca sem semente Tompson de 500 g por R$ 12,98 (R$ 25,96/kg).

Não foram localizados preços confirmáveis nesta consulta para macarrão, leite, óleo, sabonete, creme dental e detergente; esses itens permanecem sem valor no comparativo.

### Encarte público: Solar Supermercados

Em 27/11/2026 foi consultada a seção de ofertas do [site oficial do Solar](https://solarsupermercados.com.br/), selecionando a opção regional “Santa Rosa de Viterbo e São José do Rio Pardo”. O [encarte Black Friday de 27 a 29/11/2026](https://solarsupermercados.com.br/wp-content/uploads/2026/11/BLACK-FRIDAY-27-A-29-NOV.pdf) informa que as ofertas são válidas para toda a rede, ou enquanto durarem os estoques. A referência local é a Loja 5, na Rua Dr. Neje Farah, 333 — Bela Vista, São José do Rio Pardo.

Os preços abaixo foram transcritos manualmente do encarte e normalizados para a unidade-base comparável; o preço da embalagem anunciado também está nos detalhes da oferta:

- Arroz tipo 1 Madrinha: R$ 4,00/kg (5 kg por R$ 19,99); feijão carioca Da Cesta: R$ 6,25/kg (2 kg por R$ 12,49).
- Macarrão sêmola Dona Benta: R$ 3,98/kg (500 g por R$ 1,99); massa para lasanha Petybon: R$ 17,45/kg (200 g por R$ 3,49).
- Frango: coxa com sobrecoxa R$ 7,89/kg e filé de frango em bife R$ 19,99/kg.
- Hortifruti: cenoura graúda R$ 1,69/kg; tomate R$ 8,99/kg; melancia R$ 1,99/kg; banana nanica R$ 3,99/kg; mamão papaya R$ 4,39/kg; maçã nacional R$ 3,79/kg.
- Higiene e limpeza: lava-louças Limpol 500 ml por R$ 2,19; sabonete Dove 90 g por R$ 3,49.

Trata-se de um snapshot manual, não de uma coleta automática recorrente. As cotações ficam no histórico após 29/11/2026 e deixam de compor o orçamento vigente; os itens sem oferta confirmada, inclusive ovos e leite, permanecem sem preço. Como o encarte não garante disponibilidade na loja no momento da compra, confirme preço e estoque diretamente com o estabelecimento.

### Snapshot público: Pierim Online — São José do Rio Pardo

Em 27/11/2026 foram consultados a [página inicial](https://saojose.pierimonline.com.br/home), resultados de busca e páginas de produto do [catálogo Pierim Online](https://saojose.pierimonline.com.br/). Os itens abaixo tinham preço visível no catálogo; links individuais ficam anexados às cotações no aplicativo. A página do feijão carioca Pierim de 2 kg apresentava preço promocional de R$ 15,89 (normal R$ 19,17), estoque indicado e contador de promoção com término em 30/11/2026. Não foi incluído o lava-louças Limpol, pois aparecia indisponível.

- Arroz Kometudo tipo 1: R$ 5,80/kg (pacote de 5 kg por R$ 29,00); feijão carioca Pierim: R$ 7,95/kg (pacote de 2 kg por R$ 15,89); macarrão Galo Fideos: R$ 7,46/kg (pacote de 500 g por R$ 3,73).
- Frango a passarinho Seara: R$ 18,31/kg; ovos brancos COAG grandes R$ 8,20/dúzia; leite integral Amanhecer R$ 5,24/litro.
- Hortifruti: cenoura R$ 4,31/kg, tomate R$ 21,05/kg, banana nanica R$ 5,82/kg, maçã Gala R$ 9,71/kg, mamão papaya R$ 7,87/kg e melancia R$ 4,74/kg.
- Óleo de soja ABC: R$ 8,70/litro (frasco de 900 ml por R$ 7,83); sabonete Palmolive de 85 g R$ 3,45; creme dental Oral-B 4 em 1 de 70 g R$ 3,73; lava-louças Rajja de 500 ml R$ 2,65.

Esse snapshot é manual e não atualiza os preços automaticamente. Como o catálogo pode mudar preço e disponibilidade sem aviso para a aplicação, os preços consultados ficam ativos somente na data da consulta, exceto a promoção do feijão, cuja página indicava validade até 30/11/2026. Depois, as cotações permanecem no histórico e não entram no orçamento vigente. Os valores por kg/litro/dúzia são normalizados a partir da embalagem e preço visíveis; confirme a oferta no site antes da compra. A cotação online não garante estoque na loja física.

Em 30/11/2026, as páginas dos produtos foram consultadas novamente. O catálogo indicava estoque e os mesmos preços registrados em 27/11 para arroz (R$ 29,00/5 kg), feijão carioca (R$ 15,89/2 kg, ante R$ 19,17), macarrão (R$ 3,73/500 g), frango a passarinho (R$ 18,31/kg), ovos (R$ 8,20/dúzia), leite (R$ 5,24/l), cenoura (R$ 4,31/kg), tomate (R$ 21,05/kg), banana (R$ 5,82/kg), maçã (R$ 9,71/kg), mamão (R$ 7,87/kg), melancia (R$ 4,74/kg), óleo (R$ 7,83/900 ml), sabonete (R$ 3,45), creme dental (R$ 3,73) e detergente (R$ 2,65). A batata, não incluída no snapshot anterior, estava a R$ 8,41/kg.

Em 07/12/2026, o catálogo Pierim mostrava banana nanica em promoção a R$ 4,49/kg (normal R$ 6,47/kg) e batata em promoção a R$ 7,49/kg (normal R$ 8,41/kg), ambas com validade indicada até 08/12/2026. O tomate a granel estava a R$ 21,37/kg sem validade separada informada no catálogo. Essas observações ficam vigentes por até sete dias corridos ou pela validade mais curta da fonte; cotações anteriores permanecem no histórico.

A busca de estabelecimentos usa a API pública do Overpass do OpenStreetMap, sem chave de API ou cobrança. Ela pode falhar se o serviço gratuito estiver indisponível ou demorar; nesse caso, a pré-lista continua visível. O OpenStreetMap é um cadastro comunitário, não uma fonte de preços. Ao clicar em **Pesquisar**, o nome do produto é enviado a uma pesquisa externa do Google.

## Referências e limites

As quantidades dos 13 itens da cesta DIEESE para São Paulo são referências mensais por trabalhador, escaladas pela equivalência familiar do aplicativo. As quantidades dos complementos são sugestões editáveis, não médias oficiais da POF, previsão de gasto nem prescrição nutricional. O perfil A–E é autodeclarado e não é inferido da renda nem usado para presumir hábitos. O indicador de renda apenas compara a renda bruta informada com o orçamento de mercado escolhido; vale-refeição é exibido separadamente.

O aplicativo oferece links para materiais do IBGE/POF, Ministério da Saúde, DIEESE, ABEP e OpenStreetMap. Consulte as metodologias dessas fontes para interpretar seus dados.
