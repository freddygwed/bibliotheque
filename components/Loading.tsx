interface LoadingProps {
  label: string;
}

export default function Loading({ label }: LoadingProps) {
  return (
    <div role="status" className="flex items-center gap-3 py-12">
      <span
        className="size-5 rounded-full border-2 border-gray-300 border-t-gray-800 motion-safe:animate-spin"
        aria-hidden="true"
      ></span>
      {label}
    </div>
  );
}
