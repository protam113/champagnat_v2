function deepFreeze<T>(obj: T): T {
  Object.getOwnPropertyNames(obj).forEach((key) => {
    const prop = (obj as any)[key];
    if (typeof prop === 'object' && prop !== null) {
      deepFreeze(prop);
    }
  });
  return Object.freeze(obj);
}

type RouteMap = {
  readonly HOME: string;
  readonly COMPANY: string;
  readonly REPORT: string;

  readonly BLOG: {
    readonly ROOT: string;
    readonly DETAIL: (slug: string) => string;
    readonly ID: string;
  };
  readonly SERVICE: {
    readonly ROOT: string;
    readonly DETAIL: (slug: string) => string;
    readonly ID: string;
  };
  readonly PRODUCT: {
    readonly ROOT: string;
    readonly DETAIL: (slug: string) => string;
    readonly ID: string;
  };
  readonly PROJECT: {
    readonly ROOT: string;
    readonly DETAIL: (slug: string) => string;
    readonly ID: string;
  };

  // Private route
  readonly LOGIN: string;
  readonly DASHBOARD: string;
  readonly ADMIN_TEAM: string;
  readonly ADMIN_TASK: string;
  readonly ADMIN_TYPE: string;
  readonly ADMIN_AUDIT_LOG: string;
  readonly ADMIN_REPORT: string;

  readonly ADMIN_TICKET: string;
};

const PORTAL = 'portal';

export const ROUTES: Readonly<RouteMap> = deepFreeze({
  HOME: `/${PORTAL}`,
  COMPANY: `/${PORTAL}/company`,
  REPORT: `/${PORTAL}/report`,

  BLOG: {
    ROOT: `/${PORTAL}/blogs`,
    DETAIL: (slug: string) => `/${PORTAL}/services/${slug}`,
    ID: '123',
  },
  SERVICE: {
    ROOT: `/${PORTAL}/services`,
    DETAIL: (slug: string) => `/${PORTAL}/services/${slug}`,
    ID: '123',
  },
  PRODUCT: {
    ROOT: `/${PORTAL}/products`,
    DETAIL: (slug: string) => `/${PORTAL}/services/${slug}`,
    ID: '123',
  },
  PROJECT: {
    ROOT: `/${PORTAL}/company`,
    DETAIL: (slug: string) => `/${PORTAL}/company/project/${slug}`,
    ID: '123',
  },

  LOGIN: '/admin/login',

  DASHBOARD: '/portal',
  ADMIN_TEAM: '/admin/team',
  ADMIN_TASK: '/admin/task',
  ADMIN_TYPE: '/admin/type',
  ADMIN_REPORT: '/admin/evidence',
  ADMIN_AUDIT_LOG: '/admin/audit-log',
  ADMIN_TICKET: '/admin/ticket',
} as const);
