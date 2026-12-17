import { Container, Skeleton } from "../../components/ui";

export default function CollegeDetailLoading() {
  return (
    <div className="bg-[#faf7f2] py-14">
      <Container className="space-y-6">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-12 w-3/4" />
        <div className="flex gap-3">
          <Skeleton className="h-7 w-28" />
          <Skeleton className="h-7 w-24" />
          <Skeleton className="h-7 w-24" />
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 pt-4">
          <div className="lg:col-span-8 space-y-4">
            <Skeleton className="h-10 w-80" />
            <Skeleton className="h-64 w-full" />
          </div>
          <div className="lg:col-span-4">
            <Skeleton className="h-80 w-full" />
          </div>
        </div>
      </Container>
    </div>
  );
}
