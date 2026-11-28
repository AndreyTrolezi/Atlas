# Atlas — um mundo de tradições

Aplicativo educacional sobre sete tradições religiosas, feito em HTML, CSS e JavaScript puro. Roda radial, transições, tópicos com imagens, leitura expansível, linhas do tempo, glossário e revisão interativa.

## Publicar na Vercel

1. Na Vercel, escolha **Add New → Project** e importe **AndreyTrolezi/Atlas**.
2. Autorize o acesso da integração Vercel a este repositório privado se solicitado.
3. Mantenha **Root Directory** na raiz, **Framework Preset: Other**, sem comando de build, e **Output Directory: dist**. O `vercel.json` já declara essas configurações.
4. Clique em **Deploy**. Não são necessárias variáveis de ambiente nem banco de dados.

Depois de conectar o GitHub, alterações na branch de produção `main` podem gerar novas publicações automaticamente. O acesso ao GitHub e a autorização de deploy na Vercel são permissões distintas: confira as regras do plano/equipe da Vercel para commits de colaboradores.

## Editar com um colaborador

O colaborador precisa aceitar o convite do GitHub. No repositório, use o lápis para alterações pequenas ou pressione `.` para abrir o editor web. Para trabalhar localmente:

```sh
git clone https://github.com/AndreyTrolezi/Atlas.git
cd Atlas
python -m http.server 8000 --directory dist
```

Abra http://localhost:8000. Não há instalação de dependências ou compilação.

Prefiram criar uma branch, editar e abrir um Pull Request para revisão antes de integrar em `main`. Após a integração, acompanhem o deploy na Vercel. O site original hospedado no ChatGPT é independente: alterações neste repositório não atualizam aquela hospedagem.

## Onde alterar

| Arquivo | Conteúdo |
| --- | --- |
| `dist/index.html` | Estrutura da interface |
| `dist/styles.css` | Cores, layout e responsividade |
| `dist/app.js` | Navegação, símbolos, introduções e resumos dos tópicos |
| `dist/more.js` | Textos do botão Ler mais |
| `dist/context.js` | Contexto, cronologias, glossário, perguntas, revisão e fontes |
| `dist/context-ui.js` | Interações das seções complementares |
| `dist/media.js` | Links do YouTube e galeria por religião |
| `dist/topic-images.js` | Imagens dos oito tópicos de cada religião |
| `dist/images/` | Fotografias e ilustrações locais |
| `dist/GUIA-MIDIAS.txt` | Exemplos para adicionar vídeos, imagens e créditos |

### Adicionar um vídeo

Em `dist/media.js`, localize a religião e adicione links à lista `videos`:

```js
videos: [
  { url: 'https://www.youtube.com/watch?v=ID_DO_VIDEO', title: 'Título do vídeo', description: 'Descrição breve.' }
]
```

Use links reais de vídeos. Os cartões abrem o YouTube em outra aba. As listas iniciais estão vazias para receber a seleção de vocês.

## Créditos e conteúdo

Mantenha autores, fontes e licenças das imagens ao editar. Os créditos são exibidos na interface e estão nos arquivos de mídia. O projeto é introdutório, educativo e não proselitista; preserve o cuidado com a diversidade interna das comunidades.
