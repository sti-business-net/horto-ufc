import { useEffect, useRef, useState } from "react";
import { loginFacial } from "../services/auth.service";

export default function LoginFacial() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  /* Inicia a webcam */
  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch(() => {
        setError("Não foi possível acessar a câmera");
      });
  }, []);

  async function capturarELogin() {
    setError("");
    setLoading(true);

    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg")
    );

    try {
      const result = await loginFacial(blob);

      if (!result.auth) {
        setError("Face não reconhecida");
        setLoading(false);
        return;
      }

      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      window.location.href = "/";

    } catch (err) {
      setError("Erro no login facial");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <h1>🔐 Login Facial</h1>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        width="320"
        height="240"
        style={{ borderRadius: "12px", border: "2px solid #00ffcc" }}
      />

      <canvas ref={canvasRef} style={{ display: "none" }} />

      <button onClick={capturarELogin} disabled={loading}>
        {loading ? "Verificando..." : "Entrar com o rosto"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
