export default function Checkerboard() {
  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: `
          linear-gradient(45deg, #2b2b2b 25%, transparent 25%),
          linear-gradient(-45deg, #2b2b2b 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, #2b2b2b 75%),
          linear-gradient(-45deg, transparent 75%, #2b2b2b 75%)
        `,
        backgroundSize: "32px 32px",
        backgroundPosition: "0 0, 0 16px, 16px -16px, -16px 0px",
        backgroundColor: "#3b3b3b",
      }}
    />
  );
}