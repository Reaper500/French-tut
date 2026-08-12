import { LessonViewer } from "@/components/lesson/LessonViewer";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonSlug: string }>;
}) {
  const { lessonSlug } = await params;
  return <LessonViewer lessonSlug={lessonSlug} />;
}
