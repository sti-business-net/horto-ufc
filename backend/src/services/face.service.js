import * as faceapi from "face-api.js";
import canvas from "canvas";
import path from "path";

const { Canvas, Image, ImageData } = canvas;
faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

const MODELS_PATH = path.resolve("models");

let modelsLoaded = false;

export async function loadModels() {
  if (modelsLoaded) return;

  console.log("🧠 Carregando modelos faciais...");

  await faceapi.nets.ssdMobilenetv1.loadFromDisk(MODELS_PATH);
  await faceapi.nets.faceLandmark68Net.loadFromDisk(MODELS_PATH);
  await faceapi.nets.faceRecognitionNet.loadFromDisk(MODELS_PATH);

  modelsLoaded = true;
  console.log("✅ Modelos faciais carregados com sucesso");
}

export async function getEmbedding(imageBuffer) {
  if (!modelsLoaded) {
    throw new Error("Modelos faciais não carregados");
  }

  const img = await canvas.loadImage(imageBuffer);

  const detection = await faceapi
    .detectSingleFace(img)
    .withFaceLandmarks()
    .withFaceDescriptor();

  if (!detection) return null;

  return Array.from(detection.descriptor);
}
