import { mountBrandIdentity } from './brand-identity.js';
import { mountModelPicker } from './model-picker.js';
import { mountSettings } from './settings.js';

export const inject = ['slots'];

export function apply(ctx) {
  mountSettings(ctx);
  mountBrandIdentity(ctx);
  mountModelPicker(ctx);
}
