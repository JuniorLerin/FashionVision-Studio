import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Workspace from "../components/Workspace";
import RightPanel from "../components/RightPanel";

export default function MainLayout() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#0f1117",
      }}
    >
      <Header />

      <div
        style={{
          flex: 1,
          display: "flex",
          overflow: "hidden",
        }}
      >
        <Sidebar />

        <div style={{ flex: 1 }}>
          <Workspace />
        </div>

        <RightPanel />
      </div>
    </div>
  );
}