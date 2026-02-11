import "./Hearts.css";
import { useEffect } from "react";

export default function Hearts() {
  useEffect(() => {
    const createHeart = (x, y) => {
      const heart = document.createElement("div");
      heart.className = "heart";

      heart.style.left = x + "px";
      heart.style.top = y + "px";
      heart.style.position = "fixed";

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 2000);
    };

    const onMove = (e) => {
      createHeart(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return null;
}
