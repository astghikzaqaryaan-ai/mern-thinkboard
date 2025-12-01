import Search from '../components/Search'
import CatTabs from '../components/CatTabs'
import BookSwiper from '../components/BookSlider'
import { useSelector } from 'react-redux'
import "../styles/Skeleton.css"
import { useGetBooksQuery } from '../features/book/bookApiSlice'

const HomePage = () => {
  const { isLoading: booksLoading } = useSelector(state => state.books) || {};
  const { data: newBooks } = useGetBooksQuery({ limit: 10 });
  const { data: popularBooks } = useGetBooksQuery({ limit: 5 });

  return (
    <div className="page-wrapper">
      <header>
        <Search />
      </header>

      <main className="main-content">
        <div className='main-wrapper'>
        {booksLoading ? (
          <div className="skeleton-container">
            <div className="skeleton-book" />
            <div className="skeleton-book" />
            <div className="skeleton-book" />
          </div>
        ) : (
          <>
            <CatTabs />
            <BookSwiper title="Նոր թողարկած" books={newBooks?.books || []}/>
            <BookSwiper  title="Հայտնի" books={(popularBooks?.books.filter(book => book.popular))}/>
            <BookSwiper />
            <BookSwiper />
          </>
        )}
        </div>
      </main>
    </div>
  )
}

export default HomePage
