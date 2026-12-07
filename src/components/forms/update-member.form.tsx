'use client';

import {
  Button,
  Calendar,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/src/components/ui';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { useUpdateMember } from '@/src/hooks';
import { CommunityMemberResponse } from '@/src/types';
import { UpdateMemberDTO, UpdateMemberSchema } from '@/src/types/dtos';
import { toast } from 'sonner';
import { MemberPositionSelect } from '../selects/position.select';

interface UpdateMemberDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  member: CommunityMemberResponse | null;
  community_id: string;
}

export const UpdateMemberDialog: React.FC<UpdateMemberDialogProps> = ({
  open,
  onOpenChange,
  member,
  community_id,
}) => {
  const form = useForm<UpdateMemberDTO>({
    resolver: zodResolver(UpdateMemberSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      phone_number: '',
      position_id: '',
      join_date: '',
      dob: '',
      first_vows_date: '',
      final_vows_date: '',
    },
  });

  const updateMutation = useUpdateMember(member?.id || '');

  // Load member data when dialog opens
  useEffect(() => {
    if (member) {
      form.reset({
        name: member.name || '',
        email: member.email || '',
        phone_number: member.phone_number || '',
        position_id: member.position?.id || '',
        join_date: member.join_date
          ? typeof member.join_date === 'string'
            ? member.join_date
            : member.join_date.toISOString()
          : '',
        dob: member.dob
          ? typeof member.dob === 'string'
            ? member.dob
            : member.dob.toISOString()
          : '',
        first_vows_date: member.first_vows_date
          ? typeof member.first_vows_date === 'string'
            ? member.first_vows_date
            : member.first_vows_date.toISOString()
          : '',
        final_vows_date: member.final_vows_date
          ? typeof member.final_vows_date === 'string'
            ? member.final_vows_date
            : member.final_vows_date.toISOString()
          : '',
      });
    }
  }, [member, form]);

  const handlePositionChange = (positionId: string) => {
    form.setValue('position_id', positionId);
  };

  const onSubmit = async (data: UpdateMemberDTO) => {
    try {
      if (!member?.id) {
        toast.error('Không tìm thấy thành viên');
        return;
      }

      // Prepare payload - only send fields that have values
      const payload: any = {
        name: data.name,
        email: data.email,
        phone_number: data.phone_number,
        position_id: data.position_id,
      };

      // Only add optional date fields if they have values
      if (data.join_date && data.join_date.trim() !== '') {
        payload.join_date = data.join_date;
      }

      if (data.dob && data.dob.trim() !== '') {
        payload.dob = data.dob;
      }

      if (data.first_vows_date && data.first_vows_date.trim() !== '') {
        payload.first_vows_date = data.first_vows_date;
      }

      if (data.final_vows_date && data.final_vows_date.trim() !== '') {
        payload.final_vows_date = data.final_vows_date;
      }

      await updateMutation.mutateAsync(payload);
      onOpenChange(false);
    } catch (error: any) {
      console.error('Error updating member:', error);
      toast.error(error.message || 'Lỗi khi cập nhật thành viên');
    }
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto bg-white border-gray-300">
        <DialogHeader>
          <DialogTitle>Cập Nhật Thành Viên</DialogTitle>
          <DialogDescription>
            Chỉnh sửa thông tin thành viên cộng đoàn
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid gap-4 py-4">
              {/* Two column layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Tên Thành Viên <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Nhập tên thành viên"
                          {...field}
                          className="rounded-md border-gray-300"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Email <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Nhập email"
                          {...field}
                          className="rounded-md border-gray-300"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone_number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Số Điện Thoại <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          placeholder="Nhập số điện thoại"
                          {...field}
                          className="rounded-md border-gray-300"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="position_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Chức Vụ <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <MemberPositionSelect
                          selectedPosition={field.value}
                          handlePositionChange={handlePositionChange}
                          community_id={community_id}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="dob"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ngày Sinh</FormLabel>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input
                            type="date"
                            value={
                              field.value
                                ? format(new Date(field.value), 'yyyy-MM-dd')
                                : ''
                            }
                            onChange={(e) => {
                              const date = e.target.value
                                ? new Date(e.target.value).toISOString()
                                : '';
                              field.onChange(date);
                            }}
                            className="flex-1 rounded-md border-gray-300"
                            placeholder="YYYY-MM-DD"
                          />
                        </FormControl>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              type="button"
                              variant="outline"
                              className="px-3"
                            >
                              <CalendarIcon className="h-4 w-4" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent
                            className="w-auto p-0 bg-white"
                            align="start"
                          >
                            <Calendar mode="single" />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="join_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ngày Gia Nhập</FormLabel>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input
                            type="date"
                            value={
                              field.value
                                ? format(new Date(field.value), 'yyyy-MM-dd')
                                : ''
                            }
                            onChange={(e) => {
                              const date = e.target.value
                                ? new Date(e.target.value).toISOString()
                                : '';
                              field.onChange(date);
                            }}
                            className="flex-1 rounded-md border-gray-300"
                            placeholder="YYYY-MM-DD"
                          />
                        </FormControl>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              type="button"
                              variant="outline"
                              className="px-3"
                            >
                              <CalendarIcon className="h-4 w-4" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent
                            className="w-auto p-0 bg-white"
                            align="start"
                          >
                            <Calendar
                              mode="single"
                              className="bg-white"
                              selected={
                                field.value ? new Date(field.value) : undefined
                              }
                              onSelect={(date) =>
                                field.onChange(date?.toISOString() || '')
                              }
                              captionLayout="dropdown"
                              fromYear={1900}
                              toYear={new Date().getFullYear()}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="first_vows_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ngày Khấn Lần Đầu</FormLabel>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input
                            type="date"
                            value={
                              field.value
                                ? format(new Date(field.value), 'yyyy-MM-dd')
                                : ''
                            }
                            onChange={(e) => {
                              const date = e.target.value
                                ? new Date(e.target.value).toISOString()
                                : '';
                              field.onChange(date);
                            }}
                            className="flex-1 rounded-md border-gray-300"
                            placeholder="YYYY-MM-DD"
                          />
                        </FormControl>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              type="button"
                              variant="outline"
                              className="px-3"
                            >
                              <CalendarIcon className="h-4 w-4" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent
                            className="w-auto p-0 bg-white"
                            align="start"
                          >
                            <Calendar
                              mode="single"
                              className="bg-white"
                              selected={
                                field.value ? new Date(field.value) : undefined
                              }
                              onSelect={(date) =>
                                field.onChange(date?.toISOString() || '')
                              }
                              captionLayout="dropdown"
                              fromYear={1900}
                              toYear={new Date().getFullYear()}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="final_vows_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ngày Khấn Trọn Đời</FormLabel>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input
                            type="date"
                            value={
                              field.value
                                ? format(new Date(field.value), 'yyyy-MM-dd')
                                : ''
                            }
                            onChange={(e) => {
                              const date = e.target.value
                                ? new Date(e.target.value).toISOString()
                                : '';
                              field.onChange(date);
                            }}
                            className="flex-1 rounded-md border-gray-300"
                            placeholder="YYYY-MM-DD"
                          />
                        </FormControl>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              type="button"
                              variant="outline"
                              className="px-3"
                            >
                              <CalendarIcon className="h-4 w-4" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent
                            className="w-auto p-0 bg-white"
                            align="start"
                          >
                            <Calendar
                              mode="single"
                              className="bg-white"
                              selected={
                                field.value ? new Date(field.value) : undefined
                              }
                              onSelect={(date) =>
                                field.onChange(date?.toISOString() || '')
                              }
                              captionLayout="dropdown"
                              fromYear={1900}
                              toYear={new Date().getFullYear()}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={updateMutation.isPending}
                className="border-main text-main rounded-md bg-white"
              >
                Hủy
              </Button>
              <Button
                type="button"
                onClick={async () => {
                  const isValid = await form.trigger();
                  if (isValid) {
                    const data = form.getValues();
                    onSubmit(data);
                  }
                }}
                disabled={updateMutation.isPending}
                className="bg-main text-white rounded-md hover:bg-main-700"
              >
                {updateMutation.isPending ? 'Đang Cập Nhật...' : 'Cập Nhật'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
