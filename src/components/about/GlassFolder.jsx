import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import ciscoCertificate from "@/assets/certificate/Cisco_NetAcad.svg";
import leanSixSigmaCertificate from "@/assets/certificate/Lean_SixSigma.svg";
import picconCertificate from "@/assets/certificate/PICCon_cert_parti_Savandal.svg";
import trendUniversityCertificate from "@/assets/certificate/Trend_University_CtF.svg";
import "./GlassFolder.css";

const files = [
  {
    title: "Cisco IoT",
    label: "Digital Transformation",
    image: ciscoCertificate,
    alt: "Cisco Networking Academy certificate",
    left: "17%",
    y: "20px",
    rotation: "-11deg",
  },
  {
    title: "Lean Six Sigma",
    label: "White Belt Certificate",
    image: leanSixSigmaCertificate,
    alt: "Lean Six Sigma certificate",
    left: "39.5%",
    y: "0px",
    rotation: "-3deg",
  },
  {
    title: "PICCon 2026",
    label: "Participation Certificate",
    image: picconCertificate,
    alt: "PICCon certificate of participation",
    left: "60.5%",
    y: "0px",
    rotation: "3deg",
  },
  {
    title: "University CTF",
    label: "Trend Micro Preliminary Round",
    image: trendUniversityCertificate,
    alt: "Trend University Capture the Flag certificate",
    left: "83%",
    y: "20px",
    rotation: "11deg",
  },
];

export default function GlassFolder({
  children,
  className,
  isOpen: controlledIsOpen,
  onToggle,
}) {
  const rootRef = useRef(null);
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [hoveredFile, setHoveredFile] = useState(null);
  const isControlled = typeof controlledIsOpen === "boolean";
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const setOpen = useCallback((nextOpen) => {
    if (!isControlled) setInternalIsOpen(nextOpen);
    if (!nextOpen) setHoveredFile(null);
    onToggle?.(nextOpen);
  }, [isControlled, onToggle]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setOpen]);

  return (
    <div
      ref={rootRef}
      className={cn("glass-folder-stage", className)}
      data-open={isOpen}
      onPointerLeave={() => setHoveredFile(null)}
    >
      <div className="glass-folder-depth" aria-hidden="true">
        <span className="glass-folder-layer glass-folder-layer--one" />
        <span className="glass-folder-layer glass-folder-layer--two" />
        <span className="glass-folder-layer glass-folder-layer--three" />
        <span className="glass-folder-layer glass-folder-layer--four" />
      </div>

      <div
        className="glass-folder-files"
        role="list"
        aria-label="Media files"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        {files.map((file, index) => {
          const style = {
            "--stack-top": `${0.8 + index * 3.05}rem`,
            "--open-delay": `${index * 95}ms`,
            "--close-delay": `${(files.length - index - 1) * 65}ms`,
            "--mobile-open-delay": `${index * 85}ms`,
            "--mobile-close-delay": `${(files.length - index - 1) * 55}ms`,
            "--fan-left": file.left,
            "--fan-y": file.y,
            "--fan-rotation": file.rotation,
          };

          return (
            <article
              key={file.title}
              className="glass-folder-file"
              data-expanded={hoveredFile === index}
              style={style}
              role="listitem"
              onPointerEnter={() => setHoveredFile(index)}
            >
              <img
                className="glass-folder-file-image"
                src={file.image}
                alt={file.alt}
                loading="lazy"
                decoding="async"
                draggable="false"
              />
              <div className="glass-folder-file-copy">
                <span className="glass-folder-file-title">{file.title}</span>
                <span className="glass-folder-file-label">{file.label}</span>
              </div>
            </article>
          );
        })}
      </div>

      <button
        type="button"
        className="glass-folder-trigger"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close portfolio folder" : "Open portfolio folder"}
        onClick={() => setOpen(!isOpen)}
      >
        <span className="glass-folder-face" aria-hidden="true">
          <span className="glass-folder-shine" />
          {children && <span className="glass-folder-children">{children}</span>}
        </span>
      </button>

      {!isOpen && <span className="glass-folder-hint">Click to open</span>}
    </div>
  );
}
