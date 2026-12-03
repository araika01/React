import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <div className="loading-container" role="status">
      <LoaderCircle className="spinner" size={36} />
      <p>Loading...</p>
    </div>
  );
}