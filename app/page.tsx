import ImageSequence from "@/components/ImageSequence";
import Overlay from "@/components/Overlay";
import TextureOverlay from "@/components/TextureOverlay";

export default function Home() {
  return (
    <main className="relative bg-black h-[400vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ImageSequence />
        <TextureOverlay />
        <Overlay />
      </div>
    </main>
  );
}
