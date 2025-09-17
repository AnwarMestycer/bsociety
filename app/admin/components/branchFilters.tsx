"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface Branch {
  id: string;
  name_en: string;
}

interface BranchFilterProps {
  branches: Branch[];
  selectedBranchId?: string;
}

export function BranchFilter({ branches, selectedBranchId }: BranchFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleBranchChange = (branchId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (branchId === "all") {
      params.delete("branch_id");
    } else {
      params.set("branch_id", branchId);
    }
    
    router.push(`?${params.toString()}`);
  };

  const clearFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("branch_id");
    router.push(`?${params.toString()}`);
  };

  const selectedBranch = branches.find(branch => branch.id === selectedBranchId);

  return (
    <div className="flex items-center gap-3">
      <Select
        value={selectedBranchId || "all"}
        onValueChange={handleBranchChange}
      >
        <SelectTrigger className="w-[250px]">
          <SelectValue placeholder="Select a branch to filter" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Branches</SelectItem>
          {branches.map((branch) => (
            <SelectItem key={branch.id} value={branch.id}>
              {branch.name_en}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      {selectedBranchId && (
        <Button
          variant="outline"
          size="sm"
          onClick={clearFilter}
          className="flex items-center gap-1"
        >
          <X className="h-3 w-3" />
          Clear Filter
        </Button>
      )}
    </div>
  );
}