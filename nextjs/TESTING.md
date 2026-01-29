# 🧪 Testing del Servidor MCP

## Probar que el servidor funciona

### 1. Iniciar el servidor

```bash
cd nextjs
npm install
npm run dev
```

### 2. Probar endpoints

#### GET `/mcp` o `/api/mcp`
```bash
curl http://localhost:3000/mcp
```

Debería devolver:
```json
{
  "name": "Design Architect",
  "version": "1.0.0",
  "tools": ["get_user_templates", "search_style_docs", "analyze_code", "deliver_design_plan"]
}
```

#### POST `/mcp` - Get User Templates
```bash
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "method": "get_user_templates",
    "params": {
      "component_type": "button"
    },
    "id": 1
  }'
```

## Configurar en VS Code / Cursor

Si estás usando VS Code o Cursor con la extensión MCP, configura la URL como:

```json
{
  "mcpServers": {
    "design-architect-mcp": {
      "url": "http://127.0.0.1:3000/mcp"
    }
  }
}
```

## Solución de Problemas

### Error 404
- ✅ Verifica que el servidor esté corriendo: `npm run dev`
- ✅ Verifica que estés usando la URL correcta: `http://localhost:3000/mcp`
- ✅ Verifica que el puerto 3000 no esté ocupado por otra aplicación

### Error de conexión
- ✅ Verifica que no haya un firewall bloqueando el puerto 3000
- ✅ Prueba primero con `curl` para verificar que el endpoint funciona
- ✅ Revisa los logs del servidor Next.js en la terminal

### El cliente MCP no se conecta
- ✅ Asegúrate de que el formato JSON sea correcto
- ✅ Verifica que el método esté en la lista de herramientas disponibles
- ✅ Revisa los logs del servidor para ver errores específicos

## Verificar que todo funciona

1. El servidor debe estar corriendo sin errores
2. `curl http://localhost:3000/mcp` debe devolver JSON válido
3. `curl -X POST http://localhost:3000/mcp -H "Content-Type: application/json" -d '{"method":"get_user_templates","params":{"component_type":"button"},"id":1}'` debe devolver un resultado válido

Si todos estos pasos funcionan, el servidor está listo para usar con tu cliente MCP.

