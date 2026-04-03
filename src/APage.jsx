import { Camera, Image as ImageIcon, Sparkles } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

function APage() {
  const navigate = useNavigate();
  const location = useLocation();

  const capturedImage = location.state?.capturedImage;

  return (
    <div style={styles.page}>
      <div style={styles.phoneFrame}>
        <header style={styles.header}>
          <div>
            <p style={styles.badge}>SCENT CAMERA</p>
            <h1 style={styles.title}>공간의 분위기를 찍어보세요</h1>
            <p style={styles.description}>
              사진 한 장으로 공간 무드를 기록하고,
              <br />
              다음 단계로 연결할 수 있어요.
            </p>
          </div>
        </header>

        <main style={styles.main}>
          <section style={styles.previewCard}>
            <div style={styles.previewTop}>
              <div style={styles.previewIconWrap}>
                <ImageIcon size={18} />
              </div>
              <span style={styles.previewLabel}>최근 촬영 이미지</span>
            </div>

            {capturedImage ? (
              <img src={capturedImage} alt="촬영 이미지" style={styles.previewImage} />
            ) : (
              <div style={styles.emptyBox}>
                <div style={styles.emptyIcon}>
                  <Sparkles size={24} />
                </div>
                <p style={styles.emptyTitle}>아직 촬영한 사진이 없어요</p>
                <p style={styles.emptyDescription}>카메라를 열고 공간을 촬영해보세요.</p>
              </div>
            )}
          </section>

          <section style={styles.infoCard}>
            <p style={styles.infoTitle}>촬영 가이드</p>
            <ul style={styles.infoList}>
              <li>공간 전체가 잘 보이게 찍기</li>
              <li>너무 어둡지 않은 곳에서 촬영하기</li>
              <li>원하는 분위기가 잘 드러나게 구도 잡기</li>
            </ul>
          </section>
        </main>

        <footer style={styles.footer}>
          <button
            type="button"
            onClick={() => {
              navigate("/camera");
            }}
            style={styles.cameraButton}
          >
            <Camera size={20} />
            <span>카메라 열기</span>
          </button>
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
    padding: "28px 20px 18px",
  },
  badge: {
    margin: 0,
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "0.12em",
    color: "#8d6e63",
  },
  title: {
    margin: "10px 0 8px",
    fontSize: "28px",
    lineHeight: 1.25,
    fontWeight: 800,
    color: "#2f2622",
  },
  description: {
    margin: 0,
    fontSize: "14px",
    lineHeight: 1.6,
    color: "#6d625c",
  },
  main: {
    flex: 1,
    padding: "0 16px 20px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  previewCard: {
    background: "#fff",
    borderRadius: "24px",
    padding: "14px",
    boxShadow: "0 8px 24px rgba(31, 24, 20, 0.06)",
  },
  previewTop: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "12px",
  },
  previewIconWrap: {
    width: "28px",
    height: "28px",
    borderRadius: "999px",
    background: "#f6efe8",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#7b5e52",
  },
  previewLabel: {
    fontSize: "13px",
    fontWeight: 700,
    color: "#5f5149",
  },
  previewImage: {
    width: "100%",
    aspectRatio: "3 / 4",
    objectFit: "cover",
    borderRadius: "20px",
    display: "block",
    background: "#f3f3f3",
  },
  emptyBox: {
    width: "100%",
    aspectRatio: "3 / 4",
    borderRadius: "20px",
    background: "linear-gradient(180deg, rgba(245,239,233,1) 0%, rgba(239,231,221,1) 100%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "20px",
    boxSizing: "border-box",
  },
  emptyIcon: {
    width: "54px",
    height: "54px",
    borderRadius: "999px",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#8a6f61",
    marginBottom: "14px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
  },
  emptyTitle: {
    margin: 0,
    fontSize: "16px",
    fontWeight: 700,
    color: "#3f342f",
  },
  emptyDescription: {
    margin: "8px 0 0",
    fontSize: "13px",
    lineHeight: 1.5,
    color: "#7a6d66",
  },
  infoCard: {
    background: "rgba(255,255,255,0.8)",
    borderRadius: "20px",
    padding: "16px",
    boxShadow: "0 8px 24px rgba(31, 24, 20, 0.05)",
  },
  infoTitle: {
    margin: "0 0 10px",
    fontSize: "15px",
    fontWeight: 700,
    color: "#3f342f",
  },
  infoList: {
    margin: 0,
    paddingLeft: "18px",
    color: "#6d625c",
    fontSize: "13px",
    lineHeight: 1.7,
  },
  footer: {
    padding: "14px 16px 20px",
    background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.92) 30%)",
    position: "sticky",
    bottom: 0,
  },
  cameraButton: {
    width: "100%",
    height: "56px",
    border: "none",
    borderRadius: "18px",
    background: "#2f2622",
    color: "#fff",
    fontSize: "16px",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    cursor: "pointer",
    boxShadow: "0 10px 24px rgba(47, 38, 34, 0.22)",
  },
};

export default APage;
