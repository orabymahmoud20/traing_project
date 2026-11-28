import { Component, Suspense, lazy, useEffect, useState } from "react";

const SeaScene = lazy(() => import("./SeaScene.jsx"));

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/* طبقة الحيتان: واحدة لكل الموقع، ثابتة ورا المحتوى، وبتتحمّل بعد ما الصفحة تفتح */
export default function SeaLayer() {
  const [mode, setMode] = useState(null);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) return;
    const small = window.matchMedia("(max-width: 860px)").matches;
    const id = setTimeout(() => setMode(small ? "light" : "full"), 350);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="sea-layer" aria-hidden="true">
      {mode && (
        <Boundary>
          <Suspense fallback={null}>
            <SeaScene light={mode === "light"} />
          </Suspense>
        </Boundary>
      )}
    </div>
  );
}
