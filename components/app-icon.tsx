import Image from "next/image";

export default function AppIcon({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/icon.svg"
      width={size}
      height={size}
      alt=""
      unoptimized
      className={`rounded-[22.5%] ring-1 ring-white/10 ${className}`}
    />
  );
}
