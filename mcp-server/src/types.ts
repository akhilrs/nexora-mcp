export interface AcceptanceCriterion {
  criterion: string;
  testable: boolean;
}

export interface CurrentUser {
  id: string;
  email: string;
  full_name: string;
}

export interface WorkItem {
  id: string;
  organization_id: string;
  project_id: string;
  display_id: string;
  parent_id: string | null;
  item_type: 'epic' | 'story' | 'task' | 'bug' | 'feature';
  title: string;
  description: string | null;
  status: 'backlog' | 'todo' | 'in_progress' | 'in_review' | 'completed' | 'wont_do';
  priority: number;
  assigned_to_id: string | null;
  milestone_id: string | null;
  stream_id: string | null;
  due_date: string | null;
  estimated_hours: number | null;
  tags: string[] | null;
  acceptance_criteria: AcceptanceCriterion[] | null;
  completed_at: string | null;
  is_archived?: boolean;
  created_at: string;
  updated_at: string;
}

export type MessageCategory = 'announcement' | 'update' | 'pitch' | 'question' | 'fyi';

export interface Message {
  id: string;
  organization_id: string;
  project_id: string;
  title: string;
  content: string;
  category: MessageCategory;
  author_id: string | null;
  is_pinned: boolean;
  is_draft: boolean;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: string;
  organization_id: string;
  work_item_id: string | null;
  message_id: string | null;
  content: string;
  author_id: string;
  parent_comment_id: string | null;
  is_ai_generated: boolean;
  is_internal: boolean;
  created_at: string;
  updated_at: string;
}

export interface BulkCommentItem {
  work_item_id: string;
  content: string;
  is_internal?: boolean;
}

export interface BulkCommentResult {
  index: number;
  work_item_id: string;
  comment: Comment | null;
  error: string | null;
}

export interface BulkCommentResponse {
  results: BulkCommentResult[];
}

export interface BulkUpdateBody {
  ids: string[];
  status?: WorkItem['status'];
  priority?: number;
  assigned_to_id?: string;
}

export interface Project {
  id: string;
  organization_id: string;
  name: string;
  description: string | null;
  code: string;
  status: 'planning' | 'active' | 'paused' | 'completed' | 'archived';
  start_date: string | null;
  target_end_date: string | null;
  project_lead_id: string | null;
  priority: number;
  created_at: string;
  updated_at: string;
}

export interface TimeEntry {
  id: string;
  organization_id: string;
  project_id: string;
  work_item_id: string | null;
  employee_id: string;
  date: string;
  duration_minutes: number;
  started_at: string | null;
  ended_at: string | null;
  is_running: boolean;
  is_manual: boolean;
  is_billable: boolean;
  description: string | null;
  approval_status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  updated_at: string;
  // PM-407 pause/resume + PM-418: backend exposes these on the time-entry
  // schema (see src/schemas/time_entry.py). Optional so callers tolerate
  // older API responses that pre-date the columns.
  paused_at?: string | null;
  accumulated_minutes?: number;
  pause_reason?: string | null;
  // Agent timers. Optional: older servers have none, and every timer is the person's own.
  is_agent?: boolean;
  agent_client?: string | null;
  work_item_display_id?: string | null;
  work_item_title?: string | null;
}

export interface Stream {
  id: string;
  organization_id: string;
  project_id: string;
  name: string;
  description: string | null;
  status: 'active' | 'paused' | 'completed' | 'archived';
  color_code: string | null;
  position: number;
  created_at: string;
  updated_at: string;
}

export interface Dependency {
  id: string;
  organization_id: string;
  work_item_id: string;
  depends_on_id: string;
  dependency_type: 'blocks' | 'relates_to';
  created_at: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

export interface WorkItemActivity {
  id: string;
  work_item_id: string;
  activity_type: string;
  source: string;
  agent_name: string | null;
  title: string;
  content: string | null;
  extra_data: Record<string, unknown> | null;
  created_at: string;
}

export interface ActivityLogEntry {
  id: string;
  module: string;
  actor_id: string | null;
  action: string;
  entity_type: string;
  entity_id: string;
  summary: string;
  created_at: string;
}

// PM-327: attachment metadata as returned by
// GET /projects/{p}/work-items/{wi}/attachments. Parent linkage is via the
// first non-null of comment_id > message_id > work_item_id > project_id
// (strict precedence — see deriveAttachmentParent helper).
export interface Attachment {
  id: string;
  organization_id: string;
  work_item_id: string | null;
  message_id: string | null;
  comment_id: string | null;
  project_id: string | null;
  file_key: string;
  file_name: string;
  file_size_bytes: number;
  mime_type: string;
  uploaded_by_id: string;
  created_at: string;
}
