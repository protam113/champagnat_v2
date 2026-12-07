'use client';

import Container from '@/src/components/design/container';
import { HistoryContent } from '@/src/components/pages/website/website.section';

const Page = () => {
  return (
    <Container>
      <div className=" py-10">
        <HistoryContent category="cuoc-doi-dang-sang-lap" />
      </div>
    </Container>
  );
};

export default Page;
