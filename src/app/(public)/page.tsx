import { PushButton } from '@/src/components/button';
import Container from '@/src/components/design/container';
import DonationPostsSecion from '@/src/components/pages/home/donation-post.section';
import { EventPostsSecion } from '@/src/components/pages/home/event-post.section';
import Hero from '@/src/components/pages/home/hero';
import { Introduce } from '@/src/components/pages/home/introduce';
import MessagePostsSecion from '@/src/components/pages/home/message-post.section';
import PostsSecion from '@/src/components/pages/home/post.section';

export default function Home() {
  return (
    <section>
      <Hero />
      <div>
        <Container>
          <PushButton label="Đôi Nét Về Hội Dòng" href="/about" />
          <Introduce />
          <PushButton label="Thư Đấng Sáng Lập" href="/founder/message" />
          <MessagePostsSecion />
          <PushButton label="Tin Tức" href="/news" />
          <PostsSecion type="news" href="news" />
          <PushButton label="Giáo Hội" href="/blogs" />
          <PostsSecion type="blog" href="blogs" />

          <PushButton label="Sứ Vụ" href="missions" />
          <PostsSecion type="mission" href="missions" />

          <PushButton label="Quyên Góp" href="/donation " />
          <DonationPostsSecion />

          <PushButton label="Dự Án" href="/projects" />
          <EventPostsSecion />
          <PushButton label="Tư Liệu" href="/documents" />
          <PostsSecion type="document" href="documents" />
        </Container>
      </div>
    </section>
  );
}
