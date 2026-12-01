@echo off
title E+Carbon - Propuesta Visual Web 3 en 1
echo ========================================================
echo   E+CARBON - APLICACION WEB DE PRESENTACION (3 MOCKUPS)
echo ========================================================
echo.
echo Iniciando servidor local en http://localhost:3000 ...
start "" "http://localhost:3000"
node -e "const http = require('http'); const fs = require('fs'); const path = require('path'); const server = http.createServer((req, res) => { let filePath = '.' + (req.url === '/' ? '/index.html' : req.url.split('?')[0]); const ext = path.extname(filePath); const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png' }[ext] || 'text/plain'; fs.readFile(filePath, (err, data) => { if (err) { res.writeHead(404); res.end('Not found'); } else { res.writeHead(200, { 'Content-Type': mime }); res.end(data); } }); }); server.listen(3000, () => console.log('Servidor activo en http://localhost:3000\nPuedes cerrar esta ventana cuando termines la presentacion.'));"
pause
