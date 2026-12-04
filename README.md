# prj-ANossaRestaurante

# A Nossa Restaurante

Aplicação web full stack de delivery e gestão de cardápio com frontend em **React (Vite)** e backend em **Python (Flask)** com banco de dados relacional **SQLite**. O frontend é compilado para ficheiros estáticos (`frontend/dist`) e servido pelo próprio Flask, permitindo publicar toda a aplicação num único serviço (como no Render) sob o mesmo domínio[cite: 3].

---

## Tecnologias e Bibliotecas Utilizadas

### Backend (Python)
* **Python 3.12.8** (definido em `runtime.txt` e `render.yaml`)
* **Flask (`3.1.3`)** — servidor web, rotas da API REST (`/api/...`) e entrega do frontend estático
* **itsdangerous (`2.2.0`)** — geração e validação de tokens de sessão assinados (`URLSafeTimedSerializer`)
* **Werkzeug** (instalado com o Flask) — hash e verificação segura de palavras-passe (`generate_password_hash`, `check_password_hash`)
* **sqlite3** (biblioteca padrão do Python) — base de dados relacional local (`anossa.db`)
* **Gunicorn (`23.0.0`)** — servidor WSGI para execução em produção (`Procfile` / Render)[cite: 3]

### Frontend (JavaScript / React)
* **React (`^19.1.0`)** e **React DOM (`^19.1.0`)** — estrutura e montagem da interface
* **Vite (`^6.3.5`)** — servidor de desenvolvimento com proxy para `/api` e build de produção
* **HTML5, CSS3 e JavaScript** — estilização (`estilos.css`) e scripts de interação do cardápio, carrinho, acessibilidade e pedidos (`cardapios.js`, `script.js`)[cite: 3]

---

## Estrutura do Projeto

```text
anossarestaurante_python/
├── app.py                     # API Flask, autenticação, regras de negócio e entrega do frontend
├── produtos_seed.json         # Ementa inicial carregada automaticamente na base de dados na 1.ª execução
├── requirements.txt           # Dependências Python (Flask, gunicorn, itsdangerous)
├── runtime.txt                # Versão do Python (python-3.12.8)
├── Procfile                   # Comando de arranque WSGI (web: gunicorn app:app)
├── render.yaml                # Configuração de build e deploy automático no Render
├── README.md                  # Documentação do projeto
└── frontend/
    ├── index.html             # Página principal do Vite/React
    ├── package.json           # Dependências e scripts do frontend (dev, build, preview)
    ├── vite.config.js         # Configuração do Vite e proxy /api -> [http://127.0.0.1:5000](http://127.0.0.1:5000)
    ├── public/
    │   └── legacy/
    │       ├── cardapios.js   # Dados e lógica auxiliar da ementa
    │       └── script.js      # Interações da interface, carrinho e painel administrativo
    └── src/
        ├── App.jsx            # Componente principal React
        ├── main.jsx           # Ponto de entrada do React
        ├── legacyMarkup.js    # Estrutura HTML encapsulada no React
        └── estilos.css        # Estilos visuais e modo de alto contraste
```
[cite: 3]

---

## Como Inicializar e Executar Localmente

### Pré-requisitos
* **Python 3.10+** (recomendado **3.12.8**)
* **Node.js 18+** e **npm**[cite: 3]

### 1. Configurar e instalar o Backend
Na raiz do projeto (`anossarestaurante_python/`), crie e ative um ambiente virtual e instale as dependências[cite: 3]:

```bash
python -m venv .venv

# Windows (PowerShell / CMD):
.venv\Scripts\activate

# Linux / macOS:
source .venv/bin/activate

pip install -r requirements.txt
```
[cite: 3]

### 2. Compilar o Frontend (React + Vite)
Entre na pasta `frontend`, instale os pacotes e gere os ficheiros de produção em `frontend/dist`[cite: 3]:

```bash
cd frontend
npm install
npm run build
cd ..
```
[cite: 3]

### 3. Iniciar a Aplicação
De volta à pasta raiz, inicie o servidor Flask[cite: 3]:

```bash
python app.py
```

Na primeira execução, o ficheiro `anossa.db` será criado automaticamente, populado com os itens de `produtos_seed.json` e com o utilizador administrador padrão (`admin`)[cite: 3].

Aceda no navegador[cite: 3]:
```text
http://localhost:5000
```
[cite: 3]

> **Modo de desenvolvimento com Hot Reload (opcional):**
> Se quiser editar o frontend com atualização em tempo real, mantenha `python app.py` a correr num terminal e, noutro terminal, execute `npm run dev` dentro de `frontend/`. O
