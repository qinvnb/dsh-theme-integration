import { mountBackground } from './background.js';
import { mountBrandIdentity } from './brand-identity.js';
import { mountMessageActions } from './message-actions.js';
import { mountModelPicker } from './model-picker.js';
import { mountSettings } from './settings.js';

export const inject = ['slots'];

export function apply(ctx) {
  mountSettings(ctx);
  mountBrandIdentity(ctx);
  mountBackground(ctx);
  mountModelPicker(ctx);
  mountMessageActions(ctx);
}
