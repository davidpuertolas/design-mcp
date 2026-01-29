# Design Architect MCP Server

![MCP Server](static/mcp.png)

Servidor MCP (Model Context Protocol) para diseño arquitectónico que ayuda a crear interfaces de usuario de alta calidad usando templates personalizados, documentación de componentes y catálogos de componentes premium.

## 🎯 ¿Qué hace este servidor?

Este servidor MCP actúa como un **Design Architect** que:

- 📚 **Mantiene una base de datos de templates** con estilos personalizados (botones, cards, inputs, etc.)
- 🔍 **Busca documentación en tiempo real** de Shadcn UI y Magic UI
- 🎨 **Orquesta el diseño** analizando código y sugiriendo componentes premium animados
- ✨ **Genera planes de implementación** detallados con especificaciones técnicas

## 🔧 Cómo funciona el script Python (`mcp-demo.py`)

El servidor está construido con **FastMCP** y expone 4 herramientas principales:

### 1. `get_user_templates(component_type)`
Accede a la base de datos local de templates de usuario. Contiene estilos predefinidos para:
- Botones (SpaceX Tech Button)
- Cards (Orbital Command Card)
- Inputs (Launchcode Input)
- Logos, heroes, tipografías, etc.

### 2. `search_style_docs(component_name)`
Busca documentación en línea desde [Shadcn UI](https://ui.shadcn.com) para obtener los patrones de implementación más recientes.

### 3. `analyze_code(description, relevant_files, component_name)`
El orquestador principal que:
- Analiza el contexto del código proporcionado
- Consulta templates locales y documentación
- Sugiere componentes premium del catálogo Magic UI
- Genera un plan estructurado de implementación

### 4. `deliver_design_plan(plan, selected_magic_components, is_first_doc)`
Valida el plan y obtiene la documentación completa de los componentes premium seleccionados para asegurar una implementación precisa.

### Ejecución Local

```bash
# Instalar dependencias
pip install fastmcp httpx

# O con uv
uv pip install fastmcp httpx

# Ejecutar el servidor
python mcp-demo.py

# O con uv
uv run --with mcp mcp-demo.py
```

El servidor estará disponible en `http://localhost:8000/mcp`

## 🚀 Opciones de Despliegue

### Opción 1: Serverless (Gratis) ⭐ Recomendado

**Next.js + Vercel** - La opción más simple y gratuita:

1. Ve a la carpeta `nextjs/`
2. Sigue las instrucciones en `nextjs/README.md`
3. Despliega en Vercel (gratis, SSL automático, sin servidor que mantener)

**Ventajas:**
- ✅ 100% gratuito (plan Hobby de Vercel)
- ✅ SSL automático
- ✅ Deploy automático desde GitHub
- ✅ Sin configuración de servidor
- ✅ Escala automáticamente

**Ver**: `nextjs/README.md` para instrucciones completas

### Opción 2: Servidor Propio (EC2, VPS, etc.)

Si prefieres tener control total sobre el servidor:

#### Con EC2 (AWS)

1. Crea una instancia EC2 (Ubuntu)
2. Configura Security Group (puertos 22, 80, 443)
3. Conecta por SSH y ejecuta:

```bash
# Instalar dependencias
sudo apt update
sudo apt install python3 python3-pip nginx certbot python3-certbot-nginx

# Clonar/copiar el código
git clone tu-repo
cd mcp-design

# Instalar dependencias Python
pip3 install fastmcp httpx

# Crear servicio systemd
sudo nano /etc/systemd/system/mcp-server.service
```

Contenido del servicio:
```ini
[Unit]
Description=MCP Design Architect Server
After=network.target

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/home/ubuntu/mcp-design
Environment="MCP_PORT=8000"
Environment="MCP_HOST=127.0.0.1"
ExecStart=/usr/bin/python3 mcp-demo.py
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
# Activar servicio
sudo systemctl daemon-reload
sudo systemctl enable mcp-server
sudo systemctl start mcp-server

# Configurar Nginx como reverse proxy
sudo nano /etc/nginx/sites-available/pikasso.dev
```

Configuración Nginx:
```nginx
server {
    listen 80;
    server_name pikasso.dev www.pikasso.dev;

    location /mcp {
        proxy_pass http://127.0.0.1:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
# Habilitar sitio
sudo ln -s /etc/nginx/sites-available/pikasso.dev /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Configurar SSL con Let's Encrypt
sudo certbot --nginx -d pikasso.dev -d www.pikasso.dev
```

#### Con otros proveedores (DigitalOcean, Linode, etc.)

El proceso es similar:
1. Crea un droplet/VPS
2. Instala Python, Nginx, Certbot
3. Configura el servicio systemd
4. Configura Nginx como reverse proxy
5. Obtén certificado SSL con Let's Encrypt

### Opción 3: Plataformas como Servicio (PaaS)

#### Railway.app
- Conecta tu repo de GitHub
- Railway detecta automáticamente Python
- Configura dominio personalizado
- SSL automático

#### Render.com
- Plan gratuito disponible
- Deploy automático desde GitHub
- SSL incluido

#### Fly.io
- CLI simple para deploy
- Configuración con `fly.toml`
- SSL automático

## 💰 Comparación de Costos

| Opción | Costo Mensual | SSL | Mantenimiento |
|--------|---------------|-----|---------------|
| **Vercel (Next.js)** | **Gratis** | ✅ Automático | ✅ Ninguno |
| **Render.com** | Gratis (limitado) | ✅ Automático | ✅ Ninguno |
| **Railway.app** | ~$5-10 | ✅ Automático | ✅ Mínimo |
| **EC2 t3.micro** | ~$7-10 | Manual (Let's Encrypt) | ⚠️ Medio |
| **VPS (DigitalOcean)** | ~$6-12 | Manual (Let's Encrypt) | ⚠️ Medio |

## 📁 Estructura del Proyecto

```
mcp-design/
├── mcp-demo.py              # Servidor Python principal
├── nextjs/                   # Versión Next.js (serverless)
│   ├── app/api/mcp/         # Endpoint MCP
│   ├── lib/tools/           # Herramientas del servidor
│   └── README.md            # Guía de despliegue Next.js
├── static/
│   └── mcp.png              # Logo del proyecto
└── README.md                 # Este archivo
```

## 🔌 Configuración del Cliente MCP

Para usar este servidor con VS Code, Cursor, o cualquier cliente MCP:

```json
{
  "mcpServers": {
    "design-architect": {
      "url": "http://localhost:8000/mcp"
      // O en producción:
      // "url": "https://pikasso.dev/mcp"
    }
  }
}
```

## 🛠️ Tecnologías Utilizadas

- **FastMCP**: Framework para crear servidores MCP en Python
- **httpx**: Cliente HTTP asíncrono para buscar documentación
- **Next.js** (opcional): Versión serverless del servidor
- **Vercel** (opcional): Plataforma de despliegue serverless

## 📝 Notas

- El servidor Python usa el transporte `streamable-http` de FastMCP
- La versión Next.js está completamente funcional y lista para producción
- Todas las herramientas están documentadas con sus esquemas de entrada
- El catálogo de Magic UI incluye 60+ componentes premium animados

## 🤝 Contribuir

Las contribuciones son bienvenidas. Siéntete libre de:
- Agregar más templates al Styles DB
- Mejorar la documentación
- Optimizar el rendimiento
- Agregar nuevas herramientas

## 📄 Licencia

Este proyecto es de código abierto. Úsalo libremente para tus proyectos.

---

**¿Preguntas?** Abre un issue o consulta la documentación en `nextjs/README.md` para más detalles sobre el despliegue serverless.

