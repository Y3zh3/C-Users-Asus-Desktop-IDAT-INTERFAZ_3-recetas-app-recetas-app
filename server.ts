// server.ts

import express, { Express, Request, Response, NextFunction } from 'express';
import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr/node';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import bootstrap from './src/main.server';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');
const indexHtml = join(serverDistFolder, 'index.server.html');
const commonEngine = new CommonEngine();

// Exported app for use in serverless functions or testing
export function app(): Express {
  const server = express();

  server.set('view engine', 'html');
  server.set('views', browserDistFolder);

  // Servir archivos estáticos (imagenes, css, js, etc.)
  server.get(
    '*.*',
    express.static(browserDistFolder, {
      maxAge: '1y',
      index: false, // Evita servir index.html por error en rutas incorrectas
    })
  );

  // Renderizar cualquier otra ruta usando Angular SSR
  server.get('*', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const html = await commonEngine.render({
        bootstrap,
        documentFilePath: indexHtml,
        url: req.originalUrl,
        publicPath: browserDistFolder,
        providers: [
          { provide: APP_BASE_HREF, useValue: req.baseUrl },
        ],
      });

      res.send(html);
    } catch (err) {
      console.error('Error al renderizar SSR:', err);
      next(err);
    }
  });

  return server;
}

// Ejecutar el servidor si este archivo no está siendo importado por otro
function run(): void {
  const port = process.env['PORT'] || 4000;

  // Start up the Node server
  const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}
run();
