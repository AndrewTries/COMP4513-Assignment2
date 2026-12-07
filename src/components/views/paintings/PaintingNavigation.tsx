import { Painting } from "@/components/types/Painting";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import { useState } from "react"
import { PaintingGrid } from "../shared/PaintingGrid";

interface PaintingNavigationProps {
    paintings: Painting[];
}
export function PaintingNavigation({ paintings }: PaintingNavigationProps) {
    const [page, setPage] = useState<number>(6);

    const paintingGroups: Map<number, Painting[]> = new Map();

    var j = 0;
    for (var i = 0; i <= paintings.length; i += 9) {
        paintingGroups.set(j, paintings.splice(i, i + 9));
        j++;
    }

    return (
        <div>
            <Pagination>
                <PaginationContent>
                    <PaginationItem>
                        <PaginationPrevious href="#" />
                    </PaginationItem>
                    {page - 1 >= 2 ? <PaginationItem>
                        <PaginationLink href="#">{1}</PaginationLink>
                    </PaginationItem> : null}
                    {page - 1 > 2 ? <PaginationItem>
                        <PaginationEllipsis />
                    </PaginationItem> : null}
                    {page - 1 != 0 ? <PaginationItem>
                        <PaginationLink href="#">{page - 1}</PaginationLink>
                    </PaginationItem> : null}
                    <PaginationItem>
                        <PaginationLink href="#" isActive>
                            {page}
                        </PaginationLink>
                    </PaginationItem>
                    {page + 1 < j ? <PaginationItem>
                        <PaginationLink href="#">{page + 1}</PaginationLink>
                    </PaginationItem> : null}
                    {page + 1 < j ? <PaginationItem>
                        <PaginationEllipsis />
                    </PaginationItem> : null}
                    {page + 1 <= j ? <PaginationItem>
                        <PaginationLink href="#">{j}</PaginationLink>
                    </PaginationItem> : null}
                    <PaginationItem>
                        <PaginationNext href="#" />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </div>
    )
}