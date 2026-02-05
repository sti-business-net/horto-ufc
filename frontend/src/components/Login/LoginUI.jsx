export default function LoginUI({ onSubmit }) {
  return (
    <div style={{ padding: 40 }}>
      <h1>Horto de Plantas Medicinais</h1>

      <input id="usuario" placeholder="Usuário" />
      <br /><br />

      <input id="senha" type="password" placeholder="Senha" />
      <br /><br />

      <button onClick={onSubmit}>Entrar</button>
    </div>
  );
}
