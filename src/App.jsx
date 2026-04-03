import { useEffect, useRef, useState } from "react";

function MobileCameraTest() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [isCameraOn, setIsCameraOn] = useState(false);
  const [capturedImage, setCapturedImage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [facingMode, setFacingMode] = useState("environment"); // 후면 기본

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraOn(false);
  };

  const startCamera = async (mode = facingMode) => {
    try {
      setErrorMessage("");
      stopCamera();

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: mode },
        },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setIsCameraOn(true);
    } catch (error) {
      console.error(error);
      setErrorMessage("카메라를 실행할 수 없습니다. 브라우저 권한 또는 HTTPS 환경을 확인해주세요.");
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

    const imageDataUrl = canvas.toDataURL("image/png");
    setCapturedImage(imageDataUrl);
  };

  const handleSwitchCamera = async () => {
    const nextMode = facingMode === "environment" ? "user" : "environment";
    setFacingMode(nextMode);
    await startCamera(nextMode);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>모바일 카메라 테스트</h1>

      <div style={styles.buttonGroup}>
        <button onClick={() => startCamera()} style={styles.button}>
          카메라 켜기
        </button>
        <button onClick={stopCamera} style={styles.button}>
          카메라 끄기
        </button>
        <button onClick={handleSwitchCamera} style={styles.button}>
          전/후면 전환
        </button>
        <button onClick={handleCapture} style={styles.button}>
          사진 촬영
        </button>
      </div>

      {errorMessage ? <p style={styles.error}>{errorMessage}</p> : null}

      <div style={styles.previewBox}>
        <video ref={videoRef} autoPlay playsInline muted style={styles.video} />
      </div>

      <canvas ref={canvasRef} style={{ display: "none" }} />

      {capturedImage ? (
        <div style={styles.resultBox}>
          <h2 style={styles.subTitle}>촬영 결과</h2>
          <img src={capturedImage} alt="촬영 결과" style={styles.image} />
          <a href={capturedImage} download="capture.png" style={styles.download}>
            이미지 다운로드
          </a>
        </div>
      ) : null}
    </div>
  );
}

const styles = {
  container: {
    padding: "24px",
    maxWidth: "480px",
    margin: "0 auto",
    fontFamily: "sans-serif",
  },
  title: {
    fontSize: "24px",
    fontWeight: "700",
    marginBottom: "16px",
  },
  subTitle: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "12px",
  },
  buttonGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "16px",
  },
  button: {
    padding: "10px 14px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    background: "#fff",
    cursor: "pointer",
  },
  previewBox: {
    width: "100%",
    aspectRatio: "3 / 4",
    background: "#111",
    borderRadius: "12px",
    overflow: "hidden",
  },
  video: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  resultBox: {
    marginTop: "20px",
  },
  image: {
    width: "100%",
    borderRadius: "12px",
    display: "block",
    marginBottom: "12px",
  },
  download: {
    color: "#2563eb",
    textDecoration: "none",
    fontWeight: "600",
  },
  error: {
    color: "red",
    marginBottom: "12px",
  },
};

export default MobileCameraTest;
