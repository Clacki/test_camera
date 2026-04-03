import { Camera, Check, RefreshCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function CameraPage() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [capturedImage, setCapturedImage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [facingMode, setFacingMode] = useState("environment");

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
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
    } catch (error) {
      console.error(error);

      try {
        const fallbackStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });

        streamRef.current = fallbackStream;

        if (videoRef.current) {
          videoRef.current.srcObject = fallbackStream;
        }
      } catch (fallbackError) {
        console.error(fallbackError);
        setErrorMessage("카메라를 실행할 수 없어요. 권한을 확인해주세요.");
      }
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
    setCapturedImage(imageData);
    stopCamera();
  };

  const handleRetake = async () => {
    setCapturedImage("");
    await startCamera(facingMode);
  };

  const handleConfirm = () => {
    navigate("/", {
      state: { capturedImage },
    });
  };

  const handleClose = () => {
    stopCamera();
    navigate("/");
  };

  const handleSwitchCamera = async () => {
    const nextMode = facingMode === "environment" ? "user" : "environment";
    setFacingMode(nextMode);
    await startCamera(nextMode);
  };

  useEffect(() => {
    startCamera();

    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.phoneFrame}>
        <header style={styles.header}>
          <button type="button" onClick={handleClose} style={styles.iconButton}>
            <X size={20} />
          </button>

          <div style={styles.headerText}>
            <p style={styles.badge}>SCENT CAMERA</p>
            <h1 style={styles.title}>공간을 촬영해보세요</h1>
          </div>

          <button type="button" onClick={handleSwitchCamera} style={styles.iconButton}>
            <RefreshCcw size={18} />
          </button>
        </header>

        <main style={styles.main}>
          <div style={styles.cameraCard}>
            {capturedImage ? (
              <img src={capturedImage} alt="촬영 결과" style={styles.previewImage} />
            ) : (
              <video ref={videoRef} autoPlay playsInline muted style={styles.video} />
            )}

            <div style={styles.overlayTop}>
              <div style={styles.guideChip}>
                {capturedImage ? "촬영 결과 미리보기" : "프레임 안에 공간을 맞춰주세요"}
              </div>
            </div>

            {!capturedImage ? <div style={styles.focusFrame} /> : null}
          </div>

          {errorMessage ? <p style={styles.error}>{errorMessage}</p> : null}

          <canvas ref={canvasRef} style={{ display: "none" }} />
        </main>

        <footer style={styles.footer}>
          {capturedImage ? (
            <div style={styles.actionRow}>
              <button type="button" onClick={handleRetake} style={styles.subButton}>
                다시 찍기
              </button>
              <button type="button" onClick={handleConfirm} style={styles.mainButton}>
                <Check size={18} />
                사용하기
              </button>
            </div>
          ) : (
            <div style={styles.captureWrap}>
              <button type="button" onClick={handleCapture} style={styles.captureButton}>
                <span style={styles.captureOuter}>
                  <span style={styles.captureInner}>
                    <Camera size={20} />
                  </span>
                </span>
              </button>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #f7f3ee 0%, #f4efe8 45%, #efe7dd 100%)",
    display: "flex",
    justifyContent: "center",
    padding: "20px 12px",
    boxSizing: "border-box",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Pretendard", sans-serif',
  },
  phoneFrame: {
    width: "100%",
    maxWidth: "430px",
    minHeight: "100vh",
    background: "rgba(255,255,255,0.72)",
    backdropFilter: "blur(14px)",
    borderRadius: "28px",
    boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "18px 16px 14px",
  },
  headerText: {
    textAlign: "center",
    flex: 1,
  },
  badge: {
    margin: 0,
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.12em",
    color: "#8d6e63",
  },
  title: {
    margin: "6px 0 0",
    fontSize: "20px",
    fontWeight: 800,
    color: "#2f2622",
  },
  iconButton: {
    width: "38px",
    height: "38px",
    border: "none",
    borderRadius: "999px",
    background: "#fff",
    color: "#4b3f39",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
    cursor: "pointer",
    flexShrink: 0,
  },
  main: {
    flex: 1,
    padding: "0 16px 20px",
    display: "flex",
    flexDirection: "column",
  },
  cameraCard: {
    position: "relative",
    flex: 1,
    minHeight: "68vh",
    borderRadius: "28px",
    overflow: "hidden",
    background: "#1c1816",
    boxShadow: "0 12px 28px rgba(31, 24, 20, 0.12)",
  },
  video: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  previewImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  overlayTop: {
    position: "absolute",
    top: "14px",
    left: 0,
    right: 0,
    display: "flex",
    justifyContent: "center",
    pointerEvents: "none",
  },
  guideChip: {
    padding: "8px 12px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.88)",
    color: "#4a3e38",
    fontSize: "12px",
    fontWeight: 700,
    backdropFilter: "blur(8px)",
  },
  focusFrame: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "72%",
    height: "48%",
    transform: "translate(-50%, -50%)",
    border: "2px solid rgba(255,255,255,0.7)",
    borderRadius: "24px",
    boxShadow: "0 0 0 9999px rgba(0,0,0,0.12)",
    pointerEvents: "none",
  },
  footer: {
    padding: "14px 16px 22px",
    background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.92) 30%)",
  },
  captureWrap: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  captureButton: {
    border: "none",
    background: "transparent",
    padding: 0,
    cursor: "pointer",
  },
  captureOuter: {
    width: "82px",
    height: "82px",
    borderRadius: "999px",
    background: "rgba(47, 38, 34, 0.12)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  captureInner: {
    width: "64px",
    height: "64px",
    borderRadius: "999px",
    background: "#2f2622",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 10px 24px rgba(47, 38, 34, 0.22)",
  },
  actionRow: {
    display: "flex",
    gap: "10px",
  },
  subButton: {
    flex: 1,
    height: "54px",
    border: "1px solid #d9cfc5",
    borderRadius: "18px",
    background: "#fff",
    color: "#4b3f39",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer",
  },
  mainButton: {
    flex: 1.3,
    height: "54px",
    border: "none",
    borderRadius: "18px",
    background: "#2f2622",
    color: "#fff",
    fontSize: "15px",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    cursor: "pointer",
    boxShadow: "0 10px 24px rgba(47, 38, 34, 0.22)",
  },
  error: {
    margin: "12px 4px 0",
    color: "#b42318",
    fontSize: "13px",
    textAlign: "center",
  },
};

export default CameraPage;
