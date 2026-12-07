//api/api.ts

// Use Next.js rewrite for API calls (avoids CORS issues)
// In development: /api/v1 -> Next.js rewrites to backend
// In production: /api/v1 -> Next.js rewrites to backend
const apiPath = '/api/v1';
const baseURL = apiPath;

const buildUrl = (path: string) => path;

/**
 * ========== @Endpoints ==========
 */
const endpoints = {
  // AUTH - USER
  logout: buildUrl('/auth/logout'),
  login: buildUrl('/auth/login'),
  register: buildUrl('/auth/register'),
  refresh: buildUrl('/auth/refresh'),

  // PASSWORD
  change_password: buildUrl('/users/password/change-password'),
  reset_password: buildUrl('/auth/reset-password'),
  forgot_password: buildUrl('/auth/forgot-password'),

  //   PROFILE
  profile: buildUrl('/users/profile'),
  update_profile: buildUrl('/users/update-profile'),
  update_avatar: buildUrl('/users/profile/avatar'),

  // USER
  users: buildUrl('/users'),
  manager: buildUrl('/users/manager'),
  users_inactive: buildUrl('/users/inactive'),
  users_activate: buildUrl('/users/activate'),
  delete_user: (id: string) => buildUrl(`/users/manager/${id}`),
  promote_manager: (id: string) => buildUrl(`/users/${id}/promote`),
  demote_manager: (id: string) => buildUrl(`/users/${id}/demote`),

  // WEB INFO
  about: buildUrl('/about'),
  gallery: buildUrl('/gallery'),
  videos: buildUrl('/documents'),
  video: (id: string) => buildUrl(`/documents/${id}`),

  banners: buildUrl('/banners'),
  banner: (id: string) => buildUrl(`/banners/${id}`),

  // CATEGORY
  categories: buildUrl('/categories'),
  category: (id: string) => buildUrl(`/categories/${id}`),
  category_slug: (slug: string) => buildUrl(`/categories/${slug}`),

  //   BLGOS
  posts: buildUrl('/posts'),
  post: (id: string) => buildUrl(`/posts/${id}`),
  post_slug: (slug: string) => buildUrl(`/posts/${slug}`),

  comments: buildUrl('/comments'),
  comment: (id: string) => buildUrl(`/comments/${id}`),

  queues: buildUrl('/queues'),
  queue: (id: string) => buildUrl(`/queues/${id}`),
  queue_review: (id: string) => buildUrl(`/queues/${id}/review`),

  contacts: buildUrl('/contacts'),
  contact: (id: string) => buildUrl(`/contacts/${id}`),
  contact_review: buildUrl('/contacts/approve'),

  schedules: buildUrl('/schedules'),
  schedule: (id: string) => buildUrl(`/schedules/${id}`),

  messages: buildUrl('/messages'),
  message: (id: string) => buildUrl(`/messages/${id}`),
  message_slug: (slug: string) => buildUrl(`/messages/${slug}`),

  // EVENT
  events: buildUrl('/events'),
  event: (id: string) => buildUrl(`/events/${id}`),
  event_slug: (slug: string) => buildUrl(`/events/${slug}`),

  donations: buildUrl('/donations'),
  donation: (id: string) => buildUrl(`/donations/${id}`),
  donation_slug: (slug: string) => buildUrl(`/donations/${slug}`),

  // WEBSITE INFO
  websites: buildUrl('/websites'),
  website: (id: string) => buildUrl(`/websites/${id}`),
  website_slug: (slug: string) => buildUrl(`/websites/${slug}`),

  // HISTORY
  histories: buildUrl('/login-history'),
  my_histories: buildUrl('/login-history/me'),

  // STATISTICS
  statistic_user_overview: buildUrl('/user/statistics/overview'),
  statistic_user_growth: buildUrl('/user/statistics/growth'),
  statistic_user_role: buildUrl('/user/statistics/role'),
  statistic_user_activity: buildUrl('/user/statistics/activity'),

  // MEDIA
  presign: buildUrl('/medias/presign'),
  presign_s3: buildUrl('/medias/presign-s3'),
  confirm: (id: string) => buildUrl(`/medias/${id}/submit`),
  delete_media: buildUrl('/medias'),

  // COMMYUNITY
  communities: buildUrl('/communities'),
  community: (id: string) => buildUrl(`/communities/${id}`),

  community_members: buildUrl('/community-members'),
  community_member: (id: string) => buildUrl(`/community-members/${id}`),

  community_positions: buildUrl('/community-positions'),
  community_position: (id: string) => buildUrl(`/community-positions/${id}`),
};

export { baseURL, endpoints };
