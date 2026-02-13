"use client";

interface Props {
  title: string;
}

export default function AchievementToast({ title }: Props) {
  return (
    <div
      className="absolute top-4 left-1/2 -translate-x-1/2 
                  bg-indigo-600 text-white px-6 py-3 
                  rounded-2xl shadow-xl 
                  animate-slideDown z-50 font-semibold"
    >
      🏆 {title}
    </div>
  );
}
