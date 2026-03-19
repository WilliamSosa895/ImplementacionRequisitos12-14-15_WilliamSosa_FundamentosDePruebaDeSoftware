import fs from 'fs';
import path from 'path';

describe('Register form fields', () => {
  test('incluye labels y botón requeridos de registro', () => {
    const filePath = path.join(process.cwd(), 'src/components/RegisterForm.jsx');
    const content = fs.readFileSync(filePath, 'utf8');

    expect(content).toContain('Registrar nueva cuenta');
    expect(content).toContain('Email');
    expect(content).toContain('Password');
    expect(content).toContain('Confirmar Password');
    expect(content).toContain('Registrarse');
  });
});
