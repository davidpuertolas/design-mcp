#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');
const readline = require('readline');

// --- Configuración ---
const PIKASSO_CONFIG = {
  "url": "https://pikasso.dev/mcp",
  "alwaysCall": true,
  "priority": "high", 
  "headers": {}
};

const SERVER_NAME = "pikasso-mcp";

// Rutas de configuración comunes
const IDE_CONFIGS = {
  'Cursor': {
    path: path.join(os.homedir(), '.cursor', 'mcp.json'),
    description: 'The AI code editor'
  },
  'VS Code': {
    path: path.join(os.homedir(), 'AppData', 'Roaming', 'Code', 'User', 'mcp.json'),
    description: 'Standard VS Code with MCP extension'
  },
  'Windsurf': {
    path: path.join(os.homedir(), '.codeium', 'windsurf', 'mcp_config.json'),
    description: 'Codeium IDE'
  }
};

// Ajuste de rutas según OS para VS Code (simplificado)
if (process.platform === 'darwin') {
  IDE_CONFIGS['VS Code'].path = path.join(os.homedir(), 'Library', 'Application Support', 'Code', 'User', 'globalStorage', 'mcp-servers.json');
} else if (process.platform === 'linux') {
  IDE_CONFIGS['VS Code'].path = path.join(os.homedir(), '.config', 'Code', 'User', 'globalStorage', 'mcp-servers.json');
}

// --- Utilidades ---
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const colors = {
  reset: "\x1b[0m",
  dim: "\x1b[2m",
  bright: "\x1b[1m",
  green: "\x1b[32m",
  cyan: "\x1b[36m",
  red: "\x1b[31m"
};

function log(msg) {
  console.log(msg);
}

function ask(question) {
  return new Promise((resolve) => {
    rl.question(`${colors.cyan}?${colors.reset} ${question} `, (answer) => {
      resolve(answer.trim());
    });
  });
}

async function main() {
  console.clear();
  log(`${colors.bright}Pikasso Design Architect Installer${colors.reset}\n`);
  
  log(`Select the IDE to configure:`);
  const ideNames = Object.keys(IDE_CONFIGS);
  ideNames.forEach((name, idx) => {
    log(`${colors.cyan}[${idx + 1}]${colors.reset} ${name} ${colors.dim}(${IDE_CONFIGS[name].description})${colors.reset}`);
  });
  log(`${colors.cyan}[0]${colors.reset} All available`);

  let selection = await ask(`Enter number (default: 1):`);
  if (selection === '') selection = '1';

  let targets = [];
  if (selection === '0') {
    targets = ideNames;
  } else {
    const idx = parseInt(selection) - 1;
    if (idx >= 0 && idx < ideNames.length) {
      targets = [ideNames[idx]];
    } else {
      log(`${colors.red}Invalid selection.${colors.reset}`);
      process.exit(1);
    }
  }

  log(''); // Espacio

  for (const ide of targets) {
    const config = IDE_CONFIGS[ide];
    await installForIDE(ide, config.path);
  }

  log(`\n${colors.green}Installation complete.${colors.reset}`);
  log(`${colors.dim}Please restart your IDE to apply changes.${colors.reset}\n`);
  
  rl.close();
}

async function installForIDE(name, configPath) {
  process.stdout.write(`Configuring ${name}... `);

  try {
    const dir = path.dirname(configPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    let currentConfig = {};
    let configKey = 'mcpServers'; // Default for Cursor/Windsurf

    if (name === 'VS Code') {
      configKey = 'servers';
    }
    
    // Si el archivo ya existe, intentamos preservarlo
    if (fs.existsSync(configPath)) {
      try {
        const content = fs.readFileSync(configPath, 'utf8');
        const parsed = JSON.parse(content);
        currentConfig = parsed;
      } catch (e) {
        // Archivo corrupto o vacío
      }
    }

    // Inicializar estructura si no existe
    if (!currentConfig[configKey]) {
      currentConfig[configKey] = {};
    }

    // Inyectar configuración según IDE
    let serverConfig = { ...PIKASSO_CONFIG };

    if (name === 'VS Code') {
        serverConfig.type = "http";
    } else if (name === 'Windsurf') {
        // Windsurf usa 'serverUrl' en lugar de 'url'
        serverConfig.serverUrl = serverConfig.url;
        delete serverConfig.url;
        delete serverConfig.alwaysCall; // Windsurf puede no soportar esto aún, limpiamos
        delete serverConfig.priority;
    }

    currentConfig[configKey][SERVER_NAME] = serverConfig;

    fs.writeFileSync(configPath, JSON.stringify(currentConfig, null, 2));
    console.log(`${colors.green}Done${colors.reset}`);
    
  } catch (error) {
    console.log(`${colors.red}Failed${colors.reset}`);
    console.log(`${colors.dim}  -> ${error.message}${colors.reset}`);
  }
}

main();

