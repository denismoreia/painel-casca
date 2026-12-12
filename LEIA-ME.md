# Casca opcional para o Android (PWA) — NÃO é obrigatória

Para que serve
O Chrome do Android só oferece "Instalar app" quando a página tem um manifesto e um service worker. O Apps Script não permite isso.
Esta pasta é uma página pequena (estática) que tem os dois. Ela abre na hora e leva ao seu painel (URL /exec).
Instalada pelo Chrome, o ícone vira um aplicativo de verdade (WebAPK) em vez de um atalho.

O que ela NÃO faz (leia antes de decidir)
- O painel continua rodando no Google Apps Script. O login do Google continua sendo o do painel ("Somente eu").
- Dentro do aplicativo instalado, o painel abre numa janela do Chrome com uma barra no topo (o Android trata o endereço do Google como "fora" do aplicativo). Não é tela cheia sem barra.
- Não envia notificações. Não é garantido que resolva o ícone que não reage aos toques (ver abaixo). Não foi testada num aparelho real.
- É uma dependência fora do Google (hospedagem estática gratuita). Se a hospedagem sair do ar, o ícone deixa de abrir; o link direto do painel continua funcionando.
- A página é pública, mas não contém dados: só o URL do app (que já é protegido pelo login).
- NÃO use iframe para embutir o painel: exigiria deixar o app aberto a qualquer pessoa.

Como publicar de graça (GitHub Pages)
1. Crie uma conta e um repositório público (ex.: painel-casca).
2. Envie todos os arquivos desta pasta (index.html, manifest.webmanifest, sw.js, config.js e a pasta icons).
3. Em Settings > Pages, publique a branch principal. O endereço será https://SEU-USUARIO.github.io/painel-casca/
4. Edite config.js e cole o URL do app da web em EXEC_URL.
5. No Chrome do Android, abra o endereço da casca (uma vez) e use o menu > "Instalar app". Apague o atalho antigo.
6. Toque no ícone novo várias vezes para testar. Anote o que acontecer.

Como saber se vale a pena (teste de 2 minutos, antes de publicar)
O seu sintoma é: o ícone não reage a nenhum toque e abre depois de 5 ou 6 toques. Isso aponta para o atalho/launcher do aparelho, não para o painel.
Teste primeiro, sem criar nada: (1) tire a economia de bateria e libere o início em segundo plano para o Chrome; (2) crie o atalho por outro navegador (Edge, Firefox ou Brave) e compare.
Se o problema sumir, não precisa da casca.

Personalização por cliente
Troque o NOME e a COR em config.js e substitua os arquivos da pasta icons (192, 512 e maskable 512, PNG) pelo logotipo do cliente.
