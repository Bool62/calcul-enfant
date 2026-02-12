type NumberButtonProps = {
  value?: number;
  onClick?: (value: number) => void;
  className?: string; // <-- ajout
};

export default function NumberButton({
  value = 0,
  onClick,
  className = "",
}: Readonly<NumberButtonProps>) {
  return (
    <button
      onClick={() => onClick?.(value)}
      className={`flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 transition ${className}`}
    >
      {value}
    </button>
  );
}
