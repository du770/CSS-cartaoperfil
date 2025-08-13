import "./App.css";

export default function App() {
  return (
    <div className="card">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWFRGIK-t9GW87LdgrpnI4Os9Y1VQlMFtqTw&s"
        alt="Foto de perfil"
        className="profile-img"
        width="150px"
      />
      <h2>Duda Lopes</h2>
      <p>Desenvolvedora Front-end.</p>
      <button className="btn">Seguir</button>
      <button className="btn">Ver perfil</button>
    </div>
  );
}