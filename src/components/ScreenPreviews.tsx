import { useState } from 'react';
import { Smartphone } from 'lucide-react';
import type { ScreenshotItem } from '../types/release';

export function PhoneScreenRenderer({ item }: { item: ScreenshotItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.imageUrl && !imgFailed) {
    return (
      <img
        src={item.imageUrl}
        alt={item.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#060C1B] p-4 text-center text-[#9AA8C7]">
      <Smartphone className="h-8 w-8 text-[#E5B84B]/60" aria-hidden="true" />
      <span className="mt-2 text-xs">{item.title}</span>
    </div>
  );
}

export function PhoneFrame({
  item,
  size = 'md',
}: {
  item: ScreenshotItem;
  size?: 'md' | 'lg';
}) {
  return (
    <div
      className={`mx-auto rounded-[24px] border border-[#E5B84B]/30 bg-[#030711] p-1.5 shadow-[0_24px_56px_-24px_rgba(0,0,0,0.85)] ${
        size === 'lg' ? 'w-full max-w-[330px] rounded-[28px] p-2' : 'w-full max-w-[240px]'
      }`}
    >
      <div
        className={`w-full overflow-hidden border border-white/5 bg-[#060C1B] aspect-[1080/2300] ${
          size === 'lg' ? 'rounded-[20px]' : 'rounded-[18px]'
        }`}
      >
        <PhoneScreenRenderer item={item} />
      </div>
    </div>
  );
}
