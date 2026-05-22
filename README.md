# fafa

Site e-commerce estatico com login Google via Google Identity Services.

## Rodar localmente

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Abra:

```text
http://127.0.0.1:4173/
```

## Publicar no GitHub Pages

1. Crie um repositorio no GitHub, por exemplo `fafa`.
2. Envie estes arquivos para o repositorio.
3. No GitHub, acesse **Settings > Pages**.
4. Em **Build and deployment**, escolha:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Salve e aguarde o GitHub gerar a URL.

Para um repositorio chamado `fafa`, a URL geralmente fica assim:

```text
https://SEU_USUARIO.github.io/fafa/
```

## Configurar o Google OAuth para GitHub Pages

No Google Cloud Console, abra o mesmo **ID do cliente OAuth** usado em `script.js`.

Em **Origens JavaScript autorizadas**, adicione apenas a origem, sem o caminho do repositorio:

```text
https://SEU_USUARIO.github.io
```

Se usar dominio proprio, adicione tambem:

```text
https://seudominio.com
```

Para este fluxo de login, **URIs de redirecionamento autorizados** podem ficar vazias.

Enquanto o app estiver em modo de teste, adicione os emails em **Tela de consentimento OAuth > Usuarios de teste**. Para liberar para qualquer usuario, publique o app na tela de consentimento.
