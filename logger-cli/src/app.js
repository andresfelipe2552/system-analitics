const { ejecutarRegistro } = require('./registro-sistema.js');
const { iniciarCLI } = require('./cli-tool.js');
const { mostrarInformacion } = require('./system-monitor.js');

console.log('\n=== Bienvenido a System Analitics ===\n');
console.log('Selecciona una opción:');
console.log('1. Ejecutar registro del sistema');
console.log('2. Mostrar información del sistema');
console.log('3. Iniciar CLI interactiva');
console.log('4. Salir\n');

process.stdin.setEncoding('utf-8');
process.stdout.write('👉 Ingresa tu opción: ');

process.stdin.on('data', (data) => {
  const opcion = data.trim();

  switch (opcion) {
    case '1':
      ejecutarRegistro();
      break;
    case '2':
      mostrarInformacion();
      break;
    case '3':
      iniciarCLI();
      return; // Importante: la CLI toma control, ya no seguimos el menú
    case '4':
      console.log('Saliendo del programa...');
      process.exit(0);
    default:
      console.log('❌ Opción no válida. Intenta de nuevo.');
  }

  // Volver a mostrar el menú
  console.log('\n=== Menú ===');
  console.log('1. Ejecutar registro del sistema');
  console.log('2. Mostrar información del sistema');
  console.log('3. Iniciar CLI interactiva');
  console.log('4. Salir\n');
  process.stdout.write('👉 Ingresa tu opción: ');
});
 