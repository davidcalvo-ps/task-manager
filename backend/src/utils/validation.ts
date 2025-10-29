const VALID_STATUSES = ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];
const VALID_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];

export const validateTask = (data: any): { valid: boolean; error?: string } => {
  if (!data.title || typeof data.title !== 'string' || data.title.trim().length === 0) {
    return { valid: false, error: 'Title is required and must be a non-empty string' };
  }

  if (data.title.length > 200) {
    return { valid: false, error: 'Title must not exceed 200 characters' };
  }

  if (data.description && typeof data.description !== 'string') {
    return { valid: false, error: 'Description must be a string' };
  }

  if (data.description && data.description.length > 1000) {
    return { valid: false, error: 'Description must not exceed 1000 characters' };
  }

  if (data.status && !VALID_STATUSES.includes(data.status)) {
    return { valid: false, error: `Status must be one of: ${VALID_STATUSES.join(', ')}` };
  }

  if (data.priority && !VALID_PRIORITIES.includes(data.priority)) {
    return { valid: false, error: `Priority must be one of: ${VALID_PRIORITIES.join(', ')}` };
  }

  if (data.dueDate) {
    const date = new Date(data.dueDate);
    if (isNaN(date.getTime())) {
      return { valid: false, error: 'Invalid due date format' };
    }
  }

  return { valid: true };
};