import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiSave, FiLink, FiAward } from 'react-icons/fi';
import Modal from '../../components/Modal';
import { useProfile } from '../../context/ProfileContext';

const inputClass =
  'w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all';

const LEVELS = ['beginner', 'intermediate', 'expert'];

const levelColors = {
  beginner: 'bg-green-50 dark:bg-green-900/20 text-success',
  intermediate: 'bg-amber-50 dark:bg-amber-900/20 text-warning',
  expert: 'bg-purple-50 dark:bg-purple-900/20 text-secondary',
};

export default function Profile() {
  const {
    profile,
    skills,
    links,
    updateProfile,
    addSkill,
    updateSkill,
    deleteSkill,
    addLink,
    updateLink,
    deleteLink,
    clearProfile,
    getInitials,
  } = useProfile();

  const [form, setForm] = useState(profile);
  const [skillModal, setSkillModal] = useState(false);
  const [linkModal, setLinkModal] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [editingLink, setEditingLink] = useState(null);
  const [skillForm, setSkillForm] = useState({ name: '', level: 'intermediate' });
  const [linkForm, setLinkForm] = useState({ label: '', url: '' });

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateProfile(form);
  };

  const openSkillModal = (skill = null) => {
    if (skill) {
      setEditingSkill(skill);
      setSkillForm({ name: skill.name, level: skill.level });
    } else {
      setEditingSkill(null);
      setSkillForm({ name: '', level: 'intermediate' });
    }
    setSkillModal(true);
  };

  const saveSkill = (e) => {
    e.preventDefault();
    if (!skillForm.name.trim()) return;
    if (editingSkill) {
      updateSkill(editingSkill.id, skillForm);
    } else {
      addSkill(skillForm);
    }
    setSkillModal(false);
    setEditingSkill(null);
    setSkillForm({ name: '', level: 'intermediate' });
  };

  const openLinkModal = (link = null) => {
    if (link) {
      setEditingLink(link);
      setLinkForm({ label: link.label, url: link.url });
    } else {
      setEditingLink(null);
      setLinkForm({ label: '', url: '' });
    }
    setLinkModal(true);
  };

  const saveLink = (e) => {
    e.preventDefault();
    if (!linkForm.label.trim() || !linkForm.url.trim()) return;
    if (editingLink) {
      updateLink(editingLink.id, linkForm);
    } else {
      addLink(linkForm);
    }
    setLinkModal(false);
    setEditingLink(null);
    setLinkForm({ label: '', url: '' });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Profile</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage your personal information and preferences
          </p>
        </div>
        <button
          onClick={() => {
            if (window.confirm('Reset all profile data? This cannot be undone.')) {
              clearProfile();
              setForm({ name: '', email: '', phone: '', role: '', location: '', bio: '', avatar: '' });
            }
          }}
          className="px-4 py-2 rounded-xl border border-danger/30 text-danger text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          Reset Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass rounded-[18px] p-6 card-shadow text-center">
          <div className="w-24 h-24 mx-auto rounded-full gradient-bg flex items-center justify-center text-3xl font-bold text-white mb-4 shadow-lg shadow-indigo-500/30">
            {profile.avatar ? (
              <img src={profile.avatar} alt="" className="w-full h-full rounded-full object-cover" />
            ) : (
              getInitials()
            )}
          </div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
            {profile.name || 'Your Name'}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{profile.role || 'Add your role'}</p>
          {profile.location && (
            <p className="text-xs text-slate-400 mt-1">{profile.location}</p>
          )}
          <div className="flex justify-center gap-4 mt-4 text-center">
            <div>
              <p className="text-xl font-bold text-primary">{skills.length}</p>
              <p className="text-xs text-slate-500">Skills</p>
            </div>
            <div>
              <p className="text-xl font-bold text-secondary">{links.length}</p>
              <p className="text-xs text-slate-500">Links</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 glass rounded-[18px] p-6 card-shadow">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">
            Personal Information
          </h3>
          <form onSubmit={handleProfileSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                  Phone
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={inputClass}
                  placeholder="+1 234 567 890"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                  Role / Title
                </label>
                <input
                  type="text"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className={inputClass}
                  placeholder="Product Designer"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                  Location
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className={inputClass}
                  placeholder="San Francisco, CA"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                  Avatar URL
                </label>
                <input
                  type="url"
                  value={form.avatar}
                  onChange={(e) => setForm({ ...form, avatar: e.target.value })}
                  className={inputClass}
                  placeholder="https://..."
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                Bio
              </label>
              <textarea
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className={`${inputClass} resize-none h-24`}
                placeholder="Tell us about yourself..."
              />
            </div>
            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-bg text-white text-sm font-medium shadow-lg shadow-indigo-500/25"
            >
              <FiSave className="w-4 h-4" />
              Save Profile
            </motion.button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-[18px] p-6 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FiAward className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Skills</h3>
            </div>
            <button
              onClick={() => openSkillModal()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
            >
              <FiPlus className="w-3.5 h-3.5" />
              Add Skill
            </button>
          </div>

          {skills.length > 0 ? (
            <div className="space-y-2">
              {skills.map((skill) => (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-sm text-slate-800 dark:text-white">
                      {skill.name}
                    </span>
                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 rounded-full capitalize ${levelColors[skill.level]}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => openSkillModal(skill)}
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-primary transition-colors"
                      aria-label="Edit skill"
                    >
                      <FiEdit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteSkill(skill.id)}
                      className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-danger transition-colors"
                      aria-label="Delete skill"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 text-center py-8">No skills added yet</p>
          )}
        </div>

        <div className="glass rounded-[18px] p-6 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FiLink className="w-4 h-4 text-accent" />
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Social Links</h3>
            </div>
            <button
              onClick={() => openLinkModal()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-accent/10 text-accent text-xs font-medium hover:bg-accent/20 transition-colors"
            >
              <FiPlus className="w-3.5 h-3.5" />
              Add Link
            </button>
          </div>

          {links.length > 0 ? (
            <div className="space-y-2">
              {links.map((link) => (
                <motion.div
                  key={link.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-sm text-slate-800 dark:text-white">{link.label}</p>
                    <a
                      href={link.url.startsWith('http') ? link.url : `https://${link.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline truncate block"
                    >
                      {link.url}
                    </a>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => openLinkModal(link)}
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-primary transition-colors"
                      aria-label="Edit link"
                    >
                      <FiEdit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteLink(link.id)}
                      className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-danger transition-colors"
                      aria-label="Delete link"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 text-center py-8">No links added yet</p>
          )}
        </div>
      </div>

      <Modal
        isOpen={skillModal}
        onClose={() => {
          setSkillModal(false);
          setEditingSkill(null);
        }}
        title={editingSkill ? 'Edit Skill' : 'Add Skill'}
      >
        <form onSubmit={saveSkill} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              Skill Name *
            </label>
            <input
              type="text"
              value={skillForm.name}
              onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
              className={inputClass}
              placeholder="e.g. React, Design, Python"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              Level
            </label>
            <select
              value={skillForm.level}
              onChange={(e) => setSkillForm({ ...skillForm, level: e.target.value })}
              className={inputClass}
            >
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l.charAt(0).toUpperCase() + l.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setSkillModal(false)}
              className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-sm font-medium text-slate-600 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl gradient-bg text-white text-sm font-medium"
            >
              {editingSkill ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={linkModal}
        onClose={() => {
          setLinkModal(false);
          setEditingLink(null);
        }}
        title={editingLink ? 'Edit Link' : 'Add Link'}
      >
        <form onSubmit={saveLink} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              Label *
            </label>
            <input
              type="text"
              value={linkForm.label}
              onChange={(e) => setLinkForm({ ...linkForm, label: e.target.value })}
              className={inputClass}
              placeholder="e.g. GitHub, LinkedIn, Portfolio"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              URL *
            </label>
            <input
              type="url"
              value={linkForm.url}
              onChange={(e) => setLinkForm({ ...linkForm, url: e.target.value })}
              className={inputClass}
              placeholder="https://github.com/username"
              required
            />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setLinkModal(false)}
              className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-sm font-medium text-slate-600 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl gradient-bg text-white text-sm font-medium"
            >
              {editingLink ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
}
