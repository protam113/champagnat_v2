'use client';

import Container from '@/src/components/design/container';
import { HistoryContent } from '@/src/components/pages/website/website.section';

const Page = () => {
  return (
    <Container>
      <div className=" py-10">
        <HistoryContent category="dac-sung-linh-dao" />
      </div>
    </Container>
  );
};

export default Page;
