"use client";

import { useParams } from "next/navigation";
import { useGetContent } from "@/hooks/content";
import ImageWithSkeleton from "@/components/common/ImageWithSkaleton";
import Link from "next/link";

export default function ContentDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const { data, isLoading, error } = useGetContent(id);

  if (isLoading) return <div>Loading...</div>;
  if (error || !data) return <div>Content not found</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-semibold mb-4">{data?.title}</h1>

      <p className="text-gray-700 mb-4">{data?.description}</p>

      {data.image && (
        <div className="mb-4">
          <ImageWithSkeleton src={data.image} alt={data.title} />
        </div>
      )}

      {data.video && (
        <div className="mb-4">
          <video
            src={data.video}
            controls
            className="w-full rounded"
            preload="metadata"
          />
        </div>
      )}

      <Link href={`/content/${data._id}/qr`}>View QR</Link>
    </div>
  );
}
