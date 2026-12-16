import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Pencil, Trash2 } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { useAuth } from '../../context/AuthContext';
import { getErrorMessage } from '../../api/client';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useTranslation } from 'react-i18next';
import Spinner from '../../components/Spinner';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getById, remove, loading } = useContent();
  const { isAdmin } = useAuth();
  const { t } = useTranslation();
  const [showModal, setShowModal] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  if (loading?.articles) {
    return (
      <div className="mx-auto max-w-2xl px-5 sm:px-8 py-12 flex justify-center">
        <Spinner size="md" />
      </div>
    );
  }

  const article = getById('articles', id);

  if (!article) {
    return (
      <div className="mx-auto max-w-content px-5 py-20 text-center">
        <p className="text-muted">{t('articles.not_found')}</p>
        <Link to="/articles" className="text-accent hover:underline">{t('articles.back_to_articles')}</Link>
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
    <article className="mx-auto max-w-2xl px-5 sm:px-8 py-12">
      <Helmet><title>{article?.title} · Soddo Baptist Church</title></Helmet>

      <p className="text-sm text-muted">{article.date}</p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-ink mt-1 mb-6">{article?.title}</h1>
      {article.image && <img src={article?.image} alt="" className="w-full rounded-lg mb-8" />}
      <p className="text-sm font-semibold text-ink mb-6">{t('common.by')} {article?.author}</p>
      <p className="text-ink/80 leading-relaxed whitespace-pre-wrap">{article?.content}</p>

      {deleteError && (
        <p role="alert" className="mt-6 rounded-md bg-accent/10 text-accent-dark text-sm px-4 py-2.5">
          {deleteError}
        </p>
      )}

      {isAdmin && (
        <div className="mt-10 flex gap-3 pt-8 border-t border-border">
          <button onClick={() => navigate(`/articles/${article?.id}/edit`)} className="flex items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ink/90">
            <Pencil size={15} /> {t('common.edit')}
          </button>
          <button onClick={() => setShowModal(true)} className="flex items-center gap-1.5 rounded-md border border-accent/40 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent/5">
            <Trash2 size={15} /> {t('common.delete')}
          </button>
        </div>
      )}

      <ConfirmDialog
        open={showModal}
        title={t('articles.delete_title')}
        body={t('articles.delete_body')}
        onConfirm={handleDelete}
        onCancel={() => setShowModal(false)}
      />
    </article>
  );
}