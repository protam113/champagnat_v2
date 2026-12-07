'use client';
// src/components/Contact.tsx
import { useCreateContact } from '@/src/hooks/contact/useContact';
import { CreateContactDTO, CreateContactSchema } from '@/src/types/dtos';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Container from '../design/container';

const Contact = ({ eventId }: { eventId?: string }) => {
  const form = useForm<CreateContactDTO>({
    resolver: zodResolver(CreateContactSchema),
    mode: 'onSubmit', // Changed from onChange to onSubmit
    defaultValues: {
      full_name: '',
      email: '',
      phone_number: '',
      message: '',
      ...(eventId && { event_id: eventId }), // Only include if eventId exists
    },
  });

  const addContactMutation = useCreateContact();

  const onSubmit = async (data: CreateContactDTO) => {
    try {
      // Remove event_id if it's null or undefined
      const submitData: CreateContactDTO = {
        ...data,
      };

      if (!submitData.event_id) {
        delete submitData.event_id;
      }

      await addContactMutation.mutateAsync(submitData);
      form.reset();
    } catch (error: any) {
      console.error('Error creating contact:', error);
      toast.error(error.message || 'Lỗi khi gửi thông tin liên hệ');
    }
  };

  return (
    <Container>
      <div
        className="contact p-6 bg-primary-500 rounded-lg shadow-md max-w-4xl mx-auto my-10"
        data-aos="fade-up"
      >
        <div className="text-center pb-5">
          <h2 className="text-24 text-white font-bold">Thông Tin Liên Hệ</h2>
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-6"
        >
          {/* Debug info - remove after testing */}
          {Object.keys(form.formState.errors).length > 0 && (
            <div className="w-full bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              <p className="font-bold">Validation Errors:</p>
              <pre className="text-xs">
                {JSON.stringify(form.formState.errors, null, 2)}
              </pre>
            </div>
          )}
          {/* Left Section: Four Fields (added new field for Giáo Xứ / Giáo Phận) */}
          <div className="flex-1 flex flex-col space-y-4">
            <div>
              <label className="block text-16 text-white mb-1" htmlFor="name">
                Họ Và Tên
              </label>
              <input
                type="text"
                id="full_name"
                placeholder="Nhập họ và tên"
                {...form.register('full_name')}
                className="w-full px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
              />
              {form.formState.errors.full_name && (
                <p className="text-red-200 text-sm mt-1">
                  {form.formState.errors.full_name.message}
                </p>
              )}
            </div>
            <div>
              <label
                className="block text-16 text-white font-medium mb-1"
                htmlFor="email"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Nhập địa chỉ email"
                {...form.register('email')}
                className="w-full px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
              />
              {form.formState.errors.email && (
                <p className="text-red-200 text-sm mt-1">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>
            <div>
              <label
                className="block text-16 text-white font-medium mb-1"
                htmlFor="phone"
              >
                Điện Thoại
              </label>
              <input
                type="tel"
                id="phone_number"
                placeholder="Nhập số điện thoại"
                {...form.register('phone_number')}
                className="w-full px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
              />
              {form.formState.errors.phone_number && (
                <p className="text-red-200 text-sm mt-1">
                  {form.formState.errors.phone_number.message}
                </p>
              )}
            </div>
          </div>

          {/* Right Section: Message Field */}
          <div className="flex-1 flex flex-col space-y-4">
            <div>
              <label
                className="block text-white font-medium mb-1"
                htmlFor="messages"
              >
                Nội Dung
              </label>
              <textarea
                id="message"
                placeholder="Nội dung liên hệ"
                {...form.register('message')}
                className="w-full px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 h-40 resize-none"
              ></textarea>
              {form.formState.errors.message && (
                <p className="text-red-200 text-sm mt-1">
                  {form.formState.errors.message.message}
                </p>
              )}
            </div>
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="text-16 bg-white py-2 px-5 rounded-lg transform transition-transform duration-300 hover:bg-yellow-500 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {form.formState.isSubmitting ? 'Đang gửi...' : 'Gửi Liên Hệ'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </Container>
  );
};

export default Contact;
