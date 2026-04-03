import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function CameraPage() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });

      setStream(mediaStream);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error(error);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
  };

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL("image/png");

    stopCamera();

    navigate("/", {
      state: { capturedImage: imageData },
    });
  };

  return (
    <div>
      <button onClick={startCamera}>카메라 시작</button>
      <button onClick={handleCapture}>촬영</button>

      <video ref={videoRef} autoPlay playsInline muted style={{ width: "100%" }} />
      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
}

export default CameraPage;
