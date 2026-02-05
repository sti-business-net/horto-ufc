import { useEffect, useRef, useState } from "react";
import { loginFacial } from "../services/auth.service";

export default function ForcarReconhecimento() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [status, setStatus] = useState("Inicializando câmera...");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  /* 🔥 FORÇA NOVO RECONHECIMENTO */
  useEffect(() => {
    // remove token atual para impedir bypass
    localStorage.removeItem("token");

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: "user" } })
      .then((stream) => {
        videoRef.current.srcObject = stream;
        setStatus("Câmera pronta. Posicione o rosto.");
      })
      .catch((err) => {
        console.error(err);
        setError("Não foi possível acessar a câmera");
        setStatus("Erro");
      });

    // encerra a câmera ao sair da tela
    return () => {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject
          .getTracks()
          .forEach((track) => track.stop());
      }
    };
  }, []);

  async function confirmarReconhecimento() {
    setError("");
    setLoading(true);
    setStatus("Analisando rosto...");

    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) {
      setError("Câmera não inicializada");
      setLoading(false);
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.95)
    );

    try {
      const result = await loginFacial(blob);

      if (!result.auth) {
        setError("Rosto não reconhecido. Tente novamente.");
        setStatus("Falha no reconhecimento");
        setLoading(false);
        return;
      }

      // salva novo token
      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      setStatus("Identidade confirmada ✔");

      setTimeout(() => {
        window.location.href = "/";
      }, 1200);

    } catch (err) {
      console.error(err);
      setError("Erro no reconhecimento facial");
      setStatus("Erro");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <h1>🔁 Revalidar Identidade</h1>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        width="320"
        height="240"
        style={{
          borderRadius: "14px",
          border: "2px solid #00ffcc",
          marginBottom: "12px"
        }}
      />

      <canvas ref={canvasRef} style={{ display: "none" }} />

      <button onClick={confirmarReconhecimento} disabled={loading}>
        {loading ? "Verificando..." : "Confirmar identidade"}
      </button>

      <p style={{ marginTop: "10px" }}>{status}</p>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
