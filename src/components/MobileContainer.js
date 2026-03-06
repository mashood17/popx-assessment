function MobileContainer({ children, bottom }) {
  return (
    <div className="wrapper">
      <div className={`mobile ${bottom ? "bottom" : "top"}`}>
        {children}
      </div>
    </div>
  );
}

export default MobileContainer;