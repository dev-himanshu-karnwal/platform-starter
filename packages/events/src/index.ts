export interface DomainEvent {
  readonly eventId: string;
  readonly eventType: string;
  readonly occurredAt: Date;
  readonly aggregateId: string;
}

export interface IntegrationEvent<TPayload = unknown> {
  readonly eventId: string;
  readonly eventType: string;
  readonly occurredAt: string;
  readonly payload: TPayload;
  readonly version: number;
}

export interface UserCreatedEvent extends DomainEvent {
  readonly eventType: 'user.created';
  readonly email: string;
  readonly name: string;
}

export interface UserUpdatedEvent extends DomainEvent {
  readonly eventType: 'user.updated';
  readonly changes: Record<string, unknown>;
}

export interface UserDeletedEvent extends DomainEvent {
  readonly eventType: 'user.deleted';
}

export type UserDomainEvent = UserCreatedEvent | UserUpdatedEvent | UserDeletedEvent;

export interface SendWelcomeEmailJob {
  readonly jobType: 'email.send-welcome';
  readonly userId: string;
  readonly email: string;
  readonly name: string;
}

export function createDomainEvent<T extends DomainEvent>(
  event: Omit<T, 'eventId' | 'occurredAt'> & { eventId?: string; occurredAt?: Date },
): T {
  return {
    ...event,
    eventId: event.eventId ?? crypto.randomUUID(),
    occurredAt: event.occurredAt ?? new Date(),
  } as T;
}
