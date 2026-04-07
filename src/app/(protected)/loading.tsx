import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function ProtectedLoading() {
  return (
    <div className="min-h-screen bg-[#001030] flex items-center justify-center px-4">
      <LoadingSpinner color="white" />
    </div>
  );
}
