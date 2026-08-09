import ProviderTasksBoard from "@/components/dashboard/provider/delivery/ProviderTasksBoard";
import ProviderDirectTasksTable from "@/components/dashboard/provider/delivery/ProviderDirectTasksTable";

export default function JobsPage() {
  return (
    <div className="flex flex-col gap-6 font-inter w-full max-w-[90vw] lg:max-w-[65vw] xl:max-w-[85vw] 2xl:max-w-[90vw] md:mx-auto lg:mx-0">
      <ProviderTasksBoard />
      <ProviderDirectTasksTable />
    </div>
  );
}
