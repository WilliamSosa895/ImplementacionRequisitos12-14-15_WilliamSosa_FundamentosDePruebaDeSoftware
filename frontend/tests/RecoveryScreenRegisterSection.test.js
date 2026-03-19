import fs from 'fs';
import path from 'path';

describe('Recovery screen register section', () => {
  test('incluye sección de registro en la pantalla principal', () => {
    const filePath = path.join(process.cwd(), 'src/pages/PasswordResetRequestPage.jsx');
    const content = fs.readFileSync(filePath, 'utf8');

    expect(content).toContain('Iniciar sesión');
    expect(content).toContain('¿No tienes cuenta? Registrate');
    expect(content).toContain('¿Olvidaste tu contraseña?');
    expect(content).toContain('Registro de usuario');
    expect(content).toContain('Recuperar contraseña');
  });
});
