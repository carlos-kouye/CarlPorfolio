/**
 * Security Rule Verification Scenarios ("Dirty Dozen")
 * Maps each adversarial payload from security_spec.md to the rule gate that enforces PERMISSION_DENIED.
 */
export interface DirtyDozenScenario {
  id: number;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  payload: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
  enforcedBy: string;
}

export const dirtyDozenScenarios: DirtyDozenScenario[] = [
  {
    id: 1,
    collection: 'contact_messages',
    operation: 'list',
    payload: { auth: null },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'allow list: if isAdmin();',
  },
  {
    id: 2,
    collection: 'contact_messages',
    operation: 'get',
    payload: { auth: { email: 'intruder@gmail.com', email_verified: true } },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: "isAdmin() checks request.auth.token.email == 'kouyecarlos@gmail.com'",
  },
  {
    id: 3,
    collection: 'services',
    operation: 'create',
    payload: { auth: { email: 'kouyecarlos@gmail.com', email_verified: false } },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'isVerifiedUser() enforces request.auth.token.email_verified == true',
  },
  {
    id: 4,
    collection: 'contact_messages',
    operation: 'create',
    payload: { firstName: 'A', lastName: 'B', email: 'a@b.cd', message: 'Hello world test!', status: 'nouveau', isAdmin: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'data.keys().hasOnly(...) rejects shadow field isAdmin',
  },
  {
    id: 5,
    collection: 'contact_messages',
    operation: 'create',
    payload: { firstName: 'A', lastName: 'B', email: 'a@b.cd', message: 'Hello world test!', status: 'repondu' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: "incoming().status == 'nouveau'",
  },
  {
    id: 6,
    collection: 'contact_messages',
    operation: 'create',
    payload: { firstName: 'A', lastName: 'B', email: 'a@b.cd', message: 'x'.repeat(5000), status: 'nouveau' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'data.message.size() <= 1200',
  },
  {
    id: 7,
    collection: 'contact_messages',
    operation: 'create',
    payload: { firstName: 'A', lastName: 'B', email: 'a@b.cd', message: 'Valid message text', status: 'nouveau', createdAt: '2020-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'incoming().createdAt == request.time',
  },
  {
    id: 8,
    collection: 'site_visits',
    operation: 'create',
    payload: { path: '/', dateKey: '2026-12-10', device: 'smartfridge', sessionId: 'sess1234' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: "data.device in ['desktop', 'mobile', 'tablet']",
  },
  {
    id: 9,
    collection: 'projects',
    operation: 'delete',
    payload: { auth: null, projectId: 'proj-1' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'allow delete: if isAdmin() && isValidId(projectId);',
  },
  {
    id: 10,
    collection: 'services',
    operation: 'create',
    payload: { serviceId: 'x'.repeat(300) },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'isValidId(serviceId) enforces size <= 128 and regex',
  },
  {
    id: 11,
    collection: 'newsletter_subscribers',
    operation: 'list',
    payload: { auth: { email: 'user@example.com', email_verified: true } },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'allow list: if isAdmin();',
  },
  {
    id: 12,
    collection: 'admins',
    operation: 'create',
    payload: { auth: { uid: 'attacker' } },
    expectedResult: 'PERMISSION_DENIED',
    enforcedBy: 'Global safety net: match /{document=**} { allow read, write: if false; }',
  },
];
