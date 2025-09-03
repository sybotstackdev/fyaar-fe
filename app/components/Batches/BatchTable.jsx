import React from 'react';
import {
    Table,
    TableHeader,
    TableHeaderRow,
    TableHeaderCell,
    TableBody,
    TableRow,
    TableCell,
    ActionButton,
    BatchStatusBadge
} from '@/app/components/Layout/Table';
import { Eye, Trash2 } from 'lucide-react';

const BatchTable = ({ batches, onView, onDelete, buttonLoading }) => {
    return (
        <div className="hidden lg:block overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableHeaderRow>
                        <TableHeaderCell className="min-w-[200px]">
                            Batch Name
                        </TableHeaderCell>
                        <TableHeaderCell className="min-w-[120px]">
                            Total Books
                        </TableHeaderCell>
                        <TableHeaderCell className="min-w-[200px]">
                            Status
                        </TableHeaderCell>
                        <TableHeaderCell className="min-w-[120px]">
                            Created
                        </TableHeaderCell>
                        <TableHeaderCell align="center" className="min-w-[120px]">Actions</TableHeaderCell>
                    </TableHeaderRow>
                </TableHeader>
                <TableBody>
                    {batches.map((batch) => (
                        <TableRow
                            key={batch._id}
                            hover
                            className='cursor-pointer'
                        >
                            <TableCell>
                                <span className="font-medium text-gray-900 truncate block">{batch.name}</span>
                            </TableCell>
                            <TableCell>
                                <span className="text-sm text-gray-600">
                                    {batch.bookCount || 0}
                                </span>
                            </TableCell>
                            <TableCell>
                                <BatchStatusBadge status={batch.status} />
                            </TableCell>
                            <TableCell>
                                <span className="text-sm text-gray-600">
                                    {new Date(batch.createdAt).toLocaleDateString()}
                                </span>
                            </TableCell>
                            <TableCell align="center">
                                <div
                                    className="flex items-center justify-start space-x-2"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <ActionButton
                                        icon={<Eye className="w-4 h-4" />}
                                        onClick={() => onView(batch)}
                                        variant="primary"
                                        title="View batch"
                                        disabled={buttonLoading}
                                    />
                                    <ActionButton
                                        icon={<Trash2 className="w-4 h-4" />}
                                        onClick={() => onDelete(batch)}
                                        variant="danger"
                                        title="Delete batch"
                                        disabled={buttonLoading}
                                    />
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};

export default BatchTable;
