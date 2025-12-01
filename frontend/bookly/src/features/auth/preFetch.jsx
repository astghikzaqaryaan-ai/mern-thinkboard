import { store } from '../../app/store';
import { notesApiSlice } from '../notes/notesApiSlice';
import { usersApiSlice } from '../users/usersApiSlice';
import { favoriteApiSlice } from '../book/favApiSlice';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from './authSlice';

const PreFetch = () => {
  const user = useSelector(selectCurrentUser);

  useEffect(() => {
    store.dispatch(notesApiSlice.util.prefetch('getNotesByUser', undefined, { force: true }));

    if (user?.roles?.includes('Admin')) {
      store.dispatch(usersApiSlice.util.prefetch('getUsers', undefined, { force: true }));
    }

    store.dispatch(favoriteApiSlice.util.prefetch('getCollections', undefined, { force: true }));
  }, [user]);

  return <Outlet />;
};

export default PreFetch;
