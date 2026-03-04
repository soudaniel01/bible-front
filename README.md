# Mapa da Aliança (Front)

Front-end em React + Vite + TypeScript.

## Configuração de ambiente

Este projeto consome a Auth API definida por `VITE_AUTH_API_URL`.

1. Copie o arquivo de exemplo:

```sh
cp .env.example .env
```

2. Ajuste a URL do backend no `.env`:

```env
VITE_AUTH_API_URL=http://localhost:8080
```

## Rodando localmente

```sh
npm install
npm run dev
```

## Observação sobre CORS (backend)

Para autenticação funcionar com refresh token em cookie HttpOnly, o backend deve:

- Habilitar CORS com `allowCredentials=true`
- Permitir o `origin` do front (ex.: `http://localhost:5173`)
