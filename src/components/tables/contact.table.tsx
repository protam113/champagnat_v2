'use client';

import React, { useState } from 'react';
// UI Components
import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/src/components/ui';

import { Icons } from '@/src/assets/icons';
import {
  useDeleteContact,
  useReviewContact,
} from '@/src/hooks/contact/useContact';
import { ContactTableProps } from '@/src/types';
import { ContactResponse } from '@/src/types/responses/contact/data.response';
import { ContactColumns } from '@/src/types/types/contact/contact.colum';
import { formatSmartDate } from '@/src/utils';
import { QuestionDialog } from '../forms/question.form';
import { ErrorCustom, NotiPostNull } from '../loading';
import { Skeleton } from '../ui';

const statusColors = {
  approved: 'text-green-600 bg-green-100',
  pending: 'text-yellow-600 bg-yellow-100',
  rejected: 'text-red-600 bg-red-100',
};

export const ContactTable: React.FC<ContactTableProps> = ({
  contacts,
  isLoading,
  isError,
}) => {
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [contactToDelete, setContactToDelete] = useState<string | null>(null);
  const [bulkAction, setBulkAction] = useState<string>('');

  const { mutate: updateStatus } = useReviewContact();
  const { mutate: deleteContact } = useDeleteContact();

  const handleDeleteClick = (categoryId: string) => {
    setContactToDelete(categoryId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (contactToDelete) {
      deleteContact(contactToDelete);
      setDeleteDialogOpen(false);
      setContactToDelete(null);
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const pendingIds = contacts
        .filter((c) => c.status === 'pending')
        .map((c) => c.id);
      setSelectedContacts(pendingIds);
    } else {
      setSelectedContacts([]);
    }
  };

  const handleSelectContact = (contactId: string, checked: boolean) => {
    if (checked) {
      setSelectedContacts((prev) => [...prev, contactId]);
    } else {
      setSelectedContacts((prev) => prev.filter((id) => id !== contactId));
    }
  };

  const handleBulkAction = () => {
    if (selectedContacts.length === 0) {
      return;
    }

    if (!bulkAction) {
      return;
    }

    updateStatus({
      ids: selectedContacts,
      status: bulkAction,
    });

    // Clear selection after action
    setSelectedContacts([]);
    setBulkAction('');
  };

  const toggleRowExpansion = (contactId: string) => {
    setExpandedRows((prev) => ({
      ...prev,
      [contactId]: !prev[contactId],
    }));
  };

  const pendingContacts = contacts.filter((c) => c.status === 'pending');
  const allPendingSelected =
    pendingContacts.length > 0 &&
    pendingContacts.every((c) => selectedContacts.includes(c.id));

  return (
    <>
      {/* Bulk Actions Bar */}
      {selectedContacts.length > 0 && (
        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-md flex items-center justify-between">
          <span className="text-sm font-medium text-blue-900">
            Đã chọn {selectedContacts.length} liên hệ
          </span>
          <div className="flex items-center gap-3">
            <Select value={bulkAction} onValueChange={setBulkAction}>
              <SelectTrigger className="w-[180px] bg-white">
                <SelectValue placeholder="Chọn hành động" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="approved">Duyệt</SelectItem>
                <SelectItem value="rejected">Từ chối</SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={handleBulkAction}
              disabled={!bulkAction}
              className="bg-main hover:bg-blue-700 text-white"
            >
              Áp dụng
            </Button>
            <Button
              variant="outline"
              onClick={() => setSelectedContacts([])}
              className="text-gray-600"
            >
              Hủy
            </Button>
          </div>
        </div>
      )}

      <div className="border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <input
                  type="checkbox"
                  checked={allPendingSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  disabled={pendingContacts.length === 0}
                  className="w-4 h-4 cursor-pointer"
                />
              </TableHead>
              {ContactColumns.map((col) => (
                <TableHead key={col.key} className={col.className}>
                  {col.label}
                </TableHead>
              ))}
              <TableHead>Hành Động</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isError ? (
              <TableRow>
                <TableCell
                  colSpan={ContactColumns.length + 2}
                  className="text-center"
                >
                  <ErrorCustom />
                </TableCell>
              </TableRow>
            ) : isLoading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Skeleton className="h-4 w-4 rounded-md" />
                  </TableCell>
                  {ContactColumns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                  <TableCell>
                    <Skeleton className="h-8 w-8" />
                  </TableCell>
                </TableRow>
              ))
            ) : contacts.length > 0 ? (
              contacts.map((contact: ContactResponse) => (
                <React.Fragment key={contact.id}>
                  <TableRow className="border-b transition-all duration-200">
                    <TableCell>
                      <input
                        type="checkbox"
                        checked={selectedContacts.includes(contact.id)}
                        onChange={(e) =>
                          handleSelectContact(contact.id, e.target.checked)
                        }
                        disabled={contact.status !== 'pending'}
                        className="w-4 h-4 cursor-pointer"
                      />
                    </TableCell>
                    {ContactColumns.map((col) => (
                      <TableCell key={col.key} className={col.className}>
                        {col.key === 'detail' && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleRowExpansion(contact.id)}
                            className="h-8 w-8"
                          >
                            {expandedRows[contact.id] ? (
                              <Icons.Eye className="h-4 w-4" />
                            ) : (
                              <Icons.EyeClosed className="h-4 w-4" />
                            )}
                          </Button>
                        )}
                        {col.key === 'name' && contact.full_name}
                        {col.key === 'email' && contact.email}
                        {col.key === 'phone_number' && contact.phone_number}
                        {col.key === 'status' && (
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              statusColors[
                                contact.status as keyof typeof statusColors
                              ] || 'text-gray-600 bg-gray-100'
                            }`}
                          >
                            {contact.status === 'approved'
                              ? ' Đã duyệt'
                              : contact.status === 'rejected'
                                ? ' Đã từ chối'
                                : ' Đang chờ'}
                          </span>
                        )}
                      </TableCell>
                    ))}
                    <TableCell>
                      <Button
                        size="icon"
                        onClick={() => handleDeleteClick(contact.id)}
                        className="bg-red-500 hover:bg-red-600"
                      >
                        <Icons.Trash className="h-4 w-4 text-white" />
                      </Button>
                    </TableCell>
                  </TableRow>

                  {expandedRows[contact.id] && (
                    <TableRow className="bg-white">
                      <TableCell
                        colSpan={ContactColumns.length + 2}
                        className="p-0 bg-white"
                      >
                        <div className="p-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-bold mb-2">
                                Chi Tiết Liên Hệ
                              </h4>
                              <div className="space-y-2 text-sm">
                                <div>
                                  <span className="font-medium">Tên:</span>{' '}
                                  {contact.full_name}
                                </div>
                                <div>
                                  <span className="font-medium">Email:</span>{' '}
                                  {contact.email}
                                </div>
                                <div>
                                  <span className="font-medium">Tel:</span>{' '}
                                  {contact.phone_number}
                                </div>
                                <div>
                                  <span className="font-medium">Ngày:</span>{' '}
                                  {formatSmartDate(contact.created_at)}
                                </div>
                                <div>
                                  <span className="font-medium">Cập nhật:</span>{' '}
                                  {formatSmartDate(contact.updated_at)}
                                </div>
                                <div>
                                  <span className="font-medium">
                                    Trạng thái:
                                  </span>{' '}
                                  <span
                                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                                      statusColors[
                                        contact.status as keyof typeof statusColors
                                      ] || 'text-gray-600 bg-gray-100'
                                    }`}
                                  >
                                    {contact.status === 'approved'
                                      ? ' Đã duyệt'
                                      : contact.status === 'rejected'
                                        ? ' Đã từ chối'
                                        : ' Đang chờ'}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium mb-2">
                                Lời Nhắn
                              </h4>
                              <div className="p-3 bg-muted rounded-md text-sm">
                                {contact.message || (
                                  <span className="text-muted-foreground italic">
                                    Không có lời nhắn
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={ContactColumns.length + 2}
                  className="text-center"
                >
                  <NotiPostNull message="Hiện tại không có liên hệ. Vui lòng quay lại sau" />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <QuestionDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        question="Bạn có chắc không?"
        description="Thao tác này không thể hoàn tác. Thao tác này sẽ xóa vĩnh viễn liên hệ này."
        onConfirm={handleDeleteConfirm}
      />
    </>
  );
};
