import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  DEFAULT_PROFILE,
  DEFAULT_SKILLS,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROJECTS,
  DEFAULT_BLOGS,
  DEFAULT_GALLERY,
  DEFAULT_SITE_SETTINGS,
} from '../data/defaultPortfolioData';

function mapSettingsRows(rows = []) {
  const mapped = { ...DEFAULT_SITE_SETTINGS };
  for (const row of rows) {
    if (row?.setting_key && row?.setting_value) {
      mapped[row.setting_key] = {
        ...(DEFAULT_SITE_SETTINGS[row.setting_key] || {}),
        ...(typeof row.setting_value === 'object' && !Array.isArray(row.setting_value)
          ? row.setting_value
          : {}),
      };
      if (Array.isArray(row.setting_value)) {
        mapped[row.setting_key] = row.setting_value;
      }
    }
  }
  return mapped;
}

export function getDefaultPortfolioState() {
  return {
    profile: DEFAULT_PROFILE,
    skills: DEFAULT_SKILLS,
    experiences: DEFAULT_EXPERIENCES,
    projects: DEFAULT_PROJECTS,
    blogs: DEFAULT_BLOGS,
    gallery: DEFAULT_GALLERY,
    settings: DEFAULT_SITE_SETTINGS,
    source: 'default',
  };
}

export async function fetchPublicPortfolioData() {
  if (!isSupabaseConfigured || !supabase) {
    return getDefaultPortfolioState();
  }

  try {
    const [
      profilesRes,
      skillsRes,
      experiencesRes,
      projectsRes,
      blogsRes,
      galleryRes,
      settingsRes,
    ] = await Promise.all([
      supabase.from('profiles').select('*').eq('is_published', true).order('updated_at', { ascending: false }).limit(1),
      supabase.from('skills').select('*').eq('is_published', true).order('display_order', { ascending: true }).order('created_at', { ascending: true }),
      supabase.from('experiences').select('*').eq('is_published', true).order('display_order', { ascending: true }),
      supabase.from('projects').select('*').eq('is_published', true).order('display_order', { ascending: true }).order('created_at', { ascending: true }),
      supabase.from('blogs').select('*').eq('status', 'published').order('published_at', { ascending: false }),
      supabase.from('gallery').select('*').eq('is_published', true).order('display_order', { ascending: true }).order('created_at', { ascending: true }),
      supabase.from('site_settings').select('*'),
    ]);

    const dbProfile = profilesRes.data?.[0];
    const dbSkills = skillsRes.data;
    const dbExperiences = experiencesRes.data;
    const dbProjects = projectsRes.data;
    const dbBlogs = blogsRes.data;
    const dbGallery = galleryRes.data;
    const dbSettings = settingsRes.data;

    return {
      profile: dbProfile ? { ...DEFAULT_PROFILE, ...dbProfile } : DEFAULT_PROFILE,
      skills: dbSkills && dbSkills.length > 0 ? dbSkills : DEFAULT_SKILLS,
      experiences: dbExperiences && dbExperiences.length > 0 ? dbExperiences : DEFAULT_EXPERIENCES,
      projects: dbProjects && dbProjects.length > 0 ? dbProjects : DEFAULT_PROJECTS,
      blogs: dbBlogs && dbBlogs.length > 0 ? dbBlogs : DEFAULT_BLOGS,
      gallery: dbGallery && dbGallery.length > 0 ? dbGallery : DEFAULT_GALLERY,
      settings: dbSettings && dbSettings.length > 0 ? mapSettingsRows(dbSettings) : DEFAULT_SITE_SETTINGS,
      source: 'supabase',
    };
  } catch (err) {
    console.error('Failed to load public portfolio data from Supabase:', err);
    return getDefaultPortfolioState();
  }
}

export async function fetchBlogBySlug(slug) {
  if (!isSupabaseConfigured || !supabase) {
    return DEFAULT_BLOGS.find((b) => b.slug === slug) || null;
  }
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (error || !data) {
    return DEFAULT_BLOGS.find((b) => b.slug === slug) || null;
  }
  return data;
}

export async function fetchAdminPortfolioData() {
  if (!supabase) throw new Error('Supabase is not configured');

  const [
    profilesRes,
    skillsRes,
    experiencesRes,
    projectsRes,
    blogsRes,
    galleryRes,
    settingsRes,
  ] = await Promise.all([
    supabase.from('profiles').select('*').order('updated_at', { ascending: false }),
    supabase.from('skills').select('*').order('display_order', { ascending: true }).order('created_at', { ascending: true }),
    supabase.from('experiences').select('*').order('display_order', { ascending: true }),
    supabase.from('projects').select('*').order('display_order', { ascending: true }).order('created_at', { ascending: true }),
    supabase.from('blogs').select('*').order('created_at', { ascending: false }),
    supabase.from('gallery').select('*').order('display_order', { ascending: true }).order('created_at', { ascending: true }),
    supabase.from('site_settings').select('*'),
  ]);

  const errors = [
    profilesRes.error,
    skillsRes.error,
    experiencesRes.error,
    projectsRes.error,
    blogsRes.error,
    galleryRes.error,
    settingsRes.error,
  ].filter(Boolean);

  if (errors.length > 0) {
    throw errors[0];
  }

  return {
    profiles: profilesRes.data || [],
    skills: skillsRes.data || [],
    experiences: experiencesRes.data || [],
    projects: projectsRes.data || [],
    blogs: blogsRes.data || [],
    gallery: galleryRes.data || [],
    settingsRows: settingsRes.data || [],
    settings: mapSettingsRows(settingsRes.data || []),
  };
}

export async function saveProfile(payload, id = null) {
  const record = { ...payload, updated_at: new Date().toISOString() };
  if (id) {
    const { data, error } = await supabase.from('profiles').update(record).eq('id', id).select().single();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from('profiles').insert(record).select().single();
  if (error) throw error;
  return data;
}

export async function upsertSkill(payload, id = null) {
  if (id) {
    const { data, error } = await supabase.from('skills').update(payload).eq('id', id).select().single();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from('skills').insert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function deleteSkill(id) {
  const { error } = await supabase.from('skills').delete().eq('id', id);
  if (error) throw error;
}

export async function upsertExperience(payload, id = null) {
  const cleanPayload = {
    ...payload,
    start_date: payload.start_date || null,
    end_date: payload.is_current ? null : payload.end_date || null,
  };
  if (id) {
    const { data, error } = await supabase.from('experiences').update(cleanPayload).eq('id', id).select().single();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from('experiences').insert(cleanPayload).select().single();
  if (error) throw error;
  return data;
}

export async function deleteExperience(id) {
  const { error } = await supabase.from('experiences').delete().eq('id', id);
  if (error) throw error;
}

export async function upsertProject(payload, id = null) {
  if (id) {
    const { data, error } = await supabase.from('projects').update(payload).eq('id', id).select().single();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from('projects').insert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function deleteProject(id) {
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw error;
}

export async function upsertBlog(payload, id = null) {
  const record = {
    ...payload,
    published_at:
      payload.status === 'published'
        ? payload.published_at || new Date().toISOString()
        : payload.published_at || null,
  };
  if (id) {
    const { data, error } = await supabase.from('blogs').update(record).eq('id', id).select().single();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from('blogs').insert(record).select().single();
  if (error) throw error;
  return data;
}

export async function deleteBlog(id) {
  const { error } = await supabase.from('blogs').delete().eq('id', id);
  if (error) throw error;
}

export async function upsertGalleryItem(payload, id = null) {
  if (id) {
    const { data, error } = await supabase.from('gallery').update(payload).eq('id', id).select().single();
    if (error) throw error;
    return data;
  }
  const { data, error } = await supabase.from('gallery').insert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function deleteGalleryItem(id) {
  const { error } = await supabase.from('gallery').delete().eq('id', id);
  if (error) throw error;
}

export async function saveSiteSetting(settingKey, settingValue) {
  const { data, error } = await supabase
    .from('site_settings')
    .upsert(
      {
        setting_key: settingKey,
        setting_value: settingValue,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'setting_key' }
    )
    .select()
    .single();
  if (error) throw error;
  return data;
}

/**
 * Seeds initial portfolio rows into empty Supabase tables so the admin starts with existing portfolio content.
 */
export async function seedInitialPortfolioData(currentData) {
  if (!supabase) throw new Error('Supabase is not configured');

  const seededSections = [];

  if (!currentData.profiles?.length) {
    const { error } = await supabase.from('profiles').insert({
      name: DEFAULT_PROFILE.name,
      headline: DEFAULT_PROFILE.headline,
      bio: DEFAULT_PROFILE.bio,
      location: DEFAULT_PROFILE.location,
      email: DEFAULT_PROFILE.email,
      profile_image: '',
      resume_url: '',
      is_published: true,
    });
    if (error) throw error;
    seededSections.push('profiles');
  }

  if (!currentData.skills?.length) {
    const { error } = await supabase.from('skills').insert(DEFAULT_SKILLS);
    if (error) throw error;
    seededSections.push('skills');
  }

  if (!currentData.experiences?.length) {
    const { error } = await supabase.from('experiences').insert(DEFAULT_EXPERIENCES);
    if (error) throw error;
    seededSections.push('experiences');
  }

  if (!currentData.projects?.length) {
    const { error } = await supabase.from('projects').insert(DEFAULT_PROJECTS);
    if (error) throw error;
    seededSections.push('projects');
  }

  if (!currentData.blogs?.length) {
    const { error } = await supabase.from('blogs').insert(DEFAULT_BLOGS);
    if (error) throw error;
    seededSections.push('blogs');
  }

  if (!currentData.gallery?.length) {
    const galleryRows = DEFAULT_GALLERY.map((item) => ({
      ...item,
      image_url: item.image_url,
    }));
    const { error } = await supabase.from('gallery').insert(galleryRows);
    if (error) throw error;
    seededSections.push('gallery');
  }

  const existingKeys = new Set((currentData.settingsRows || []).map((r) => r.setting_key));
  for (const [key, value] of Object.entries(DEFAULT_SITE_SETTINGS)) {
    if (!existingKeys.has(key)) {
      await saveSiteSetting(key, value);
      if (!seededSections.includes('site_settings')) {
        seededSections.push('site_settings');
      }
    }
  }

  return seededSections;
}
