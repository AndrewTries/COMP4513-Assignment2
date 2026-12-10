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
import { useEffect, useState } from "react"

interface PaintingNavigationProps {
    paintings: Painting[];
    columnCount: number;
}

// Navigation of given list and displays page routing buttons.
export function usePaintingNavigation({ paintings, columnCount }: PaintingNavigationProps) {
    const rowCount = 6;
    const itemsPerPage = rowCount * columnCount;
    const [page, setPage] = useState<number>(1);
    const pageCount = Math.ceil(paintings.length / itemsPerPage);
    const currentPage = Math.min(page, pageCount);
    // returns the list subset based on the current page and how many items are per page.
    const paintingGroup = paintings.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    useEffect(() => {
        setPage(1);
    }, [paintings]);

    const PaintingNavigation = (
        <div>
            <Pagination>
                <PaginationContent>
                    {page - 1 != 0 ? <PaginationItem>
                        <PaginationPrevious href="#" onClick={() => { setPage(page - 1) }} />
                    </PaginationItem> : null}
                    {page - 1 >= 2 ? <PaginationItem>
                        <PaginationLink href="#" onClick={() => { setPage(1) }}>{1}</PaginationLink>
                    </PaginationItem> : null}
                    {page - 1 > 1 ? <PaginationItem>
                        <PaginationEllipsis />
                    </PaginationItem> : null}
                    {page - 1 != 0 ? <PaginationItem>
                        <PaginationLink href="#" onClick={() => { setPage(page - 1) }}>{page - 1}</PaginationLink>
                    </PaginationItem> : null}
                    <PaginationItem>
                        <PaginationLink href="#" isActive>
                            {page}
                        </PaginationLink>
                    </PaginationItem>
                    {page + 1 < pageCount ? <PaginationItem>
                        <PaginationLink href="#" onClick={() => { setPage(page + 1) }}>{page + 1}</PaginationLink>
                    </PaginationItem> : null}
                    {page + 1 < pageCount ? <PaginationItem>
                        <PaginationEllipsis />
                    </PaginationItem> : null}
                    {page + 1 <= pageCount ? <PaginationItem>
                        <PaginationLink href="#" onClick={() => { setPage(pageCount) }}>{pageCount}</PaginationLink>
                    </PaginationItem> : null}
                    {page < pageCount ? <PaginationItem>
                        <PaginationNext href="#" onClick={() => { setPage(page + 1) }} />
                    </PaginationItem> : null}
                </PaginationContent>
            </Pagination>
        </div>
    )
    return { PaintingNavigation, paintingGroup }
}