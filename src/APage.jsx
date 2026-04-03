import { useLocation, useNavigate } from "react-router-dom";

function APage() {
  const navigate = useNavigate();
  const location = useLocation();

  const capturedImage = location.state?.capturedImage;

  return (
    <div>
      <button
        onClick={() => {
          navigate("/camera");
        }}
      >
        카메라 열기
      </button>

      {capturedImage ? (
        <img src={capturedImage} alt="촬영 이미지" style={{ width: "200px", marginTop: "16px" }} />
      ) : null}
    </div>
  );
}

export default APage;
