
import Image from "next/image";

export default function Home() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#f1f1f1]">

      <Image
        src="/domain-banner.jpeg"
        alt="Premium Domain - Inquiry Bazaar Private Limited"
        fill
        priority
        sizes="100vw"
        className="sm:object-fill object-contain"
      />

    </main>
  );
}
