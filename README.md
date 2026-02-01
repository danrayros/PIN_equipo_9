# PIN_equipo_9
Repo entrega PIN curso DEVOPS
1- Pedido a la IA la creación de una API
	1.1 Creación del archivo package.json:
		{
		  "name": "ecommerce-devops-secure",
		  "version": "1.1.0",
		  "main": "server.js",
		  "engines": {
		    "node": ">=20.0.0"
		  },
		  "scripts": {
		    "start": "node server.js",
		    "test": "NODE_ENV=test jest",
		    "lint": "eslint *.js"
		  },
		  "dependencies": {
		    "express": "^4.19.2",
		    "cors": "^2.8.5"
		  },
		  "devDependencies": {
		    "eslint": "^8.57.0",
		    "jest": "^29.7.0",
		    "supertest": "^7.0.0"
		  }
		}

	1.2  Crear el código de la API (server.js). Este archivo contiene la lógica de tu e-commerce.

		const express = require('express');
		const cors = require('cors');
		const path = require('path');
		const app = express();
		const PORT = process.env.PORT || 3000;

		app.use(cors());
		app.use(express.json());
		app.use(express.static('public'));

		let db = {
		  productos: [
		    { id: 1, nombre: "Laptop Pro", precio: 1200, stock: 5 },
		    { id: 2, nombre: "Mouse Gamer", precio: 50, stock: 20 }
		  ],
		  carrito: []
		};

		app.get('/api/productos', (req, res) => res.json(db.productos));

		app.post('/api/carrito', (req, res) => {
  		  const { id } = req.body;
		    const producto = db.productos.find(p => p.id === id);
		  if (producto && producto.stock > 0) {
		    db.carrito.push(producto);
 		   producto.stock--;
		    res.status(201).json({ mensaje: "Agregado", carritoCount: db.carrito.length });
		  } else {
		    res.status(400).json({ mensaje: "Error de stock" });
		  }
		});

		// Endpoint de salud requerido para monitoreo [4]
		app.get('/healthz', (req, res) => {
		  res.status(200).json({ status: 'healthy', node_version: process.version });
		});

		if (process.env.NODE_ENV !== 'test') {
		  app.listen(PORT, () => console.log(`Servidor seguro en puerto ${PORT}`));
		}
		module.exports = app;
		
		1.3 Crear la configuración de Calidad (.eslintrc.js). Este archivo define las reglas que debe seguir el código

		module.exports = {
		  env: {
		    browser: true,
		    commonjs: true,
		    es6: true,
		    node: true,
		    jest: true
		  },
		  extends: ['eslint:recommended'],
		  parserOptions: { ecmaVersion: 2018 },
		  rules: {
		    'indent': ['error', 2],
		    'linebreak-style': ['error', 'unix'],
		    'quotes': ['error', 'single'],
		    'semi': ['error', 'always']
		  }
		};

		1.4 Creación del archivo .gitignore

		# Dependencias de Node.js (No se deben subir porque son pesadas)
		node_modules/
		npm-debug.log*
		yarn-debug.log*
		yarn-error.log*

		# Archivos de entorno y secretos (Seguridad crítica)
		.env
		.env.local
		.env.development.local
		.env.test.local
		.env.production.local

		# Claves SSH (MANTENER SECRETAS según manual)
		*.pem

		# Archivos temporales de Terraform e infraestructura
		.terraform/
		*.tfstate
		*.tfstate.backup
		.terraform.lock.hcl

		# Logs y archivos temporales del sistema
		*.log
		dist/
		build/
		.DS_Store

		1.5 Crear las Pruebas Unitarias (app.test.js) para que el pipeline de GitHub Actions sea válido, debe ejecutar pruebas exitosas

		const request = require('supertest');
		const app = require('./server');

		describe('E-commerce API Tests', () => {
		  test('GET /healthz debe retornar 200 ok', async () => {
		    const res = await request(app).get('/healthz');
		    expect(res.status).toBe(200);
		    expect(res.body.status).toBe('healthy');
		  });
		});

2. Validar la app:

 npm install
npm WARN EBADENGINE Unsupported engine {
npm WARN EBADENGINE   package: 'ecommerce-devops-aws@1.1.0',
npm WARN EBADENGINE   required: { node: '>=20.0.0' },
npm WARN EBADENGINE   current: { node: 'v18.19.1', npm: '9.2.0' }
npm WARN EBADENGINE }
npm WARN deprecated @humanwhocodes/config-array@0.13.0: Use @eslint/config-array instead
npm WARN deprecated rimraf@3.0.2: Rimraf versions prior to v4 are no longer supported
npm WARN deprecated @humanwhocodes/object-schema@2.0.3: Use @eslint/object-schema instead
npm WARN deprecated eslint@8.57.1: This version is no longer supported. Please see https://eslint.org/version-support for other options.

added 16 packages, removed 12 packages, changed 8 packages, and audited 426 packages in 3s

69 packages are looking for funding
  run `npm fund` for details

1 moderate severity vulnerability

To address all issues (including breaking changes), run:
  npm audit fix --force

Run `npm audit` for details.


 npm audit
# npm audit report

eslint  <9.26.0
Severity: moderate
eslint has a Stack Overflow when serializing objects with circular references - https://github.com/advisories/GHSA-p5wg-g6qr-c7cg
fix available via `npm audit fix --force`
Will install eslint@9.39.2, which is a breaking change
node_modules/eslint

1 moderate severity vulnerability

To address all issues (including breaking changes), run:
  npm audit fix --force


 npm audit fix --force
npm WARN using --force Recommended protections disabled.
npm WARN audit Updating eslint to 9.39.2, which is a SemVer major change.

added 12 packages, removed 16 packages, changed 8 packages, and audited 422 packages in 3s

68 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities

 npm run lint

> ecommerce-devops-aws@1.1.0 lint
> eslint *.js


Oops! Something went wrong! :(

ESLint: 9.39.2

ESLint couldn't find an eslint.config.(js|mjs|cjs) file.

From ESLint v9.0.0, the default configuration file is now eslint.config.js.
If you are using a .eslintrc.* file, please follow the migration guide
to update your configuration file to the new format:

https://eslint.org/docs/latest/use/configure/migration-guide

If you still have problems after following the migration guide, please stop by
https://eslint.org/chat/help to chat with the team.


npx @eslint/migrate-config .eslintrc.js

 TypeError: The `extends` property must be an array.

    at processExtends (/home/dani/PIN_equipo_9/node_modules/@eslint/config-helpers/dist/cjs/index.cjs:414:9)

    at /home/dani/PIN_equipo_9/node_modules/@eslint/

luego de las correcciones ejecutar npm run lint


> ecommerce-devops-aws@1.1.0 lint

> eslint *.js



Oops! Something went wrong! :(


ESLint: 9.39.2


TypeError: Plugin "" not found.

    at findPluginConfig (/home/dani/PIN_equipo_9/node_modules/@eslint/config-helpers/dist/cjs/index.cjs:259:9)

    at /home/dani/PIN_equipo_9/node_modules/@eslint/config-helpers/dist/cjs/index.cjs:430:25

    at Array.map (<anonymous>)

    at processExtends (/home/dani/PIN_equipo_9/node_modules/@eslint/config-helpers/dist/cjs/index.cjs:428:36)

    at /home/dani/PIN_equipo_9/node_modules/@eslint/config-helpers/dist/cjs/index.cjs:504:38

    at Array.flatMap (<anonymous>)

    at processConfigList (/home/dani/PIN_equipo_9/node_modules/@eslint/config-helpers/dist/cjs/index.cjs:504:20)

    at defineConfig (/home/dani/PIN_equipo_9/node_modules/@eslint/config-helpers/dist/cjs/index.cjs:540:9)

    at Object.<anonymous> (/home/dani/PIN_equipo_9/eslint.config.js:18:18)

    at Module._compile (node:internal/modules/cjs/loader:1521:14) 

Este error ocurre porque eslint:recommended es un nombre "mágico" que el nuevo sistema Flat Config no siempre reconoce de forma automática cuando se usa dentro del helper defineConfig. Además, en la versión 9 de ESLint, se prefiere importar las configuraciones directamente como objetos de JavaScript.
Se reescribe el archivo para que sea compatible con al versión 9

const { defineConfig } = require("eslint/config");
const globals = require("globals");
const js = require("@eslint/js");

module.exports = defineConfig([
    // 1. Cargamos la configuración recomendada directamente como objeto
    js.configs.recommended,

    // 2. Definimos tus reglas personalizadas y globales
    {
        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.commonjs,
                ...globals.jest,
            },
            ecmaVersion: 2018,
            sourceType: "commonjs",
        },
        rules: {
            "indent": ["error", 2],
            "quotes": ["error", "single"],
            "semi": ["error", "always"],
        },
    }
]);

Corrección de los errores de ejecutar lint


npm run lint

> ecommerce-devops-aws@1.1.0 lint
> eslint *.js


/home/dani/PIN_equipo_9/server.js
   3:7   error  'path' is assigned a value but never used  no-unused-vars
  12:32  error  Strings must use singlequote               quotes
  12:75  error  Strings must use singlequote               quotes
  19:34  error  Strings must use singlequote               quotes

✖ 4 problems (4 errors, 0 warnings)
  3 errors and 0 warnings potentially fixable with the `--fix` option.

dani@dansrv01:~/PIN_equipo_9$ nano server.js 
dani@dansrv01:~/PIN_equipo_9$ npm run lint

> ecommerce-devops-aws@1.1.0 lint
> eslint *.js


/home/dani/PIN_equipo_9/server.js
  11:32  error  Strings must use singlequote  quotes
  11:75  error  Strings must use singlequote  quotes
  18:34  error  Strings must use singlequote  quotes

✖ 3 problems (3 errors, 0 warnings)
  3 errors and 0 warnings potentially fixable with the `--fix` option.

dani@dansrv01:~/PIN_equipo_9$ nano server.js 
dani@dansrv01:~/PIN_equipo_9$ npm run lint

> ecommerce-devops-aws@1.1.0 lint
> eslint *.js

3. Snyk

Configurar snyk según guía adjuntada

npm run snyk-test va a fallar porque hay que autenticarla

npx snyk auth va a generar un link a la web, darle  permisos a la API y volver a ejecutar

npm run snyk-test


4. Probar el docker

Luego del build, ejecutar los siguientes pasos
1. Ejecutar el contenedor de la API
Para poner en marcha tu servidor de e-commerce y mapear los puertos necesarios (el puerto 3000 de tu máquina al 3000 del contenedor), ejecuta:
docker run -d -p 3000:3000 --name proyecto1-container proyecto1-ecommerce:0.1.0
``` [1, 3]

### 2. Verificar el estado del "Healthcheck"
Una de las mejores prácticas de DevOps es el monitoreo de salud [4]. Puedes verificar si el contenedor está corriendo y si el proceso interno está "sano" con el siguiente comando:

```bash
docker ps
``` [1, 3]
**Qué observar:** En la columna `STATUS` debe aparecer **`Up (healthy)`**. Esto confirma que el endpoint de salud que programamos está respondiendo correctamente dentro del contenedor [3].

### 3. Comandos `curl` para probar los Endpoints
Bajo la arquitectura **Cliente-Servidor**, usaremos `curl` para realizar peticiones desde tu terminal (cliente) hacia el contenedor (servidor) [5, 6]:

*   **Probar el Healthcheck (obligatorio para el pipeline):**
    ```bash
    curl http://localhost:3000/healthz
    ``` [7, 8]
    *Respuesta esperada:* `{"status":"healthy", ...}`.

*   **Probar el listado de productos:**
    ```bash
    curl http://localhost:3000/api/productos
    ```
    *Respuesta esperada:* El JSON con la lista de productos de tu e-commerce.

