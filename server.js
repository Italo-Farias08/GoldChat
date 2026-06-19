const express = require('express')
const multer = require('multer')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 3000
const UPLOAD_DIR = path.join(__dirname, 'uploads')

// Cria a pasta de uploads se ela ainda não existir
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR)
}

// Configura onde e com qual nome o multer vai salvar os arquivos
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOAD_DIR)
    },
    filename: (req, file, cb) => {
        // Prefixa com a data pra evitar nomes repetidos
        cb(null, Date.now() + '-' + file.originalname)
    }
})

const upload = multer({ storage })

// Serve os vídeos da pasta uploads diretamente por URL (/uploads/nome-do-arquivo)
app.use('/uploads', express.static(UPLOAD_DIR))
app.use(express.urlencoded({ extended: true }))

// Página principal: formulário de upload + lista de vídeos já enviados
app.get('/', (req, res) => {
    const files = fs.readdirSync(UPLOAD_DIR)

    const lista = files.length
        ? files.map(f => `
            <li>
                <span>${f}</span>
                <a href="/uploads/${encodeURIComponent(f)}" download>Baixar</a>
            </li>
        `).join('')
        : '<li class="empty">Nenhum vídeo enviado ainda.</li>'

    res.send(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Transferir vídeo</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                font-family: -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
                background: #0f172a;
                color: #fff;
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }
            .card {
                background: #1e293b;
                border-radius: 16px;
                padding: 32px 28px;
                max-width: 420px;
                width: 100%;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            h1 { font-size: 1.4rem; margin-bottom: 18px; }
            h2 { font-size: 1rem; margin: 28px 0 12px; color: #94a3b8; }
            form {
                display: flex;
                flex-direction: column;
                gap: 12px;
            }
            input[type="file"] {
                background: #0f172a;
                border: 1px solid #334155;
                border-radius: 8px;
                padding: 10px;
                color: #fff;
            }
            button {
                background: #22c55e;
                color: #08240f;
                border: none;
                padding: 12px;
                border-radius: 8px;
                font-weight: 700;
                cursor: pointer;
                transition: background 0.2s ease;
            }
            button:hover { background: #16a34a; }
            ul { list-style: none; }
            li {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 10px 0;
                border-bottom: 1px solid #334155;
                font-size: 0.9rem;
                gap: 12px;
            }
            li span {
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            li.empty { color: #64748b; justify-content: center; border: none; }
            a {
                color: #22c55e;
                text-decoration: none;
                font-weight: 700;
                flex-shrink: 0;
            }
            a:hover { text-decoration: underline; }
        </style>
        </head>
        <body>
            <div class="card">
                <h1>Enviar vídeo</h1>
                <form action="/upload" method="post" enctype="multipart/form-data">
                    <input type="file" name="video" accept="video/*" required>
                    <button type="submit">Enviar pro servidor</button>
                </form>

                <h2>Vídeos disponíveis</h2>
                <ul>${lista}</ul>
            </div>
        </body>
        </html>
    `)
})

// Recebe o vídeo enviado pelo formulário
app.post('/upload', upload.single('video'), (req, res) => {
    res.redirect('/')
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})