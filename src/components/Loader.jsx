function Loader() {
  return (
    <div className="grid">
      {Array(8)
        .fill("")
        .map((_, i) => (
          <div
            key={i}
            style={{
              height: "200px",
              background: "#eee",
              borderRadius: "10px",
            }}
          ></div>
        ))}
    </div>
  );
}

export default Loader;