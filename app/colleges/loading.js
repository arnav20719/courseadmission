import { Container, Skeleton, CollegeGridSkeleton } from "../components/ui";

export default function CollegesLoading() {
  return (
    <div className="bg-[#faf7f2] py-12">
      <Container className="space-y-8">
        <div className="space-y-3">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-10 w-72" />
          <Skeleton className="h-4 w-48" />
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
        </div>
        <CollegeGridSkeleton count={9} />
      </Container>
    </div>
  );
}
