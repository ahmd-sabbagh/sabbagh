import { useTranslations } from 'next-intl';

export const useNavLinks = () => {
  const t = useTranslations('nav');

  return [
    { id: 'home', label: t('home') },
    { id: 'about', label: t('about') },
    { id: 'experience', label: t('experience') },
    { id: 'projects', label: t('projects') },
    { id: 'contact', label: t('contact') },
  ];
};
