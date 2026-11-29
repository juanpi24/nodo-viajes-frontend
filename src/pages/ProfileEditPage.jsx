import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { ArrowLeft, Save, User, Mail, Lock } from 'lucide-react';

// Esquema local (sin el campo rol)
const profileSchema = z.object({
  nombre: z.string().min(2, 'Mínimo 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z
    .string()
    .optional()
    .refine((val) => !val || val.length >= 6, {
      message:
        'Si vas a cambiar la contraseña, debe tener al menos 6 caracteres',
    }),
});

export const ProfileEditPage = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      nombre: user?.nombre || '',
      email: user?.email || '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await updateProfile(data);
      toast.success('Perfil actualizado correctamente');
      navigate('/perfil');
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Error al actualizar el perfil',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link
        to="/perfil"
        className="inline-flex items-center gap-2 text-text-muted hover:text-primary-600 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" /> Volver a mi perfil
      </Link>

      <div className="bg-white dark:bg-surface-800 rounded-xl shadow-sm border border-surface-200 dark:border-surface-700 p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-text-main dark:text-white mb-6">
          Editar Mi Perfil
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-text-main dark:text-gray-300 mb-1">
              Nombre Completo
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5" />
              <input
                type="text"
                {...register('nombre')}
                className="w-full bg-surface-50 dark:bg-surface-900 text-text-main dark:text-white border border-surface-200 dark:border-surface-700 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
            {errors.nombre && (
              <span className="text-danger text-sm">
                {errors.nombre.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-main dark:text-gray-300 mb-1">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5" />
              <input
                type="email"
                {...register('email')}
                className="w-full bg-surface-50 dark:bg-surface-900 text-text-main dark:text-white border border-surface-200 dark:border-surface-700 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
            {errors.email && (
              <span className="text-danger text-sm">
                {errors.email.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-main dark:text-gray-300 mb-1">
              Contraseña{' '}
              <span className="text-xs text-text-muted font-normal">
                (Dejar en blanco para no cambiar)
              </span>
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5" />
              <input
                type="password"
                {...register('password')}
                autoComplete="new-password"
                className="w-full bg-surface-50 dark:bg-surface-900 text-text-main dark:text-white border border-surface-200 dark:border-surface-700 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="••••••••"
              />
            </div>
            {errors.password && (
              <span className="text-danger text-sm">
                {errors.password.message}
              </span>
            )}
          </div>
          <div className="pt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3 border-t border-surface-200 dark:border-surface-700 mt-6">
            <Link
              to="/perfil"
              className="w-full sm:w-auto px-6 py-2.5 bg-surface-100 hover:bg-surface-200 dark:bg-surface-700 dark:hover:bg-surface-600 text-text-main dark:text-white font-medium rounded-lg transition-colors text-center"
            >
              Cancelar
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              <Save className="w-4 h-4 shrink-0" />
              <span>{isSubmitting ? 'Guardando...' : 'Guardar Cambios'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
