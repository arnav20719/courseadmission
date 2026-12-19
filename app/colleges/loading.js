import { Container, Skeleton, CollegeGridSkeleton } from "../components/ui";

export default function CollegesLoading() {
  return (
    <div className="bg-[#f8fafc]">
      <div className="border-b border-[#e2e8f0] bg-[#f8fafc] py-10">
        <Container className="space-y-3">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-4 w-48" />
        </Container>
      </div>
      <div className="border-b border-[#e2e8f0] bg-white py-4">
        <Container className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
          <Skeleton className="h-11 md:col-span-4" />
          <Skeleton className="h-11 md:col-span-2" />
          <Skeleton className="h-11 md:col-span-3" />
          <Skeleton className="h-11 md:col-span-2" />
          <Skeleton className="h-11 md:col-span-1" />
        </Container>
      </div>
      <div className="py-10">
        <Container>
          <CollegeGridSkeleton count={9} />
        </Container>
      </div>
    </div>
  );
}
