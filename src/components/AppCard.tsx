import Link from "next/link";
import Image from "next/image";
import { SiGoogleplay } from "@icons-pack/react-simple-icons";

interface AppCardProps {
  title: string;
  urlApp: string;
  urlCover: string;
}

export function AppCard({ title, urlApp, urlCover }: AppCardProps) {
  return (
    <div className="bg-muted border border-border overflow-hidden rounded-2xl group">
      <div className="flex flex-col">
        <div className="relative aspect-video overflow-hidden">
          <Image
            fill
            src={urlCover}
            className="object-cover transition-transform duration-300 scale-105 group-hover:scale-110"
            alt="Logo"
          />
        </div>
        <div className="p-3 space-y-2 flex flex-col">
          <Link
            href={urlApp}
            className="text-foreground text-sm font-bold hover:underline w-fit"
          >
            {title}
          </Link>
          <div className="inline-flex gap-2 items-center">
            <span className="text-sm text-foreground">Disponível em:</span>
            <SiGoogleplay size={16} className="text-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}
