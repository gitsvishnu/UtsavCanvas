import { Preferences } from '@capacitor/preferences';
import type { BannerLanguage, BannerTemplate, UiLanguage, UserProfile } from '../types/banner';

const PROFILE_STORAGE_KEY = 'utsavcanvas_user_profile_v1';
const CUSTOM_TEMPLATES_KEY = 'utsavcanvas_custom_templates_v1';

export const DEFAULT_USER_PROFILE: UserProfile = {
  senderName: 'From: The Kulkarni Family',
  city: 'Pune',
  uiLanguage: 'en',
  defaultBannerLanguage: 'mr',
  unlockedTemplateIds: [],
  unlockedProLayouts: false,
  geminiApiKey: ''
};

export async function loadUserProfile(): Promise<UserProfile> {
  try {
    const { value } = await Preferences.get({ key: PROFILE_STORAGE_KEY });
    if (!value) return DEFAULT_USER_PROFILE;
    const parsed = JSON.parse(value) as Partial<UserProfile>;
    return {
      senderName: parsed.senderName?.trim() || DEFAULT_USER_PROFILE.senderName,
      city: parsed.city?.trim() || DEFAULT_USER_PROFILE.city,
      uiLanguage: (parsed.uiLanguage as UiLanguage) || DEFAULT_USER_PROFILE.uiLanguage,
      defaultBannerLanguage:
        (parsed.defaultBannerLanguage as BannerLanguage) ||
        DEFAULT_USER_PROFILE.defaultBannerLanguage,
      unlockedTemplateIds: Array.isArray(parsed.unlockedTemplateIds)
        ? parsed.unlockedTemplateIds
        : [],
      unlockedProLayouts: Boolean(parsed.unlockedProLayouts),
      geminiApiKey: parsed.geminiApiKey ?? ''
    };
  } catch {
    return DEFAULT_USER_PROFILE;
  }
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  await Preferences.set({
    key: PROFILE_STORAGE_KEY,
    value: JSON.stringify(profile)
  });
}

export async function unlockVipTemplateInProfile(templateId: string): Promise<UserProfile> {
  const current = await loadUserProfile();
  if (current.unlockedTemplateIds.includes(templateId)) {
    return current;
  }
  const updated: UserProfile = {
    ...current,
    unlockedTemplateIds: [...current.unlockedTemplateIds, templateId]
  };
  await saveUserProfile(updated);
  return updated;
}

export async function unlockProLayoutsInProfile(): Promise<UserProfile> {
  const current = await loadUserProfile();
  if (current.unlockedProLayouts) return current;
  const updated: UserProfile = {
    ...current,
    unlockedProLayouts: true
  };
  await saveUserProfile(updated);
  return updated;
}

export function formatSenderFooter(senderName: string, city?: string): string {
  const cleanName = senderName.trim();
  const cleanCity = city?.trim();
  if (!cleanName && !cleanCity) return '';
  if (cleanName && cleanCity) return `${cleanName} • ${cleanCity}`;
  return cleanName || cleanCity || '';
}

export async function loadCustomTemplates(): Promise<BannerTemplate[]> {
  try {
    const { value } = await Preferences.get({ key: CUSTOM_TEMPLATES_KEY });
    if (!value) return [];
    const parsed = JSON.parse(value) as BannerTemplate[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveCustomTemplate(template: BannerTemplate): Promise<BannerTemplate[]> {
  const existing = await loadCustomTemplates();
  const updated = [template, ...existing.filter((t) => t.id !== template.id)];
  await Preferences.set({
    key: CUSTOM_TEMPLATES_KEY,
    value: JSON.stringify(updated)
  });
  return updated;
}

export async function deleteCustomTemplate(templateId: string): Promise<BannerTemplate[]> {
  const existing = await loadCustomTemplates();
  const updated = existing.filter((t) => t.id !== templateId);
  await Preferences.set({
    key: CUSTOM_TEMPLATES_KEY,
    value: JSON.stringify(updated)
  });
  return updated;
}
