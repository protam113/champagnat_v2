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
import React from 'react';
import { useForm } from 'react-hook-form';

import { useCreateMember } from '@/src/hooks';
import { CreateMemberDTO, CreateMemberSchema } from '@/src/types/dtos';
import { CreateMemberDialogProps } from '@/src/types/types/community/community.prop';
import { toast } from 'sonner';
import { MemberPositionSelect } from '../selects/position.select';

export const CreateMemberDialog: React.FC<CreateMemberDialogProps> = ({
  open,
  onOpenChange,
  community_id,
}) => {
  const form = useForm<CreateMemberDTO>({
    resolver: zodResolver(CreateMemberSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      phone_number: '',
      community_id: community_id || '',
      position_id: '',
      join_date: '',
      dob: '',
      first_vows_date: '',
      final_vows_date: '',
    },
  });

  // Update community_id when prop changes
  React.useEffect(() => {
    if (community_id) {
      form.setValue('community_id', community_id);
    }
  }, [community_id, form]);

  const createCommuinityMember = useCreateMember();

  const handlePositionChange = (positionId: string) => {
    form.setValue('position_id', positionId);
  };

  const onSubmit = async (data: CreateMemberDTO) => {
    try {
      // Prepare payload - remove empty optional fields
      const payload: any = {
        name: data.name,
        email: data.email,
        phone_number: data.phone_number,
        community_id: data.community_id,
        position_id: data.position_id,
      };

      // Add join_date - use current time if not provided
      if (data.join_date && data.join_date.trim() !== '') {
        payload.join_date = data.join_date;
      } else {
        payload.join_date = new Date().toISOString();
      }

      // Only add optional date fields if they have values
      if (data.dob && data.dob.trim() !== '') {
        payload.dob = data.dob;
      }

      if (data.first_vows_date && data.first_vows_date.trim() !== '') {
        payload.first_vows_date = data.first_vows_date;
      }

      if (data.final_vows_date && data.final_vows_date.trim() !== '') {
        payload.final_vows_date = data.final_vows_date;
      }

      await createCommuinityMember.mutateAsync(payload);
      toast.success('Thêm thành viên thành công!');
      onOpenChange(false);
      form.reset();
    } catch (error: any) {
      console.error('Error creating member:', error);
      toast.error(error.message || 'Lỗi khi thêm thành viên');
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto bg-white border-gray-300">
        <DialogHeader>
          <DialogTitle>Thêm Thành Viên Cộng Đoàn</DialogTitle>
          <DialogDescription>
            Điền đầy đủ thông tin để thêm thành viên mới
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
                  name="join_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Ngày Gia Nhập{' '}
                        <span className="text-gray-500 text-xs">
                          (Mặc định: hôm nay)
                        </span>
                      </FormLabel>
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
                disabled={createCommuinityMember.isPending}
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
                disabled={createCommuinityMember.isPending}
                className="bg-main text-white rounded-md hover:bg-main-700"
              >
                {createCommuinityMember.isPending ? 'Đang Tạo...' : 'Tạo'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
