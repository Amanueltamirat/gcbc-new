import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Pencil, Trash2, Calendar, User, ArrowLeft } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { useAuth } from '../../context/AuthContext';
import { getErrorMessage } from '../../api/client';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useTranslation } from 'react-i18next';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getById, remove } = useContent();
  const { isAdmin } = useAuth();
  const { t } = useTranslation();
  const [showModal, setShowModal] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const article = getById('articles', id);

  if (!article) {
    return (
      <div className="mx-auto max-w-content px-5 py-20 text-center">
        <p className="text-muted mb-4">{t('common.not_found_desc')}</p>
        <Link to="/articles" className="text-accent hover:underline flex items-center justify-center gap-2">
          <ArrowLeft size={16} /> {t('common.back')}
        </Link>
      </div>
    );
  }

  const handleDelete = async () => {
    try {
      await remove('articles', article.id);
      setShowModal(false);
      navigate('/articles');
    } catch (err) {
      setShowModal(false);
      setDeleteError(getErrorMessage(err));
    }
  };

  return (
    <article className="bg-paper min-h-screen pb-20">
      <Helmet><title>{article.title} · Soddo Baptist Church</title></Helmet>

      {/* Hero Image */}
      {article.image && (
        <div className="w-full h-[40vh] md:h-[50vh] relative bg-ink">
          <img src={article.image} alt="" className="w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-paper to-transparent opacity-80" />
        </div>
      )}

      {/* Content Container */}
      <div className="mx-auto max-w-3xl px-5 sm:px-8 relative -mt-20 z-10">
        <div className="bg-paper rounded-xl shadow-sm border border-border p-6 sm:p-10">
          
          {/* Admin Actions (Top Right) */}
          {isAdmin && (
            <div className="flex justify-end gap-2 mb-6 border-b border-border pb-4">
              <button 
                onClick={() => navigate(`/articles/${article.id}/edit`)} 
                className="flex items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ink/90 transition-colors"
              >
                <Pencil size={15} /> {t('common.edit')}
              </button>
              <button 
                onClick={() => setShowModal(true)} 
                className="flex items-center gap-1.5 rounded-md border border-accent/40 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent/5 transition-colors"
              >
                <Trash2 size={15} /> {t('common.delete')}
              </button>
            </div>
          )}

          {/* Meta Info */}
          <div className="flex items-center gap-4 text-sm text-muted mb-4 font-medium">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} /> {article.date}
            </span>
            <span className="flex items-center gap-1.5">
              <User size={14} /> {t('articles.author') || 'Author'}: {article.author}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink mt-1 mb-6">
            {article.title}
          </h1>

          {deleteError && (
            <p role="alert" className="mb-6 rounded-md bg-accent/10 text-accent-dark text-sm px-4 py-2.5">
              {deleteError}
            </p>
          )}

          {/* Body Content - Reverted to your exact original color scheme */}
          <p className="text-ink/80 leading-relaxed whitespace-pre-wrap">
            {article.content}
          </p>

          {/* Back Button */}
          <div className="mt-12 pt-8 border-t border-border">
            <Link to="/articles" className="inline-flex items-center gap-2 text-accent font-semibold hover:underline">
              <ArrowLeft size={16} /> {t('common.back')}
            </Link>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={showModal}
        title="Delete this article?"
        body="This action can't be undone."
        onConfirm={handleDelete}
        onCancel={() => setShowModal(false)}
      />
    </article>
  );
}