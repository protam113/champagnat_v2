'use client';

import AuthHeading from '@/src/components/design/auth_heading.design';
import Container from '@/src/components/design/container';
import CalendarGrid from '@/src/components/pages/sections/calendar_admin.section';

const CalendarPage = () => {
  return (
    <Container
      className="min-h-screen bg-white rounded-lg p-6"
      width="md:max-w-8xl max-w-8xl"
    >
      <AuthHeading name="Lịch Công Giáo" desc="Quản lý lịch công giáo" />
      <CalendarGrid />
    </Container>
  );
};

export default CalendarPage;
