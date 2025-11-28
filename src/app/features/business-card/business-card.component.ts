import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const DEFAULT_NAME = 'exmaple';
const DEFAULT_JOB = 'Teacher';
const DEFAULT_EMAIL = 'email@example.com';
const DEFAULT_PHONE = '+33 0 00 00 00 00';

const fallback = (value: string, defaultValue: string): string => {
  const trimmed = value.trim();
  return trimmed ? trimmed : defaultValue;
};

@Component({
  selector: 'app-business-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './business-card.component.html'
})
export class BusinessCardComponent {
  readonly name = signal('');
  readonly job = signal('');
  readonly email = signal('');
  readonly phone = signal('');

  readonly displayName = computed(() => fallback(this.name(), DEFAULT_NAME));
  readonly displayJob = computed(() => fallback(this.job(), DEFAULT_JOB));
  readonly displayEmail = computed(() => fallback(this.email(), DEFAULT_EMAIL));
  readonly displayPhone = computed(() => fallback(this.phone(), DEFAULT_PHONE));
  readonly quote = computed(() => {
    const job = this.job().trim();
    return job ? `Always ready for a new challenge as ${job}` : 'I give my best on every mission.';
  });
}
