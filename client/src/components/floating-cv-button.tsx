import { Download } from "lucide-react";

export default function FloatingCVButton() {
  const handleCVDownload = () => {
    window.open("/Yahia_Hassan_CV_GPM_Head.pdf", "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={handleCVDownload}
        className="sticker bg-accent text-ink px-6 py-3 rounded-full font-semibold hover:-translate-y-0.5 transition-transform duration-300 flex items-center gap-2 text-sm"
      >
        <Download className="h-4 w-4" />
        <span>Download CV</span>
      </button>
    </div>
  );
}
