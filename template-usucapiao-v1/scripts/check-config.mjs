import fs from 'node:fs';
import path from 'node:path';

const configPath = path.resolve(process.cwd(), 'src', 'config.ts');
const content = fs.readFileSync(configPath, 'utf-8');

const issues = [];

if (content.includes("WHATSAPP_NUMBER = '5511999999999'") || content.includes("WHATSAPP_NUMBER = ''")) {
  issues.push('- WHATSAPP_NUMBER ainda está com número de exemplo (5511999999999).');
}
if (content.includes("LOGO_PATH = ''")) {
  issues.push('- LOGO_PATH está vazio (usando logotipo provisório).');
}
if (content.includes("LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || ''")) {
  issues.push('- VITE_LEAD_API_URL / LEAD_API_URL está pendente (integração central ainda não configurada).');
}
if (content.includes('Informar endereço completo')) {
  issues.push('- contactSection ainda contém dados provisórios (endereço/telefone/e-mail).');
}

console.log('\n=== Verificação de Configuração (src/config.ts) ===');
if (issues.length === 0) {
  console.log('Tudo pronto! Nenhuma pendência encontrada.');
} else {
  console.log('Pendências encontradas antes da entrega:');
  for (const item of issues) console.log(item);
}
console.log('');
