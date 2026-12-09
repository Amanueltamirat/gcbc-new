import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Pencil, Trash2, BookOpenText, Download } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { useAuth } from '../../context/AuthContext';
import { getErrorMessage } from '../../api/client';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useTranslation } from 'react-i18next';

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getById, remove } = useContent();
  const { isAdmin } = useAuth();
  const { t } = useTranslation();
  const [showModal, setShowModal] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const book = getById('books', id);

  if (!book) {
    return (
      <div className="mx-auto max-w-content px-5 py-20 text-center">
        <p className="text-muted">{t('books.not_found')}</p>
        <Link to="/books" className="text-accent hover:underline">{t('books.back_to_books')}</Link>
      </div>
    );
  }

  const handleDelete = async () => {
    try {
      await remove('books', book.id);
      setShowModal(false);
      navigate('/books');
    } catch (err) {
      setShowModal(false);
      setDeleteError(getErrorMessage(err));
    }
  };

  return (
    <div className="mx-auto max-w-content px-5 sm:px-8 py-12">
      <Helmet><title>{book.title} · Soddo Baptist Church</title></Helmet>

      <div className="grid gap-10 sm:grid-cols-[280px_1fr]">
        <img src={book.cover} alt="" className="w-full rounded-lg shadow-md" />
        <div>
          <h1 className="text-3xl font-extrabold text-ink mb-1">{book.title}</h1>
          <p className="text-muted mb-6">{t('common.by')} {book.author}</p>
          <p className="text-ink/80 leading-relaxed mb-8">{book.overview}</p>

          <div className="flex flex-wrap gap-3">
            {book.readUrl ? (
              <Link to={`/books/${book.id}/read`} className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-semibold text-white hover:bg-accent-dark">
                <BookOpenText size={18} /> {t('books.read_online')}
              </Link>
            ) : (
              <span title={t('books.not_available_online')} className="inline-flex items-center gap-2 rounded-md bg-border px-5 py-2.5 font-semibold text-muted cursor-not-allowed">
                <BookOpenText size={18} /> {t('books.read_online')}
              </span>
            )}

            {book.downloadUrl ? (
              <a href={book.downloadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 font-semibold text-ink hover:bg-paper-2">
                <Download size={18} /> {t('books.download')}
              </a>
            ) : (
              <span title={t('books.not_available_download')} className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 font-semibold text-muted cursor-not-allowed">
                <Download size={18} /> {t('books.download')}
              </span>
            )}
          </div>

          {deleteError && (
            <p role="alert" className="mt-4 rounded-md bg-accent/10 text-accent-dark text-sm px-4 py-2.5">
              {deleteError}
            </p>
          )}

          {isAdmin && (
            <div className="mt-10 flex gap-3 pt-8 border-t border-border">
              <button onClick={() => navigate(`/books/${book.id}/edit`)} className="flex items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ink/90">
                <Pencil size={15} /> {t('common.edit')}
              </button>
              <button onClick={() => setShowModal(true)} className="flex items-center gap-1.5 rounded-md border border-accent/40 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent/5">
                <Trash2 size={15} /> {t('common.delete')}
              </button>
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={showModal}
        title={t('books.delete_title')}
        body={t('books.delete_body')}
        onConfirm={handleDelete}
        onCancel={() => setShowModal(false)}
      />
    </div>
  );
}