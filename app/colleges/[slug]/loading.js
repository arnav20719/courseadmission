import { Container, Skeleton } from "../../components/ui";

export default function CollegeDetailLoading() {
  return (
    <div className="bg-white">
      <div className="border-b border-[#e2e8f0] bg-[#f8fafc] py-10">
        <Container className="space-y-4">
          <Skeleton className="h-4 w-44" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-28" />
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-56" />
        </Container>
      </div>
      <div className="py-12">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <Skeleton className="h-10 w-80" />
              <Skeleton className="h-72 w-full" />
            </div>
            <div className="lg:col-span-4">
              <Skeleton className="h-80 w-full" />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
